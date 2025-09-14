import { Component, OnDestroy, Inject, ElementRef, ViewChild, OnInit } from "@angular/core";
import { UntypedFormGroup, UntypedFormArray, UntypedFormBuilder, Validators, UntypedFormControl, FormControl } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Router, ActivatedRoute } from "@angular/router";
import { NgxPrettifyService } from "@smartcodelab/ngx-prettify";
import { BasicType, Module } from 'src/app/model/ts-structure';
import { NgxSpinnerService } from "ngx-spinner";
import { ReplaySubject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { EndPoints } from "src/app/provider/endPoints";
import { ManageControls } from "src/app/provider/manageControlsApi";
import { ServiceService } from "src/app/provider/service.service";
import { OutputData } from "src/assets/outputFileData";
import { DialogData } from "../variables-tab.component";
import { VariableService } from "../variable.service";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { JsonUtilService } from "src/app/provider/utils/json-util.service";
import { AngularService } from "../../services-tab/angular.service";
import { FunctionsService } from "../../services-tab/functions/functions.service";
import { DataSetService } from "../../services-tab/data-set/data-set.service";

@Component({
  selector: 'app-create-variable',
  templateUrl: './create-variable.component.html',
  styleUrls: ['./create-variable.component.scss']

})
export class CreateVariableComponent implements OnInit,OnDestroy {
  editVariable: UntypedFormGroup;
  variableValue: any;
  addNewVariableForm: UntypedFormGroup;
  currentPageData: any;
  selectedVariable: any = null;
  variableList: any = [];
  copyVariableList: any = [];
  currentRouter: any = "";
  paramData: any = {};
  projectData: any;
  disabled: any = false;
  parameterList: any = [];
  parameter: UntypedFormArray;
  objectKeys: any;
  newVariableValue: UntypedFormArray;
  parameters: UntypedFormArray;
  addNewVariableError: any;
  disableButton: any = true;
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
  addMethodError: { show: boolean; msg: any; };
  jsonDataSet: boolean = false;
  currentService: any;
  currentFunction: any;
  isSaveDisabled: boolean = false;
  addExpression(value) {

  }
  ngOnInit() {
    this.getCurrentControlData();
    this.addNewVariableForm.controls['variableName'].statusChanges.subscribe(status => {
      this.disableButton = status === 'INVALID';
    });
    //this.getExistingProps(this.data);
  }
  
  constructor(
    public http: HttpClient,
    public dialogRef: MatDialogRef<CreateVariableComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private SpinnerService: NgxSpinnerService,
    private formBuilder: UntypedFormBuilder,
    private service: ServiceService,
    private outputData: OutputData,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private manageControls: ManageControls,
    public prettifier: NgxPrettifyService,
    public variableService: VariableService,
    public jsonUtilService: JsonUtilService,
    private angularService: AngularService,
    private dataSetService: DataSetService,
    private functionService: FunctionsService,

  ) {
    this.form();
    console.log("data in dialog", this.data.selectedVariable);
    this.service.currentRouter.subscribe(router => {
      this.currentRouter = router.split("/")[2];
    });
    this.getParamData();

    this.getCurrentPageData();
    this.setServiceListEventHandler();
    if (this.data.pagecontent === 'editVariable' && this.data.selectedVariable.variableType !== "objectJson" && !this.data.selectedVariable.isList && this.data.selectedVariable.targetAction !== "serviceVariable") {
      this.selectedVariable = this.data.selectedVariable;
      let methodss;
      console.log(this.addNewVariableForm);
      this.addNewVariableForm.patchValue({
        variableService: this.data.selectedVariable.targetAction,
        variableScope: 'view',
        variableName: this.data.selectedVariable.variableName,
        variableType: this.data.selectedVariable.variableType,
        isList: this.data.selectedVariable.isList === 'true' ? true : false,
        serviceName: this.data.selectedVariable.serviceName,
        methodName: methodss ? methodss : this.data.selectedVariable.methodName,
        apiUrl: this.data.selectedVariable.apiURL,
        requestMethod: this.data.selectedVariable.apiMethod,
        service: this.data.selectedVariable.service,
        functionName: methodss ? methodss : this.data.selectedVariable.methodName,
        serviceData : this.data.selectedVariable.variableName,
        methodData : this.data.selectedVariable.methodName
        // requestParams: this.data.selectedVariable.requestParams ? JSON.parse(this.data.selectedVariable.requestParams) : '',
        // requestHeaders: this.data.selectedVariable.requestHeaders ? JSON.parse(this.data.selectedVariable.requestHeaders) : '',
        // requestBody: this.data.selectedVariable.requestBody ? JSON.parse(this.data.selectedVariable.requestBody) : '',

      });

      if (this.data.selectedVariable.apiURL == 'serviceVariable') {
        this.addNewVariableForm.patchValue({
          parameter: this.data.selectedVariable.parameters ? JSON.parse(this.data.selectedVariable.parameters) : '',
        });
      }
      let headerExp = false, paramExp = false;
      if (this.data.selectedVariable.targetAction == 'restApi') {
        let bodyExp = !this.jsonUtilService.IsJsonString(this.data.selectedVariable.requestBody);
        headerExp = !this.jsonUtilService.IsJsonString(this.data.selectedVariable.requestHeaders);
        paramExp = !this.jsonUtilService.IsJsonString(this.data.selectedVariable.requestParams);
        this.addNewVariableForm.patchValue({
          servicePath: this.data.selectedVariable.serviceName ? (this.data.selectedVariable.serviceName) : '',
          // requestParams: this.data.selectedVariable.requestParams ? JSON.parse(this.data.selectedVariable.requestParams) : '',
          // requestHeaders: this.data.selectedVariable.requestHeaders ? JSON.parse(this.data.selectedVariable.requestHeaders) : '',
          requestBody: bodyExp ? '' : this.data.selectedVariable.requestBody,
          addExpressionBody: bodyExp,
          expressionBody: bodyExp ? this.data.selectedVariable.requestBody : ''
          //? JSON.parse(this.data.selectedVariable.requestBody) : ''
        });
      }
      if (headerExp) {
        this.addNewVariableForm.patchValue({
          expressionHeader: this.data.selectedVariable.requestHeaders ? this.data.selectedVariable.requestHeaders : '',
          addExpressionHeader: headerExp
        });
        this.addRequestKeys('headers', [{ key: '', value: '' }]);
      }
      if (paramExp) {
        this.addNewVariableForm.patchValue({
          expressionParam: this.data.selectedVariable.requestParams ? this.data.selectedVariable.requestParams : '',
          addExpressionParam: paramExp
        });
        this.addRequestKeys('params', [{ key: '', value: '' }]);
      }

      this.removeAllExisting();
      this.removeAllKeysEdit();
      if (this.data.selectedVariable.parameters) {
        const reqParams = JSON.parse(this.data.selectedVariable.parameters)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addParameter(ele);
        })
      }
      if (this.data.selectedVariable.requestParams && !paramExp) {
        const reqParams = JSON.parse(this.data.selectedVariable.requestParams)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addRequestKeys('params', ele);
        })
      }

      if (this.data.selectedVariable.requestHeaders && !headerExp) {
        const reqHeaders = JSON.parse(this.data.selectedVariable.requestHeaders)
        console.log("objectValue here > ", reqHeaders);
        reqHeaders.forEach(ele => {
          this.addRequestKeys('headers', ele);
        })
      }

      if (this.data.selectedVariable.objectValue) {
        const objValue = JSON.parse(this.data.selectedVariable.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedVariable.variableType);
        })
        if (this.data.selectedVariable.dataValue) {
          let variableValue = JSON.parse(JSON.parse(this.data.selectedVariable.dataValue));
          console.log("variable Value here > ", variableValue);
          if (this.data.selectedVariable.variableType === "objectStructured") {
            variableValue = JSON.parse(this.service.deleteTypesfromStrForEditing(this.data.selectedVariable.dataValue));
          }
          variableValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewVariableForm.setControl('objectKeys', (this.objectKeys || []));
        // this.addNewVariableForm.setControl('methodParams', (this.methodParams || []));
        // this.addNewVariableForm.setControl('requestParams', (this.requestParams || []));
        // this.addNewVariableForm.setControl('requestHeaders', (this.requestHeaders || []));
        this.addNewVariableForm.setControl('newVariableValue', (this.variableValue || []));

      }

    }
    if (this.data.pagecontent === 'editVariable' && this.data.selectedVariable.variableType !== "objectJson" && this.data.selectedVariable.isList && this.data.selectedVariable.targetAction !== "serviceVariable") {
      this.selectedVariable = this.data.selectedVariable;
      console.log(this.data);
      console.log(this.addNewVariableForm);
      this.addNewVariableForm.patchValue({
        variableService: this.data.selectedVariable.targetAction, 
        variableScope: 'view',
        variableName: this.data.selectedVariable.variableName,
        variableType: this.data.selectedVariable.variableType,
        isList: this.data.selectedVariable.isList === 'true' ? true : false,
        serviceName: this.data.selectedVariable.serviceName,
        methodName: this.data.selectedVariable.methodName,
        apiUrl: this.data.selectedVariable.apiURL,
        requestMethod: this.data.selectedVariable.apiMethod,
        service: this.data.selectedVariable.service,
        functionName: this.data.selectedVariable.methodName,
        serviceData : this.data.selectedVariable.variableName,
        methodData: this.data.selectedVariable.methodName,
        jsonDataSet: JSON.parse(this.data.selectedVariable.dataValue)
        // requestParams: this.data.selectedVariable.requestParams ? JSON.parse(this.data.selectedVariable.requestParams) : '',
        // requestHeaders: this.data.selectedVariable.requestHeaders ? JSON.parse(this.data.selectedVariable.requestHeaders) : '',
        // requestBody: this.data.selectedVariable.requestBody ? JSON.parse(this.data.selectedVariable.requestBody) : '',

      });
      if (this.data.selectedVariable.apiURL == 'serviceVariable') {
        this.addNewVariableForm.patchValue({
          parameter: this.data.selectedVariable.parameters ? JSON.parse(this.data.selectedVariable.parameters) : '',
        });
      }
      if (this.data.selectedVariable.apiURL == 'restApi') {
        this.addNewVariableForm.patchValue({
          servicePath: this.data.selectedVariable.serviceName ? (this.data.selectedVariable.serviceName) : '',
          requestParams: this.data.selectedVariable.requestParams ? JSON.parse(this.data.selectedVariable.requestParams) : '',
          requestHeaders: this.data.selectedVariable.requestHeaders ? JSON.parse(this.data.selectedVariable.requestHeaders) : '',
          requestBody: this.data.selectedVariable.requestBody ? JSON.parse(this.data.selectedVariable.requestBody) : '',
        });
      }


      this.removeAllExisting();
      this.removeAllKeysEdit();
      if (this.data.selectedVariable.parameters) {
        const reqParams = JSON.parse(this.data.selectedVariable.parameters)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addParameter(ele);
        })
      }
      if (this.data.selectedVariable.requestParams) {
        const reqParams = JSON.parse(this.data.selectedVariable.requestParams)
        console.log("objectValue here > ", reqParams);
        reqParams.forEach(ele => {
          console.log(ElementRef);
          this.addRequestKeys('params', ele);
        })
      }

      if (this.data.selectedVariable.requestHeaders) {
        const reqHeaders = JSON.parse(this.data.selectedVariable.requestHeaders)
        console.log("objectValue here > ", reqHeaders);
        reqHeaders.forEach(ele => {
          this.addRequestKeys('headers', ele);
        })
      }

      if (this.data.selectedVariable.objectValue) {
        const objValue = JSON.parse(this.data.selectedVariable.objectValue)
        console.log("objectValue here > ", objValue);
        objValue.forEach(ele => {
          this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : this.data.selectedVariable.variableType);
        })
        if (this.data.selectedVariable.dataValue) {
          let variableValue = JSON.parse(this.data.selectedVariable.dataValue);
          if (this.data.selectedVariable.targetAction === "serviceVariable") {
            variableValue = JSON.parse(JSON.parse(this.data.selectedVariable.dataValue));
          }
          console.log("variable Value here > ", variableValue);
          if (this.data.selectedVariable.variableType === "objectStructured") {
            variableValue = JSON.parse(this.service.deleteTypesfromStrForEditing(this.data.selectedVariable.dataValue));
          }
          variableValue.forEach(item => {
            this.addItem(item);
          });
        }
        this.addNewVariableForm.setControl('objectKeys', (this.objectKeys || []));
        // this.addNewVariableForm.setControl('methodParams', (this.methodParams || []));
        // this.addNewVariableForm.setControl('requestParams', (this.requestParams || []));
        // this.addNewVariableForm.setControl('requestHeaders', (this.requestHeaders || []));
        this.addNewVariableForm.setControl('newVariableValue', (this.variableValue || []));

      }

    }
    if ((this.data.pagecontent === 'editVariable' && this.data.selectedVariable.variableType === "objectJson")) {
      this.setConfigForJSONVariable()
    }
    if ((this.data.pagecontent === 'editVariable' && this.data.selectedVariable.targetAction === "serviceVariable")) {
      this.setConfigForServiceVariable()
    }
    this.setServiceListEventHandler();
  }
  /**
   * calls service variable related utility functions
   */
  setConfigForServiceVariable() {
    this.refreshServiceFiles();
    this.getServiceList(this.paramData.id);
    this.getServiceDetails(this.data.selectedVariable.serviceName);
    this.setMethodsList(this.currentService);
  }

  /**
   * Set the values for service type variable in variables form.
   */
  setFormValuesForServiceVariable() {
    this.selectedVariable = this.data.selectedVariable;
    this.addNewVariableForm.patchValue({
      variableService: this.data.selectedVariable.targetAction,
      variableScope: 'view',
      variableName: this.data.selectedVariable.variableName,
      isList: this.data.selectedVariable.isList === 'true' ? true : false,
      serviceName: this.data.selectedVariable.serviceName,
      methodName: this.data.selectedVariable.methodName,
      apiUrl: this.data.selectedVariable.apiURL,
      service: this.data.selectedVariable.service,
      functionName: this.data.selectedVariable.functionName,
      requestMethod: this.data.selectedVariable.requestMethod,
      methodParams: this.data.selectedVariable.methodParams,
      serviceData: this.getServiceData(this.data.selectedVariable?.serviceName),
      methodData: this.getMethodData(this.data.selectedVariable.methodName),

    }, { emitEvent: false });
    if (this.data.selectedVariable.dataValue && this.data.selectedVariable.dataValue != "null") {
      this.jsonDataSet = true;
      const variableValue = JSON.parse(this.data.selectedVariable.dataValue);
      console.log("variable Value here > ", variableValue);

      this.addItem(variableValue);
      this.addNewVariableForm.get("jsonDataSet").setValue(variableValue || []);
    } else {
      this.jsonDataSet = false;

    }
  }
  setConfigForJSONVariable() {
    this.selectedVariable = this.data.selectedVariable;
    this.addNewVariableForm.patchValue({
      variableService: this.data.selectedVariable.targetAction,
      variableScope: 'view',
      variableName: this.data.selectedVariable.variableName,
      variableType: this.data.selectedVariable.variableType,
      isList: this.data.selectedVariable.isList === 'true' ? true : false,

    }, { emitEvent: false });
    if (this.data.selectedVariable.dataValue && this.data.selectedVariable.dataValue != "null") {
      const variableValue = JSON.parse(this.data.selectedVariable.dataValue);
      console.log("variable Value here > ", variableValue);
      this.addItem(variableValue);
      this.addNewVariableForm.get("jsonData").setValue(variableValue || '')
    }
  }
  getMethodData(name) {
    if (name && this.methodList) {
      let index = this.methodList.findIndex(serv => serv.name == name);
      if (index >= 0) {
        return this.methodList[index];
      }
    }
    return name;

  }
  getServiceData(name: string) {
    if (name && this.serviceFileList) {
      let index = this.serviceFileList.findIndex(serv => serv.name == name);
      if (index >= 0) {
        return this.serviceFileList[index];
      }
    }
    return name;
  }
  async setMethodsList(service) {
    try {
      let response = await this.functionService.getFunctionById(service.id).toPromise();

      if (response.status === 200 && response.body) {
        this.methodList = [...response.body];

        for (let i = 0; i < response.body.length; i++) {
          this.methodList[i].parameters = JSON.parse(response.body[i].parameters);
        }
        let currentMethod = this.methodList.find(method => method.name == this.data.selectedVariable.methodName);
        this.setFormValuesForServiceVariable();
        // this.selectedMethod(currentMethod);
      }
    } catch (error) {
      this.addMethodError = this.service.returnError(error);
    }
  }
  ngOnDestroy(): void {
    window.removeEventListener('message', this.eh);
  }

  eh = (event) => {
    const message = event.data; // The JSON data our extension sent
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
          // this.methodList=[];

          if (serviceData.classes.length > 0) {
            console.log("pushed");
            this.methodList = this.methodList.concat(serviceData.classes[0].methods);
          }
          let extendedClassName = '';
          if (serviceData.classes[0].extends[0]) {
            console.log("servicedata>>", (<BasicType>serviceData.classes[0].extends[0]).basicName);

            extendedClassName = (<BasicType>serviceData.classes[0].extends[0]).basicName;
            let fileName = this.convertServiceNametoFileName(extendedClassName);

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

  setServiceListEventHandler() {
    // const emitter = new EventEmitter();
    // emitter.removeAllListeners('message');
    // window.removeEventListener('message',event=>{
    //   console.log("event removed ", event)
    // });
    // this.refreshServiceFiles();
    window.addEventListener('message', this.eh);
    this.refreshServiceFiles();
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
  
  getMethods(service) {
    this.functionService.getFunctionById(service.id).subscribe(res => {
      if (res.status === 200) {
        if (res.body) {
          this.methodList = [...res.body];
          for (let i = 0; i < res.body.length; i++) {
            this.methodList[i].parameters = JSON.parse(res.body[i].parameters);
          }
        }
      }
    }, error => {
      this.addMethodError = this.service.returnError(error);
    })
  }

  async onInitEditor(editor, editorId) {
    this.editorRef = editor;
  }

  updateFormValues() {
    if (this.data.selectedVariable.targetAction === "serviceVariable" ) { 
      this.addNewVariableForm.controls['serviceData'].setValue(this.currentService, { emitEvent: false });
      this.addNewVariableForm.controls['methodData'].setValue(this.currentFunction, { emitEvent: false });
    }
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
      this.getServiceList(this.paramData?.id);
      if (this.currentRouter === "design") {
        this.getProjectData(param);
      }
    });
    unsubscriber.unsubscribe();
  }
  getServiceList(paramData, cached = true) {
    this.angularService.getAngularServicesByProjectId(paramData, cached).subscribe(res => {
      if (res) {
        this.serviceFileList = res;
      }
    });
  }
  getServiceDetails(name) {
    for (let i = 0; i < this.serviceFileList.length; i++){
      if (this.serviceFileList[i].name === name) {
        this.currentService = this.serviceFileList[i];
      }
    }
    this.functionService.getFunctionById(this.currentService.id).subscribe(res => {
      if (res.status === 200) {
        this.jsonDataSet = true;
        this.methodList = res.body;
        this.getFunctionDetails(this.data.selectedVariable.methodName);
        this.updateFormValues();
      }
    }, error => {
      this.addMethodError = this.service.returnError(error);
    })
  }
  getFunctionDetails(name) {
    for (let i = 0; i < this.methodList.length; i++){
      if (this.methodList[i].name === name) {
        this.currentFunction = this.methodList[i];
      }
    }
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
    if (method.dataSet?.dataValue) {
      this.jsonDataSet = true;
      let dataValue = typeof method.dataSet?.dataValue == 'string' ? JSON.parse(method.dataSet?.dataValue) : method.dataSet?.dataValue;
      method.dataSet.dataValue = dataValue;
    }
    if (method.dataSet?.objectValue) { 
      this.jsonDataSet = true;
      let objectValue = typeof method.dataSet.objectValue == 'string' ? JSON.parse(method.dataSet.objectValue) : method.dataSet.objectValue;
      method.dataSet.objectValue = objectValue;
    } if (method.dataSet) {
      let str = JSON.stringify(method.dataSet?.dataValue)
      this.addNewVariableForm.get("jsonDataSet").setValue(str || []);
      if (method && method.parameters) {
        let val = this.addNewVariableForm.get("parameter") as UntypedFormArray;
        val.clear();
        for (let i = 0; i < method.parameters.length; i++) {
          let param = method.parameters[i];
          let paramGroup = this.getParamGroup(param);
          val.push(paramGroup);
        }
      }
    }
  }
  getGroup(value) {
    return this.formBuilder.group(value);
  }
  getParamGroup(data) {
    let keyObj = {};
    keyObj[data.name] = data.type == 'boolean' ? false : '';
    keyObj['keyType' + data.name] = data.type;
    return this.formBuilder.group(keyObj);
  }
  getCurrentPageData() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.currentPageData = success.pageData;
        if (this.currentPageData) {
          this.createVariableFunc();
        }

      });
    // this.save();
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

  onNoClick(): void {
    this.dialogRef.close();
  }

  form() {
    this.editVariable = this.formBuilder.group({
      variableService: 'model',
      variableName: '',
      variableScope: 'view',
      variableType: '',
      isList: false,
      jsonData: '',
      jsonDataSet: null,
      objectKeys: this.formBuilder.array([]),
      variableValue: this.formBuilder.array([]),
      apiUrl: null,
      requestMethod: null,
      serviceName: null,
      serviceData: null,
      methodData: null,
      methodName: null,
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      requestBody: '',
    });
    this.addNewVariableForm = this.formBuilder.group({
      variableService: 'model',
      variableScope: 'view',
      variableName: ['', Validators.required],
      variableType: '',
      isList: false,
      jsonData: ['', Validators.required],
      jsonDataSet: null,
      serviceName: null,
      serviceData: null,
      methodName: null,
      methodData: null,
      apiUrl: null,
      requestMethod: 'get',
      service: null,
      functionName: null,
      parameter: this.formBuilder.array([]),
      methodParams: this.formBuilder.array([]),
      objectKeys: this.formBuilder.array([]),
      newVariableValue: this.formBuilder.array([]),
      requestParams: this.formBuilder.array([]),
      requestHeaders: this.formBuilder.array([]),
      addExpressionParam: false,
      addExpressionHeader: false,
      addExpressionBody: false,
      expressionParam: null,
      expressionBody: null,
      expressionHeader: null,
      requestBody: '',
    });
    // this.addNewVariableForm.patchValue({
    //     variableScope  : 'page',
    //     variableService: 'model'
    //   });
  }

  // add parameter to add new variable start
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
    this.methodParams = this.addNewVariableForm.get('methodParams') as UntypedFormArray;
    this.methodParams.push(this.addParameterControl(value));
    console.log('methodparams', this.methodParams);
  }

  addParameter(value): void {
    this.parameter = this.addNewVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.push(this.addParameterControl(value));
    console.log(this.parameter);
  }

  removeAllParameters() {
    this.parameter = this.addNewVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.clear();
  }

  // add parameter to add new variable start
  addParameterControlToEdit(value) {
    return this.formBuilder.group({
      parameterName: value.parameterName ? value.parameterName : value.name,
      parameterValue: value.parameterValue ? value.parameterValue : '',
      parameterType: value.parameterType ? value.parameterType : value.type
    });
  }

  addParameterToEdit(value): void {
    this.parameter = this.addNewVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.push(this.addParameterControlToEdit(value));
  }

  removeAllParametersFromEdit() {
    this.parameter = this.addNewVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.clear();
  }
  // add parameter to add new variable start

  // add new variable data value to addNewVariableForm start
  addRequestKeys(type, value) {
    console.log(value);
    if (type == 'params') {
      // this.requestParams.push({key: '', value: ''});
      // this.addNewVariableForm.get('requestParams').patchValue(this.requestParams);
      this.requestParams = this.addNewVariableForm.get('requestParams') as UntypedFormArray;
      this.requestParams.push(this.addKeyValuePairs(value));
    }
    if (type == 'headers') {
      // this.requestHeaders.push({key: '', value: ''});
      // this.addNewVariableForm.get('requestHeaders').patchValue(this.requestHeaders);
      this.requestHeaders = this.addNewVariableForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.push(this.addKeyValuePairs(value));
    }

  }

  removeRequestKeys(type, index) {
    if (type == 'params') {

      this.requestParams = this.addNewVariableForm.get('requestParams') as UntypedFormArray;
      this.requestParams.removeAt(index);
    }
    if (type == 'headers') {
      this.requestHeaders = this.addNewVariableForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.removeAt(index);
    }
  }

  addValueKeys(value, keytype) {
    return this.formBuilder.group({
      keyName: new UntypedFormControl(value, [Validators.required]),
      keyType: new UntypedFormControl(keytype, [Validators.required])
    });
  }

  addKeyValuePairs(value) {
    console.log(value);
    return this.formBuilder.group({
      key: [value.key, [Validators.required]],
      value: [value.value, [Validators.required]]
    });
  }

  addItemKeys(value, type): void {
    this.objectKeys = this.addNewVariableForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeysEdit(value, type): void {
    this.objectKeys = this.editVariable.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, type));

  }

  addItemKeystoEdit(value, keytype): void {
    this.objectKeys = this.addNewVariableForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.push(this.addValueKeys(value, keytype));
  }

  removeItemKeys(i) {
    this.objectKeys = this.addNewVariableForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.removeAt(i);
  }

  removeAllKeys() {
    this.objectKeys = this.addNewVariableForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }

  removeAllKeysEdit() {
    this.objectKeys = this.addNewVariableForm.get('objectKeys') as UntypedFormArray;
    this.objectKeys.clear();
  }
  // add new variable data value to addNewVariableForm end

  // add new variable data value to editVariable start
  addValue(value) {
    var objArray = this.addNewVariableForm.controls.objectKeys.value,
      keyObj = {},
      islist = this.addNewVariableForm.controls.isList.value,
      isStructured = this.addNewVariableForm.value.variableType;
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
    this.variableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.variableValue.push(this.addValue(value));
  }

  addItemJson(value): void {
    this.variableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.variableValue.push(value);
  }

  removeItem(i) {
    this.variableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.variableValue.removeAt(i);
  }

  removeAllExisting() {
    this.variableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.variableValue.clear();
  }
  // add new variable data value to editVariable end

  // add new variable data value to addNewVariableForm start

  addNewVariableValue() {
    var objArray = this.addNewVariableForm.controls.objectKeys.value,
      keyObj = {};
    for (let i = 0; i < objArray.length; i++) {
      keyObj[objArray[i].keyName] = objArray[i].keyType == 'boolean' ? false : null;
        keyObj['keyType' + objArray[i].keyName] = objArray[i].keyType
    }
    return this.formBuilder.group(keyObj);
  }
  evaluateInputType(addNewVariableForm, objKeys, controls) {
    if (addNewVariableForm.value.variableType !== 'boolean' && addNewVariableForm.value.variableType !== 'date' && addNewVariableForm.value.variableType !== 'number' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === 'string') {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }

  }
  evaluateType(addNewVariableForm, objKeys, controls, type) {
    if (objKeys.key.includes('keyType')) {
      return false;
    }
    return controls['keyType' + objKeys.key].value == type ? true : false;
  }
  evaluateOtherType(addNewVariableForm, objKeys, controls, type) {
    if (addNewVariableForm.value.variableType === type && !objKeys?.key.includes('keyType')) {
      return true;
    }
    if (addNewVariableForm.value.variableType === 'objectStructured' && !objKeys?.key.includes('keyType')) {
      if (controls['keyType' + objKeys?.key] && controls['keyType' + objKeys?.key].value === type) {
        return true;
      }
      else if (!controls['keyType' + objKeys?.key]) {
        return true;
      }
    }
  }

  addNewVariableValue1() {
    var objArray = this.addNewVariableForm.controls.objectKeys.value,
      keyObj = {};

    keyObj[objArray[objArray.length - 1].keyName] = null

    return this.formBuilder.group(keyObj);
  }

  addNewVariableItem(): void {
    this.newVariableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.newVariableValue.push(this.addNewVariableValue());
  }

  addNewVariableItem1(): void {
    this.newVariableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.newVariableValue.push(this.addNewVariableValue1());
  }

  removeNewVariableItem(i) {
    this.newVariableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.newVariableValue.removeAt(i);
  }

  removeAllNew() {
    this.newVariableValue = this.addNewVariableForm.get('newVariableValue') as UntypedFormArray;
    this.newVariableValue.clear();
  }

  applyKeys() {
    if (this.data.pagecontent === "addVariable") {
      if (this.addNewVariableForm.controls.objectKeys.invalid) {
        this.service.openSnackBar('Please enter object keys first!', 'close');
        return;
      }
      //this.removeAllNew();

      //this.addNewVariableItem1();

      this.removeAllNew();
      this.addNewVariableItem();



    }
    else if (this.data.pagecontent === "editVariable") {
      this.applyKeysToEdit();
    }

  }

  applyKeysToEdit() {
    if (this.addNewVariableForm.controls.objectKeys.invalid) {
      this.service.openSnackBar('Please enter object keys first!', 'close');
      return;
    }
    this.removeAllExisting();
    this.addItem('');
  }
  // add  new variable data value to addNewVariableForm end

  onVariableTypeSelect() {
    this.removeAllKeys();
    this.removeAllNew();
    if (this.addNewVariableForm.value.variableType === 'objectStructured') {
      this.addItemKeys('', 'string');
    }

    else {
      this.addItemKeys('dataValue', this.addNewVariableForm.value.variableType);
      this.addNewVariableItem();
    }
  }

  changeVariableService() {
    if (this.addNewVariableForm.value.variableService === 'restApi') {
      this.requestParams = this.addNewVariableForm.get('requestParams') as UntypedFormArray;
      this.requestParams.push(this.addKeyValuePairs({ key: '', val: '' }));
      console.log('requestParams', this.requestParams);
      this.requestHeaders = this.addNewVariableForm.get('requestHeaders') as UntypedFormArray;
      this.requestHeaders.push(this.addKeyValuePairs({ key: '', val: '' }));
      console.log('requestHeaders', this.requestHeaders);
    }

  }

  changeIsListValue() {
    this.removeAllNew();
    this.addNewVariableItem();
  }

  editVariableFunc() {
    this.disableButton = true;
    // if (this.addNewVariableForm.invalid) {
    //   this.disableButton = false;
    //   return;
    // }
    if (!this.currentPageData) {
      this.disableButton = false;
      this.service.openSnackBar('Please add page first!', 'close');
      return;
    }
    if (!this.selectedVariable) {
      this.disableButton = false;
      this.service.openSnackBar('Please select variable first!', 'close');
      return;
    }
    if (this.addNewVariableForm.value.variableService === 'restApi' || this.addNewVariableForm.value.variableService === 'serviceVariable') {
      if (this.addNewVariableForm.value.variableName && this.data.selectedVariable.variableName && this.data.selectedVariable.functionBody) {
        this.data.selectedVariable.functionBody = this.data.selectedVariable.functionBody.replace('this.' + this.data.selectedVariable.variableName, 'this.' + this.addNewVariableForm.value.variableName)
        this.data.selectedVariable.responseBody = this.data.selectedVariable.responseBody.replace('this.' + this.data.selectedVariable.variableName, 'this.' + this.addNewVariableForm.value.variableName)
      }
    }
    let apireq;
    if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
      && this.addNewVariableForm.value.variableType !== 'objectJson' &&
      this.addNewVariableForm.value.variableType !== 'objectStructured'
      && this.addNewVariableForm.value.isList === true) {
      let str = JSON.stringify(this.addNewVariableForm.value.newVariableValue);
      let replacedStr;
      if (str.includes("keyTypedataValue")) {
        if (this.addNewVariableForm.value.variableType == 'number') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"number\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewVariableForm.value.variableType == 'string') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"string\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewVariableForm.value.variableType == 'date') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"date\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
        else if (this.addNewVariableForm.value.variableType == 'boolean') {
          replacedStr = str.replace(/"dataValue":/g, ``).replace(/,\"keyTypedataValue\":\"boolean\"/g, ``).replace(/{/g, '').replace(/}/g, '')
        }
      }
      else {
        replacedStr = str.replace(/"dataValue":/g, ``).replace(/{/g, '').replace(/}/g, '')
      }
      //let parsedStr=JSON.stringify(JSON.parse(replacedStr));  
      apireq = {
        dataValue: replacedStr,
        isList: this.addNewVariableForm.value.isList,
        objectValue: JSON.stringify(this.addNewVariableForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewVariableForm.value.variableService,
        variableName: this.addNewVariableForm.value.variableName,
        variableType: this.addNewVariableForm.value.variableType,
        variableScope: this.addNewVariableForm.value.variableScope
      };
    }
    else if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
      && this.addNewVariableForm.value.variableType !== 'objectJson') {
      apireq = {
        dataValue: JSON.stringify(this.addNewVariableForm.value.newVariableValue),
        isList: this.addNewVariableForm.value.isList,
        objectValue: JSON.stringify(this.addNewVariableForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewVariableForm.value.variableService,
        variableName: this.addNewVariableForm.value.variableName,
        variableType: this.addNewVariableForm.value.variableType,
        variableScope: this.addNewVariableForm.value.variableScope
      };
    }


    else if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
      && this.addNewVariableForm.value.variableType === "objectJson"
    ) {
      apireq = {
        dataValue: JSON.stringify(this.addNewVariableForm.value.jsonData),
        isList: this.addNewVariableForm.value.isList,
        objectValue: JSON.stringify(this.addNewVariableForm.value.objectKeys),
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewVariableForm.value.variableService,
        variableName: this.addNewVariableForm.value.variableName,
        variableType: this.addNewVariableForm.value.variableType,
        variableScope: this.addNewVariableForm.value.variableScope
      };
    }
    else if (['output', 'viewChild'].includes(this.addNewVariableForm.value.variableService)) {
      apireq = {
        isList: this.addNewVariableForm.value.isList,
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewVariableForm.value.variableService,
        variableName: this.addNewVariableForm.value.variableName,
        variableScope: this.addNewVariableForm.value.variableScope
      };
    }
    else if (this.addNewVariableForm.value.variableService === 'restApi') {
      let data;
      apireq = {
        pageId: this.currentPageData.pid,
        projectId: Number(this.paramData.id),
        targetAction: this.addNewVariableForm.value.variableService,
        variableName: this.addNewVariableForm.value.variableName,
        variableScope: this.addNewVariableForm.value.variableScope,
        apiURL: this.addNewVariableForm.value.apiUrl,
        apiMethod: this.addNewVariableForm.value.requestMethod,
        serviceName: this.addNewVariableForm.value.serviceName,
        methodName: this.addNewVariableForm.value.methodName,
        requestParams: this.addNewVariableForm.value.addExpressionParam ? this.addNewVariableForm.value.expressionParam : JSON.stringify(this.addNewVariableForm.value.requestParams),
        requestHeaders: this.addNewVariableForm.value.addExpressionHeader ? this.addNewVariableForm.value.expressionHeader : JSON.stringify(this.addNewVariableForm.value.requestHeaders),
        requestBody: this.addNewVariableForm.value.addExpressionBody ? this.addNewVariableForm.value.expressionBody : this.addNewVariableForm.value.requestBody,
        functionBody: this.data?.selectedVariable?.functionBody,
        responseBody: this.data?.selectedVariable?.responseBody
      };
      if(this.addNewVariableForm.value.apiUrl){
        const headers = new HttpHeaders({
          "Content-Type": "application/json"
        });
        this.http.get(this.addNewVariableForm.value.apiUrl, {
          headers,
          observe: "response"
        }).subscribe(res=>{
          data=res?.body;
          if(data){
            apireq['dataValue']=JSON.stringify(data);
            apireq['objectValue']=JSON.stringify(Object.keys(data[0]));
          }
          // this.service.putApi(this.endPoints.endPointObj.editVariable + this.selectedVariable.id, apireq, 1)
          this.variableService.updateVariable(apireq,this.selectedVariable.id)
          .subscribe(success => {
            // this.variableService.clearCache(this.currentPageData.pid);
            this.disableButton = false;
            if (success.status === 200) {
              this.changeInDropArray(success.body);
              this.service.openSnackBar('Variable updated successfully!', 'close');
              this.addNewVariableForm.reset();
              this.dialogRef.close();
      
            } else {
              this.service.openSnackBar(success.body.message, 'close');
              this.service.addAnimation('add-new-variable', 'animated shake');
            }
          }, error => {
            this.disableButton = false;
            this.addNewVariableError = this.service.returnError(error);
            this.service.openSnackBar(this.addNewVariableError.msg, 'close');
            this.service.addAnimation('add-new-variable', 'animated shake');
          });
        });
      }
      else{
        // this.service.putApi(this.endPoints.endPointObj.editVariable + this.selectedVariable.id, apireq, 1)
        this.variableService.updateVariable(apireq,this.selectedVariable.id)
        .subscribe(success => {
          // this.variableService.clearCache(this.currentPageData.pid);
          this.disableButton = false;
          if (success.status === 200) {
            this.changeInDropArray(success.body);
            this.service.openSnackBar('Variable updated successfully!', 'close');
            this.addNewVariableForm.reset();
            this.dialogRef.close();
    
          } else {
            this.service.openSnackBar(success.body.message, 'close');
            this.service.addAnimation('add-new-variable', 'animated shake');
          }
        }, error => {
          this.disableButton = false;
          this.addNewVariableError = this.service.returnError(error);
          this.service.openSnackBar(this.addNewVariableError.msg, 'close');
          this.service.addAnimation('add-new-variable', 'animated shake');
        });
      }
    } 
    else if (this.addNewVariableForm.value.variableService === 'serviceVariable') {
      this.addNewVariableForm.get("variableType").setValue('objectJson');
      apireq = this.getRequestDataForSericeVariable()
      if (this.addNewVariableForm.value.jsonDataSet) {
      if (JSON.parse(this.addNewVariableForm.value.jsonDataSet).length > 0) {
        //array
        let keys = Object.keys(JSON.parse(this.addNewVariableForm.value.jsonDataSet)[0]);
        let objArr = [];
        keys.forEach(key => {
          let obj = {};
          obj['keyName'] = key;
          objArr.push(obj);
        });
        apireq["objectValue"] = JSON.stringify(objArr);
      }
      }
      console.log('dataserv', apireq);
    }
    if(this.addNewVariableForm.value.variableService !== 'restApi'){
      // this.service.putApi(this.endPoints.endPointObj.editVariable + this.selectedVariable.id, apireq, 1)
      this.variableService.updateVariable(apireq,this.selectedVariable.id)
      .subscribe(success => {
        // this.variableService.clearCache(this.currentPageData.pid);
        this.disableButton = false;
        if (success.status === 200) {
          this.changeInDropArray(success.body);
          this.service.openSnackBar('Variable updated successfully!', 'close');
          this.addNewVariableForm.reset();
          this.dialogRef.close();
  
        } else {
          this.service.openSnackBar(success.body.message, 'close');
          this.service.addAnimation('add-new-variable', 'animated shake');
        }
      }, error => {
        this.disableButton = false;
        this.addNewVariableError = this.service.returnError(error);
        this.service.openSnackBar(this.addNewVariableError.msg, 'close');
        this.service.addAnimation('add-new-variable', 'animated shake');
      });
    }
  }
