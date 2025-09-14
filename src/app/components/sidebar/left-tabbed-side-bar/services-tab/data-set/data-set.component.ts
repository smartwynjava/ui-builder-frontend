import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormControl, FormGroupDirective, NgForm, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { BasicType, Module } from 'src/app/model/ts-structure';
import { NgxSpinnerService } from 'ngx-spinner';
import { Observable, ReplaySubject, of } from 'rxjs';
import { catchError, delay, map, takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ManageControls } from 'src/app/provider/manageControlsApi';
import { ServiceService } from 'src/app/provider/service.service';
import { JsonUtilService } from 'src/app/provider/utils/json-util.service';
import { OutputData } from 'src/assets/outputFileData';
import { DialogMockData } from '../create-service/create-service.component';
import { CustomServiceService } from '../custom-services/custom-service.service';
import { DialogData } from '../angular-services-tab.component';
import { DataSetService } from './data-set.service';
import { ErrorStateMatcher } from '@angular/material/core';

export function firstLetterCapitalValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = control.value;
    
    if (control?.errors?.alreadyExists && control.touched) {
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
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    let word = control?.value;
   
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
@Component({
  selector: 'app-data-set',
  templateUrl: './data-set.component.html',
  styleUrls: ['./data-set.component.scss']
})
export class DataSetComponent implements OnInit {
  editData: UntypedFormGroup;
  dataValue: any;
  addNewDataForm: UntypedFormGroup;
  currentPageData: any;
  selectedData: any = null;
  dataList: any = [];
  copyDataList: any = [];
  matcher = new MyErrorStateMatcher()
  currentRouter: any = "";
  paramData: any = {};
  projectData: any;
  disabled: any = false;
  parameterList: any = [];
  parameter: UntypedFormArray;
  objectKeys: any;
  actionBtn = "Save";
  newDataValue: UntypedFormArray;
  addNewDataError: any;
  disableButton: any = false;
  serviceFileList: any = [];
  methodList: any = [];
  currentControlData: any;
  editorOptionsJson = {
    theme: 'vs-dark', language: 'json',
    automaticLayout: true,
    comments: 'error',
    trailingCommas: undefined
  };
  editorRef: any;
  jsonCode: any;
  requestParams: any;
  requestHeaders: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  previousObjectKeys: any;

  methodParams: any;
  isSaveDisabled: boolean = false;
  addExpression(value) {

  }
  ngOnInit() {
    this.addNewDataForm.controls['dataName'].statusChanges.subscribe(status => {
      this.isSaveDisabled = status === 'INVALID';
    });
    this.getCurrentControlData();
    if (this.data.pagecontent === 'editData') {
      let list = this.data.selectedData.isList === 'true' ? true : false;
      this.actionBtn = "Update";
      this.addNewDataForm.controls['dataName'].setValue(this.data['selectedData'].dataSet);
      this.addNewDataForm.controls['dataService'].setValue('model');
      this.addNewDataForm.controls['dataType'].setValue(this.data['selectedData'].dataType);
      this.addNewDataForm.controls['isList'].setValue(list);
    }
  }
  constructor(
    public http: HttpClient,
    public dialogRef: MatDialogRef<DataSetComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogMockData,
    private formBuilder: UntypedFormBuilder,
    private service: ServiceService,
    private endPoints: EndPoints,
    public prettifier: NgxPrettifyService,
    public dataService: CustomServiceService,
    public dataSetService: DataSetService,
    public jsonUtilService: JsonUtilService,

  ) {
    this.form();
    console.log("data in dialog", this.data.selectedData);
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();

    this.getCurrentPageData();
    if (this.data.pagecontent === 'editData' && this.data.selectedData.dataType !== "objectJson" && this.data.selectedData.isList === 'false') {
      this.selectedData = this.data.selectedData;
      let methodss;
      console.log(this.data);

      console.log(this.addNewDataForm);
      this.addNewDataForm.patchValue({
        dataService: this.data.selectedData.targetAction,
        dataScope: 'view',
        dataName: this.data.selectedData.dataName,
        dataType: this.data.selectedData.dataType,
        isList: this.data.selectedData.isList === 'true' ? true : false,
      });

      this.removeAllExisting();
      this.removeAllKeysEdit();

      if (this.data.selectedData.objectValue) {
        const objValue = JSON.parse(this.data.selectedData.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedData.dataType);
        })
        if (this.data.selectedData.dataValue) {
          let dataValue = JSON.parse(this.data.selectedData.dataValue);
          console.log("data Value here > ", dataValue);
          if (this.data.selectedData.dataType === "objectStructured") {
            dataValue = JSON.parse(this.service.deleteTypesfromStr(this.data.selectedData.dataValue));
          }
          dataValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewDataForm.setControl('objectKeys', (this.objectKeys || []));
        this.addNewDataForm.setControl('newDataValue', (this.dataValue || []));

      }

    }
    if (this.data.pagecontent === 'editData' && this.data.selectedData.dataType !== "objectJson" && this.data.selectedData.isList === 'true') {
      this.selectedData = this.data.selectedData;
      let methodss;

      console.log(this.data);
      console.log(this.addNewDataForm);
      this.addNewDataForm.patchValue({
        dataService: this.data.selectedData.targetAction,
        dataScope: 'view',
        dataName: this.data.selectedData.dataSet,
        dataType: this.data.selectedData.dataType,
        isList: this.data.selectedData.isList === 'true' ? true : false,
      });

      this.removeAllExisting();
      this.removeAllKeysEdit();

      if (this.data.selectedData.objectValue) {
        const objValue = JSON.parse(this.data.selectedData.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedData.dataType);
        })
        if (this.data.selectedData.dataValue) {
          let dataValue = JSON.parse(this.data.selectedData.dataValue);
          console.log("data Value here > ", dataValue);
          if (this.data.selectedData.dataType === "objectStructured") {
            dataValue = JSON.parse(this.service.deleteTypesfromStr(this.data.selectedData.dataValue));
          }
          dataValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewDataForm.setControl('objectKeys', (this.objectKeys || []));
        this.addNewDataForm.setControl('newDataValue', (this.dataValue || []));
      }
    }
    if (this.data.pagecontent === 'editData' && this.data.selectedData.dataType === "objectJson") {
      this.selectedData = this.data.selectedData;
      this.addNewDataForm.patchValue({
        dataService: this.data.selectedData.targetAction,
        dataScope: 'view',
        dataName: this.data.selectedData.dataSet,
        dataType: this.data.selectedData.dataType,
        isList: this.data.selectedData.isList,
      });
      if (this.data.selectedData.dataValue) {
        const dataValue = JSON.parse(this.data.selectedData.dataValue);
        console.log("data Value here > ", dataValue);

        this.addItem(dataValue);
        this.addNewDataForm.get("jsonData").setValue(dataValue || []);

      }
    }
  }
  customAlreadyExistsValidator(control: AbstractControl): ValidationErrors | null {
    return { alreadyExists: true };
  }
  onInput() {
    this.clearAlreadyExistsError();
  }
  clearAlreadyExistsError() {
    const serviceNameControl = this.addNewDataForm.get('dataName');
    const errors = serviceNameControl?.errors;

    if (errors && errors.alreadyExists) {
      delete errors.alreadyExists;
      serviceNameControl?.setErrors(Object.keys(errors).length ? errors : null);
    }
  }
  convertServiceNametoFileName(fileName) {
    var count = (fileName.match(/Service/g) || []).length;
    var regex = /Service/gi, result, indices = [];
    while ((result = regex.exec(fileName))) {
      indices.push(result.index);
    }
    let removeIndex = indices[indices.length - 1];
    let resultStr = fileName.slice(0, removeIndex)
    let resultString = resultStr.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    let finalStr = resultString + '.service.ts';
    return finalStr;
  }

  refreshServiceFiles() {
    window.parent.postMessage({
      data: "",
      command: 'getServiceFiles'
    }, '*');
  }

  changes(event) {
    console.log("event > ", event);
    if (this.jsonUtilService.IsJsonString(event)) {
      this.disableButton = false;
    }
    else {
      this.disableButton = true;
    }

  }

  getCurrentControlData() {
    this.service.currentDraggedArray.subscribe(success => {
      this.currentControlData = success;
    });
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

  onNoClick(): void {
    this.dialogRef.close();
  }

  form() {
    this.editData = this.formBuilder.group({
      dataService: 'model',
      dataName: '',
      dataScope: 'view',
      dataType: '',
      isList: false,
      jsonData: '',
      objectKeys: this.formBuilder.array([]),
      dataValue: this.formBuilder.array([]),
    });
    this.addNewDataForm = this.formBuilder.group({
      dataService: 'model',
      dataScope: 'view',
      dataName: ['', Validators.required ],
      dataType: '',
      isList: false,
      jsonData: ['', Validators.required],
      serviceName: null,
      methodName: null,
      objectKeys: this.formBuilder.array([]),
      newDataValue: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
    });
  }

  addValueKeys(value, keytype) {
    return this.formBuilder.group({
      keyName: new UntypedFormControl(value, [Validators.required]),
      keyType: new UntypedFormControl(keytype, [Validators.required])
    });
  }

  addItemKeys(value, type): void {
    this.objectKeys = this.addNewDataForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeysEdit(value, type): void {
    this.objectKeys = this.editData.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeystoEdit(value, keytype): void {
    this.objectKeys = this.addNewDataForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, keytype));
  }

  removeItemKeys(i) {
    this.objectKeys = this.addNewDataForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.removeAt(i);
  }

  removeAllKeys() {
    this.objectKeys = this.addNewDataForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }

  removeAllKeysEdit() {
    this.objectKeys = this.addNewDataForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }
  addValue(value) {
    var objArray = this.addNewDataForm.controls.objectKeys.value,
      keyObj = {},
      isList = this.addNewDataForm.controls.isList.value,
      isStructured = this.addNewDataForm.value.dataType;
    for (let i = 0; i < objArray.length; i++) {
      if (isList && isStructured !== "objectJson" && isStructured !== "objectStructured") {
        if (value.dataValue) {
          keyObj[objArray[i].keyName] = value.dataValue;
        }
        else {
          keyObj[objArray[i].keyName] = value;
        }
      }
      else {
        keyObj[objArray[i].keyName] = value[objArray[i].keyName];
        if (objArray[i].keyType)
          keyObj['keyType' + objArray[i].keyName] = objArray[i].keyType;
      }
    }
    return this.formBuilder.group(keyObj);
  }

  addItem(value): void {
    this.dataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.dataValue.push(this.addValue(value));
  }

  addItemJson(value): void {
    this.dataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.dataValue.push(value);
  }

  removeItem(i) {
    this.dataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.dataValue.removeAt(i);
  }

  removeAllExisting() {
    this.dataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.dataValue.clear();
  }

  addNewDataValue() {
    var objArray = this.addNewDataForm.controls.objectKeys.value,
      keyObj = {};
    for (let i = 0; i < objArray.length; i++) {
      keyObj[objArray[i].keyName] = null,
        keyObj['keyType' + objArray[i].keyName] = objArray[i].keyType
    }
    return this.formBuilder.group(keyObj);
  }
  evaluateInputType(addNewDataForm, objKeys, controls) {
    if (addNewDataForm.value.dataType !== 'boolean' && addNewDataForm.value.dataType !== 'date' && addNewDataForm.value.dataType !== 'number' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === 'string') {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }

  }
  evaluateOtherType(addNewDataForm, objKeys, controls, type) {
    if (addNewDataForm.value.dataType === type && !objKeys?.key.includes('keyType')) {
      return true;
    }
    if (addNewDataForm.value.dataType === 'objectStructured' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === type) {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }
  }

  addNewDataValue1() {
    var objArray = this.addNewDataForm.controls.objectKeys.value,
      keyObj = {};

    keyObj[objArray[objArray.length - 1].keyName] = null

    return this.formBuilder.group(keyObj);
  }

  addNewDataItem(): void {
    this.newDataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.newDataValue.push(this.addNewDataValue());
  }

  addNewDataItem1(): void {
    this.newDataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.newDataValue.push(this.addNewDataValue1());
  }

  removeNewDataItem(i) {
    this.newDataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.newDataValue.removeAt(i);
  }

  removeAllNew() {
    this.newDataValue = this.addNewDataForm.get('newDataValue') as UntypedFormArray;
    this.newDataValue.clear();
  }

  applyKeys() {
    if (this.data.pagecontent === "addData") {
      if (this.addNewDataForm.controls.objectKeys.invalid) {
        this.service.openSnackBar('Please enter object keys first!', 'close');
        return;
      }
      this.removeAllNew();
      this.addNewDataItem();
    }
    else if (this.data.pagecontent === "editData") {
      this.applyKeysToEdit();
    }
  }

  applyKeysToEdit() {
    if (this.addNewDataForm.controls.objectKeys.invalid) {
      this.service.openSnackBar('Please enter object keys first!', 'close');
      return;
    }
    this.removeAllExisting();
    this.addItem('');
  }
  onDataTypeSelect() {
    this.removeAllKeys();
    this.removeAllNew();
    if (this.addNewDataForm.value.dataType === 'objectStructured') {
      this.addItemKeys('', 'string');
    }

    else {
      this.addItemKeys('dataValue', this.addNewDataForm.value.dataType);
      this.addNewDataItem();
    }
  }

  changeIsListValue() {
    this.removeAllNew();
    this.addNewDataItem();
  }

  editDataFunc() {
    this.disableButton = true;
    if (!this.currentPageData) {
      this.disableButton = false;
      this.service.openSnackBar('Please add page first!', 'close');
      return;
    }
    if (!this.selectedData) {
      this.disableButton = false;
      this.service.openSnackBar('Please select data first!', 'close');
      return;
    }

    let apireq;
    if (['model'].includes(this.addNewDataForm.value.dataService)
      && this.addNewDataForm.value.dataType !== 'objectJson' &&
      this.addNewDataForm.value.dataType !== 'objectStructured'
      && this.addNewDataForm.value.isList === true) {
      let str = JSON.stringify(this.addNewDataForm.value.newDataValue);
      let replacedStr;
      if (str.includes("keyTypedataValue")) {
        if (this.addNewDataForm.value.dataType == 'number') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"number\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewDataForm.value.dataType == 'string') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"string\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewDataForm.value.dataType == 'date') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"date\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewDataForm.value.dataType == 'boolean') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"boolean\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
      }
      else {
        replacedStr = str.replace(/"dataValue":/g, ``).replace(/{/g, '').replace(/}/g, '')
      }
       
      apireq = {
        dataValue: replacedStr,
        isList: this.addNewDataForm.value.isList,
        objectValue: JSON.stringify(this.addNewDataForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewDataForm.value.dataService,
        variableName: this.addNewDataForm.value.dataName,
        variableType: this.addNewDataForm.value.dataType,
        serviceId: this.data['serviceId'],
        dataScope: this.addNewDataForm.value.dataScope,
      };
    }
    else if (['model'].includes(this.addNewDataForm.value.dataService)
      && this.addNewDataForm.value.dataType !== 'objectJson') {
      apireq = {
        dataValue: JSON.stringify(this.addNewDataForm.value.newDataValue),
        isList: this.addNewDataForm.value.isList,
        objectValue: JSON.stringify(this.addNewDataForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewDataForm.value.dataService,
        variableName: this.addNewDataForm.value.dataName,
        variableType: this.addNewDataForm.value.dataType,
        serviceId: this.data['serviceId'],
        dataScope: this.addNewDataForm.value.dataScope
      };
    }

    else if (['model'].includes(this.addNewDataForm.value.dataService)
      && this.addNewDataForm.value.dataType === "objectJson"
    ) {
      apireq = {
        dataValue: JSON.stringify(this.addNewDataForm.value.jsonData),
        isList: this.addNewDataForm.value.isList,
        objectValue: JSON.stringify(this.addNewDataForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewDataForm.value.dataService,
        variableName: this.addNewDataForm.value.dataName,
        variableType: this.addNewDataForm.value.dataType,
        serviceId: this.data['serviceId'],
        dataScope: this.addNewDataForm.value.dataScope
      };
    }
    else if (['output', 'viewChild'].includes(this.addNewDataForm.value.dataService)) {
      apireq = {
        isList: this.addNewDataForm.value.isList,
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewDataForm.value.dataService,
        dataName: this.addNewDataForm.value.dataName,
        dataScope: this.addNewDataForm.value.dataScope
      };
    }

    if (this.addNewDataForm.value.dataService !== 'restApi') {
      this.dataSetService.updateDataSet(apireq, this.data.selectedData.id)
        .subscribe(success => {
          this.disableButton = false;
          if (success.status === 200) {
            this.changeInDropArray(success.body);
            this.service.openSnackBar('Data updated successfully!', 'close');
            this.addNewDataForm.reset();
            this.dialogRef.close();

          } else {
            this.service.openSnackBar(success.body.message, 'close');
            this.service.addAnimation('add-new-data', 'animated shake');
          }
        }, error =>{
        if (error.status === 500) {
          this.addNewDataForm.get('dataName').setErrors({ alreadyExists: true });
        }
          this.disableButton = false;
        });
    }
  }


  changeInDropArray(dataData) {
    this.service.draggedArray.next(JSON.parse(JSON.stringify(this.currentControlData)));
  }

  @ViewChild('create-data', { static: true }) public childModal: any;
  closeDataModal() {
    this.childModal.hide();
  }

  async selectData(data) {
    this.selectedData = data;
    this.editData.patchValue({
      dataService: data.targetAction,
      dataName: data.dataName,
      dataType: data.dataType,
      isList: data.isList,
      dataScope: 'view',
      apiUrl: data.apiURL,
      requestMethod: data.apiMethod
    });
    this.removeAllExisting();
    this.removeAllKeysEdit();
    if (data.objectValue) {
      const objValue = JSON.parse(data.objectValue)
      objValue.forEach(ele => {
        this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : data.dataType);
      })
      if (data.dataValue) {
        const dataValue = JSON.parse(data.dataValue);
        dataValue.forEach(item => {
          this.addItem(item);
        });
      }
    }
  }

  addNewDataFunc() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
        if (this.currentPageData) {

          this.disableButton = true;
          if (!this.currentPageData) {
            this.disableButton = false;
            this.service.openSnackBar('Please add page first!', 'close');
            return;
          }
          if (this.addNewDataForm.value.dataType !== 'objectStructured') {
            this.addNewDataForm.value?.newDataValue?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
            this.addNewDataForm.value.objectKeys?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
          }
          let apireq;
          if (['model'].includes(this.addNewDataForm.value.dataService)
            && this.addNewDataForm.value.dataType !== 'objectJson' &&
            this.addNewDataForm.value.dataType !== 'objectStructured'
            && this.addNewDataForm.value.isList === true) {
            let str = JSON.stringify(this.addNewDataForm.value.newDataValue);
            apireq = {
              dataArray: this.addNewDataForm.value.newDataValue,
              dataValue: JSON.stringify(this.addNewDataForm.value.newDataValue),
              objectValue: JSON.stringify(this.addNewDataForm.value.objectKeys),
              isList: this.addNewDataForm.value.isList,
              serviceId: this.data['serviceId'],
              variableName: this.addNewDataForm.value.dataName,
              variableType: this.addNewDataForm.value.dataType,
            };
          }
          else if (['model'].includes(this.addNewDataForm.value.dataService)
            && this.addNewDataForm.value.dataType !== 'objectJson') {
            apireq = {
              dataArray: this.addNewDataForm.value.newDataValue,
              dataValue: JSON.stringify(this.addNewDataForm.value.newDataValue),
              objectValue: JSON.stringify(this.addNewDataForm.value.objectKeys),
              isList: this.addNewDataForm.value.isList,
              serviceId: this.data['serviceId'],
              variableName: this.addNewDataForm.value.dataName,
              variableType: this.addNewDataForm.value.dataType,
            };
          }

          else if (['model'].includes(this.addNewDataForm.value.dataService)
            && this.addNewDataForm.value.dataType === 'objectJson') {
            let objValue;
            let isList = false;
            if (JSON.parse(this.addNewDataForm.value.jsonData).length > 0) {
              //array
              let keys = Object.keys(JSON.parse(this.addNewDataForm.value.jsonData)[0]);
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
              let keys = Object.keys(JSON.parse(this.addNewDataForm.value.jsonData));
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
              dataArray: this.addNewDataForm.value.newDataValue,
              dataValue: this.addNewDataForm.value.jsonData,
              isList: isList,
              objectValue: objValue,
              serviceId: this.data['serviceId'],
              variableName: this.addNewDataForm.value.dataName,
              variableType: this.addNewDataForm.value.dataType,
            };
          } else if (['output', 'viewChild'].includes(this.addNewDataForm.value.dataService)) {
            apireq = {
              dataArray: this.addNewDataForm.value.newDataValue,
              isList: this.addNewDataForm.value.isList,
              serviceId: this.data['serviceId'],
              variableName: this.addNewDataForm.value.dataName,
              variableType: this.addNewDataForm.value.dataType,
            };
          }
          if (apireq && this.addNewDataForm.value.dataService !== 'restApi') {
            this.dataSetService.createDataSet(apireq)
              .subscribe(success => {
                this.disableButton = false;
                if (success.status === 200) {
                  this.addNewDataForm.reset();
                  this.dialogRef.close();
                } else {
                  this.service.openSnackBar(success.body.message, 'close');
                  this.service.addAnimation('add-new-data', 'animated shake');
                }
              }, error => {
                if (error.status === 500) {
                  this.addNewDataForm.get('dataName').setErrors({ alreadyExists: true });
                }
                this.disableButton = false;
              });
          }
        }
      });
  }
}
