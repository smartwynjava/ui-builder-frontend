import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormArray, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { NgxSpinnerService } from 'ngx-spinner';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Module, BasicType } from 'src/app/model/ts-structure';
import { EndPoints } from 'src/app/provider/endPoints';
import { ManageControls } from 'src/app/provider/manageControlsApi';
import { ServiceService } from 'src/app/provider/service.service';
import { JsonUtilService } from 'src/app/provider/utils/json-util.service';
import { OutputData } from 'src/assets/outputFileData';
import { CreateServiceComponent } from '../create-service/create-service.component';
import { DataSetComponent } from '../data-set/data-set.component';
import { CustomServiceService } from '../custom-services/custom-service.service';
import { FunctionDialogData } from '../angular-services-tab.component';
import { FunctionsService } from './functions.service';
import { VariableService } from '../../variables-tab/variable.service';

@Component({
  selector: 'app-functions',
  templateUrl: './functions.component.html',
  styleUrls: ['./functions.component.scss']
})
export class FunctionsComponent implements OnInit {
  isSaveDisabled: boolean = false;
  editService: UntypedFormGroup;
  parameterArray = [];
  paramValue;
  serviceValue: any;
  addNewServiceForm: UntypedFormGroup;
  currentPageData: any;
  selectedService: any = null;
  serviceList: any = [];
  copyServiceList: any = [];
  currentRouter: any = "";
  paramData: any = {};
  projectData: any;
  disabled: any = false;
  parameterList: any = [];
  parameter: UntypedFormArray;
  objectKeys: any;
  newServiceValue: UntypedFormArray;
  addNewServiceError: any;
  parameterType;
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
  dataSet = {};
  dataSetArray = [];
  jsonCode: any;
  requestParams: any;
  requestDataSet: any;
  requestFunction: any;
  requestHeaders: any;
  requestParameters: UntypedFormArray;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  previousObjectKeys: any;
  methods: any = [{
    name: 'Function1', params: [{ parameterName: 'param1', parameterValue: '', parameterType: '' },
    { parameterName: 'param2', parameterValue: '', parameterType: '' }, { parameterName: 'param3', parameterValue: '', parameterType: '' }]
  },
  {
    name: 'Function2', params: [{ parameterName: 'param1', parameterValue: '', parameterType: '' },
    { parameterName: 'param2', parameterValue: '', parameterType: '' }, { parameterName: 'param3', parameterValue: '', parameterType: '' }]
  }
  ];
  methodParams: any;
  addExpression(value) {

  }
  constructor(
    public http: HttpClient,
    public dialogRef: MatDialogRef<CreateServiceComponent>,
    @Inject(MAT_DIALOG_DATA) public data: FunctionDialogData,
    private SpinnerService: NgxSpinnerService,
    private formBuilder: UntypedFormBuilder,
    private service: ServiceService,
    private outputData: OutputData,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private manageControls: ManageControls,
    public prettifier: NgxPrettifyService,
    public customService: CustomServiceService,
    public jsonUtilService: JsonUtilService,
    private functionsService: FunctionsService,
    public dialog: MatDialog,
    private variableService: VariableService
  ) {
    this.form();
    console.log("data in dialog", this.data.selectedFunction);
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();

    this.getCurrentPageData();
    this.setServiceListEventHandler();

    if (this.data.pagecontent === 'editFunction' && this.data.selectedFunction.returnType !== "objectJson" && !this.data.selectedFunction.isList) {
      this.selectedService = this.data.selectedFunction;
      let methodss;
      console.log(this.data);
      if (this.data.selectedFunction.targetAction === 'serviceService') {
        this.refreshServiceFiles();
        this.getMethods(this.data.selectedFunction.targetAction, this.data.selectedFunction.name);
      }
      console.log(this.addNewServiceForm);
      this.addNewServiceForm.patchValue({
        serviceService: this.data.selectedFunction.targetAction,
        serviceScope: 'view',
        functionName: this.data.selectedFunction.name,
        functionDescription: this.data.selectedFunction.description,
        functionType: this.data.selectedFunction.returnType,
        isList: this.data.selectedFunction.isList,
        functionService: this.data.selectedFunction.targetAction,
        apiUrl: this.data.selectedFunction.apiURL,
        requestMethod: this.data.selectedFunction.apiMethod,
      });

      for (let i = 0; i < this.data['dataSets'].length; i++) {
        if (data.selectedFunction.dataSetId === this.data['dataSets'][i].id) {
          this.addNewServiceForm.patchValue({
            dataSet: this.data['dataSets'][i]
          });
        }
      }
      if (this.data.selectedFunction.apiURL == 'serviceService') {
        this.addNewServiceForm.patchValue({
          parameter: this.data.selectedFunction.parameters ? JSON.parse(this.data.selectedFunction.parameters) : '',
        });
      }
      let headerExp = false, paramExp = false;
      if (this.data.selectedFunction.targetAction == 'restApi') {
        let bodyExp = !this.jsonUtilService.IsJsonString(this.data.selectedFunction.requestBody);
        headerExp = !this.jsonUtilService.IsJsonString(this.data.selectedFunction.requestHeaders);
        paramExp = !this.jsonUtilService.IsJsonString(this.data.selectedFunction.requestParams);
        this.addNewServiceForm.patchValue({
          servicePath: this.data.selectedFunction.name ? (this.data.selectedFunction.name) : '',
          requestBody: bodyExp ? '' : this.data.selectedFunction.requestBody,
          addExpressionBody: bodyExp,
          expressionBody: bodyExp ? this.data.selectedFunction.requestBody : ''
        });
      }
      if (headerExp) {
        this.addNewServiceForm.patchValue({
          expressionHeader: this.data.selectedFunction.requestHeaders ? this.data.selectedFunction.requestHeaders : '',
          addExpressionHeader: headerExp
        });
        this.addRequestKeys('headers', [{ key: '', value: '' }]);
      }
      if (paramExp) {
        this.addNewServiceForm.patchValue({
          expressionParam: this.data.selectedFunction.requestParams ? this.data.selectedFunction.requestParams : '',
          addExpressionParam: paramExp
        });
        //this.addRequestKeys('params', [{ key: '', value: '' }]);
      }

      this.removeAllKeysEdit();
      if (this.data.selectedFunction.parameters) {
        const reqParams = JSON.parse(this.data.selectedFunction.parameters)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addParameter(ele);
        })
      }
      if (this.data.selectedFunction.requestParams && !paramExp) {
        const reqParams = JSON.parse(this.data.selectedFunction.requestParams)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addRequestKeys('params', ele);
        })
      }

      if (this.data.selectedFunction.requestHeaders && !headerExp) {
        const reqHeaders = JSON.parse(this.data.selectedFunction.requestHeaders)
        console.log("objectValue here > ", reqHeaders);
        reqHeaders.forEach(ele => {
          this.addRequestKeys('headers', ele);
        })
      }
      if (this.data.selectedFunction.parameters) {

      }
      if (this.data.selectedFunction.objectValue) {
        const objValue = JSON.parse(this.data.selectedFunction.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedFunction.returnType);
        })
        if (this.data.selectedFunction.dataValue) {
          let serviceValue = JSON.parse(this.data.selectedFunction.dataValue);
          console.log("service Value here > ", serviceValue);
          if (this.data.selectedFunction.returnType === "objectStructured") {
            serviceValue = JSON.parse(this.service.deleteTypesfromStr(this.data.selectedFunction.dataValue));
          }
          serviceValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewServiceForm.setControl('objectKeys', (this.objectKeys || []));
        this.addNewServiceForm.setControl('newServiceValue', (this.serviceValue || []));

      }

    }
    if (this.data.selectedFunction?.parameters) {
      this.parameterArray = this.data.selectedFunction.parameters ? JSON.parse(this.data.selectedFunction.parameters) : '';
      const reqParameters = JSON.parse(this.data.selectedFunction.parameters)
      console.log("objectValue here > ", reqParameters);
      reqParameters.forEach(ele => {
        console.log(ElementRef);
        this.addRequestKeys('parameters', ele);
      })
    }
    if (this.data.pagecontent === 'editFunction' && this.data.selectedFunction.returnType !== "objectJson" && this.data.selectedFunction.isList) {
      this.selectedService = this.data.selectedFunction;
      console.log(this.data);
      console.log(this.addNewServiceForm);
      this.addNewServiceForm.patchValue({
        serviceService: this.data.selectedFunction.targetAction,
        serviceScope: 'view',
        functionName: this.data.selectedFunction.name,
        functionService: this.data.selectedFunction.targetAction,
        functionDescription: this.data.selectedFunction.description,
        functionType: this.data.selectedFunction.returnType,
        isList: this.data.selectedFunction.isList,
        // functionName: this.data.selectedFunction.name,
        methodName: this.data.selectedFunction.methodName,
        apiUrl: this.data.selectedFunction.apiURL,
        requestMethod: this.data.selectedFunction.apiMethod,
        service: this.data.selectedFunction.service,
      });
      for (let i = 0; i < this.data['dataSets'].length; i++) {
        if (data.selectedFunction.dataSetId === this.data['dataSets'][i].id) {
          this.addNewServiceForm.patchValue({
            dataSet: this.data['dataSets'][i]
          });
        }
      }
      if (this.data.selectedFunction.apiURL == 'serviceService') {
        this.addNewServiceForm.patchValue({
          parameter: this.data.selectedFunction.parameters ? JSON.parse(this.data.selectedFunction.parameters) : '',
        });
      }
      if (this.data.selectedFunction.apiURL == 'restApi') {
        this.addNewServiceForm.patchValue({
          servicePath: this.data.selectedFunction.name ? (this.data.selectedFunction.name) : '',
          requestParams: this.data.selectedFunction.requestParams ? JSON.parse(this.data.selectedFunction.requestParams) : '',
          requestHeaders: this.data.selectedFunction.requestHeaders ? JSON.parse(this.data.selectedFunction.requestHeaders) : '',
          requestBody: this.data.selectedFunction.requestBody ? JSON.parse(this.data.selectedFunction.requestBody) : '',
        });
      }

      this.removeAllKeysEdit();
      // if (this.data.selectedFunction.parameters) {
      //   const reqParams = JSON.parse(this.data.selectedFunction.parameters)
      //   console.log("objectValue here > ", reqParams);
      //   reqParams.forEach(ele => {
      //     console.log(ElementRef);
      //     this.addParameter(ele);
      //   })
      // }
      if (this.data.selectedFunction.requestParams) {
        const requestParams = this.data.selectedFunction.requestParams;
        let reqParams;
        let check = 'obj'
        try {
          reqParams = JSON.parse(requestParams);
        } catch (error) {
          reqParams = requestParams;
          check = 'string';
          this.addNewServiceForm.patchValue({
            addExpressionParam: true,
            expressionParam: this.data.selectedFunction.requestParams
          });
        }
        console.log("objectValue here > ", reqParams);
        if (check !== 'string') {
          reqParams.forEach(ele => {
            console.log(ElementRef);
            this.addRequestKeys('params', ele);
          })
        }
      }

      if (this.data.selectedFunction.requestHeaders) {
        const requestHeaders = JSON.parse(this.data.selectedFunction.requestHeaders)
        let reqHeaders;
        let check = 'obj'
        try {
          reqHeaders = JSON.parse(requestHeaders);
        } catch (error) {
          reqHeaders = requestHeaders;
          check = 'string';
          this.addNewServiceForm.patchValue({
            addExpressionHeader: true,
            expressionHeader: this.data.selectedFunction.requestHeaders
          });
        }
        console.log("objectValue here > ", reqHeaders);
        if (check !== 'string') {
          reqHeaders.forEach(ele => {
            this.addRequestKeys('headers', ele);
          })
        }
      }

      if (this.data.selectedFunction.objectValue) {
        const objValue = JSON.parse(this.data.selectedFunction.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedFunction.returnType);
        })
        if (this.data.selectedFunction.dataValue) {
          let serviceValue = JSON.parse(this.data.selectedFunction.dataValue);
          console.log("service Value here > ", serviceValue);
          if (this.data.selectedFunction.returnType === "objectStructured") {
            serviceValue = JSON.parse(this.service.deleteTypesfromStr(this.data.selectedFunction.dataValue));
          }
          serviceValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewServiceForm.setControl('objectKeys', (this.objectKeys || []));
        this.addNewServiceForm.setControl('newServiceValue', (this.serviceValue || []));

      }

    }
    if (this.data.pagecontent === 'editFunction' && this.data.selectedFunction.returnType === "objectJson") {
      this.patchFormValuesForFumctionEditing(data);
    }
    this.setServiceListEventHandler();

  }
  /**
   * 
   * @param data Incoming data for function compoenent
   * @description this will patch the initial values for the function compoenent form to edit the existing variable
   */
  patchFormValuesForFumctionEditing(data) {
    this.selectedService = this.data.selectedFunction;
    this.addNewServiceForm.patchValue({
      serviceService: this.data.selectedFunction.targetAction,
      serviceScope: 'view',
      functionName: this.data.selectedFunction.name,
      functionService: this.data.selectedFunction.targetAction,
      functionDescription: this.data.selectedFunction.description,
      functionType: this.data.selectedFunction.returnType,
      methodName: this.data.selectedFunction.methodName,
      apiUrl: this.data.selectedFunction.apiURL,
      service: this.data.selectedFunction.service,
      requestMethod: this.data.selectedFunction.apiMethod,
      methodParams: this.data.selectedFunction.methodParams,
      requestDataSet: this.data.selectedFunction.requestDataSet,
      requestFunction: this.data.selectedFunction.requestFunction,
      requestBody: this.data.selectedFunction.requestBody

    });
    this.setRequestParams("params", this.data.selectedFunction.requestParams)
    this.setRequestParams("headers", this.data.selectedFunction.requestHeaders)
    for (let i = 0; i < this.data['dataSets'].length; i++) {
      if (data.selectedFunction.dataSetId === this.data['dataSets'][i].id) {
        this.addNewServiceForm.patchValue({
          dataSet: this.data['dataSets'][i]
        });
      }
    }
    if (this.data.selectedFunction.dataValue) {
      const serviceValue = JSON.parse(this.data.selectedFunction.dataValue);
      console.log("service Value here > ", serviceValue);

      this.addItem(serviceValue);
      this.addNewServiceForm.get("jsonData").setValue(serviceValue || []);

    }
  }
  ngOnInit() {
    this.addNewServiceForm.controls['functionName'].statusChanges.subscribe(status => {
      this.isSaveDisabled = status === 'INVALID';
    });
    this.getCurrentControlData();
    this.customService.dataSet.subscribe(res => {
      this.dataSet = res;
      console.log(this.dataSet);
      if (this.dataSet['newDataValue']) {
        this.dataSetArray.push(this.dataSet);
      }
    })
    if (this.data.pagecontent === 'editFunction') {
      this.fillFormValueToEdit();
    }
  }
  /**
   * This function will set values for form to edit variable.
   */
  fillFormValueToEdit() {
    this.addNewServiceForm.controls['functionName'].setValue(this.data['selectedFunction'].name);
    this.addNewServiceForm.controls['functionDescription'].setValue(this.data['selectedFunction'].description);
    this.addNewServiceForm.controls['functionService'].setValue(this.data['selectedFunction'].targetAction);
    this.addNewServiceForm.controls['functionType'].setValue(this.data['selectedFunction'].returnType);
    this.addNewServiceForm.controls['isList'].setValue(this.data['selectedFunction'].isList);
    this.addNewServiceForm.controls['requestBody'].setValue(this.data['selectedFunction'].requestBody);
  }

  setRequestParams(type, value) {
    if (value) {
      let valuesArray = JSON.parse(value);
      for (let i = 0; i < valuesArray.length; i++) {
        this.addRequestKeys(type, valuesArray[i])
      }
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.eh);
  }

  eh = (event) => {
    const message = event.data; 
    if (message.err) {
      console.error(message.err);
      return;
    }
    switch (message.command) {
      case 'serviceFilesFetchedUI':
        if (message.data) {
          this.serviceFileList = [];
          message.data.forEach(ser => {
            const path = ser.replace(/[\\]/g, '/');
            let pathParts = '';
            let name = '';
            if (path.indexOf('extended') >= 0) {
              pathParts = path.split('/');
              name = pathParts.length > 0 ? 'extended' + pathParts[pathParts.length - 1] : '';
            }
            else {
              pathParts = path.split('/');
              name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
            }
            this.serviceFileList.push(
              {
                path,
                name
              }
            );

          });
        }
        break;
      case 'serviceDataFetchedUI':
        if (message.data) {
          const serviceData: Module = message.data;
          if (serviceData.classes.length > 0) {
            console.log("pushed");
            this.methodList = this.methodList.concat(serviceData.classes[0].methods);
          }
          let extendedClassName = '';
          if (serviceData.classes[0].extends[0]) {
            console.log("servicedata>>", (<BasicType>serviceData.classes[0].extends[0]).basicName);

            extendedClassName = (<BasicType>serviceData.classes[0].extends[0]).basicName;
            let fileName = this.convertfunctionNametoFileName(extendedClassName);

            console.log("servicefilelist is ", this.serviceFileList);
            this.serviceFileList.forEach(element => {
              console.log("servicefilelist'element is ", element.name, element.path, fileName);
              const path = element.path.replace(/[\\]/g, '/');
              const pathParts = path.split('/');
              const name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';

              console.log("*********")
              console.log(name)
              console.log(fileName)
              console.log(element.path.indexOf('extended') < 0)
              console.log("*********")
              if (name === fileName && element.path.indexOf('extended') < 0) {
                console.log("here>>>> ", element.path, element.classes);
                window.parent.postMessage({
                  data: element.path,
                  command: 'getServiceData'
                }, '*');

              }
            });
          }
        }
        break;
    }
  }
  openMockDataModal() {
    this.openDialog("addData", null);
  }
  openDialog(page, selectedservice): void {
    const dialogRef = this.dialog.open(DataSetComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedService: selectedservice },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.createMockData();
    });
  }
  openFunctionModal() {
    this.openFunctionDialog("addParameter", null);
  }
  openFunctionDialog(page, selectedservice): void {
    const dialogRef = this.dialog.open(FunctionsComponent, {
      height: '80%',
      width: '70%',
      data: { pagecontent: page, selectedService: selectedservice },
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.createFunction();
    });
  }
  createMockData() { }
  createFunction() { }
  setServiceListEventHandler() {
    window.addEventListener('message', this.eh);
    this.refreshServiceFiles();
  }
  convertfunctionNametoFileName(fileName) {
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

  getMethods(functionType, servicePath) {
    console.log(functionType);
    if (functionType === 'serviceService') {
      console.log('getServiceData ui');
      this.methodList = [];
      window.parent.postMessage({
        data: servicePath,
        command: 'getServiceData'
      }, '*');
    }
  }

  async onInitEditor(editor, editorId) {
    this.editorRef = editor;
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

  selectedMethod(method) {
    this.parameter = this.formBuilder.array([]),
    console.log('method params', method);
    this.removeAllParameters();
    method.arguments.forEach(element => {
      // this.addMethodParams(element);
      this.addParameter(element);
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
    this.editService = this.formBuilder.group({
      serviceService: 'model',
      functionName: '',
      serviceScope: 'view',
      functionType: '',
      functionService:'',
      dataSet: '',
      isList: false,
      jsonData: '',
      objectKeys: this.formBuilder.array([]),
      serviceValue: this.formBuilder.array([]),
      apiUrl: null,
      requestMethod: null,
      //functionName: null,
      methodName: null,
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestDataSet: this.formBuilder.array([]),
      requestFunction: this.formBuilder.array([]),
      requestParameters:  this.formBuilder.array([]),
      requestBody: '',
    });
    this.addNewServiceForm = this.formBuilder.group({
      serviceService: 'model',
      serviceScope: 'view',
      paramName: '',
      functionService: '',
      functionParameter: [],
      functionName: ['', Validators.required],
      functionDescription: '',
      functionType: '',
      dataSet: '',
      isList: false,
      jsonData: ['', Validators.required],
      //functionName: null,
      methodName: null,
      addCollection: '',
      apiUrl: null,
      requestMethod: 'get',
      parameterType: '',
      service: null,
      //functionName: null,
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([]),
      objectKeys: this.formBuilder.array([]),
      newServiceValue: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestDataSet: this.formBuilder.array([]),
      requestFunction: this.formBuilder.array([]),
      requestParameters:  this.formBuilder.array([]),
      addExpressionParam: false,
      addExpressionHeader: false,
      addExpressionBody: false,
      expressionParam: null,
      expressionBody: null,
      expressionHeader: null,
      requestBody: '',
    });
  }

  addParameterControl(value) {
    let type;
    if (value.type && value.type.basicName) {
      type = value.type.basicName;
    }
    else {
      type = value.type;
    }
    return this.formBuilder.group({
      parameterName: value.parameterName ? value.parameterName : value.name,
      parameterValue: value.parameterValue ? value.parameterValue : '',
      parameterType: value.parameterType ? value.parameterType : type
    });
  }

  addMethodParams(value) {
    this.methodParams = this.addNewServiceForm.get('methodParams') as UntypedFormArray;
    this.methodParams.push(this.addParameterControl(value));
    console.log('methodparams', this.methodParams);
  }

  addParameter(value): void {
    this.parameter = this.addNewServiceForm.get('parameter') as UntypedFormArray;
    this.parameter.push(this.addParameterControl(value));
    console.log(this.parameter);
  }

  removeAllParameters() {
    this.parameter = this.addNewServiceForm.get('parameter') as UntypedFormArray;
    this.parameter.clear();
  }

  addParameterControlToEdit(value) {
    return this.formBuilder.group({
      parameterName: value.parameterName ? value.parameterName : value.name,
      parameterValue: value.parameterValue ? value.parameterValue : '',
      parameterType: value.parameterType ? value.parameterType : value.type
    });
  }

  addParameterToEdit(value): void {
    this.parameter = this.addNewServiceForm.get('parameter') as UntypedFormArray;
    this.parameter.push(this.addParameterControlToEdit(value));
  }

  removeAllParametersFromEdit() {
    this.parameter = this.addNewServiceForm.get('parameter') as UntypedFormArray;
    this.parameter.clear();
  }
  addRequestKeys(type, value) {
    if (type == 'params') {
      this.requestParams = this.addNewServiceForm.get('requestParams') as UntypedFormArray;
      this.requestParams.push(this.addKeyValuePairs(value));
    }
    if (type == 'headers') {
      this.requestHeaders = this.addNewServiceForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.push(this.addKeyValuePairs(value));
    }
    if (type == 'parameters') {
      this.requestParameters = this.addNewServiceForm.get('requestParameters') as UntypedFormArray;
      this.requestParameters.push(this.addKeyValuePairs(value, type));
    }

  }

  removeRequestKeys(type, index) {
    if (type == 'params') {

      this.requestParams = this.addNewServiceForm.get('requestParams') as UntypedFormArray;
      this.requestParams.removeAt(index);
    }
    if (type == 'headers') {
      this.requestHeaders = this.addNewServiceForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.removeAt(index);
    }
  }

  addValueKeys(value, keytype) {
    return this.formBuilder.group({
      keyName: new UntypedFormControl(value, [Validators.required]),
      keyType: new UntypedFormControl(keytype, [Validators.required])
    });
  }

  addKeyValuePairs(value, type?) {
    console.log(value);
    if (type === 'parameters') {
      return this.formBuilder.group({
        name: [value.name, [Validators.required]],
        type: [value.type, [Validators.required]]
      });
    }
    return this.formBuilder.group({
      key: [value.key, [Validators.required]],
      value: [value.value, [Validators.required]]
    });
  }

  addItemKeys(value, type): void {
    this.objectKeys = this.addNewServiceForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeysEdit(value, type): void {
    this.objectKeys = this.editService.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeystoEdit(value, keytype): void {
    this.objectKeys = this.addNewServiceForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, keytype));
  }

  removeItemKeys(i) {
    this.objectKeys = this.addNewServiceForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.removeAt(i);
  }

  removeAllKeys() {
    this.objectKeys = this.addNewServiceForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }

  removeAllKeysEdit() {
    this.objectKeys = this.addNewServiceForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }
  
  addValue(value) {
    var objArray = this.addNewServiceForm.controls.objectKeys.value,
      keyObj = {},
      islist = this.addNewServiceForm.controls.isList.value,
      isStructured = this.addNewServiceForm.value.functionType;
    for (let i = 0; i < objArray.length; i++) {
      if (islist && isStructured !== "objectJson" && isStructured !== "objectStructured") {
        keyObj[objArray[i].keyName] = value;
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
    this.serviceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.serviceValue.push(this.addValue(value));
  }

  addItemJson(value): void {
    this.serviceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.serviceValue.push(value);
  }

  removeItem(i) {
    this.serviceValue = this.addNewServiceForm.get('newParameter') as UntypedFormArray;
    this.serviceValue.removeAt(i);
  }

  removeAllExisting() {
    this.serviceValue = this.addNewServiceForm.get('newParameter') as UntypedFormArray;
    this.serviceValue.clear();
  }

  addNewParameterValue() {
   var objArray = this.addNewServiceForm.controls.requestParameters.value,
      keyObj = {};
    for (let i = 0; i < objArray.length; i++) {
      keyObj[objArray[i].keyName] = null,
        keyObj['keyType' + objArray[i].keyName] = objArray[i].keyType
    }
    return this.formBuilder.group(keyObj);
  }

  evaluateInputType(addNewServiceForm, objKeys, controls) {
    if (addNewServiceForm.value.functionType !== 'boolean' && addNewServiceForm.value.functionType !== 'date' && addNewServiceForm.value.functionType !== 'number' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === 'string') {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }

  }
  evaluateOtherType(addNewServiceForm, objKeys, controls, type) {
    if (addNewServiceForm.value.functionType === type && !objKeys?.key.includes('keyType')) {
      return true;
    }
    if (addNewServiceForm.value.functionType === 'objectStructured' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === type) {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }
  }
  addNewServiceValue1() {
    var objArray = this.addNewServiceForm.controls.objectKeys.value,
      keyObj = {};

    keyObj[objArray[objArray.length - 1].keyName] = null

    return this.formBuilder.group(keyObj);
  }
  addNewParameter(obj) {
    this.requestParameters = this.addNewServiceForm.get('requestParameters') as UntypedFormArray;
    this.requestParameters.push(this.addNewParameterArray(obj));
  }
  addNewParameterArray(obj) {
    return this.formBuilder.group({
      name: [obj.name, [Validators.required]],
      type: [obj.type, [Validators.required]]
    });
  }
  removeParameter(i) {
    this.requestParams = this.addNewServiceForm.get('requestParameters') as UntypedFormArray;
    this.requestParams.removeAt(i);
  }
  parameterSelection(i) {
    if (this.parameterArray[i]) {
      this.parameterArray[i].returnType = this.addNewServiceForm['value']['parameterType'];
      this.parameterArray[i].name = this.addNewServiceForm['value']['paramName'];
    }
  }
  addNewServiceItem(): void {
    this.newServiceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.newServiceValue.push(this.addNewParameterValue());
  }

  addNewServiceItem1(): void {
    this.newServiceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.newServiceValue.push(this.addNewServiceValue1());
  }

  removeNewServiceItem(i) {
    this.newServiceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.newServiceValue.removeAt(i);
  }

  removeAllNew() {
    this.newServiceValue = this.addNewServiceForm.get('newServiceValue') as UntypedFormArray;
    this.newServiceValue.clear();
  }

  applyKeys() {
    if (this.data.pagecontent === "addFunction") {
      if (this.addNewServiceForm.controls.objectKeys.invalid) {
        this.service.openSnackBar('Please enter object keys first!', 'close');
        return;
      }
      this.removeAllNew();
      this.addNewServiceItem();
    }
    else if (this.data.pagecontent === "editFunction") {
      this.applyKeysToEdit();
    }
  }

  applyKeysToEdit() {
    if (this.addNewServiceForm.controls.objectKeys.invalid) {
      this.service.openSnackBar('Please enter object keys first!', 'close');
      return;
    }
    this.addItem('');
  }

  onfunctionTypeSelect() {
    this.removeAllKeys();
    this.removeAllNew();
    if (this.addNewServiceForm.value.functionType === 'objectStructured') {
      this.addItemKeys('', 'string');
    }

    else {
      this.addItemKeys('dataValue', this.addNewServiceForm.value.functionType);
      this.addNewServiceItem();
    }
  }
  onFunctionSelect() {
    this.removeAllKeys();
    this.removeAllNew();
    if (this.addNewServiceForm.value.functionType === 'objectStructured') {
      this.addItemKeys('', 'string');
    }

    else {
      this.addItemKeys('dataValue', this.addNewServiceForm.value.functionType);
      this.addNewServiceItem();
    }
  }

  changeServiceService() {
    if (this.addNewServiceForm.value.serviceService === 'restApi') {
      this.requestParams = this.addNewServiceForm.get('requestParams') as UntypedFormArray;
      this.requestParams.push(this.addKeyValuePairs({ key: '', val: '' }));
      console.log('requestParams', this.requestParams);
      this.requestHeaders = this.addNewServiceForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.push(this.addKeyValuePairs({ key: '', val: '' }));
      console.log('requestHeaders', this.requestHeaders);
    }
  }

  changeIsListValue() {
    this.removeAllNew();
    this.addNewServiceItem();
  }

  editServiceFunc() {
    this.disableButton = true;
    if (!this.currentPageData) {
      this.disableButton = false;
      this.service.openSnackBar('Please add page first!', 'close');
      return;
    }
    if (!this.selectedService) {
      this.disableButton = false;
      this.service.openSnackBar('Please select service first!', 'close');
      return;
    }
    
    let apireq;
    if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
      && this.addNewServiceForm.value.functionType !== 'objectJson' &&
      this.addNewServiceForm.value.functionType !== 'objectStructured'
      && this.addNewServiceForm.value.isList === true) {
      let str = JSON.stringify(this.addNewServiceForm.value.newServiceValue);
      let replacedStr;
      if (str.includes("keyTypedataValue")) {
        if (this.addNewServiceForm.value.functionType == 'number') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"number\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewServiceForm.value.functionType == 'string') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"string\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewServiceForm.value.functionType == 'date') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"date\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewServiceForm.value.functionType == 'boolean') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"boolean\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
      }
      else {
        replacedStr = str.replace(/"dataValue":/g, ``).replace(/{/g, '').replace(/}/g, '')
      }
      //let parsedStr=JSON.stringify(JSON.parse(replacedStr));  
      apireq = {
        parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
        isList: this.addNewServiceForm.value.isList,
        dataSetId: this.addNewServiceForm.value.dataSet.id,
        serviceId: this.data['serviceId'],
        objectValue: JSON.stringify(this.addNewServiceForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewServiceForm.value.functionService,
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        returnType: this.addNewServiceForm.value.functionType,
        serviceScope: this.addNewServiceForm.value.serviceScope
      };
    }
    else if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
      && this.addNewServiceForm.value.functionType !== 'objectJson') {
      apireq = {
        parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
        isList: this.addNewServiceForm.value.isList,
        dataSetId: this.addNewServiceForm.value.dataSet.id,
        objectValue: JSON.stringify(this.addNewServiceForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        serviceId: this.data['serviceId'],
        projectId: Number(this.paramData.id),
        targetAction: this.addNewServiceForm.value.functionService,
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        returnType: this.addNewServiceForm.value.functionType,
        serviceScope: this.addNewServiceForm.value.serviceScope
      };
    }
    else if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
      && this.addNewServiceForm.value.functionType === "objectJson"
    ) {
      apireq = {
        parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
        isList: this.addNewServiceForm.value.isList,
        dataSetId: this.addNewServiceForm.value.dataSet.id,
        objectValue: JSON.stringify(this.addNewServiceForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewServiceForm.value.functionService,
        serviceId: this.data['serviceId'],
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        returnType: this.addNewServiceForm.value.functionType,
        serviceScope: this.addNewServiceForm.value.serviceScope
      };
    }
    else if (['output', 'viewChild'].includes(this.addNewServiceForm.value.functionService)) {
      apireq = {
        parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
        isList: this.addNewServiceForm.value.isList,
        returnType: this.addNewServiceForm.value.functionType,
        dataSetId: this.addNewServiceForm.value.dataSet.id,
        pageId: this.currentPageData.pid,
        serviceId: this.data['serviceId'],
        projectId: Number(this.paramData.id),
        targetAction: this.addNewServiceForm.value.functionService,
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        serviceScope: this.addNewServiceForm.value.serviceScope
      };
    }
    else if (this.addNewServiceForm.value.functionService === 'restApi') {
      let data;
      apireq = {
        parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
        returnType: this.addNewServiceForm.value.functionType,
        isList: this.addNewServiceForm.value.isList,
        dataSetId: this.addNewServiceForm.value.dataSet.id,
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewServiceForm.value.functionService,
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        serviceId: this.data['serviceId'],
        serviceScope: this.addNewServiceForm.value.serviceScope,
        apiURL: this.addNewServiceForm.value.apiUrl,
        apiMethod: this.addNewServiceForm.value.requestMethod,
        // functionName: this.addNewServiceForm.value.functionName,
        methodName: this.addNewServiceForm.value.methodName,
        requestParams: this.addNewServiceForm.value.addExpressionParam ? this.addNewServiceForm.value.expressionParam : JSON.stringify(this.addNewServiceForm.value.requestParams),
        requestHeaders: this.addNewServiceForm.value.addExpressionHeader ? this.addNewServiceForm.value.expressionHeader : JSON.stringify(this.addNewServiceForm.value.requestHeaders),
        requestBody: this.addNewServiceForm.value.addExpressionBody ? this.addNewServiceForm.value.expressionBody : this.addNewServiceForm.value.requestBody,
        functionBody: this.data?.selectedFunction?.functionBody,
        responseBody: this.data?.selectedFunction?.responseBody
      };
      if (this.addNewServiceForm.value.apiUrl) {
        const headers = new HttpHeaders({
          "Content-Type": "application/json"
        });
        this.functionsService.updateFunction(apireq, this.selectedService.id)
          .subscribe(success => {
            this.disableButton = false;
            if (success.status === 200) {
              this.changeInDropArray(success.body);
              this.updateVariables(success.body);
              this.service.openSnackBar('Function updated successfully!', 'close');
              this.addNewServiceForm.reset();
              this.dialogRef.close();

            } else {
              this.service.openSnackBar(success.body.message, 'close');
              this.service.addAnimation('add-new-function', 'animated shake');
            }
          }, error => {
            this.disableButton = false;
            this.addNewServiceError = this.service.returnError(error);
            this.service.openSnackBar(this.addNewServiceError.msg, 'close');
            this.service.addAnimation('add-new-function', 'animated shake');
          });
      }
      else {
        this.functionsService.updateFunction(apireq, this.selectedService.id)
          .subscribe(success => {
            this.disableButton = false;
            if (success.status === 200) {
              this.changeInDropArray(success.body);
              this.service.openSnackBar('Function updated successfully!', 'close');
              this.addNewServiceForm.reset();
              this.dialogRef.close();

            } else {
              this.service.openSnackBar(success.body.message, 'close');
              this.service.addAnimation('add-new-function', 'animated shake');
            }
          }, error => {
            this.disableButton = false;
            this.addNewServiceError = this.service.returnError(error);
            this.service.openSnackBar(this.addNewServiceError.msg, 'close');
            this.service.addAnimation('add-new-function', 'animated shake');
          });
      }
    }
    else if (this.addNewServiceForm.value.functionService === 'serviceService') {
      var serviceFileObj = this.serviceFileList.filter(item => {
        return item.name === this.addNewServiceForm.value.functionName
      });
      var methodObj = this.methodList.filter(item => {
        return item.name === this.addNewServiceForm.value.methodName
      });
      apireq = {
        pageId: this.currentPageData.pid,
        serviceId: this.data['serviceId'],
        projectId: Number(this.paramData.id),
        returnType: this.addNewServiceForm.value.functionType,
        targetAction: this.addNewServiceForm.value.serviceService,
        name: this.addNewServiceForm.value.functionName,
        description: this.addNewServiceForm.value.functionDescription,
        serviceScope: this.addNewServiceForm.value.serviceScope,
        parameters: JSON.stringify(this.addNewServiceForm.value.parameter),
        serviceKeyValue: JSON.stringify(this.addNewServiceForm.value.serviceKeyValue),
        methodName: this.addNewServiceForm.value.methodName,
        // requestParams: JSON.stringify(this.addNewServiceForm.value.methodParams),
        functionBody: this.data?.selectedFunction?.functionBody,
        responseBody: this.data?.selectedFunction?.responseBody
      };
    }
    if (this.addNewServiceForm.value.functionService !== 'restApi') {
      this.functionsService.updateFunction(apireq, this.selectedService.id)
        .subscribe(success => {
          this.disableButton = false;
          if (success.status === 200) {
            this.changeInDropArray(success.body);
            this.service.openSnackBar('Function updated successfully!', 'close');
            this.addNewServiceForm.reset();
            this.dialogRef.close();

          } else {
            this.service.openSnackBar(success.body.message, 'close');
            this.service.addAnimation('add-new-function', 'animated shake');
          }
        }, error => {
          if (error.status === 500) {
            this.addNewServiceForm.get('functionName').setErrors({ alreadyExists: true });
          }
          this.disableButton = false;
        });
    }
  }

  updateVariables(functionData: any) {
    this.variableService.getVariablesByPageId(this.currentPageData?.id | this.currentPageData?.pid).subscribe(varData => {
      let variablesList = varData;
      for (let index = 0; index < variablesList.length; index++) {
        let variable = variablesList[index];
        if (variable.methodName == functionData.name) {
          variable.apiURL = functionData.apiURL;
          this.variableService.updateVariable(variable, variable.id).subscribe(res => { });
        }
      }
    })
  }

  changeInDropArray(serviceData) {
    this.service.draggedArray.next(JSON.parse(JSON.stringify(this.currentControlData)));
  }

  @ViewChild('create-service', { static: true }) public childModal: any;
  closeServiceModal() {
    this.childModal.hide();
  }

  getServiceListApi(serviceValue) {
    this.service.getApi(this.endPoints.endPointObj.getServiceFileList + `?dirPath=${this.service.projectData.directoryPath}`, 1).subscribe(success => {
      if (success.status === 200) {
        this.serviceFileList = success.body.data;
        this.service.openSnackBar(' service found!', 'close');

        if (serviceValue) {
          var serviceObj = serviceValue.targetAction == 'serviceService' ? serviceValue.functionName : null;
          const path = serviceObj.replace(/[\\]/g, '/');
          const pathParts = path.split('/');
          const name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
          this.addNewServiceForm.patchValue({
            functionName: name
          });
          this.getMethodNameApi(this.addNewServiceForm, serviceValue, this.serviceFileList);
        }
      } else {
        this.serviceFileList = [];
        this.service.openSnackBar('No service found!', 'close');
      }
    }, error => {
      this.serviceFileList = [];
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }

  getMethodName() {
    if (this.addNewServiceForm.value.functionName) {
      this.getMethodNameApi(this.addNewServiceForm, null, []);
    }
  }


  getMethodNameApi(formName, serviceValue, serviceFileList) {
    var serviceFile = serviceFileList.findIndex(item => {
      const path = item.name.replace(/[\\]/g, '/');
      const pathParts = path.split('/');
      const name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
      return (name === formName.value.functionName);
    })
    this.service.getApi(this.endPoints.endPointObj.getMethodList + `?serviceFileDirectoryPath=${serviceFileList[serviceFile].path}`, 1).subscribe(success => {
      if (success.status === 200) {
        this.methodList = success.body.data;
        if (serviceValue) {
          var methodObj = serviceValue.targetAction == 'serviceService' ? serviceValue.method : null;
          this.addNewServiceForm.patchValue({
            methodName: methodObj.name
          });
          this.removeAllParametersFromEdit();
          var parameterValueArray = JSON.parse(serviceValue.parameters);
          for (let i = 0; i < parameterValueArray.length; i++) {
            this.addParameterToEdit(parameterValueArray[i]);
          }
        }
      } else {
        this.service.openSnackBar('No method found!', 'close')
      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close')
    })
    // }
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
          if (this.addNewServiceForm.value.functionType !== 'objectStructured') {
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
          if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
            && this.addNewServiceForm.value.functionType !== 'objectJson' &&
            this.addNewServiceForm.value.functionType !== 'objectStructured'
            && this.addNewServiceForm.value.isList === true) {
            let str = JSON.stringify(this.addNewServiceForm.value.newServiceValue);
            let replacedStr = str.replace(/"dataValue":/g, ``).replace(/{/g, '').replace(/}/g, '')
            apireq = {
              parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
              isList: this.addNewServiceForm.value.isList,
              dataSetId: this.addNewServiceForm.value.dataSet.id === undefined ? null : this.addNewServiceForm.value.dataSet.id,
              objectValue: JSON.stringify(this.addNewServiceForm.value.objectKeys),
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              serviceId: this.data['serviceId'],
              targetAction: this.addNewServiceForm.value.serviceService,
              name: this.addNewServiceForm.value.functionName,
              description: this.addNewServiceForm.value.functionDescription,
              returnType: this.addNewServiceForm.value.functionType,
              serviceScope: this.addNewServiceForm.value.serviceScope
            };
          }
          else if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
            && this.addNewServiceForm.value.functionType !== 'objectJson') {
            apireq = {
              parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
              isList: this.addNewServiceForm.value.isList,
              dataSetId: this.addNewServiceForm.value.dataSet.id === undefined ? null : this.addNewServiceForm.value.dataSet.id,
              objectValue: JSON.stringify(this.addNewServiceForm.value.objectKeys),
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewServiceForm.value.serviceService,
              name: this.addNewServiceForm.value.functionName,
              serviceId: this.data['serviceId'],
              description: this.addNewServiceForm.value.functionDescription,
              returnType: this.addNewServiceForm.value.functionType,
              serviceScope: this.addNewServiceForm.value.serviceScope
            };
          }

          else if (['model', 'input'].includes(this.addNewServiceForm.value.functionService)
            && this.addNewServiceForm.value.functionType === 'objectJson') {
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
              parameters: this.addNewServiceForm.value.requestParameters,
              isList: isList,
              objectValue: objValue,
              pageId: this.currentPageData.pid,
              dataSetId: this.addNewServiceForm.value.dataSet.id === undefined ? null : this.addNewServiceForm.value.dataSet.id,
              projectId: Number(this.paramData.id),
              serviceId: this.data['serviceId'],
              targetAction: this.addNewServiceForm.value.serviceService,
              name: this.addNewServiceForm.value.functionName,
              description: this.addNewServiceForm.value.functionDescription,
              returnType: this.addNewServiceForm.value.functionType,
              serviceScope: this.addNewServiceForm.value.serviceScope
            };
          } else if (['output', 'viewChild'].includes(this.addNewServiceForm.value.functionService)) {
            apireq = {
              isList: this.addNewServiceForm.value.isList,
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewServiceForm.value.serviceService,
              serviceId: this.data['serviceId'],
              name: this.addNewServiceForm.value.functionName,
              description: this.addNewServiceForm.value.functionDescription,
              serviceScope: this.addNewServiceForm.value.serviceScope
            };
          }
          else if (this.addNewServiceForm.value.functionService === 'restApi') {
            let data;
            apireq = {
              isList: this.addNewServiceForm.value.isList,
              returnType: this.addNewServiceForm.value.functionType,
              parameters: JSON.stringify(this.addNewServiceForm.value.requestParameters),
              pageId: this.currentPageData.pid,
              dataSetId: this.addNewServiceForm.value.dataSet.id === undefined ? null : this.addNewServiceForm.value.dataSet.id,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewServiceForm.value.functionService,
              name: this.addNewServiceForm.value.functionName,
              description: this.addNewServiceForm.value.functionDescription,
              serviceScope: this.addNewServiceForm.value.serviceScope,
              apiURL: this.addNewServiceForm.value.apiUrl,
              serviceId: this.data['serviceId'],
              apiMethod: this.addNewServiceForm.value.requestMethod,
              methodName: this.addNewServiceForm.value.methodName,
              requestParams: this.addNewServiceForm.value.addExpressionParam ? this.addNewServiceForm.value.expressionParam : JSON.stringify(this.addNewServiceForm.value.requestParams),
              requestHeaders: this.addNewServiceForm.value.addExpressionHeader ? this.addNewServiceForm.value.expressionHeader : JSON.stringify(this.addNewServiceForm.value.requestHeaders),
              requestBody: this.addNewServiceForm.value.addExpressionBody ? this.addNewServiceForm.value.expressionBody : this.addNewServiceForm.value.requestBody,
              functionBody: '',
              responseBody: `.subscribe(response => {\n
                    this.${this.addNewServiceForm.value.functionName}=response;
                    console.log(response);
                  });\n `

            };
              this.functionsService.createFunction(apireq)
                .subscribe(success => {
                  this.disableButton = false;
                  if (success.status === 200) {
                    this.addNewServiceForm.reset();
                    this.dialogRef.close();
                  } else {
                    this.service.openSnackBar(success.body.message, 'close');
                    this.service.addAnimation('add-new-service', 'animated shake');
                  }
                }, error => {
                  this.disableButton = false;
                  this.addNewServiceError = this.service.returnError(error);
                  this.service.openSnackBar(this.addNewServiceError.msg, 'close');
                  this.service.addAnimation('add-new-service', 'animated shake');
                });
           // }
          } else if (this.addNewServiceForm.value.functionService === 'serviceService') {
            var serviceFileObj = this.serviceFileList.filter(item => {
              return item.name === this.addNewServiceForm.value.functionName
            });
            var methodObj = this.methodList.find(item => {
              return item.name === this.addNewServiceForm.value.methodName
            });
            console.log("adding service >>", JSON.stringify(methodObj));
            apireq = {
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewServiceForm.value.serviceService,
              functionName: this.addNewServiceForm.value.functionName,
              functionDescription: this.addNewServiceForm.value.functionDescription,
              serviceScope: this.addNewServiceForm.value.serviceScope,
              methodName: methodObj.name,
              // requestParams: JSON.stringify(this.addNewServiceForm.value.methodParams),
              parameters: JSON.stringify(this.addNewServiceForm.value.parameter),
              serviceKeyValue: JSON.stringify(this.addNewServiceForm.value.serviceKeyValue),
              functionBody: '',
              responseBody: `.subscribe(response => {\n
                    this.${this.addNewServiceForm.value.functionName}=response;
                    console.log(response);
                  });\n `
            };
            console.log('dataserv', apireq);
          }
          if (apireq && this.addNewServiceForm.value.functionService !== 'restApi') {
            this.functionsService.createFunction(apireq)
            .subscribe(success => {
              this.disableButton = false;
              if (success.status === 200) {
                this.addNewServiceForm.reset();
                this.dialogRef.close();
              } else {
                this.service.openSnackBar(success.body.message, 'close');
                this.service.addAnimation('add-new-service', 'animated shake');
              }
            }, error => {
              if (error.status === 500) {
                this.addNewServiceForm.get('functionName').setErrors({ alreadyExists: true });
              }
              this.disableButton = false;
            });
          }
        }
      });
  }
  onReturnTypeSelect(event?) {
    if (event?.value) {
      const selectedDataSet = event.value;
      this.addNewServiceForm.patchValue({
        functionType: 'string',
        isList: true
      });   
    }
    this.removeAllKeys();
    this.removeAllNew();
    if (this.addNewServiceForm.value.dataType === 'objectStructured') {
      this.addItemKeys('', 'string');
    }

    else {
      this.addItemKeys('dataValue', this.addNewServiceForm.value.dataType);
      this.addNewServiceItem();
    }
  }
  
}
