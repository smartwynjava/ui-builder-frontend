import { HttpClient } from '@angular/common/http';
import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormArray, UntypedFormBuilder, Validators, UntypedFormControl, FormControl, FormGroupDirective, NgForm, ValidationErrors } from "@angular/forms";
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { ReplaySubject, Subscription } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { JsonUtilService } from 'src/app/provider/utils/json-util.service';
import { DataSetComponent } from '../data-set/data-set.component';
import { CustomServiceService } from '../custom-services/custom-service.service';
import { DialogData } from '../angular-services-tab.component';
import { MatTable } from '@angular/material/table';
import { FunctionsComponent } from '../functions/functions.component';
import { AngularService } from '../angular.service';
import { DataSetService } from '../data-set/data-set.service';
import { FunctionsService } from '../functions/functions.service';
import { ErrorStateMatcher } from '@angular/material/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';

export function firstLetterCapitalValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = control.value;
    if (value && value.charAt(0) !== value.charAt(0).toUpperCase()) {
      return { firstLetterCapital: true };
    }
    else if (control?.errors?.alreadyExists && control.touched) {
      return { alreadyExists: true };
    }
    return null;
  };
}
export function alreadyExistsValidator(existingNames: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (existingNames.includes(value)) {
      return { alreadyExists: true };
    }
    return null;
  };
}
export interface DialogMockData {
  pagecontent: String;
  selectedData: any;
}
export interface MockDataSet {
  dataSet: string;
  dataType: number;
  dataValue: string[];
  objectValue: string;
  isList: boolean;
}
export interface FunctionSet {
  name: string;
  returnType: number;
  description: string;
  parameters: string[];
}
@Component({
  selector: 'app-create-service',
  templateUrl: './create-service.component.html',
  styleUrls: ['./create-service.component.scss']
})
export class CreateServiceComponent implements OnInit {
  @ViewChild('table') table: MatTable<MockDataSet>;
  subscriptions: Subscription[];
  @ViewChild('tableFn') tableFn: MatTable<FunctionSet>;
  displayedColumns: string[] = ['dataSet', 'type', 'data', 'action'];
  functionColumns: string[] = ['name', 'returnType', 'parameters', 'description', 'action'];
  editService: UntypedFormGroup;
  serviceId: any;
  serviceValue: any;
  displayDataSet: string[] = ['data set', 'type', 'data'];
  functionData;
  addNewServiceForm: UntypedFormGroup;
  currentPageData: any;
  maxLength = 10;
  selectedService: any = null;
  serviceList: any = [];
  copyServiceList: any = [];
  currentRouter: any = "";
  paramData: any = {};
  projectData: any;
  disabled: any = false;
  parameter: UntypedFormArray;
  objectKeys: any;
  elementDataSet: MockDataSet[] = [];
  elementFunction: FunctionSet[] = [];
  newServiceValue: UntypedFormArray;
  addNewServiceError: any;
  disableButton: any = false;
  currentControlData: any;
  dataSet;
  dataSetArray = [];
  functionArray = [];
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  previousObjectKeys: any;
  objectArray = [];
  dataSource = this.elementDataSet;
  serviceCreated: boolean = false;
  isSaveDisabled: boolean = false;
  matcher = new MyErrorStateMatcher()


