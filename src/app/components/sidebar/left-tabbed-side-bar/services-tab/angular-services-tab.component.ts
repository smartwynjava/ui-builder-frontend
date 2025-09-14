import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { NgxSpinnerService } from 'ngx-spinner';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { CreateServiceComponent } from './create-service/create-service.component';
import { AngularService } from './angular.service';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';

declare var $: any;
export interface DialogData {
  pagecontent: String;
  selectedService: any;
}
export interface FunctionDialogData {
  pagecontent: String;
  selectedFunction: any;
}
@Component({
  selector: 'app-angular-services-tab',
  templateUrl: './angular-services-tab.component.html',
  styleUrls: ['./angular-services-tab.component.scss']
})
export class AngularServicesTabComponent implements OnInit {
  projectId;
  currentPageData: any;
  editService: UntypedFormGroup;
  serviceValue: UntypedFormArray;
  addNewServiceForm: UntypedFormGroup;
  newServiceValue: UntypedFormArray;
  addNewServiceError: any;
  disableButton: any = false;
  serviceList: any = [];
  copyServiceList: any = [];
  selectedService: any = null;
  paramData: any = {};
  currentRouter: any = "";
  projectData: any;
  searchValue: string = "";
  serviceFileList: any = [];
  methodList: any = [];
  serviceMethod: any;
  methodParams: any;
  disableAddBtn = true;
  methods: any = [{ name: 'Function1', params: ['param1', 'param2', 'param3'] },
  { name: 'Function2', params: ['param1', 'param2', 'param3'] }
  ];

  @Input() currentpagedata: any = {};

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  constructor(
    private service: ServiceService,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private formBuilder: UntypedFormBuilder,
    public prettifier: NgxPrettifyService,
    public dialog: MatDialog,
    private angularService: AngularService
  ) {}


  ngOnInit(): void {
    this.form();
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();
    this.getCurrentPageData();
    this.service.currentServiceData
    .pipe(takeUntil(this.destroyed$))
    .subscribe(success => {
      if (this.currentPageData) {
        this.createServiceFunc();
      }

    });
  }

  getAngularServices(paramData, cached = true) {
    this.angularService.getAngularServicesByProjectId(paramData, cached).subscribe(res => {
      if (res) {
        this.serviceList = res;
        this.copyServiceList = res;
      }
    });
  }
  
  listener(event) {
    const message = event.data; // The JSON data our extension sent
    switch (message.command) {
      case 'serviceFilesFetchedUI':
        this.serviceFileList = message.data;
        console.log("serviceFilesFetchedUI>>>",this.serviceFileList.length);
        break;
    }
  }

  setServiceListEventHandler() {
    window.addEventListener('message', this.listener);

    console.log('post');
    window.parent.postMessage({
      data: "",
      command: 'getServiceFiles'
    }, '*');
  }

  getParamData() {
    let unsubscriber = this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      this.projectId = this.paramData?.id;
      this.getAngularServices(this.paramData?.id);
      this.service.parameterPassingObject.next(this.paramData);
      if (this.currentRouter === "design") {
        this.getProjectData(param);
      }
    });
    unsubscriber.unsubscribe();
  }
  getProjectData(param) {
    this.service.getApi(this.endPoints.endPointObj.getProjectDetail + param.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.projectData = success.body;
        this.service.projectData = success.body;
      }
    });
  }
  openDeleteDialog(service) {
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete Service",
        message: "Are you sure you want to delete this service?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.deleteService(service)
      }
    });
  }
  deleteService(service) {
    this.angularService.deleteAngularService(service.id, this.currentPageData.pid).subscribe(res => {
      this.service.openSnackBar('Internal server error!', 'close');
    }, error => {
      if (error.status === 200) {
        this.service.openSnackBar('angular service removed successfully!', 'close');
        this.getAngularServices(this.projectId, false);
      }
      else {
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      }
    })
    
  }
  getCurrentPageData() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
        if (this.currentPageData) {
          this.disableAddBtn = false;
          this.createServiceFunc();
        }
        else {
          this.disableAddBtn = true;
        }

      });
    // this.save();
  }
  openCreateServiceModal() {
    this.openDialog("addService", null);
  }
  
  openDialog(page, selectedservice): void {
    const dialogRef = this.dialog.open(CreateServiceComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedService: selectedservice },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.createServiceFunc();
      this.getAngularServices(this.projectData.id, false);
    });
  }
  openEditDialog(selectedservice) {
    this.openDialog("editService", selectedservice);
  }
 
  createServiceFunc() {
    if (!this.currentPageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    this.selectedService = null;
  }
  searchService(searchValue) {
    this.serviceList = this.copyServiceList.filter(item => {
      return item.serviceName.toLowerCase().includes(searchValue.toLowerCase());
    });
  }

  form() {
    this.editService = this.formBuilder.group({
      name: '',
      description: '',
      projectId: ''
     
    });
    this.addNewServiceForm = this.formBuilder.group({
      name: '',
      description: '',
      projectId: ''
    });
  }

}