private getRequestDataForSericeVariable(){
  return {
    dataValue: JSON.stringify(this.addNewVariableForm.value.jsonDataSet),
    isList: false,
    pageId: this.currentPageData.pid,
    projectId: Number(this.paramData.id),
    targetAction: this.addNewVariableForm.value.variableService,
    variableName: this.addNewVariableForm.value.variableName,
    variableType: this.addNewVariableForm.value.variableType,
    variableScope: this.addNewVariableForm.value.variableScope,
    methodName: this.addNewVariableForm.value.methodData.name,
    parameters: JSON.stringify(this.addNewVariableForm.value.methodParams),
    serviceName: this.addNewVariableForm.value.serviceData.name,
    apiMethod: this.addNewVariableForm.value.methodData.apiMethod,
    apiURL: this.addNewVariableForm.value.methodData.apiURL,
    requestBody: this.addNewVariableForm.value.methodData.requestBody,
    requestHeaders: this.addNewVariableForm.value.methodData.requestHeaders,
    requestParams: JSON.stringify(this.addNewVariableForm.value.parameter),

  };
}

  changeInDropArray(variableData) {
    this.service.draggedArray.next(JSON.parse(JSON.stringify(this.currentControlData)));
  }

  @ViewChild('create-variable', { static: true }) public childModal: any;
  closeVariableModal() {
    this.childModal.hide();
  }

  getServiceListApi(variableValue) {
    this.service.getApi(this.endPoints.endPointObj.getServiceFileList + `?dirPath=${this.service.projectData.directoryPath}`, 1).subscribe(success => {
      if (success.status === 200) {
        this.serviceFileList = success.body.data;
        this.service.openSnackBar(' service found!', 'close');

        if (variableValue) {
          var serviceObj = variableValue.targetAction == 'serviceVariable' ? variableValue.serviceName : null;
          const path = serviceObj.replace(/[\\]/g, '/');
          const pathParts = path.split('/');
          const name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
          this.addNewVariableForm.patchValue({
            serviceName: name
          });
          this.getMethodNameApi(this.addNewVariableForm, variableValue, this.serviceFileList);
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
    if (this.addNewVariableForm.value.serviceName) {
      this.getMethodNameApi(this.addNewVariableForm, null, []);
    }
  }


  getMethodNameApi(formName, variableValue, serviceFileList) {
    var serviceFile = serviceFileList.findIndex(item => {
      const path = item.name.replace(/[\\]/g, '/');
      const pathParts = path.split('/');
      const name = pathParts.length > 0 ? pathParts[pathParts.length - 1] : '';
      return (name === formName.value.serviceName);
    })
    this.service.getApi(this.endPoints.endPointObj.getMethodList + `?serviceFileDirectoryPath=${serviceFileList[serviceFile].path}`, 1).subscribe(success => {
      if (success.status === 200) {
        this.methodList = success.body.data;
        if (variableValue) {
          var methodObj = variableValue.targetAction == 'serviceVariable' ? variableValue.method : null;
          this.addNewVariableForm.patchValue({
            methodName: methodObj.name
          });
          this.removeAllParametersFromEdit();
          var parameterValueArray = JSON.parse(variableValue.parameters);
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

  async selectVariable(variable) {
    this.selectedVariable = variable;
    if (variable.targetAction === 'serviceVariable') {
      await this.getServiceListApi(variable);
    }
    this.editVariable.patchValue({
      variableService: variable.targetAction,
      variableName: variable.variableName,
      variableType: variable.variableType,
      isList: variable.isList === 'true' ? true : false,
      variableScope: 'view',
      apiUrl: variable.apiURL,
      requestMethod: variable.apiMethod
    });
    this.removeAllExisting();
    this.removeAllKeysEdit();
    if (variable.objectValue) {
      const objValue = JSON.parse(variable.objectValue)
      objValue.forEach(ele => {
        this.addItemKeystoEdit(ele.keyName, ele.keyType ? ele.keyType : variable.variableType);
      })
      if (variable.dataValue) {
        const variableValue = JSON.parse(variable.dataValue);
        variableValue.forEach(item => {
          this.addItem(item);
        });
      }
    }
  }
  getExistingProps(data) {
    if (data.pagecontent === 'editVariable' && data.selectedVariable.targetAction === "serviceVariable" ) { 
      this.addNewVariableForm.controls['serviceData'].setValue(data['selectedVariable'].serviceName);
      this.addNewVariableForm.controls['methodData'].setValue(data['selectedVariable'].methodName);
    }
  }
  addNewVariableFunc() {
    console.log('current page data new variable', this.addNewVariableForm.value);
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        console.log('current page data', success);
        this.currentPageData = success.pageData;
        if (this.currentPageData) {

          this.disableButton = true;
          // if (this.addNewVariableForm.invalid) {
          //   this.disableButton = false;
          //   return;
          // }
          if (!this.currentPageData) {
            this.disableButton = false;
            this.service.openSnackBar('Please add page first!', 'close');
            return;
          }
          if (this.addNewVariableForm.value.variableType !== 'objectStructured') {
            this.addNewVariableForm.value?.newVariableValue?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
            this.addNewVariableForm.value.objectKeys?.forEach(element => {
              let keys = Object.keys(element);
              keys.forEach(key => {
                if (key.includes('keyType')) {
                  delete element[key];
                }
              })
            });
          }
          let apireq;
          if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
            && this.addNewVariableForm.value.variableType !== 'objectJson' &&
            this.addNewVariableForm.value.variableType !== 'objectStructured'
            && this.addNewVariableForm.value.isList === true) {
            let str = JSON.stringify(this.addNewVariableForm.value.newVariableValue);
            let replacedStr = str.replace(/"dataValue":/g, ``).replace(/{/g, '').replace(/}/g, '')
            apireq = {
              dataValue: replacedStr,
              isList: this.addNewVariableForm.value.isList,
              objectValue: JSON.stringify(this.addNewVariableForm.value.objectKeys),
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableType: this.addNewVariableForm.value.variableType,
              variableScope: this.addNewVariableForm.value.variableScope
            };
          }
          else if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
            && this.addNewVariableForm.value.variableType !== 'objectJson') {
            apireq = {
              dataValue: JSON.stringify(this.addNewVariableForm.value.newVariableValue),
              isList: this.addNewVariableForm.value.isList,
              objectValue: JSON.stringify(this.addNewVariableForm.value.objectKeys),
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableType: this.addNewVariableForm.value.variableType,
              variableScope: this.addNewVariableForm.value.variableScope
            };
          }

          else if (['model', 'input'].includes(this.addNewVariableForm.value.variableService)
            && this.addNewVariableForm.value.variableType === 'objectJson') {
            let objValue;
            let isList = false;
            if (JSON.parse(this.addNewVariableForm.value.jsonData).length > 0) {
              //array
              let keys = Object.keys(JSON.parse(this.addNewVariableForm.value.jsonData)[0]);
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
              let keys = Object.keys(JSON.parse(this.addNewVariableForm.value.jsonData));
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
              dataValue: JSON.stringify(this.addNewVariableForm.value.jsonData),
              isList: isList,
              objectValue: objValue,
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableType: this.addNewVariableForm.value.variableType,
              variableScope: this.addNewVariableForm.value.variableScope
            };
          } else if (['output', 'viewChild'].includes(this.addNewVariableForm.value.variableService)) {
            apireq = {
              isList: this.addNewVariableForm.value.isList,
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableScope: this.addNewVariableForm.value.variableScope
            };
          } else if (this.addNewVariableForm.value.variableService === 'restApi') {
            let data;
            apireq = {
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableScope: this.addNewVariableForm.value.variableScope,
              apiURL: this.addNewVariableForm.value.apiUrl,
              apiMethod: this.addNewVariableForm.value.requestMethod,
              serviceName: this.addNewVariableForm.value.serviceName,
              methodName: this.addNewVariableForm.value.methodName,
              requestParams: this.addNewVariableForm.value.addExpressionParam ? this.addNewVariableForm.value.expressionParam : JSON.stringify(this.addNewVariableForm.value.requestParams),
              requestHeaders: this.addNewVariableForm.value.addExpressionHeader ? this.addNewVariableForm.value.expressionHeader : JSON.stringify(this.addNewVariableForm.value.requestHeaders),
              requestBody: this.addNewVariableForm.value.addExpressionBody ? this.addNewVariableForm.value.expressionBody : this.addNewVariableForm.value.requestBody,
              functionBody: '',
              responseBody: `.subscribe(response => {\n
                  this.${this.addNewVariableForm.value.variableName}=response;
                  console.log(response);
                });\n `

            };
            if(this.addNewVariableForm.value.apiUrl){
              const headers = new HttpHeaders({
                "Content-Type": "application/json"
              });
              this.http.get(this.addNewVariableForm.value.apiUrl, {
                headers,
                observe: "response"
              }).subscribe(res=>{
                data=res?.body;
                if(data){
                  apireq['dataValue']=JSON.stringify(data);
                  apireq['objectValue']=JSON.stringify(Object.keys(data[0]));
                }
                //this.service.postApi(this.endPoints.endPointObj.addVariable, apireq, 1)
                this.variableService.createVariable(apireq)
                .subscribe(success => {
                  // this.variableService.clearCache(this.currentPageData.pid);
                  this.disableButton = false;
                  if (success.status === 200) {
                    this.addNewVariableForm.reset();
                    this.dialogRef.close();
                    this.createVariableFunc();
                  } else {
                    this.service.openSnackBar(success.body.message, 'close');
                    this.service.addAnimation('add-new-variable', 'animated shake');
                  }
                }, error => {
                  this.disableButton = false;
                  this.addNewVariableError = this.service.returnError(error);
                  this.service.openSnackBar(this.addNewVariableError.msg, 'close');
                  this.service.addAnimation('add-new-variable', 'animated shake');
                });
              });
            }
            else{
              this.service.postApi(this.endPoints.endPointObj.addVariable, apireq, 1)
              this.variableService.createVariable(apireq)
              .subscribe(success => {
                // this.variableService.clearCache(this.currentPageData.pid);
                this.disableButton = false;
                if (success.status === 200) {
                  this.addNewVariableForm.reset();
                  this.dialogRef.close();
                  this.createVariableFunc();
                } else {
                  this.service.openSnackBar(success.body.message, 'close');
                  this.service.addAnimation('add-new-variable', 'animated shake');
                }
              }, error => {
                this.disableButton = false;
                this.addNewVariableError = this.service.returnError(error);
                this.service.openSnackBar(this.addNewVariableError.msg, 'close');
                this.service.addAnimation('add-new-variable', 'animated shake');
              });
            }
          } else if (this.addNewVariableForm.value.variableService === 'serviceVariable') {
            let objValue;
            let isList = false;

            if (this.addNewVariableForm.value.jsonDataSet && this.addNewVariableForm.value.jsonData > 0) {
              if (this.addNewVariableForm.value.jsonDataSet.length > 0 && JSON.parse(this.addNewVariableForm.value.jsonDataSet).length > 0) {
                //array
                let keys = Object.keys(JSON.parse(this.addNewVariableForm.value.jsonDataSet)[0]);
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
                let keys = Object.keys(JSON.parse(this.addNewVariableForm.value.jsonData));
                let objArr = [];
                keys.forEach(key => {
                  let obj = {};
                  obj['keyName'] = key;
                  objArr.push(obj);
                });
                objValue = JSON.stringify(objArr);
                isList = false;
              }
              this.addNewVariableForm.get("variableType").setValue('objectJson');
            }
            apireq = {
              dataValue: JSON.stringify(this.addNewVariableForm.value.jsonDataSet),
              //functionType: objValue,
              isList: isList,
              objectValue: objValue,
              pageId: this.currentPageData.pid,
              projectId: Number(this.paramData.id),
              targetAction: this.addNewVariableForm.value.variableService,
              variableName: this.addNewVariableForm.value.variableName,
              variableType: this.addNewVariableForm.value.variableType,
              variableScope: this.addNewVariableForm.value.variableScope,
              methodName: this.addNewVariableForm.value.methodData.name ,
              serviceName: this.addNewVariableForm.value.serviceData.name,
              apiMethod: this.addNewVariableForm.value.methodData.apiMethod,
              apiURL: this.addNewVariableForm.value.methodData.apiURL,
              requestBody: this.addNewVariableForm.value.methodData.requestBody,
              parameters: JSON.stringify(this.addNewVariableForm.value.parameter),
              requestHeaders: this.addNewVariableForm.value.methodData.requestHeaders,
              requestParams: JSON.stringify(this.addNewVariableForm.value.parameter),
            };
            console.log('dataserv', apireq);
          }
          if (apireq && this.addNewVariableForm.value.variableService !== 'restApi') {

            // this.service.postApi(this.endPoints.endPointObj.addVariable, apireq, 1)
            this.variableService.createVariable(apireq)
            .subscribe(success => {
              // this.variableService.clearCache(this.currentPageData.pid);
              this.disableButton = false;
              if (success.status === 200) {
                this.addNewVariableForm.reset();
                this.dialogRef.close();
                this.createVariableFunc();
              } else {
                this.service.openSnackBar(success.body.message, 'close');
                this.service.addAnimation('add-new-variable', 'animated shake');
              }
            }, error => {
              this.disableButton = false;
              this.addNewVariableError = this.service.returnError(error);
              this.service.openSnackBar(this.addNewVariableError.msg, 'close');
              this.service.addAnimation('add-new-variable', 'animated shake');
            });
          }
        }
      });
  }

}