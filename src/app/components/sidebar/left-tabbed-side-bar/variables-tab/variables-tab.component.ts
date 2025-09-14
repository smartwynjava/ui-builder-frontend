import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { NgxSpinnerService } from 'ngx-spinner';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ManageControls } from 'src/app/provider/manageControlsApi';
import { ServiceService } from 'src/app/provider/service.service';
import { OutputData } from 'src/assets/outputFileData';
import { CreateVariableComponent } from './create-variable/create-variable.component';
import { VariableService } from './variable.service';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';
declare var $: any;
export interface DialogData {
  pagecontent: String;
  selectedVariable: any;
}
@Component({
  selector: 'app-variables-tab',
  templateUrl: './variables-tab.component.html',
  styleUrls: ['./variables-tab.component.scss']
})
export class VariablesTabComponent implements OnInit {
  currentPageData: any;
  editVariable: UntypedFormGroup;
  variableValue: UntypedFormArray;
  addNewVariableForm: UntypedFormGroup;
  newVariableValue: UntypedFormArray;
  addNewVariableError: any;
  disableButton: any = false;
  variableList: any = [];
  copyVariableList: any = [];
  selectedVariable: any = null;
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
  // methodParams: any=[];

  @Input() currentpagedata: any = {};

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  constructor(
    private service: ServiceService,
    private outputData: OutputData,
    private SpinnerService: NgxSpinnerService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private manageControls: ManageControls,
    private formBuilder: UntypedFormBuilder,
    public prettifier: NgxPrettifyService,
    public dialog: MatDialog,
    private variableService: VariableService
  ) { }

  ngOnInit() {
    this.form();
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();

    this.getCurrentPageData();
    this.service.currentVariableData
    .pipe(takeUntil(this.destroyed$))
    .subscribe(success => {
      if (this.currentPageData) {
        this.createVariableFunc();
      }

    });
   // this.setServiceListEventHandler();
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
  openDeleteVariableDialog(variable) {
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete Variable",
        message: "Are you sure you want to delete this variable?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe(res => {
      if (res) {
        this.deleteVariable(variable);
      }
    });
  }
  deleteVariable(variable) {
    this.variableService.deleteVariable(variable.id, this.currentPageData.pid).subscribe(success => {
      this.service.openSnackBar('Internal server error!', 'close');
    }, error => {
      if (error.status === 200) {
        this.service.openSnackBar('variable removed successfully!', 'close');
        this.createVariableFunc();
      } else {
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      }
    });
  }
  getCurrentPageData() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
        if (this.currentPageData) {
          this.disableAddBtn = false;
          this.createVariableFunc();
        } else {
          this.disableAddBtn = true;
        }

      });
    // this.save();
  }
  openCreateVariableModal() {

    this.openDialog("addVariable", null);
  }
  openDialog(page, selectedvariable): void {
    const dialogRef = this.dialog.open(CreateVariableComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedVariable: selectedvariable },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.createVariableFunc();
    });
  }
  openEditDialog(selectedvariable) {
    this.openDialog("editVariable", selectedvariable);
  }

  createVariableFunc() {
    if (!this.currentPageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    // this.removeAllExisting();
    //this.editVariable.reset();
    this.selectedVariable = null;
    //$("#create-variable").modal({ backdrop: "static", keyboard: false });
    
    this.service.getApi(this.endPoints.endPointObj.getPageVariable + this.currentPageData.pid, 1).subscribe(success => {
      if (success.status === 200) {
        this.variableList = success.body;
        this.copyVariableList = success.body;
      } else {
        this.copyVariableList = [];
        this.variableList = [];
      }
    }, error => {
      this.variableList = [];
      this.copyVariableList = [];
    });
  }
  searchvariable(searchValue) {
    this.variableList = this.copyVariableList.filter(item => {
      return item.variableName.toLowerCase().includes(searchValue.toLowerCase());
    });
  }

  form() {
    this.editVariable = this.formBuilder.group({
      variableService: 'model',
      searchKey: '',
      variableName: '',
      variableScope: 'view',
      variableType: '',
      isList: false,
      jsonOrStructure: 'structure',
      jsonData: '',
      objectKeys: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestbody: '',
      variableValue: this.formBuilder.array([]),
      apiUrl: null,
      requestMethod: null,
      serviceName: null,
      methodName: null,
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([])
    });
    this.addNewVariableForm = this.formBuilder.group({
      variableService: 'model',
      variableScope: 'view',
      variableName: '',
      variableType: '',
      isList: false,
      serviceName: null,
      methodName: null,
      apiUrl: null,
      requestMethod: 'get',
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([]),
      objectKeys: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestbody: '',
      newVariableValue: this.formBuilder.array([]),
    });
  }
}