  manageDataSet() {
    this.elementDataSet = [];
    if (this.dataSet.length > 0) {
      this.dataSetArray.push(this.dataSet);
      this.objectArray.push(this.dataSet);
    }
    if (this.objectArray[0]) {
      for (let index = 0; index < this.objectArray[0].length; index++) {
        let obj = {
          id: this.objectArray[0][index]['id'],
          dataSet: this.objectArray[0][index]['variableName'],
          dataType: this.objectArray[0][index]['variableType'],
          dataValue: this.objectArray[0][index]['dataValue'],
          objectValue: this.objectArray[0][index]['objectValue'],
          isList: this.objectArray[0][index]['isList'],
        }
        this.elementDataSet.push(obj);
      }
    }
    if (this.elementDataSet && this.elementDataSet.length > 0 && this.table) {
      this.table.dataSource = this.elementDataSet;
      this.table.renderRows();
    }
  }
  manageFunctions() {
    this.elementFunction = [];
    for (let index = 0; index < this.functionData.length; index++) {
      if (this.functionData[index].isList) {
        this.functionData[index]['returnType'] = this.functionData[index]['returnType'] + '[]';
      }
      let obj = {
        id: this.functionData[index].id,
        name: this.functionData[index].name,
        isList: this.functionData[index].isList,
        returnType: this.functionData[index].returnType,
        description: this.functionData[index].description,
        apiURL: this.functionData[index].apiURL,
        apiMethod: this.functionData[index].apiMethod,
        parameters: this.functionData[index].parameters,
        //requestBody: this.functionData[index].requestBody,
        requestBody: "qwerty",
        requestHeaders: this.functionData[index].requestHeaders,
        requestParams: this.functionData[index].requestParams,
        targetAction: this.functionData[index].targetAction,
        dataSetId: this.functionData[index].dataSet?.id
      }
      this.elementFunction.push(obj);
    }
    if (this.elementFunction.length > 0 && this.tableFn) {
      this.tableFn.dataSource = this.elementFunction;
      this.tableFn.renderRows();
    }
  }
  ngOnInit() {
    this.addNewServiceForm.controls['serviceName'].statusChanges.subscribe(status => {
      this.isSaveDisabled = status === 'INVALID';
    });
  }
  constructor(
    public http: HttpClient,
    public dialogRef: MatDialogRef<CreateServiceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private formBuilder: UntypedFormBuilder,
    private service: ServiceService,
    private endPoints: EndPoints,
    public prettifier: NgxPrettifyService,
    public customService: CustomServiceService,
    public jsonUtilService: JsonUtilService,
    public dialog: MatDialog,
    private angularService: AngularService,
    private dataSetService: DataSetService,
    private functionService: FunctionsService,
  ) {
    this.form();
    if (this.data.pagecontent === 'editService') {
      this.addNewServiceForm.patchValue({
        serviceName: this.data.selectedService.name,
        serviceDescription: this.data.selectedService.description
      });
      this.serviceId = this.data.selectedService.id
      this.getDataSets();
      this.getFunctions();
    }
    console.log("data in dialog", this.data.selectedService);
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();
    this.getCurrentPageData();

  }
  onInput() {
    this.clearAlreadyExistsError();
  }
  clearAlreadyExistsError() {
    const serviceNameControl = this.addNewServiceForm.get('serviceName');
    const errors = serviceNameControl?.errors;

    if (errors && errors.alreadyExists) {
      delete errors.alreadyExists;
      serviceNameControl?.setErrors(Object.keys(errors).length ? errors : null);
    }
  }
  getParamData() {
    let unsubscriber = this.service.parameterPassingObject.subscribe(param => {

      this.paramData = param;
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
  getCurrentPageData() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
      });
  }
  openMockDataModal() {
    this.openDialog("addData", null);
  }
  editDataSet(element) {
    const dialogRefer = this.dialog.open(DataSetComponent, {
      height: '80%',
      width: '70%',
      data: {
        pagecontent: "editData", selectedData: element, serviceId: this.serviceId
      }
    })
    dialogRefer.afterClosed().subscribe(result => {
      this.getDataSets();
    });
  }
  removeBracket(element) {
    let val = element.returnType;
    let index = val.length;
    let arr: string[] = val.split("");
    if (val[index - 1] === ']') {
      arr.splice(arr.length - 2, 2);
    }
    val = arr.join("");
    element.returnType = val;
    return element;
  }
  editFunction(value) {
    let element = this.removeBracket(value);
    const dialogFnc= this.dialog.open(FunctionsComponent, {
      height: '80%',
      width: '70%',
      data: {
        pagecontent: "editFunction", selectedFunction: element, serviceId: this.serviceId, dataSets: this.elementDataSet
      }
    })
    dialogFnc.afterClosed().subscribe(result => {
      this.getFunctions();
    });
  }
  deleteDataSet(id) {
    this.dataSetService.deleteDataSet(id, this.currentPageData.pid).subscribe(res => {
      this.service.openSnackBar('Internal server error!', 'close');
    }, error => {
      if (error.status === 200) {
        this.service.openSnackBar('dataset removed successfully!', 'close');
      }
    })
    for (let i = 0; i < this.elementDataSet.length; i++) {
      if (this.elementDataSet[i]['id'] === id) {
        this.elementDataSet.splice(i, 1);
      }
    }
    this.table.dataSource = this.elementDataSet;
    this.table.renderRows();
  }
  deleteFunction(id) {
    this.functionService.deleteFunction(id, this.currentPageData.pid).subscribe(res => {
      this.service.openSnackBar('Internal server error!', 'close');
    }, error => {
      if (error.status === 200) {
        this.service.openSnackBar('function removed successfully!', 'close');
      }
    })
    for (let i = 0; i < this.elementFunction.length; i++) {
      if (this.elementFunction[i]['id'] === id) {
        this.elementFunction.splice(i, 1);
      }
    }
    this.tableFn.dataSource = this.elementFunction;
    this.tableFn.renderRows();
  }
  openEditDataDialog(page, selectedservice, element): void {
    const dialogRef = this.dialog.open(DataSetComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedService: selectedservice, data: element },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }
  getDataSets() {
    this.dataSetService.getDataSetById(this.serviceId).subscribe(res => {
      if (res.status === 200) {
        this.objectArray = [];
        this.dataSet = res.body;
        this.manageDataSet();
      }
    }, error => {
      this.addNewServiceError = this.service.returnError(error);
    })
  }
  getFunctions() {
    this.functionService.getFunctionById(this.serviceId).subscribe(res => {
      if (res.status === 200) {
        this.functionData = res.body;
        this.elementFunction = [];

        this.manageFunctions();
      }
    }, error => {
      this.addNewServiceError = this.service.returnError(error);
    })
  }
  openDialog(page, selectedservice): void {
    this.serviceId;
    const dialogRef = this.dialog.open(DataSetComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedService: selectedservice, serviceId: this.serviceId },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      this.getDataSets();
    });
  }

  openFunctionModal() {
    this.openFunctionDialog("addFunction", null);
  }
  openFunctionDialog(page, selectedservice): void {
    const dialogRef = this.dialog.open(FunctionsComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedFunction: selectedservice, serviceId: this.serviceId, dataSets: this.elementDataSet },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.getFunctions();
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  form() {
    this.editService = this.formBuilder.group({
      serviceService: 'model',
      serviceName: '',
      jsonData: '',
      objectKeys: this.formBuilder.array([]),
      serviceValue: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestDataSet: this.formBuilder.array([]),
      requestFunction: this.formBuilder.array([]),
    });
    this.addNewServiceForm = this.formBuilder.group({
      serviceService: 'model',
      serviceScope: 'view',
      serviceName: ['', [Validators.required, firstLetterCapitalValidator()]],
      serviceDescription: '',
      serviceType: '',
      isList: false,
      jsonData: ['', Validators.required],
      objectKeys: this.formBuilder.array([]),
      newServiceValue: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestDataSet: this.formBuilder.array([]),
      requestFunction: this.formBuilder.array([]),
    });
  }
  getServiceId() {
    if (this.data.pagecontent === 'editService') {
      this.serviceId = this.data.selectedService.id;
    }
  }
  editServiceFunc() {
    let apireq;
    apireq = {
      projectId: Number(this.paramData.id),
      name: this.addNewServiceForm.value.serviceName,
      description: this.addNewServiceForm.value.serviceDescription,
    };
    if (this.serviceCreated || this.data.pagecontent === 'editService') {
      this.getServiceId();
      this.angularService.updateAngularService(apireq, this.serviceId)
        .subscribe(success => {
          // this.serviceService.clearCache(this.currentPageData.pid);
          this.disableButton = false;
          if (success.status === 200) {
            this.service.openSnackBar('Service updated successfully!', 'close');
            this.addNewServiceForm.reset();
            this.dialogRef.close();

          } else {
            this.service.openSnackBar(success.body.message, 'close');
            this.service.addAnimation('add-new-service', 'animated shake');
          }
        }, error => {
          if (error.status === 500) {
            this.addNewServiceForm.get('serviceName').setErrors({ alreadyExists: true });
          }
          this.disableButton = false;
          
        });
    }
    this.disableButton = true;
    if (!this.currentPageData) {
      this.disableButton = false;
      this.service.openSnackBar('Please add page first!', 'close');
      return;
    }
  }

  changeInDropArray(serviceData) {
    this.service.draggedArray.next(JSON.parse(JSON.stringify(this.currentControlData)));
  }

  @ViewChild('create-service', { static: true }) public childModal: any;
  closeServiceModal() {
    this.childModal.hide();
  }

  addNewServiceFunc() {
    console.log('current page data new service', this.addNewServiceForm.value);
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        console.log('current page data', success);
        this.currentPageData = success.pageData;
        if (this.currentPageData) {
          this.disableButton = true;
          if (!this.currentPageData) {
            this.disableButton = false;
            this.service.openSnackBar('Please add page first!', 'close');
            return;
          }
          if (this.addNewServiceForm.value.serviceType !== 'objectStructured') {
            this.addNewServiceForm.value?.newServiceValue?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
            this.addNewServiceForm.value.objectKeys?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
          }
          let apireq;

          if (['model', 'input'].includes(this.addNewServiceForm.value.serviceService)
            && this.addNewServiceForm.value.serviceType !== 'objectJson') {
            apireq = {
              projectId: Number(this.paramData.id),
              name: this.addNewServiceForm.value.serviceName,
              description: this.addNewServiceForm.value.serviceDescription,
            };
          }

          else if (['model', 'input'].includes(this.addNewServiceForm.value.serviceService)
            && this.addNewServiceForm.value.serviceType === 'objectJson') {
            let objValue;
            let isList = false;
            if (JSON.parse(this.addNewServiceForm.value.jsonData).length > 0) {
              //array
              let keys = Object.keys(JSON.parse(this.addNewServiceForm.value.jsonData)[0]);
              let objArr = [];
              keys.forEach(key => {
                let obj = {};
                obj['keyName'] = key;
                objArr.push(obj);
              });
              objValue = JSON.stringify(objArr);
              isList = true;
            }
            else {
              //object
              let keys = Object.keys(JSON.parse(this.addNewServiceForm.value.jsonData));
              let objArr = [];
              keys.forEach(key => {
                let obj = {};
                obj['keyName'] = key;
                objArr.push(obj);
              });
              objValue = JSON.stringify(objArr);
              isList = false;
            }
            apireq = {
              projectId: Number(this.paramData.id),
              name: this.addNewServiceForm.value.serviceName,
              description: this.addNewServiceForm.value.serviceDescription,
            };
          } else if (['output', 'viewChild'].includes(this.addNewServiceForm.value.serviceService)) {
            apireq = {
              projectId: Number(this.paramData.id),
              name: this.addNewServiceForm.value.serviceName,
              description: this.addNewServiceForm.value.serviceDescription,
            };
          }

          if (apireq && this.addNewServiceForm.value.serviceService !== 'restApi') {
            this.angularService.createAngularService(apireq)
              .subscribe(success => {
                this.disableButton = false;
                if (success.status === 200) {
                  this.serviceId = success.body.id
                  this.serviceCreated = true;
                  this.serviceList = success.body;
                  this.copyServiceList = success.body;
                  this.serviceList = success.body;
                  this.copyServiceList = success.body;

                } else {
                  this.copyServiceList = [];
                  this.serviceList = [];
                  this.service.openSnackBar(success.body.message, 'close');
                  this.service.addAnimation('add-new-service', 'animated shake');
                }
              }, error => {
                if (error.status === 500) {
                  // this.addNewServiceForm.get('serviceName').setErrors({ alreadyExists: true });
                  const serviceNameControl = this.addNewServiceForm.get('serviceName');
                  const existingErrors = serviceNameControl.errors || {};
                  const newErrors = { ...existingErrors, alreadyExists: true };
    
                  serviceNameControl.setErrors(newErrors);
                  serviceNameControl.updateValueAndValidity();
                }
                this.disableButton = false;
                // this.addNewServiceError = this.service.returnError(error);
                // this.service.openSnackBar(this.addNewServiceError.msg, 'close');
                // this.service.addAnimation('add-new-service', 'animated shake');
              });
          }
        }
      });
  } 
  
  customAlreadyExistsValidator(control: AbstractControl): ValidationErrors | null {
    return { alreadyExists: true };
  }

}
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    let word = control?.value;
    if (word) {
      if (word.charAt(0) !== word.charAt(0).toUpperCase()) {
        return true;
      }
      
    }
    if (control.errors?.required && control.touched) {
      return true;
    }
    if (control?.errors?.alreadyExists && control.touched) {
      return true;
    }
    if (control.errors?.pattern) {
      return true;
    }
  }
}

