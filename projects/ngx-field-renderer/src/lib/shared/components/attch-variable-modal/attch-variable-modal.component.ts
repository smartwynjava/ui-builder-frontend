import { Component, OnInit, OnDestroy, Inject, Output, EventEmitter } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { NestedTreeControl } from '@angular/cdk/tree';
import { VariableNode } from '../../../angularMaterial/field.interface';
import { ServiceService } from '../../../provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, Validators } from '@angular/forms';
import { HeadingEnum } from '../../../provider/data/headings';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';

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
  getVariable(id: any) {

  }
  get getVariableFromForm() {
    const id = this.variableForm.get('variable').value;
    // this.service.getApi(this.endPoints.endPointObj.getPageVariable + this.currentPageInfo.pageData.pid, 1).subscribe(success => {
    //   this.variableData = success.body;
    //   for (let i = 0; i < this.variableData.length; i++) {
    //     if (id === this.variableData[i].id) {
    //       return this.variableData[i];
    //     }
    //   }
    // }, error => {
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    // });

    return null;
  }

  constructor(
    public dialogRef: MatDialogRef<AttchVariableModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ModalData,
    public service: ServiceService,
    private fb: UntypedFormBuilder,
  ) {
    this.service.selectedField.pipe(takeUntil(this.destryed$)).subscribe(selectedField => {
      this.selectedField = selectedField;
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
        this.variableForm.get('variable').setValue(this.selectedField?.field?.variable?.variableData?.id);

        const expOrVar = this.selectedField.field.variable.variableType === "exVariable" ? 'variable' : 'expression';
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
          if (this.selectedField.field.variable.pipes.length !== 0) {
            this.pipesForm.get('pipeORnot').setValue(true);
            this.piped = true;
            this.selectedField.field.variable.pipes.forEach(element => {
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
    const objOrList = this.service.objectOrList(remvBrackets);
    return objOrList;
  }

  hasChild = (_: number, node: VariableNode) => node && !!node.children && node.children.length > 0;

  ngOnInit() {
    this.service.selectedField.pipe(takeUntil(this.destryed$)).subscribe(selectedField => {
      this.selectedField = selectedField;
    });

    // this.service.getApi(this.endPoints.endPointObj.getPageVariable + this.currentPageInfo.pageData.pid, 1).subscribe(success => {
      
    //   this.variableData = success.body;
    // }, error => {
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    // });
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
    // this.service.getApi(this.endPoints.endPointObj.getPageVariable + this.currentPageInfo.pageData.pid, 1).subscribe(success => {
    //   this.variableData = success.body;
    //   for (let i = 0; i < this.variableData.length; i++) {
    //     if (id === this.variableData[i].id) {
    //       this.selectedVariable = this.variableData[i];
    //       break;
    //     }
    //   }
    //   if(this.selectedVariable){
        
    //     const selectedVariableData = this.selectedVariable;
    //     let dataValue;
    //     if( selectedVariableData.targetAction==="restApi" && selectedVariableData.dataValue){
    //       dataValue = JSON.parse(selectedVariableData.dataValue);
    //     }
    //     else if(selectedVariableData.targetAction!=="serviceVariable" && selectedVariableData.targetAction!=="restApi" ){
    //        dataValue = JSON.parse(selectedVariableData.dataValue);
    //     }
  
    //     this.currentElement = {
    //       name: selectedVariableData.variableName,
    //       children: []
    //     };
    //     if(selectedVariableData.targetAction === `serviceVariable`){
    //       this.currentElement.valueType = 'serviceVariable',
    //       this.currentElement.value = 'serviceVariable',
    //       this.currentElement.children = [];
    //     }
    //     else if( selectedVariableData.targetAction==="restApi" && selectedVariableData.dataValue){
    //       this.currentElement.valueType = 'restApi',
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
    //       this.currentElement.children = this.getChildNode(dataValue, selectedVariableData,false);
    //     }
    //     else if(selectedVariableData.targetAction === `restApi`){
    //       this.currentElement.valueType = 'restApi',
    //       this.currentElement.value = 'restApi',
    //       this.currentElement.children = [];
    //     }
    //     else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList=="false") {
    //       this.currentElement.valueType = 'objectJson',
    //       this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
    //         this.currentElement.children = this.getObjChild(JSON.parse(dataValue), selectedVariableData,false);
    //     }
    //     else if (selectedVariableData.variableType === 'objectJson' && selectedVariableData.isList=="true") {
    //       this.currentElement.valueType = 'objectJsonList',
    //       this.currentElement.value = JSON.parse(JSON.parse(selectedVariableData.dataValue));
    //         this.currentElement.children = this.getChildNode(JSON.parse(dataValue), selectedVariableData,false);
    //     }
    //     else if (selectedVariableData.variableType === 'objectStructured' && selectedVariableData.isList == 'true') {
    //       this.currentElement.valueType = 'objectList',
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
    //       this.currentElement.children = this.getChildNode(dataValue, selectedVariableData,false);
    //     }
    //     else if (selectedVariableData.variableType === 'number' && selectedVariableData.isList == 'true') {
    //       this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
    //       this.currentElement.children = this.getChildNode(dataValue, selectedVariableData,true,true);
    //     }
    //     else if (selectedVariableData.variableType !== 'number' && selectedVariableData.isList == 'true') {
    //       this.currentElement.valueType = selectedVariableData.isList === 'true' ? 'list' : 'notList',
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue);
    //       this.currentElement.children = this.getChildNode(dataValue, selectedVariableData,true);
    //     }
    //     else if (selectedVariableData.variableType === 'objectStructured') {
    //       this.currentElement.valueType = 'object',
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0];
    //       this.currentElement.children = this.getObjChild(dataValue[0], selectedVariableData,false);
    //     }
    //     else if (selectedVariableData.variableType === 'string') {
    //       this.currentElement.valueType = 'string';
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    //     }
    //     else if (selectedVariableData.variableType === 'number') {
    //       this.currentElement.valueType = 'number';
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    //     }
    //     else if (selectedVariableData.variableType === 'boolean') {
    //       this.currentElement.valueType = 'boolean';
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    //     } else if (selectedVariableData.variableType === 'date') {
    //       this.currentElement.valueType = 'date';
    //       this.currentElement.value = JSON.parse(selectedVariableData.dataValue)[0].dataValue;
    //     }
  
    //     const treeArray = [];
    //     treeArray.push(this.currentElement);
    //     this.dataSource.data = treeArray;
    //     this.dataSourceData = true;
    //     if (this.data.property.readonly && selectedVariableData && ((this.data.property.value && this.data.property.value.length!==0) && this.data.property.value!==null)) {
    //       // this.currentSelectedNodeValue=this.currentElement;
    //      // let optionAttrs=["options","separatorKeyCodes","allOptions","filteredOptions","columns","pageSizeOptions","dataSource",,"columnArray","columnArrayHeader","columnArrayFooter","fakeField","input2Listofstring"];
  
    //       // if(optionAttrs.includes(this.data.property.changeableKey)){
    //       if(this.data.property.readonly && this.data.property.list==='list'){
    //         this.currentSelectedNodeValue=this.currentElement;
    //       }
    //       else{
    //         this.treeControl.expand(this.currentElement);
    //           let val = this.extractVariableValue(this.data.property.value);
    //           this.treeControl.expand(
    //             this.currentElement.children[val.index]
    //           );
              
    //       if (selectedVariableData.isList==="true" && (selectedVariableData.variableType === 'string' || selectedVariableData.variableType === 'number' || selectedVariableData.variableType === 'boolean' || selectedVariableData.variableType === 'date')) {
    //           this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[0];
    //         }
    //        else if (selectedVariableData.variableType === 'string' || selectedVariableData.variableType === 'number' || selectedVariableData.variableType === 'boolean' || selectedVariableData.variableType === 'date') {
    //         this.currentSelectedNodeValue =  this.currentElement;
    //             // this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[0];
  
    //       }
    //       else if (selectedVariableData.variableType === 'objectStructured' || selectedVariableData.variableType === 'objectJson') {
    //         // if(selectedVariableData.isList==="true"){
    //           if(val.index===''){
    //             this.currentSelectedNodeValue =  this.currentElement
    //           }
    //           else {
    //             if(this.currentElement.children[val.index].valueType==='object'){
    //             this.currentSelectedNodeValue =  this.currentElement.children[val.index];
    //           }
    //           else{
    //             for(let i = 0 ; i < this.currentElement.children[val.index].children.length ; i++){
    //               let element = this.currentElement.children[val.index].children[i];
    //               if(element.name===val.key){
    //                 this.currentSelectedNodeValue =  this.currentElement.children[val.index].children[i];              
    //               }
    //             }
    //           }
    //         }
    //         // }
    //         // else{
    //         //   console.log("herer");
    //         // }
    //       }
    //       }
    //     }
    //   }
    //   }, error => {
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    // });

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
    const keyArray = JSON.parse(selectedVariableData.objectValue);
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
    this.manageData(this.draggedArray,this.selectedField.field);
    if(this.data.type!=="AgGridColumns"){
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
      if (this.selectedVariable.isList === "false") {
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
          return '{{' + this.selectedVariable.variableName + '[' + index + ']' + '}}';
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
      index = this.currentElement.children.findIndex(element => element.value.dataValue === this.currentSelectedNodeValue.value);
      if(index<0){
        index=this.currentElement.children.findIndex(element => element.value=== this.currentSelectedNodeValue.value);
      }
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
  manageDataAgGrid(){
    return this.setData(this.data.property);
  }
  widgets=[...Object.values(HeadingEnum),'agGrid' ,'input', 'datePicker',
  'textArea', 'checkbox', 'toggle', 'button','snackbar',
      'select','chiplist', 'radioButton', 'autoComplete',
      'img',"step", "tabGroup","tab", "matExpansionPanel",
      "stepper","icon", "spinner", "divider","form","card","sideNav","matTable","page"];
  manageData(array,selectedField){
    if(!this.currentSelectedNodeValue){
      this.currentSelectedNodeValue={'valueType':''}
    }
    if (this.pipesForm.value.pipes !== undefined && this.pipesForm.value.pipes[0] !== null) {
      this.pipesForm.value.pipeORnot = true;
    }
    else {
      this.pipesForm.value.pipeORnot = false;
    }
    let element;
    for(let i=0; i<array.length; i++){
      const element2 = array[i];
      //recursive calls
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup'].includes(element2.type)) {   
        this.manageData(element2.value,selectedField)
      }
      if(element2.type==="card"){
        element2.value.forEach(element1 => {
          this.manageData(element1.value,selectedField)
        });
      }
      if(element2.type==="tab"){
        element2.value.forEach(element1 => {
          this.manageData(element1.value,selectedField)
        });
      }
      if(element2.type==="sideNav"){
        element2.value.forEach(element1 => {
          this.manageData(element1.value,selectedField)
        });
      }
      if(element2.type==="matExpansionPanel"){
        element2.value.forEach(element1 => {
          this.manageData(element1.value,selectedField)
        });
      }
      if ((element2.id === selectedField.id) || (selectedField.parentId === element2.id)) {
        element = { ...element2 };
        if(this.selectedField.field.type==='agGrid' && this.data.type==="AgGridColumns"){
          let updatedField = this.manageDataAgGrid();
          this.attachVariable.emit({field:updatedField,currentValue:this.currentSelectedNodeValue});
          // this.service.selectedField.next({field:this.selectedField.field});
          // this.service.draggedArray.next(this.draggedArray);
          return;
        }
        else if (this.widgets.includes(selectedField.type)) { 
          if (
            ['autoComplete','select', 'radioButton','chiplist'].includes(selectedField.type) &&
            this.data.property.changeableKey === "options"
          ) {
            if(this.currentSelectedNodeValue.valueType==="serviceVariable" || this.currentSelectedNodeValue.valueType==="restApi"){
              selectedField['options']=[];
              selectedField['optionDisplayKey'] = null;
              selectedField['selectedValueKey'] = null;
              selectedField['value'] = null;
              // this.selectedField.field.value = [];
              selectedField.properties.forEach(item => {
                if (item.changeableKey === 'options') {
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    item.value = this.variableForm.value.expressionValue;
                  }
                  else {
                    item.value = this.currentSelectedNodeValue.name;
                  }
                }
              });
            }
            else{
              if (this.variableForm.value.expressionOrVariable !== "expression") {
                selectedField['options'] = this.currentSelectedNodeValue.value;
                if(this.currentSelectedNodeValue.valueType==="list")
                {
                  selectedField['optionDisplayKey'] = null;
                  selectedField['selectedValueKey'] = null;
                  selectedField['value'] = this.currentSelectedNodeValue.value || this.currentSelectedNodeValue.value[0];
                  // this.selectedField.field.value = this.currentSelectedNodeValue.value || this.currentSelectedNodeValue.value[0];
  
                }
                else{
                  var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                  selectedField['optionDisplayKey'] = `item.${keys[0]}`;
                  selectedField['selectedValueKey'] = `item.${keys[0]}`;
                  selectedField['value'] = this.currentSelectedNodeValue.value[0].dataValue || this.currentSelectedNodeValue.value[0][keys[0]];
                }
              }
              else {
                selectedField['optionDisplayKey'] = '';
                selectedField['selectedValueKey'] = '';
                selectedField['value'] = '';
              }
              selectedField.properties.forEach(item => {
                if (item.changeableKey === 'options') {
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    item.value = this.variableForm.value.expressionValue;
                  }
                  else {
                    item.value = this.currentSelectedNodeValue.name;
                  }
                }
               if (item.changeableKey === 'optionDisplayKey') {
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    item.value ='';
                  }
                  else {
                    if(this.currentSelectedNodeValue.valueType==="list"){
                      item.value=null;
                    }
                    else
                    item.value = `item.${keys[0]}`;
                  }
                }
                if (item.changeableKey === 'value') {
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    item.value = '';
                  }
                  else {
                    if(this.currentSelectedNodeValue.valueType==="list"){
                    item.value = this.currentSelectedNodeValue.value[0]|| this.currentSelectedNodeValue.value[0][keys[0]];
                    }
                    else
                    item.value = this.currentSelectedNodeValue.value[0].dataValue|| this.currentSelectedNodeValue.value[0][keys[0]];
  
                  }
                }
                if (item.changeableKey === 'selectedValueKey') {
                  if (this.variableForm.value.expressionOrVariable === "expression" && keys) {
                    item.value = `item.${keys[0]}`;
                  }
                  else {
                    if(this.currentSelectedNodeValue.valueType==="list"){
                      item.value=null;
                    }
                    else if(keys)
                    item.value = `item.${keys[0]}`;
                  }
                }
              });
            }
            // this.service.selectedField.next({ field: array[i] });
          }
          if (
            ['chiplist'].includes(selectedField.type) &&
            this.data.property.changeableKey === "allOptions"
          ) {
            if (this.variableForm.value.expressionOrVariable !== "expression") {
              selectedField['allOptions'] = this.currentSelectedNodeValue.value;
              var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
              selectedField['displayKeyO'] = keys[0];
              selectedField['valueKeyO'] = keys[0];
            }
            else {
              selectedField['displayKeyO'] = this.variableForm.value.expressionValue;
              selectedField['valueKeyO'] = this.variableForm.value.expressionValue;
            }
            selectedField.properties.forEach(item => {
              if (item.changeableKey === 'allOptions') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = this.variableForm.value.expressionValue;
                }
                else {
                  item.value = this.currentSelectedNodeValue.name;
                }
              }
             if (item.changeableKey === 'displayKeyO') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = this.variableForm.value.expressionValue;
                }
                else {
                  item.value = keys[0];
                }
              }
              if (item.changeableKey === 'valueKeyO') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = keys[0];
                }
                else {
                  item.value = keys[0];
                }
              }
            });
            // this.service.selectedField.next({ field: array[i] });
          }
          if (
            ['chiplist'].includes(selectedField.type) &&
            this.data.property.changeableKey === "filteredOptions"
          ) {
            if (this.variableForm.value.expressionOrVariable !== "expression") {
              selectedField['options'] = this.currentSelectedNodeValue.value;
              if(this.currentSelectedNodeValue.valueType==="list")
              {
                selectedField['optionDisplayKey'] = null;
                selectedField['selectedValueKey'] = null;
                selectedField['value'] = this.currentSelectedNodeValue.value[0];
              }
              else{
                var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                selectedField['optionDisplayKey'] = `item.${keys[0]}`;
                selectedField['selectedValueKey'] = `item.${keys[0]}`;
                selectedField['value'] = this.currentSelectedNodeValue.value[0].dataValue || this.currentSelectedNodeValue.value[0][keys[0]];;
              }
            }
            else {
              selectedField['displayKeyF'] = this.variableForm.value.expressionValue;
              selectedField['valueKeyF'] = this.variableForm.value.expressionValue;
            }
            selectedField.properties.forEach(item => {
              if (item.changeableKey === 'filteredOptions') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = this.variableForm.value.expressionValue;
                }
                else {
                  item.value = this.currentSelectedNodeValue.name;
                }
              }
             if (item.changeableKey === 'displayKeyF') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = this.variableForm.value.expressionValue;
                }
                else {
                  item.value = keys[0];
                }
              }
              if (item.changeableKey === 'valueKeyF') {
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  item.value = keys[0];
                }
                else {
                  item.value = keys[0];
                }
              }
            });
            // this.service.selectedField.next({ field: array[i] });
          }
          
          PROPERTY_TYPES.forEach(prop => {
            if(selectedField[prop])
            {
              let propIndex = selectedField[prop].findIndex(p => p.changeableKey === this.data.property.changeableKey);
              if(propIndex>=0){
                if (['dateValue', 'value'].includes(selectedField.properties[propIndex].changeableKey)) {
                  if (this.variableForm.value.expressionOrVariable === "variable") {
                    selectedField['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipeORnot ? this.pipesForm.value.pipes : []
                    };
                  } else if (this.variableForm.value.expressionOrVariable === "expression") {
                    selectedField['variable'] = {
                      variableType: 'expression',
                      variableData: this.variableForm.value.expressionValue
                    };
                  }
                }
                else{
                  if (this.variableForm.value.option === 'exVariable') {
                    selectedField[prop][propIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipeORnot ? this.pipesForm.value.pipes : []
                    };
                  }
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    selectedField[prop][propIndex]['variable'] = {
                      variableType: 'expression',
                      variableData: this.variableForm.value.expressionValue
                    }
                    if(selectedField[this.data.property.changeableKey] !== "customName"){
                      selectedField[this.data.property.changeableKey] =this.variableForm.value.expressionValue;
                    }
                    if (this.data.property.changeableKey === "customName" || this.data.property.changeableKey === "optionDisplayKey" || this.data.property.changeableKey === "selectedValueKey") {
                      selectedField[this.data.property.changeableKey] = this.service.expToHTML(this.variableForm.value.expressionValue)
                    }
                  }
                }
                if(this.currentSelectedNodeValue.valueType==="restApi" && this.currentSelectedNodeValue.value){
                  selectedField[this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                else if(this.currentSelectedNodeValue.valueType==="serviceVariable" || this.currentSelectedNodeValue.valueType==="restApi"){
                  selectedField[this.data.property.changeableKey]=[];
                }
                else if (this.variableForm.value.expressionOrVariable !== "expression") {
                  selectedField[this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot && this.pipes && (this.pipes[0] !== undefined || this.pipes[0] !== null)) {
                  let pipedStr = this.findValueProperty()
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  selectedField[prop][propIndex].value = pipedStr;
                }
                else {
                  selectedField[prop][propIndex].value = this.findValueProperty();
                }
                selectedField[prop][propIndex].readonly = true;
                }
              
            }
          });
          // this.service.selectedField.next({ field: element });
  
        }
      }
    }
    if(selectedField.parentId>=0 && selectedField.columnIndex>=0 && element){
      //widget is inside ag-grid, update coldef
      let colDefIndex = element.properties.findIndex(prop=>prop.changeableKey=="columns");
      let colDefObj = element.properties[colDefIndex];
      colDefObj = this.service.updateColumnDefAndProps(colDefObj,selectedField);

      element.properties[colDefIndex]=colDefObj;
      let updatedColdef = this.service.constructColumnDefObject(colDefObj,true);
      element['colDefs']=updatedColdef;
      let index=array.findIndex(arr=>arr.id == element.id);
      array[index]=element;
      this.service.selectedField.next({field:element})
    }
    else{
      if(selectedField && element){
        element=selectedField;
        let index=array.findIndex(arr=>arr.id == element.id);
        array[index]=element;
        this.service.selectedField.next({field:element})
      }
    }
    
  }
  manageData1(array) {
    if(!this.currentSelectedNodeValue){
      this.currentSelectedNodeValue={'valueType':''}
    }
    if (this.pipesForm.value.pipes !== undefined && this.pipesForm.value.pipes[0] !== null) {
      this.pipesForm.value.pipeORnot = true;
    }
    else {
      this.pipesForm.value.pipeORnot = false;
    }
    for(let i = 0; i < array.length; i++) {
      if(["flexLayout","grid","gridTile","form","card","cardContent","panelHeader","panelContent","panelActions","cardAction","cardHeader","cardFooter","accordion","matExpansionPanel","stepper","step","sideNav","sideNavContainer","sideNavLeft","sideNavRight","tabGroup","tab","tabLabel","tabContent"].includes(array[i].type)){
        this.manageData1(array[i].value)
      }
      let propIndex;
      let matPropIndex;
      let validationIndex;
      let behaviorIndex;
      let accessibilityIndex;
      let inputIndex;
      if ((array[i].id === this.selectedField.field.id) || (this.selectedField.field.parentId === array[i].id)) {
        if(array[i].type==='agGrid' && this.data.type==="AgGridColumns"){
            let updatedField = this.manageDataAgGrid();
            this.attachVariable.emit({field:updatedField,currentValue:this.currentSelectedNodeValue})
        }
        else{
          if (array[i].properties) {
            propIndex = array[i].properties.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if (array[i].matFormFieldProperties){
            matPropIndex = array[i].matFormFieldProperties.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if (array[i].validation) {
            validationIndex = array[i].validation.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if (array[i].behavior) {
            behaviorIndex = array[i].behavior.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if (array[i].inputs) {
            inputIndex = array[i].inputs.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if (array[i].accessibility) {          
            accessibilityIndex = array[i].accessibility.findIndex(prop => prop.changeableKey === this.data.property.changeableKey);
          }
          if ([...Object.values(HeadingEnum),'agGrid' ,'input', 'datePicker',
           'textArea', 'checkbox', 'toggle', 'button','snackbar',
               'select','chiplist', 'radioButton', 'autoComplete',
               'img',"step", "tabGroup","tab", "matExpansionPanel",
               "stepper","icon", "spinner", "divider","form","card","sideNav","matTable","page"].includes(array[i].type)) {
            if (this.data.property) {
              // only for mat-select options
              if (
                ['autoComplete','select', 'radioButton','chiplist'].includes(array[i].type) &&
                this.data.property.changeableKey === "options"
              ) {
                if(this.currentSelectedNodeValue.valueType==="serviceVariable" || this.currentSelectedNodeValue.valueType==="restApi"){
                  array[i]['options']=[];
                  array[i]['optionDisplayKey'] = null;
                  array[i]['selectedValueKey'] = null;
                  array[i]['value'] = null;
                  this.selectedField.field.value = [];
                  array[i].properties.forEach(item => {
                    if (item.changeableKey === 'options') {
                      if (this.variableForm.value.expressionOrVariable === "expression") {
                        item.value = this.variableForm.value.expressionValue;
                      }
                      else {
                        item.value = this.currentSelectedNodeValue.name;
                      }
                    }
                  });
                }
                else{
                  if (this.variableForm.value.expressionOrVariable !== "expression") {
                    array[i]['options'] = this.currentSelectedNodeValue.value;
                    if(this.currentSelectedNodeValue.valueType==="list")
                    {
                      array[i]['optionDisplayKey'] = null;
                      array[i]['selectedValueKey'] = null;
                      array[i]['value'] = this.currentSelectedNodeValue.value[0];
                      this.selectedField.field.value = this.currentSelectedNodeValue.value || this.currentSelectedNodeValue.value[0];
    
                    }
                    else{
                      var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                      array[i]['optionDisplayKey'] = `item.${keys[0]}`;
                      array[i]['selectedValueKey'] = `item.${keys[0]}`;
                      array[i]['value'] = this.currentSelectedNodeValue.value[0].dataValue;
                      this.selectedField.field.value = this.currentSelectedNodeValue.value[0].dataValue || this.currentSelectedNodeValue.value[0][keys[0]];
                    }
                  }
                  else {
                    array[i]['optionDisplayKey'] = '';
                    array[i]['selectedValueKey'] = '';
                    array[i]['value'] = '';
                  }
                  array[i].properties.forEach(item => {
                    if (item.changeableKey === 'options') {
                      if (this.variableForm.value.expressionOrVariable === "expression") {
                        item.value = this.variableForm.value.expressionValue;
                      }
                      else {
                        item.value = this.currentSelectedNodeValue.name;
                      }
                    }
                   if (item.changeableKey === 'optionDisplayKey') {
                      if (this.variableForm.value.expressionOrVariable === "expression") {
                        item.value ='';
                      }
                      else {
                        if(this.currentSelectedNodeValue.valueType==="list"){
                          item.value=null;
                        }
                        else
                        item.value = `item.${keys[0]}`;
                      }
                    }
                    if (item.changeableKey === 'value') {
                      if (this.variableForm.value.expressionOrVariable === "expression") {
                        item.value = '';
                      }
                      else {
                        if(this.currentSelectedNodeValue.valueType==="list"){
                        item.value = this.currentSelectedNodeValue.value[0]|| this.currentSelectedNodeValue.value[0][keys[0]];
                        }
                        else
                        item.value = this.currentSelectedNodeValue.value[0].dataValue|| this.currentSelectedNodeValue.value[0][keys[0]];
    
                      }
                    }
                    if (item.changeableKey === 'selectedValueKey') {
                      if (this.variableForm.value.expressionOrVariable === "expression" && keys) {
                        item.value = `item.${keys[0]}`;
                      }
                      else {
                        if(this.currentSelectedNodeValue.valueType==="list"){
                          item.value=null;
                        }
                        else if(keys)
                        item.value = `item.${keys[0]}`;
                      }
                    }
                  });
                }
                
                this.service.selectedField.next({ field: array[i] });
              }
              if (
                ['chiplist'].includes(array[i].type) &&
                this.data.property.changeableKey === "allOptions"
              ) {
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i]['allOptions'] = this.currentSelectedNodeValue.value;
                  var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                  array[i]['displayKeyO'] = keys[0];
                  array[i]['valueKeyO'] = keys[0];
                }
                else {
                  array[i]['displayKeyO'] = this.variableForm.value.expressionValue;
                  array[i]['valueKeyO'] = this.variableForm.value.expressionValue;
                }
                array[i].properties.forEach(item => {
                  if (item.changeableKey === 'allOptions') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = this.variableForm.value.expressionValue;
                    }
                    else {
                      item.value = this.currentSelectedNodeValue.name;
                    }
                  }
                 if (item.changeableKey === 'displayKeyO') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = this.variableForm.value.expressionValue;
                    }
                    else {
                      item.value = keys[0];
                    }
                  }
                  if (item.changeableKey === 'valueKeyO') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = keys[0];
                    }
                    else {
                      item.value = keys[0];
                    }
                  }
                });
                this.service.selectedField.next({ field: array[i] });
              }
              if (
                ['chiplist'].includes(array[i].type) &&
                this.data.property.changeableKey === "filteredOptions"
              ) {
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i]['options'] = this.currentSelectedNodeValue.value;
                  if(this.currentSelectedNodeValue.valueType==="list")
                  {
                    array[i]['optionDisplayKey'] = null;
                    array[i]['selectedValueKey'] = null;
                    array[i]['value'] = this.currentSelectedNodeValue.value[0];
                    this.selectedField.field.value = this.currentSelectedNodeValue.value[0];
  
                  }
                  else{
                    var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                    array[i]['optionDisplayKey'] = `item.${keys[0]}`;
                    array[i]['selectedValueKey'] = `item.${keys[0]}`;
                    array[i]['value'] = this.currentSelectedNodeValue.value[0].dataValue;
                    this.selectedField.field.value = this.currentSelectedNodeValue.value[0].dataValue || this.currentSelectedNodeValue.value[0][keys[0]];
                  }
                }
                else {
                  array[i]['displayKeyF'] = this.variableForm.value.expressionValue;
                  array[i]['valueKeyF'] = this.variableForm.value.expressionValue;
                }
                array[i].properties.forEach(item => {
                  if (item.changeableKey === 'filteredOptions') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = this.variableForm.value.expressionValue;
                    }
                    else {
                      item.value = this.currentSelectedNodeValue.name;
                    }
                  }
                 if (item.changeableKey === 'displayKeyF') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = this.variableForm.value.expressionValue;
                    }
                    else {
                      item.value = keys[0];
                    }
                  }
                  if (item.changeableKey === 'valueKeyF') {
                    if (this.variableForm.value.expressionOrVariable === "expression") {
                      item.value = keys[0];
                    }
                    else {
                      item.value = keys[0];
                    }
                  }
                });
                this.service.selectedField.next({ field: array[i] });
              }
              // only for mat-select options ends
  
              if (propIndex >= 0) {
                if (['dateValue', 'value'].includes(array[i].properties[propIndex].changeableKey)) {
                  if (this.variableForm.value.expressionOrVariable === "variable") {
                    array[i]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipeORnot ? this.pipesForm.value.pipes : []
                    };
                  } else if (this.variableForm.value.expressionOrVariable === "expression") {
                    array[i]['variable'] = {
                      variableType: 'expression',
                      variableData: this.variableForm.value.expressionValue
                    };
                  }
                } else { // simple properties
                  if (this.variableForm.value.option === 'exVariable') {
                    array[i].properties[propIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipeORnot ? this.pipesForm.value.pipes : []
                    };
                  }
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    array[i].properties[propIndex]['variable'] = {
                      variableType: 'expression',
                      variableData: this.variableForm.value.expressionValue
                    }
                    if(array[i][this.data.property.changeableKey] !== "customName"){
                      array[i][this.data.property.changeableKey] =this.variableForm.value.expressionValue;
                    }
                    if (this.data.property.changeableKey === "customName" || this.data.property.changeableKey === "optionDisplayKey" || this.data.property.changeableKey === "selectedValueKey") {
                      array[i][this.data.property.changeableKey] = this.service.expToHTML(this.variableForm.value.expressionValue)
                    }
                  }
                }
                if(this.currentSelectedNodeValue.valueType==="serviceVariable" || this.currentSelectedNodeValue.valueType==="restApi"){
                  array[i][this.data.property.changeableKey]=[];
                }
                else if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot && this.pipes && (this.pipes[0] !== undefined || this.pipes[0] !== null)) {
                  let pipedStr = this.findValueProperty()
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  array[i].properties[propIndex].value = pipedStr;
                }
                else {
                  array[i].properties[propIndex].value = this.findValueProperty();
                }
                array[i].properties[propIndex].readonly = true;
              }
              else if (matPropIndex >= 0) {
                if (this.variableForm.value.option === 'exVariable') {
                  if (this.pipesForm.value.pipeORnot) {
                    array[i].matFormFieldProperties[matPropIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipes
                    };
                  } else {
                    array[i].matFormFieldProperties[matPropIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: []
                    };
                  }
  
                }
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  array[i].matFormFieldProperties[matPropIndex]['variable'] = {
                    variableType: 'expression',
                    variableData: this.variableForm.value.expressionValue
                  }
  
                }
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot) {
                  let pipedStr = this.findValueProperty()
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  array[i].matFormFieldProperties[matPropIndex].value = pipedStr;
                }
                else {
                  array[i].matFormFieldProperties[matPropIndex].value = this.findValueProperty();
                }
                array[i].matFormFieldProperties[matPropIndex].readonly = true;
              }
               else if (validationIndex >= 0) {
                if (this.variableForm.value.option === 'exVariable') {
                  if (this.pipesForm.value.pipeORnot) {
                    array[i].validation[validationIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipes
                    };
                  } else {
                    array[i].validation[validationIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: []
                    };
                  }
                }
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  array[i].validation[validationIndex]['variable'] = {
                    variableType: 'expression',
                    variableData: this.variableForm.value.expressionValue
                  };
  
  
                }
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot) {
                  let pipedStr = this.findValueProperty()
                  let pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
  
                  });
                  array[i].validation[validationIndex].value = pipedStr;
                } else {
                  array[i].validation[validationIndex].value = this.findValueProperty();
                }
                array[i].validation[validationIndex].readonly = true;
              } 
              else if (inputIndex >= 0) {
                if (this.variableForm.value.option === 'exVariable') {
                  if (this.pipesForm.value.pipeORnot) {
                    array[i].inputs[inputIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipes
                    };
                  } else {
                    array[i].inputs[inputIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: []
                    };
                  }
                }
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  array[i].inputs[inputIndex]['variable'] = {
                    variableType: 'expression',
                    variableData: this.variableForm.value.expressionValue
                  };
                }
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot) {
                  let pipedStr = this.findValueProperty();
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  array[i].inputs[inputIndex].value = pipedStr;
                }
                else {
                  array[i].inputs[inputIndex].value = this.findValueProperty();
                }
                array[i].inputs[inputIndex].readonly = true;
              }
              else if (behaviorIndex >= 0) {
                if (this.variableForm.value.option === 'exVariable') {
                  if (this.pipesForm.value.pipeORnot) {
                    array[i].behavior[behaviorIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipes
                    };
                  } else {
                    array[i].behavior[behaviorIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: []
                    };
                  }
                }
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  array[i].behavior[behaviorIndex]['variable'] = {
                    variableType: 'expression',
                    variableData: this.variableForm.value.expressionValue
                  };
                }
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot) {
                  let pipedStr = this.findValueProperty();
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  array[i].behavior[behaviorIndex].value = pipedStr;
                }
                else {
                  array[i].behavior[behaviorIndex].value = this.findValueProperty();
                }
                array[i].behavior[behaviorIndex].readonly = true;
              }
              else if (accessibilityIndex >= 0) {
                if (this.variableForm.value.option === 'exVariable') {
                  if (this.pipesForm.value.pipeORnot) {
                    array[i].accessibility[accessibilityIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: this.pipesForm.value.pipes
                    };
                  } else {
                    array[i].accessibility[accessibilityIndex]['variable'] = {
                      variableType: 'exVariable',
                      variableData: this.selectedVariable,
                      pipes: []
                    };
                  }
                }
                if (this.variableForm.value.expressionOrVariable === "expression") {
                  array[i].accessibility[accessibilityIndex]['variable'] = {
                    variableType: 'expression',
                    variableData: this.variableForm.value.expressionValue
                  };
                }
                if (this.variableForm.value.expressionOrVariable !== "expression") {
                  array[i][this.data.property.changeableKey] = this.currentSelectedNodeValue.value?this.currentSelectedNodeValue.value:'';
                }
                if (this.pipesForm.value.pipeORnot) {
                  let pipedStr = this.findValueProperty();
                  const pipes = this.pipesForm.value.pipes;
                  pipes.forEach(pipe => {
                    pipedStr += '|' + pipe.pipeName;
                  });
                  array[i].accessibility[accessibilityIndex].value = pipedStr;
                }
                else {
                  array[i].accessibility[accessibilityIndex].value = this.findValueProperty();
                }
                array[i].accessibility[accessibilityIndex].readonly = true;
              }
  
  
              this.service.selectedField.next({ field: array[i] });
            }
          }
          else {
            if (array[i].type === 'select' || array[i].type === 'radioButton' || this.selectedField.field.type === 'chiplist') {
              if (this.variableForm.value.expressionOrVariable !== "expression") {
                array[i]['options'] = this.currentSelectedNodeValue.value
                var keys = Object.keys(this.currentSelectedNodeValue.value[0]);
                array[i]['optionDisplayKey'] = keys[0];
              }
              else {
                array[i]['optionDisplayKey'] = this.variableForm.value.expressionValue;
              }
              array[i].properties.forEach(item => {
                if (item.changeableKey === 'optionDisplayKey') {
                  // item.value = keys[0];
                  if (this.variableForm.value.expressionOrVariable === "expression") {
                    item.value = this.variableForm.value.expressionValue;
                  }
                  else {
                    item.value = '{{' + this.selectedVariable.variableName + '(' + keys[0] + ')' + '}}';
                  }
                  item.readonly = true;
                }
              })
              this.service.selectedField.next({ field: array[i] });
            }
          }
          if(!["cardContent","cardAction","cardHeader","cardFooter","sideNavContainer","sideNavLeft","sideNavRight"].includes(array[i].type)){
  
            // let element = array[i];
            // this.draggedArray[i]=element;
            this.service.draggedArray.next(this.draggedArray);
          }
        }
        
      }
      
    }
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
      else if (this.selectedField.field.type === 'datePicker' && ['max', 'min', 'dateValue', 'comparisonEnd', 'comparisonStart', 'valueStart', "valueEnd","startAt"].includes(prop.changeableKey)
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
    if (this.data.valueOrCheck === "input" || this.data.valueOrCheck === 'select' || this.data.valueOrCheck === 'chiplist' ) {
      if ([...Object.values(HeadingEnum),
            'input', 'datePicker', 'select', 'textArea', 'checkbox', 'button','snackbar', 'radioButton','toggle',
            'autoComplete', 'img', 'chiplist','card','spinner' ,'icon', 'accordion','divider' ,'form', 'matExpansionPanel', 'step', 'stepper',"matTable","sideNav","page"].includes(this.selectedField.field.type)) 
        {
        if(this.data.property.changeableKey==="ngIF"){
            this.selectNodeError = { error: false, msg: "" };
            this.currentSelectedNodeValue = node;
        }
        else if(['select', 'radioButton', 'autoComplete','chiplist','matTable',"page"].includes(this.selectedField.field.type) && (optionAttrs.includes(this.data.property.changeableKey))) {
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
            this.selectedField.field.type === 'datePicker' &&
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
       else if (this.selectedField.field.type === 'checkbox' ) {
        if (node.valueType !== 'boolean') {
          this.selectNodeError = { error: true, msg: "can't bind other than boolean type variable" };
          this.currentSelectedNodeValue = null;
        } else {
          this.selectNodeError = { error: false, msg: "" };
          this.currentSelectedNodeValue = node;
        }
      }
       else if (this.selectedField.field.inputType === 'number') {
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
