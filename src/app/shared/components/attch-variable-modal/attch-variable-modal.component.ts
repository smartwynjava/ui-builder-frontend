import { Component, OnInit, OnDestroy, Inject, Output, EventEmitter } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { NestedTreeControl } from '@angular/cdk/tree';
import { FieldConfig, VariableNode } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, Validators } from '@angular/forms';
import { EndPoints } from 'src/app/provider/endPoints';
import { HeadingEnum } from 'src/app/provider/data/headings/headings';import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { TableUtilService } from 'src/app/angularMaterial/extTable/column-definition-panel/services/table-util.service';
import { AttachVariableService } from 'src/app/provider/attach-variable/attach-variable.service';
import { AttchVariableModalService } from './attch-variable-modal.service';
import { SharedVariableService } from 'src/app/provider/shared-variable.service';

declare var $: any;
export class Mention {
  items: any;
  triggerChar: string;
}
export class MentionConfig {
  mentions: Mention[] = [];
}
export class ModalData {
  valueOrCheck?: string;
  property?: any;
  changeableKey?: string;
  type?:any;
  index?:any;
}
@Component({
  selector: 'app-attch-variable-modal',
  templateUrl: './attch-variable-modal.component.html',
  styleUrls: ['./attch-variable-modal.component.scss']
})
export class AttchVariableModalComponent implements OnInit, OnDestroy {

