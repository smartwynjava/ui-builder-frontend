import { Component, OnInit, OnDestroy, EventEmitter, Output, Input } from "@angular/core";
import { ServiceService } from "../../provider/service.service";
import { Router, ActivatedRoute } from "@angular/router";
import { ReplaySubject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { EndPoints } from "../../provider/endPoints";
import { UntypedFormGroup, UntypedFormControl, Validators } from "@angular/forms";
import { ManageControls } from "../../provider/manageControlsApi";
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { MatDialog } from "@angular/material/dialog";
import { ControlService } from "src/app/provider/control.service";
import { CodeExportComponent } from "../code-export/code-export.component";

declare var $: any;

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"]
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Input() viewSelected = false;
  @Output() viewPort: EventEmitter<any> = new EventEmitter();
  currentRouter: any = "";
  modifiedEvent;
  currentDraggedArray: any = [];
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  projectData: any;
  projectSettingForm: UntypedFormGroup = new UntypedFormGroup({
    projectName: new UntypedFormControl("", [
      Validators.required,
      Validators.maxLength(30),
      Validators.minLength(2)
    ]),
    description: new UntypedFormControl("", [
      Validators.required,
      Validators.maxLength(1000)
    ])
  });
  paramData: any = {};
  disabled: any = false;
  currentPageData: any;
  projectId: any;

  constructor(
    private service: ServiceService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private controlService: ControlService,
    public prettifier: NgxPrettifyService,
    public dialog: MatDialog
  ) {}

  ngOnInit() {
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();
    this.projectId= this.paramData.id;
    if (this.currentRouter === "design") {
      this.getCurrentPageData();
    }
  }

  goToHome() {
    this.service.currentControlId = null;
  }

  getParamData() {
    let unsubscriber = this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      if (this.currentRouter === "design") {
        this.getProjectData(param);
      }
    });
    unsubscriber.unsubscribe();
  }

  getCurrentPageData() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
      });
    this.save();
  }

  getProjectData(param) {
    this.service.getApi(this.endPoints.endPointObj.getProjectDetail + param.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.projectData = success.body;
        this.service.projectData = success.body;
      }
    });
  }

  projectSettingModal() {
    $("#project-setting-modal").modal({ backdrop: "static", keyboard: false });
    this.projectSettingForm.patchValue({
      projectName: this.projectData.name,
      description: this.projectData.description
    });
  }

  changeProjectSetting() {
    this.disabled = true;
    if (this.projectSettingForm.invalid) {
      this.disabled = false;
      return;
    }
    const apireq = {
      clientId: localStorage.getItem("id"),
      name: this.projectSettingForm.value.projectName,
      description: this.projectSettingForm.value.description
    };
    this.service.putApi(this.endPoints.endPointObj.updateProjectDetail + this.paramData.id, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.disabled = false;
      if (success.status === 200) {
        $("#project-setting-modal").modal("hide");
        this.service.openSnackBar(
          "Project detail updated successfully",
          "close"
        );
        this.projectData = success.body;
      } else {
        this.service.openSnackBar("Internal server error", "close");
        this.service.addAnimation(
          "save-project-setting-btn",
          "animated shake"
        );
      }
    },
    error => {
      this.disabled = false;
      this.service.openSnackBar(
        this.service.returnError(error).msg,
        "close"
      );
      this.service.addAnimation(
        "save-project-setting-btn",
        "animated shake"
      );
    });
  }

  save() {
    this.service.currentDraggedArray.pipe().subscribe(success => {
      this.currentDraggedArray = success;
      if(this.service.draggedArrayStatus==='donotUpdate'){
        return;
      }
      if (!success.length) {
        if (this.service.currentControlId) {
          // this.manageControls.deleteControlApi(
          //   this.endPoints.endPointObj.deleteControl +
          //     this.service.currentControlId,
          //   1
          // );
        }
        return;
      }
      if (this.service.draggedArrayStatus === "update" || this.service.draggedArrayStatus === "add") {
        this.saveApi(success, this.service.currentControlId);
      }
    });
  }

  saveApi(controlData, controlId) {
    const apireq = {
      controlDescription: JSON.stringify(controlData).replace(/'/gi, "'"),
      pageId: this.currentPageData.pid ? this.currentPageData.pid : this.currentPageData.id,
      projectId: Number(this.paramData.id)
    };
    if (this.service.draggedArrayStatus === "update") {
      this.controlService.updateControl(controlId, apireq).subscribe(res => {});;
    } else if (this.service.draggedArrayStatus === "add") {
      this.controlService.createControl(apireq).subscribe((success:any) => {
        if (success) {
          this.service.currentControlId = success.id;
          this.service.draggedArrayStatus = 'update';
        }
      });;
    }
  }
  logout() {
    localStorage.clear();
    this.router.navigate(["/"]);
  }

  publish() {    
   // //this.service.generateCode.next('true');
    //this.router.navigate([`/uibuilder/service-code-export/${this.projectData.id}`]);
    this.openDialog("export");
  }
  openDialog(page): void {
    const dialogRef = this.dialog.open(CodeExportComponent, {
      autoFocus: false,
      height: '80%',
      width: '70%',
      data: { pagecontent: page, paramId: this.paramData.id },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result !== "cancel") {
        this.service.generateCode.next(result);
      }
    });
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
  viewport(event) {
    this.viewPort.emit(event);
  }
}
export interface data {
  paramData:any;
  projectData:any;
}