  treeControl = new NestedTreeControl<VariableNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<VariableNode>();
  destryed$: ReplaySubject<boolean> = new ReplaySubject(1);
  draggedArray: any = [];
  selectedField: any = null;
  variableData: any = [];
  variableForm: UntypedFormGroup;
  pipesForm: UntypedFormGroup;
  currentElement: any;
  currentPageInfo: any;
  dataSourceData: any = false;
  selectNodeError = { error: false, msg: "" };
  currentSelectedNodeValue: any;
  disableButton = false;
  selectedVariableExp: any;
  selectedVariable: any;
  piped = false;
  pipes: any;
  addFlag: boolean;
  removeFlag = false;
  @Output() attachVariable = new EventEmitter();
  @Output() externalVariableAttached = new EventEmitter();
  getVariable(id: any) {

  }
  get getVariableFromForm() {
    const id = this.variableForm.get('variable').value;
    this.variableService.getVariablesByPageId(this.currentPageInfo.pageData.pid).subscribe(success => {
      this.variableData = success;
      for (let i = 0; i < this.variableData.length; i++) {
        if (id === this.variableData[i].id) {
          return this.variableData[i];
        }
      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });

    return null;
  }

  constructor(
    public dialogRef: MatDialogRef<AttchVariableModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData,
    public service: ServiceService,
    private endPoints: EndPoints,
    private fb: UntypedFormBuilder,
    private objectUtilService: ObjectUtilService,
    private variableService: VariableService,
    private tableUtils: TableUtilService,
    private attachVariableUtil: AttachVariableService,
    private attchVariable: AttchVariableModalService,
    public sharedVariable: SharedVariableService
  ) {
    this.service.selectedFieldSubject.pipe(takeUntil(this.destryed$)).subscribe(selectedField => {
      this.selectedField = this.service.selectedField;
    });

    this.variableForm = this.fb.group({
      option: 'exVariable',
      variable: '',
      expressionOrVariable: 'variable',
      expressionValue: ''
    });

    this.pipesForm = this.fb.group({
      pipeORnot: false,
      pipes: this.fb.array([])
    });

    this.service.currentPageDataForNotes.pipe(takeUntil(this.destryed$)).subscribe(success => {
      this.currentPageInfo = success;
    });

    this.service.currentDraggedArray.pipe(takeUntil(this.destryed$)).subscribe(success => {
      this.draggedArray = success;
    });

    if (this.data.property.readonly) {
      if (['inputValue', 'value', 'dateValue'].includes(this.data?.property?.name)) {
        this.variableForm.get('variable').setValue(this.selectedField?.variable?.variableData?.id);

        const expOrVar = this.selectedField.variable.variableType === "exVariable" ? 'variable' : 'expression';
        this.variableForm.get('expressionOrVariable').setValue(expOrVar);
      }
      else {
        this.variableForm.get('variable').setValue(this.data?.property?.variable?.variableData?.id);

        const expOrVar = this.data.property.variable.variableType === "exVariable" ? 'variable' : 'expression';
        this.variableForm.get('expressionOrVariable').setValue(expOrVar);
      }

      if (this.variableForm.value.expressionOrVariable === "expression") {
        this.variableForm.get('expressionValue').setValue(this.data.property.variable.variableData);
      }
      else {
        this.selectVariable();
        if (['inputValue', 'value', 'dateValue'].includes(this.data?.property?.name)) {
          if (this.selectedField.variable.pipes.length !== 0) {
            this.pipesForm.get('pipeORnot').setValue(true);
            this.piped = true;
            this.selectedField.variable.pipes.forEach(element => {
              this.pipes = this.pipesForm.get('pipes') as UntypedFormArray;
              this.pipes.push(this.addValuePipes(element.pipeName));
            });
          }
        } else {
          if (this.data.property.variable.pipes && this.data.property.variable.pipes.length !== 0) {
            this.pipesForm.get('pipeORnot').setValue(true);
            this.piped = true;
            this.data.property.variable.pipes.forEach(element => {
              this.pipes = this.pipesForm.get('pipes') as UntypedFormArray;
              this.pipes.push(this.addValuePipes(element.pipeName));
            });
          }
        }
      }
    }
  }
  extractVariableValue(value:string){
    //remove brackets
    let remvBrackets= value.replace(/{{/g,'').replace(/}}/g,'');
    const objOrList = this.objectUtilService.objectOrList(remvBrackets);
    return objOrList;
  }

  hasChild = (_: number, node: VariableNode) => node && !!node.children && node.children.length > 0;

  ngOnInit() {
    this.service.selectedFieldSubject.pipe(takeUntil(this.destryed$)).subscribe(selectedField => {
      this.selectedField = this.service.selectedField;
    });

    this.variableService.getVariablesByPageId(this.currentPageInfo.pageData.pid).subscribe(success => {
      
      this.variableData = success;
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }

  addValuePipes(value) {
    return this.fb.group({
      pipeName: [value, [Validators.required]],
    });
  }

  addPipes(value): void {
    this.pipes = this.pipesForm.get('pipes') as UntypedFormArray;
    this.pipes.push(this.addValuePipes(value));
  }

  removePipes(index): void {
    this.pipes = this.pipesForm.get('pipes') as UntypedFormArray;
    this.pipes.removeAt(index);
  }

  selectVariable() {
    this.currentSelectedNodeValue = null;
    const id = this.variableForm.get('variable').value;
    this.variableService.getVariablesByPageId(this.currentPageInfo.pageData.pid).subscribe(async success => {
      this.variableData = success;
      for (let i = 0; i < this.variableData.length; i++) {
        if (id === this.variableData[i].id) {
          this.selectedVariable = this.variableData[i];
          break;
        }
      }
      if (this.selectedVariable) {
        
        const selectedVariableData = this.selectedVariable;
        let dataValue;
        if (selectedVariableData.targetAction === "restApi" && selectedVariableData.dataValue) {
          dataValue = JSON.parse(selectedVariableData.dataValue);
        }
        else if (selectedVariableData.targetAction !== "serviceVariable" && selectedVariableData.targetAction !== "restApi") {
          dataValue = JSON.parse(selectedVariableData.dataValue);
        }
        else if (selectedVariableData.targetAction === "serviceVariable") {
          dataValue = JSON.parse(selectedVariableData.dataValue);
        }
  
        this.currentElement = {
          name: selectedVariableData.variableName,
          children: []
        };
        
        if (selectedVariableData.targetAction === "restApi" && selectedVariableData.dataValue) {
          this.currentElement.valueType = 'restApi',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
          this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
        }
        else if (selectedVariableData.targetAction === `restApi`) {
          this.currentElement.valueType = 'restApi',
            this.currentElement.value = 'restApi',
            this.currentElement.children = [];
        }
        else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList == "false") {
          this.currentElement.valueType = 'objectJson',
            this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
          this.currentElement.children = this.getObjChild(JSON.parse(dataValue), selectedVariableData, false);
        }
        else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList == "true") {
          const dataVal = selectedVariableData.dataValue;

          try {
            const parsedValue = JSON.parse(JSON.parse(dataVal));

            if (Array.isArray(parsedValue) && parsedValue.every(item => typeof item === 'string')) {
              selectedVariableData.objectValue = "[{\"keyName\":\"dataValue\"}]";
              this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
              this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
              this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData, true);
              //selectedVariableData.variableType = 'string';
            } else {
              this.currentElement.valueType = 'objectJsonList',
                this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
              this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData, false);
            }
          } catch (error) {
            console.error("Error parsing JSON:", error);
          }
        }
        else if (selectedVariableData.targetAction === 'serviceVariable' && selectedVariableData.dataValue !== '[]' && selectedVariableData.dataValue !== 'null' ) {
          this.currentElement.valueType = 'objectJson',
            this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
          this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData, false);
        }
        else if (selectedVariableData.targetAction === 'serviceVariable') {
          if (selectedVariableData.apiMethod === 'get') {
              const res = await this.attchVariable.getFunction(selectedVariableData).toPromise();
              this.currentElement.valueType = 'serviceVariable',
              this.currentElement.value = res.body;
              this.currentElement.children = this.getChildNode(res.body, selectedVariableData, false);
          }
          else if (selectedVariableData.apiMethod === 'put') {
            const res = await this.attchVariable.updateFunction(selectedVariableData).toPromise();
            this.currentElement.value = res.body;
            this.currentElement.children = this.getChildNode(res.body, selectedVariableData, false);
          }
          else if (selectedVariableData.apiMethod === 'post') {
            const res = await this.attchVariable.createFunction(selectedVariableData).toPromise();
            this.currentElement.valueType = 'serviceVariable',
            this.currentElement.value = res.body;
            this.currentElement.children = this.getChildNode(res.body, selectedVariableData, false);
            }
            else if (selectedVariableData.apiMethod === 'delete') {
              const res = await this.attchVariable.deleteFunction(selectedVariableData).toPromise();
              this.currentElement.value = res.body,
              this.currentElement.children = [];
            }
        }
        else if (selectedVariableData.variableType === 'objectStructured' && selectedVariableData.isList == 'true') {
          this.currentElement.valueType = 'objectList',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
          this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
        }
        else if (selectedVariableData.functionType === 'objectStructured') {
          this.currentElement.valueType = 'objectList',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
          this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
        }
        else if (selectedVariableData.variableType === 'number' && selectedVariableData.isList == 'true') {
          this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
          this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, true, true);
        }
        else if (selectedVariableData.variableType !== 'number' && selectedVariableData.isList == 'true') {
          this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
          this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, true);
        }
        else if (selectedVariableData.variableType === 'objectStructured' || selectedVariableData.functionType === 'objectStructured') {
          this.currentElement.valueType = 'object',
            this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0];
          this.currentElement.children = this.getObjChild(dataValue[0], selectedVariableData, false);
        }
        else if (selectedVariableData.variableType === 'string') {
          this.currentElement.valueType = 'string';
          this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
        }
        else if (selectedVariableData.functionType === 'string') {
          this.currentElement.valueType = 'string';
          this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
        }
        else if (selectedVariableData.variableType === 'number' || selectedVariableData.functionType === 'number') {
          this.currentElement.valueType = 'number';
          this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
        }
        else if (selectedVariableData.variableType === 'boolean' || selectedVariableData.functionType === 'boolean') {
          this.currentElement.valueType = 'boolean';
          this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
        } else if (selectedVariableData.variableType === 'date' || selectedVariableData.functionType === 'date') {
          this.currentElement.valueType = 'date';
          this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
        }
        
        const treeArray = [];
        treeArray.push(this.currentElement);
        this.dataSource.data = treeArray;
        this.dataSourceData = true;
        if (this.data.property.readonly && selectedVariableData && ((this.data.property.value && this.data.property.value.length!==0) && this.data.property.value!==null)) {
          // this.currentSelectedNodeValue=this.currentElement;
         // let optionAttrs=["options","separatorKeyCodes","allOptions","filteredOptions","columns","pageSizeOptions","dataSource",,"columnArray","columnArrayHeader","columnArrayFooter","fakeField","input2Listofstring"];
  
          // if(optionAttrs.includes(this.data.property.changeableKey)){
          if(this.data.property.readonly && this.data.property.list==='list'){
            this.currentSelectedNodeValue=this.currentElement;
          }
          else{
            this.treeControl.expand(this.currentElement);
              let val = this.extractVariableValue(this.data.property.value);
              this.treeControl.expand(
                this.currentElement.children[val.index]
              );
              
          if (selectedVariableData.isList==="true" && (selectedVariableData.variableType === 'string' || selectedVariableData.variableType === 'number' || selectedVariableData.variableType === 'boolean' || selectedVariableData.variableType === 'date')) {
              this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[0];
            }
           else if (selectedVariableData.variableType === 'string' || selectedVariableData.variableType === 'number' || selectedVariableData.variableType === 'boolean' || selectedVariableData.variableType === 'date') {
            this.currentSelectedNodeValue =  this.currentElement;
                // this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[0];
  
          }
          else if (selectedVariableData.variableType === 'objectStructured' || selectedVariableData.variableType === 'objectJson') {
            // if(selectedVariableData.isList==="true"){
              if(val.index===''){
                this.currentSelectedNodeValue =  this.currentElement
              }
              else {
                if(this.currentElement.children[val.index].valueType==='object' && val.key){
                  this.currentSelectedNodeValue =  this.currentElement.children[val.index].children.find(child=>child.name===val.key);
                }
                else if(this.currentElement.children[val.index].valueType==='object' && !val.key){
                  this.currentSelectedNodeValue =  this.currentElement.children[val.index];
                }
                else{
                  for(let i = 0 ; i < this.currentElement.children[val.index].children.length ; i++){
                    let element = this.currentElement.children[val.index].children[i];
                    if(element.name===val.key){
                      this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[i];              
                    }
                  }
                }
            }
            // }
            // else{
            //   console.log("herer");
            // }
          }
          }
        }
      }
      }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });

  }
  getCurrentElement(selectedVariableData, dataValue) {
    if (selectedVariableData.targetAction === "restApi" && selectedVariableData.dataValue) {
      this.currentElement.valueType = 'restApi',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
      this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
    }
    else if (selectedVariableData.targetAction === `restApi`) {
      this.currentElement.valueType = 'restApi',
        this.currentElement.value = 'restApi',
        this.currentElement.children = [];
    }
    else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList == "false") {
      this.currentElement.valueType = 'objectJson',
        this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
      this.currentElement.children = this.getObjChild(JSON.parse(dataValue), selectedVariableData, false);
    }
    else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList == "true") {
      this.currentElement.valueType = 'objectJsonList',
        this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
      this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData, false);
    }
    else if (selectedVariableData.functionType === 'objectJson') {
      this.currentElement.valueType = 'objectJson',
        this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
      this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData, false);
    }
    else if (selectedVariableData.variableType === 'objectStructured' && selectedVariableData.isList == 'true') {
      this.currentElement.valueType = 'objectList',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
      this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
    }
    else if (selectedVariableData.functionType === 'objectStructured') {
      this.currentElement.valueType = 'objectList',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
      this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, false);
    }
    else if (selectedVariableData.variableType === 'number' && selectedVariableData.isList == 'true') {
      this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
      this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, true, true);
    }
    else if (selectedVariableData.variableType !== 'number' && selectedVariableData.isList == 'true') {
      this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
      this.currentElement.children = this.getChildNode(dataValue, selectedVariableData, true);
    }
    else if (selectedVariableData.variableType === 'objectStructured' || selectedVariableData.functionType === 'objectStructured') {
      this.currentElement.valueType = 'object',
        this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0];
      this.currentElement.children = this.getObjChild(dataValue[0], selectedVariableData, false);
    }
    else if (selectedVariableData.variableType === 'string') {
      this.currentElement.valueType = 'string';
      this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    }
    else if (selectedVariableData.functionType === 'string') {
      this.currentElement.valueType = 'string';
      this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
    }
    else if (selectedVariableData.variableType === 'number' || selectedVariableData.functionType === 'number') {
      this.currentElement.valueType = 'number';
      this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    }
    else if (selectedVariableData.variableType === 'boolean' || selectedVariableData.functionType === 'boolean') {
      this.currentElement.valueType = 'boolean';
      this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    } else if (selectedVariableData.variableType === 'date' || selectedVariableData.functionType === 'date') {
      this.currentElement.valueType = 'date';
      this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    }

  }
  getChildNode(dataValue, selectedVariableData,list,number?) {
    const child = [];
    for (let i = 0; i < dataValue.length; i++) {
      if(number){
        child.push({
          name: ('index' + i),
          value: dataValue[i],
          valueType: list?undefined:typeof (dataValue[i]),
          children: this.getObjChild(dataValue[i], selectedVariableData,list,true)
        });
      }
      else{
        child.push({
          name: ('index' + i),
          value: dataValue[i],
          valueType: list?undefined:typeof (dataValue[i]),
          children: selectedVariableData.targetAction==='restApi'?this.getObjChildRest(dataValue[i],selectedVariableData,number):this.getObjChild(dataValue[i], selectedVariableData,list)
        });
      }
      
    }
    return child;
  }
  getObjChild(dataValue, selectedVariableData,list,number?) {
    const objChild = [];
    let keyArray;
    if (selectedVariableData.targetAction === 'serviceVariable') {
      const keys = Object.keys(dataValue);
      selectedVariableData['objectValue'] = keys.map(key => ({ keyName: key }));
      keyArray = selectedVariableData.objectValue;
    }
    else {
       keyArray = JSON.parse(selectedVariableData.objectValue);
    }
  
    for (let i = 0; i < keyArray.length; i++) {
      objChild.push(
        {
          name: list?dataValue:keyArray[i].keyName,
          valueType: number?"number":typeof (list?dataValue:dataValue[keyArray[i].keyName]),
          value: list?dataValue:dataValue[keyArray[i].keyName]
        }
      );
    }
    return objChild;
  }
  getObjChildRest(dataValue, selectedVariableData,number?) {
    const objChild = [];
    const keyArray = JSON.parse(selectedVariableData.objectValue);
    for (let i = 0; i < keyArray.length; i++) {
      objChild.push(
        {
          name: keyArray[i],
          valueType: number?"number":typeof (dataValue[keyArray[i]]),
          value: dataValue[keyArray[i]]
        }
      );
    }
    return objChild;
  }
  actionFunction() {
    if (this.variableForm.value.expressionOrVariable !== "expression") {
      if (this.selectNodeError.error) {
        return;
      }
      if (!this.currentSelectedNodeValue) {
        this.service.openSnackBar('Please select a node first!', 'close');
        return;
      }
    }

    this.disableButton = true;
    this.draggedArray = this.manageData(this.draggedArray,this.selectedField);
    if(!["AgGridColumns","externalProp"].includes(this.data.type)){
      this.service.draggedArray.next(this.draggedArray);
    }
    this.disableButton = false;
    this.closeModal();
  }
  
  findValueProperty() {
    if (this.variableForm.value.expressionOrVariable === "expression") {
      return this.variableForm.value.expressionValue;
    } 
    else if(this.selectedVariable.variableType === "objectStructured" || this.selectedVariable.variableType === "objectJson"){
      if (this.selectedVariable.isList === "false" && this.currentSelectedNodeValue.valueType!="objectJson") {
        let index;
        index = this.currentElement.children.findIndex(element => element.value.dataValue === this.currentSelectedNodeValue.value);
        if(index<0){
          index=this.currentElement.children.findIndex(element => element.value=== this.currentSelectedNodeValue.value);
        }
        //object simple
        if(this.currentSelectedNodeValue.valueType=="object"){
          return '{{' + this.selectedVariable.variableName + '}}';
        }
        else if(this.currentSelectedNodeValue.valueType=="objectJson"){
          return '{{' + this.selectedVariable.variableName + '}}';
        }
        else{
          if(this.currentSelectedNodeValue.name){
            return '{{' + this.selectedVariable.variableName + `['` + this.currentSelectedNodeValue.name + `']` + '}}';
          }
          else{ 
            return '{{' + this.selectedVariable.variableName + '[' + index + ']' + '}}';
          }
        }
      }
      else if(this.selectedVariable.isList === "true") {
        if(this.currentSelectedNodeValue.valueType=="object"){
          let index;
          index = this.currentElement.children.findIndex(element => element.value.dataValue === this.currentSelectedNodeValue.value);
          if(index<0){
            index=this.currentElement.children.findIndex(element => element.value=== this.currentSelectedNodeValue.value);
          }
          return '{{' + this.selectedVariable.variableName + '[' + index + ']' + '}}';
        }
        if(this.currentSelectedNodeValue.valueType=="objectList"){
          return '{{' + this.selectedVariable.variableName + '}}';
        }
        else if(this.currentSelectedNodeValue.valueType=="objectJsonList"){
          return '{{' + this.selectedVariable.variableName + '}}';
        }
        else{
          let index=0;
          for (let i =0; i< this.currentElement.children.length; i++){
            let element = this.currentElement.children[i];
            if(element.children.find(child=>child===this.currentSelectedNodeValue)){
              index=i;
            }
          }
          return '{{' + this.selectedVariable.variableName + `[${index}]['${this.currentSelectedNodeValue.name}']}}`;

        }
      }

    }

    // else if (this.selectedVariable.variableType === "objectStructured" || this.selectedVariable.variableType === 'objectJson' ) {
    //   if (this.selectedVariable.isList === "false") {
    //     return '{{' + this.selectedVariable.variableName + `['${this.currentSelectedNodeValue.name}']}}`;
    //   } 
    //   else if (this.selectedVariable.isList === "true") {
    //     //const index = this.currentElement.children.findIndex(element => element.children[0] === this.currentSelectedNodeValue);
    //     let index=0;
    //     for (let i =0; i< this.currentElement.children.length; i++){
    //       let element = this.currentElement.children[i];
    //       if(element.children.find(child=>child===this.currentSelectedNodeValue)){
    //         index=i;
    //       }
    //     }
    //     // let optionAttrs=["matOptGroup","options","separatorKeyCodes","allOptions","filteredOptions","columns","dataSource","pageSizeOptions","columnArray","columnArrayHeader","columnArrayFooter"];

    //     if (this.data.property.list) {
    //       return '{{' + this.selectedVariable.variableName + '}}';
    //     } else {
    //       return '{{' + this.selectedVariable.variableName + `[${index}]['${this.currentSelectedNodeValue.name}']}}`;
    //     }
    //   }
    // } 
    else if (this.selectedVariable.isList === "true") {
      let index;
      index = this.currentElement?.children?.findIndex(element => element?.value?.dataValue === this.currentSelectedNodeValue.value);
      if(index<0){
        index=this.currentElement?.children?.findIndex(element => element.value=== this.currentSelectedNodeValue.value);      }
      let optionAttrs=["options","separatorKeyCodes","allOptions","filteredOptions","columns","dataSource","columnArray","columnArrayHeader","columnArrayFooter","fakeField","pageSizeOptions","input2Listofstring"];
      if (this.listTypes.includes(this.data.property.list)) {
        return '{{' + this.selectedVariable.variableName + '}}';
      }
      else {
        return '{{' + this.selectedVariable.variableName + '[' + index + ']' + '}}';
      }
    }
    return '{{' + this.selectedVariable.variableName + '}}';
  }
  setData(object){
    if (this.variableForm.value.option === 'exVariable') {
      if (this.pipesForm.value.pipeORnot) {
        object['variable'] = {
          variableType: 'exVariable',
          variableData: this.selectedVariable,
          pipes: this.pipesForm.value.pipes
        };
      } else {
        object['variable'] = {
          variableType: 'exVariable',
          variableData: this.selectedVariable,
          pipes: []
        };
      }

    }
    if (this.variableForm.value.expressionOrVariable === "expression") {
      object['variable'] = {
        variableType: 'expression',
        variableData: this.variableForm.value.expressionValue
      }

    }
    if (this.pipesForm.value.pipeORnot) {
      let pipedStr = this.findValueProperty()
      const pipes = this.pipesForm.value.pipes;
      pipes.forEach(pipe => {
        pipedStr += '|' + pipe.pipeName;
      });
      object.value = pipedStr;
    }
    else {
      object.value = this.findValueProperty();
    }
    object.readonly = true;
   return object;
  }
  manageDataAgGrid1(array){
    let columnProperty = array.properties.find(prop=>prop.changeableKey==="columns");
    if(columnProperty && columnProperty.columnDefs.length>0 && this.data.property && this.data.index>=0){
      let property = columnProperty.columnDefs[this.data.index]?.extendedProps?.find(prop=>prop.changeableKey===this.data.property.changeableKey)
      if(property){
       property =  this.setData(property);
       let value;
      if(this.currentSelectedNodeValue.valueType==="serviceVariable" || this.currentSelectedNodeValue.valueType==="restApi"){
        value=[];
      }
      if (this.variableForm.value.expressionOrVariable !== "expression") {
        //handle object structured variables
        if(this.currentSelectedNodeValue && (this.currentSelectedNodeValue.valueType=="object" || this.currentSelectedNodeValue.valueType=="objectList" )){
          value = this.service.removeTypesFromVariable(this.currentSelectedNodeValue.value);
        }
        else
        value = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
      }
      else{
        value = this.variableForm.value.expressionValue
      }
        this.data.property = property;
        // array['colDefs']=this.service.constructColumnObject(array);
        array['colDefs'] = this.service.upgradeColDefs(array['colDefs'],this.data.index,this.data.property,value);
      }
    }
    return array;
    // array.properties.find(prop=>prop.changeableKey==="columns").properties = columnProperty.properties;
  }
  manageExternalProps(){
    return this.setData(this.data.property);
  }
  widgets=[...Object.values(HeadingEnum),'agGrid' ,'input', 'datePicker','menu',"table",
  'textArea', 'checkbox', 'toggle', 'button','dialog','buttonToggle', 'toolbar','toolbarRow',
      'select','chiplist', 'radioButton', 'autoComplete',"bottomSheet",'tree','snackbar',
      'img',"step", "tabGroup","tab", "matExpansionPanel",
      "stepper","icon", "spinner", "divider","form","card","sideNav","matTable","page",
      "flexLayout","div","accordion","sideNavContainer","sideNavLeft","sideNavRight","cardContent",
      "cardAction","cardFooter","cardHeader","cardGroup","panelHeader","panelContent","panelActions","table",
      "tabLabel","tabContent","slider", "progressBar","tooltip",'badge', 'matList','matActionList','matNavList','matSelectionList'];
  manageData(array,selectedField){
    let cpArray = JSON.parse(JSON.stringify(array))
    if(!this.currentSelectedNodeValue){
      this.currentSelectedNodeValue={'valueType':''}
    }
    if (this.pipesForm.value.pipes !== undefined && this.pipesForm.value.pipes[0] !== null) {
      this.pipesForm.value.pipeORnot = true;
    }
    else {
      this.pipesForm.value.pipeORnot = false;
    }
    if(this.selectedField.type==='agGrid' && this.data.type==="AgGridColumns"){
      let updatedField = this.manageExternalProps();
      this.attachVariable.emit({field:updatedField,currentValue:this.currentSelectedNodeValue});
      return;
    }
    else if (this.data?.type === "externalProp") {
      let updatedField = this.manageExternalProps();
      this.externalVariableAttached.emit(updatedField);
      return;
    }
    let currVariableData = this.getCurrentVariableData();
    let updatedArray: FieldConfig[] = JSON.parse(JSON.stringify(this.attachVariableUtil.attachVariableWithField(cpArray, selectedField, currVariableData, this.data, this.variableForm, this.selectedVariable, this.pipesForm, this.pipes, this.currentElement)));
    if (this.attachVariableUtil.isAdvanceProperty(this.data.property) && this.sharedVariable.isWidgetIncludesAdvProperty[selectedField.type]) {
      let property = this.attachVariableUtil.getAdvanceProperty(this.data.property);
      let newData = { ...this.data };
      newData['property'] = property;
      updatedArray = JSON.parse(JSON.stringify(this.attachVariableUtil.attachVariableWithField(updatedArray, selectedField, currVariableData, newData, this.variableForm, this.selectedVariable, this.pipesForm, this.pipes, this.currentElement)));
    }
    return updatedArray;
  }

  getCurrentVariableData() {
    let currentSelectedVariableValue = { ...this.currentSelectedNodeValue };
    if (currentSelectedVariableValue.valueType === "objectList") {
      currentSelectedVariableValue.value = this.deleteTypesfromStr(currentSelectedVariableValue.value)
    }
    return currentSelectedVariableValue;
  }

  deleteTypesfromStr(obj: any) {
    obj?.forEach(element => {
      let keys = Object.keys(element);
      keys.forEach(key => {
        if (key.includes('keyType')) {
          let newKey = key.replace("keyType", "");
          if (element[key] == "jsonType" && typeof element[newKey] !== "object") {
            element[newKey] = JSON.parse(element[newKey]);
          }
          else if (element[key] == "date") {
            element[newKey] = new Date(element[newKey]);
          }
          delete element[key];
        }
      })
    });
    return obj;

  }

  closeModal() {
    this.dialogRef.close();
  }
  listTypes=['object','list','both'];
  currentSelectedNode(node, event){
    if(this.data.property){
      let prop=this.data.property;

      if(prop.changeableKey==="ngIF"){
        this.selectNodeError = { error: false, msg: "" };
        this.currentSelectedNodeValue = node;
      }
      //handle list of objects/strings/numbers
      else if(((prop.type==="input" && (prop.inputType==="text" || prop.inputType==="number")) || (prop.type==="checkbox") || (prop.type==="select")) && this.listTypes.includes(prop.list) ) {
        if(prop.list==="list"){
          if (node.valueType !== 'list' && node.valueType !== "objectList" && node.valueType !== "serviceVariable" && node.valueType !== "restApi" && node.valueType !=='objectJsonList' ) {
            this.selectNodeError = { error: true, msg: "can't bind other than list type variable" };
            this.currentSelectedNodeValue = null;
          } else {
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
          }
        }
        else if(prop.list==="object"){
          if (node.valueType !== 'object' && node.valueType !== "serviceVariable" && node.valueType !== "restApi" && node.valueType !=='objectJson' ) {
            this.selectNodeError = { error: true, msg: "can't bind other than object type variable" };
            this.currentSelectedNodeValue = null;
          } else {
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
          }
        }
        else if(prop.list==="both"){
          if (node.valueType !== 'object' && node.valueType !== "serviceVariable" && node.valueType !== "restApi" && node.valueType !=='objectJson' && node.valueType !== 'list' && node.valueType !== "objectList" && node.valueType !=='objectJsonList') {
            this.selectNodeError = { error: true, msg: "can't bind other than list/object type variable" };
            this.currentSelectedNodeValue = null;
          } else {
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
          }
        }
      } 
      //handle number type 
      else if(prop.type==="input" && prop.inputType==="number"  && (prop.list==="simple" || !prop.list)){
        if (node.valueType !== 'number') {
          this.selectNodeError = { error: true, msg: "can't bind other than integer type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
      //handle boolean type
      else if(prop.type==="checkbox" && (prop.list==="simple" || !prop.list)){
        if (node.valueType !== 'boolean') {
          this.selectNodeError = { error: true, msg: "can't bind other than boolean type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
      //handle date type
      else if (this.selectedField.type === 'datePicker' && ['max', 'min', 'dateValue', 'comparisonEnd', 'comparisonStart', 'valueStart', "valueEnd","startAt"].includes(prop.changeableKey)
      ) {
        if (node.valueType !== 'date') {
          this.selectNodeError = { error: true, msg: "can't bind other than date type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
      //handle strings
      else {
        if (node.valueType !== 'string' && this.data.property.changeableKey!=="ngIF") {
          this.selectNodeError = { error: true, msg: "can't bind other than string type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
      
    }
    event.stopPropagation();
  }
  currentSelectedNode1(node, event) {

    let optionAttrs=["options","separatorKeyCodes","allOptions","filteredOptions","columns","dataSource","columnArray","columnArrayHeader","columnArrayFooter","fakeField","pageSizeOptions","input2Listofstring"];   
    if (this.data.valueOrCheck === "toolbar" || this.data.valueOrCheck === "buttonToggle" || this.data.valueOrCheck === 'matList' || this.data.valueOrCheck === "input" || this.data.valueOrCheck === 'select' || this.data.valueOrCheck === 'chiplist'|| this.data.valueOrCheck==='menu' ) {
      if ([...Object.values(HeadingEnum), 'list',
      'tree', 'menu','input', 'datePicker', 'select', 'textArea', 'checkbox', 'button', 'snackbar', 'dialog', 'radioButton','toggle','badge','toolbar','toolbarRow','tree',
            'autoComplete', 'img', 'chiplist','card','spinner' ,'icon', 'accordion','divider' ,'form', 'matExpansionPanel', 'step', 'stepper',"matTable","sideNav","page","tooltip"].includes(this.selectedField.type)) 
        {
        if(this.data.property.changeableKey==="ngIF"){
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
        }
        else if(['menu','select', 'radioButton', 'autoComplete','chiplist','matTable',"page"].includes(this.selectedField.type) && (optionAttrs.includes(this.data.property.changeableKey))) {
          if (node.valueType !== 'list' && node.valueType !== "objectList" && node.valueType !== "serviceVariable" && node.valueType !== "restApi" ) {
            this.selectNodeError = { error: true, msg: "can't bind other than list type variable" };
            this.currentSelectedNodeValue = null;
          } else {
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
          }
        } 
        else {
          //add check for date
          if (
            this.selectedField.type === 'datePicker' &&
            ['max', 'min', 'dateValue', 'comparisonEnd', 'comparisonStart', 'valueStart', "valueEnd","startAt"].includes(this.data.property.changeableKey)
          ) {
            if (node.valueType !== 'date') {
              this.selectNodeError = { error: true, msg: "can't bind other than date type variable" };
              this.currentSelectedNodeValue = null;
            } else {
              this.selectNodeError = { error: false, msg: "" };
              this.currentSelectedNodeValue = node;
            }
          }
         
          else {
            if (node.valueType !== 'string' && this.data.property.changeableKey!=="ngIF") {
              this.selectNodeError = { error: true, msg: "can't bind other than string type variable" };
              this.currentSelectedNodeValue = null;
            } else {
              this.selectNodeError = { error: false, msg: "" };
              this.currentSelectedNodeValue = node;
            }
          }
        }
      }
       else if (this.selectedField.type === 'checkbox' ) {
        if (node.valueType !== 'boolean') {
          this.selectNodeError = { error: true, msg: "can't bind other than boolean type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
       else if (this.selectedField.inputType === 'number') {
        if (node.valueType !== 'number') {
          this.selectNodeError = { error: true, msg: "can't bind other than integer type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
      event.stopPropagation();

    } 
    else if (this.data.valueOrCheck === "checkbox") {
      if (node.valueType !== 'boolean') {
        this.selectNodeError = { error: true, msg: "can't bind other than boolean type variable" };
        this.currentSelectedNodeValue = null;
      } else {
        this.selectNodeError = { error: false, msg: "" };
        this.currentSelectedNodeValue = node;
      }
      event.stopPropagation();
    }
  }

  openCreateVariableModal() {
    this.closeModal();
    $("#create-new-variable").appendTo('body').modal({ backdrop: "static", keyboard: false });
  }

  ngOnDestroy() {
    this.destryed$.next(true);
    this.destryed$.unsubscribe();
  }

}
