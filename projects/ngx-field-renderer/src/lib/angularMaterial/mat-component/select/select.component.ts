import { Component, ElementRef, EventEmitter, Injector, OnInit, Output, ViewChild } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormGroup } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSelect } from '@angular/material/select';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { agGridWidget } from '../../../provider/data/agGrid';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss']
})
export class SelectComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  @ViewChild('select1', { static: true}) select: MatSelect;

  field: any;
  group: UntypedFormGroup;
  mainDraggedArray: any = [];
  selectedField: any;
  currentPageInfo: any;
  variableBind: any;
  variableBind1: any;
  show = true;
  validationArray = ['required'];
  pageData: any = {};
  variableList:any=[];
  customStyleError;
  customStyle;
  generateOutputTable:any;
  generateOutputAgGrid:any;
  generateOutputExtended:any;
  customStyleTrigger;
  customStyleMatFormField;
  customStyleLabel;
  customStyleMatHint;
  customStyleSpanSuffix;
  customStyleSpanPrefix;
  customStyleIconPrefix;
  customStyleIconSuffix;
  customStyleOptGroup;
  customStyleOptions;
  index:any;
  attachVariable;
  variableBindValue;
  getVariableBinding;
  clearVariableBinding;
  objectIconSuffix;
  objectIconPrefix;
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
  }
  setSuffixOrPrefix(field) {
    let fieldKeys=Object.keys(field);
    this.objectIconSuffix={};
    this.objectIconSuffix['customStyle']=this.customStyleIconSuffix;
    this.objectIconPrefix={};
    this.objectIconPrefix['customStyle']=this.customStyleIconPrefix;
    let props=field.properties;
    if(field?.properties){
      fieldKeys?.forEach(element => {
          if(element.includes("IconSuffix")){
            let key=element;
            key=key.replace('IconSuffix','')
            this.objectIconSuffix[key]=field[element];
          }
          if(element.includes("IconPrefix")){
            let key=element
            key=key.replace('IconPrefix','')
            this.objectIconPrefix[key]=field[element];
          }
    });}
  }
  public matDialog: MatDialog;
  constructor(
    public service: ServiceService,
    private variableService: VariableService,
    private injector: Injector,
  ) {
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res=>{
        this.variableList=res;
      })
    }
  }
  xyz=(a,b)=>{return true}
  clearAndLoadVariableBindAgGrid(){
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    }
    if(dragArrayElement){
      if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
        this.getVariableBinding.emit({field:this.field,setVBValue:(value_from_parent=>{
          this.variableBind = value_from_parent;
        })});
      }
      else{
        for (const type of PROPERTY_TYPES) {
          let properties;
          if(this.selectedField[type] && this.field.label === "Value"){
            if(this.selectedField.variable){
              if (this.selectedField.variable.variableType === "expression") {
                this.variableBind= this.selectedField.variable.variableData;
                break;
  
              } else {
                let obj = this.selectedField[type].find(prop=>prop.label === "Value");
                this.variableBind= obj.value;
                break;
  
              }
            }
          }
          else if (this.selectedField[type]) {
            properties = this.selectedField[type].find(prop => prop.changeableKey === this.field.changeableKey);
            if (properties) {
              this.variableBind = this.getVariableBindValue(this.selectedField[type], this.field.changeableKey);
              break;
            }
          }
        }
      }
      
    }
  }
  clearAndLoadVariableBind() {
    this.variableBind = '';
    if(this.field.from!=="rightSideBar"){
      return;
    }
    if(this.field.parentId>=0 && this.field.columnIndex>=0){
      this.clearAndLoadVariableBindAgGrid();
    }
    else{
      let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
      if(dragArrayElement===undefined || dragArrayElement===null){
        dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
      }
      if(dragArrayElement){
        if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
  
          this.getVariableBinding.emit({field:this.field,setVBValue:(value_from_parent=>{
            this.variableBind = value_from_parent;
          })});
        }
        else{
          for (const type of PROPERTY_TYPES) {
            let properties;
            if(dragArrayElement[type] && this.field.label === "Value"){
              if(dragArrayElement.variable){
                if (dragArrayElement.variable.variableType === "expression") {
                  this.variableBind= dragArrayElement.variable.variableData;
                  break;
    
                } else {
                  let obj = dragArrayElement[type].find(prop=>prop.label === "Value");
                  this.variableBind= obj.value;
                  break;
    
                }
              }
            }
            else if (dragArrayElement[type]) {
              properties = dragArrayElement[type].find(prop => prop.changeableKey === this.field.changeableKey);
              if (properties) {
                this.variableBind = this.getVariableBindValue(dragArrayElement[type], this.field.changeableKey);
                break;
              }
            }
          }
        }
        
      }
    }
    
  }
  private getVariableBindValue(propsArray: any[], changeableKey) {
    const formFieldIndex = propsArray.findIndex(val => val.changeableKey === changeableKey);
    if (propsArray[formFieldIndex].variable) {
      if (propsArray[formFieldIndex].variable.variableType === "expression") {
        return propsArray[formFieldIndex].variable.variableData;
      } else {
        return propsArray[formFieldIndex].value;
      }
    } else {
      return '';
    }
  }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if(field){
          this.selectedField = field.field;
        }
      })
      this.clearAndLoadVariableBind();
      this.show=true;
    }
    this.setStyles(this.field, 'select')
    this.setSuffixOrPrefix(this.field);


  }

  async changeVal(event, field) {
    if(environment.library){
      return;
    }
    if (field.from !== "rightSideBar") {
      // this.selectedField.value=field.value;
      return;
    }
    if (field.grid) {
      await this.service.manageControlProperty(this.mainDraggedArray, field, event);
      this.service.draggedArray.next(this.mainDraggedArray);
      return;
    }
    if(field.parentId>=0 && field.columnIndex>=0){
      //agGrid=>columnfield
      this.service.updateColdefControlsValue(this.mainDraggedArray,event,field,this.selectedField);
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    else if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      let specialProps = agGridWidget.getColumnDefPanels().map(p=>p.propType);
      if(specialProps.includes(field.propType)){
        field.value = event;
        this.generateOutputExtended.emit(field);
      }
    }
    else{
      await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
   
      this.service.draggedArray.next(this.mainDraggedArray);
  
      if (field.changeableKey === 'inputType') {
        this.selectedField.inputType = event;
        for (let i = 0; i < this.selectedField.properties.length; i++) {
          if (this.selectedField.properties[i].changeableKey === 'inputType') {
            this.selectedField.properties[i].value = event;
          }
        }
        // this.selectedField.value=field.value;
        this.service.selectedField.next({ field: this.selectedField });
      }
  
    }
  }
  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    this.openModal({ valueOrCheck: 'select', property: this.field });
  }
  clearBindingAgGrid(){
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    }
    this.field.value=null;
    let propElement;
    if(dragArrayElement){
      PROPERTY_TYPES.forEach(prop=>{
        propElement = this.selectedField[prop]?.find(prop => prop.changeableKey === this.field.changeableKey);
        if(propElement && propElement.label==="value" && propElement.variable){
          propElement.value=null;
          propElement.variable.variableData=null;
        }
        else if(propElement && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
          if(propElement.changeableKey==="options" && propElement.list!=='simple'){
              this.selectedField[propElement.changeableKey]=[];
              propElement.value=null;
              propElement.variable.variableData=null;
              if(this.selectedField['selectedValueKey'] && this.selectedField['optionDisplayKey'] && this.selectedField['value']){
              
                this.selectedField['selectedValueKey']=null;
                this.selectedField['optionDisplayKey']=null;
                this.selectedField['value']=null;
                this.selectedField.properties.find(p=>p.name==='selectedValueKey').value=null;
                if (this.selectedField.properties.find(p=>p.name==='selectedValueKey').variable.variableData){
                  this.selectedField.properties.find(p=>p.name==='selectedValueKey').variable.variableData=null
                };
                this.selectedField.properties.find(p=>p.name==='optionDisplayKey').value=null;
                if (this.selectedField.properties.find(p=>p.name==='optionDisplayKey').variable.variableData){
                  this.selectedField.properties.find(p=>p.name==='optionDisplayKey').variable.variableData=null
                };
                this.selectedField.properties.find(p=>p.name==='value').value=null;
                if (this.selectedField.properties.find(p=>p.name==='value').variable.variableData){
                  this.selectedField.properties.find(p=>p.name==='value').variable.variableData=null
                };
            
              }
              propElement.readonly=true;
              this.show = true;
          }
          else if(propElement.list && propElement.list!='simple'){
            this.selectedField[propElement.changeableKey]=[];
            propElement.value=null;
            propElement.variable.variableData=null;
            propElement.readonly=true;
            this.show = true;
          }
          else{
            this.selectedField[propElement.changeableKey]=null;
            propElement.value=null;
            propElement.variable.variableData=null;
            propElement.readonly=false;
            this.show=false;
          }
        } 
      });
      this.service.selectedField.next({field:this.selectedField});
      let colDefIndex = dragArrayElement.properties.findIndex(prop=>prop.changeableKey=="columns");
      let colDefObj = dragArrayElement.properties[colDefIndex];
      colDefObj = this.service.updateColumnDefAndProps(colDefObj,this.selectedField);
      
      dragArrayElement.properties[colDefIndex]=colDefObj;
      let updatedColdef = this.service.constructColumnDefObject(colDefObj,true);
      dragArrayElement['colDefs']=updatedColdef;
    }
    this.service.draggedArray.next(this.mainDraggedArray);
    this.clearAndLoadVariableBind();
  }
  clearBinding(){
    this.show = false;
    if(this.field.parentId>=0 && this.field.columnIndex>=0){
      this.clearBindingAgGrid();
    }
    else{
      if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
          if (this.field) {
            if(this.field && this.field.variable && (this.field.variable.variableData!==null && this.field.variable.variableData!=="" && this.field.variable.variableData!==undefined)){
              if(this.field.list!=='simple'){
                // dragArrayElement['colDefs'][gridField.changeableKey]=[];
                this.field.value=null;
                this.field.variable.variableData=null;
                this.field.readonly=true;
                this.show = true;
              }
              else{
                // dragArrayElement['colDefs'][gridField.changeableKey]=null;
                this.field.value=null;
                this.field.variable.variableData=null;
                this.field.readonly=false;
                this.show=false;
              }
              // dragArrayElement['colDefs'] = this.service.upgradeColDefs(dragArrayElement['colDefs'],this.index,gridField,null)
            }
            this.clearVariableBinding.emit(this.field);
            this.clearAndLoadVariableBind();
            this.show=true;
            return;
          }
      }
      else{
        let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
        if(dragArrayElement===undefined  || dragArrayElement===null){
          dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
        }
        this.field.value=null;
        let propElement;
        if(dragArrayElement){
          PROPERTY_TYPES.forEach(prop=>{
            propElement = dragArrayElement[prop]?.find(prop => prop.changeableKey === this.field.changeableKey);
            if(propElement && propElement.changeableKey==="value" && dragArrayElement.variable){
              dragArrayElement.value=null;
              dragArrayElement.variable.variableData=null;
            }
            else if(propElement && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
              if(propElement.changeableKey==="options" && propElement.list!=='simple'){
                  dragArrayElement[propElement.changeableKey]=[];
                  propElement.value=null;
                  propElement.variable.variableData=null;
                  if(dragArrayElement['selectedValueKey'] && dragArrayElement['optionDisplayKey'] && dragArrayElement['value']){
                  
                    dragArrayElement['selectedValueKey']=null;
                    dragArrayElement['optionDisplayKey']=null;
                    dragArrayElement['value']=null;
                    dragArrayElement.properties.find(p=>p.name==='selectedValueKey').value=null;
                    if (dragArrayElement.properties.find(p=>p.name==='selectedValueKey').variable.variableData){
                      dragArrayElement.properties.find(p=>p.name==='selectedValueKey').variable.variableData=null
                    };
                    dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').value=null;
                    if (dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').variable.variableData){
                      dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').variable.variableData=null
                    };
                    dragArrayElement.properties.find(p=>p.name==='value').value=null;
                    if (dragArrayElement.properties.find(p=>p.name==='value').variable.variableData){
                      dragArrayElement.properties.find(p=>p.name==='value').variable.variableData=null
                    };
                
                  }
                  propElement.readonly=true;
                  this.show = true;
              }
              else if(propElement.list!='simple'){
                dragArrayElement[propElement.changeableKey]=[];
                propElement.value=null;
                propElement.variable.variableData=null;
                propElement.readonly=true;
                this.show = true;
              }
              else{
                dragArrayElement[propElement.changeableKey]=null;
                propElement.value=null;
                propElement.variable.variableData=null;
                propElement.readonly=false;
                this.show=false;
              }
            } 
          });
          this.service.selectedField.next({field:dragArrayElement});
        }
        this.service.draggedArray.next(this.mainDraggedArray);
        this.clearAndLoadVariableBind();
        this.show=true;
      }      
    }
  }
  clearBinding1() {
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
    }    
    
    let simpleElement = dragArrayElement;
    let propElement, matPropElement ,validationElement,behaviorElement;
    if(dragArrayElement.properties){
      propElement= dragArrayElement.properties.find(prop => prop.label === this.field.label);
    }
    else if(dragArrayElement.matFormFieldProperties){
      matPropElement = dragArrayElement.matFormFieldProperties.find(mat => mat.label === this.field.label);
    }
    else if (dragArrayElement.validation){
      validationElement = dragArrayElement.validation.find(val => val.label === this.field.label);
    }
    else if(dragArrayElement.behavior){
      behaviorElement = dragArrayElement.behavior.find(val => val.label === this.field.label);
    }

    this.field.value = this.field.options[0];
    if (propElement) {

      simpleElement[propElement.changeableKey] = '';
      propElement.variable.variableType === 'expression' ? propElement.variable.variableData = '' : propElement.variable.variableData = null
      propElement.value = '';
    }
    else if (matPropElement) {
      simpleElement[matPropElement.changeableKey] = '';
      matPropElement.variable.variableType === 'expression' ? matPropElement.variable.variableData = '' : matPropElement.variable.variableData = null
      matPropElement.value = '';
    }
    else if (validationElement) {
      simpleElement[validationElement.changeableKey] = '';
      validationElement.variable.variableType === 'expression' ? validationElement.variable.variableData.variableName = '' : validationElement.variable.variableData = null
      validationElement.value = '';
    }
    else if (behaviorElement) {
      simpleElement[behaviorElement.changeableKey] = '';
      behaviorElement.variable.variableType === 'expression' ? behaviorElement.variable.variableData.variableName = '' : behaviorElement.variable.variableData = null
      behaviorElement.value = '';
    }

    this.field.readonly = false;
    this.show = false;
    this.variableBind = '';
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  openModal(data) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      dialogConfig.data ={ type: "AgGridColumns", index:this.index, property: this.field};
    }
    else
    dialogConfig.data = { valueOrCheck: data.valueOrCheck, property: data.property };
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.componentInstance.attachVariable.subscribe((field)=>{
      this.attachVariable.emit(field);
    }) 
    modalDialog.afterClosed().subscribe(res => {
      this.clearAndLoadVariableBind();
      this.show = true;
    })
  }

  setField(field) {
    if(field.from!=="rightSideBar" && !environment.library){
      PROPERTY_TYPES.forEach(prop=>{
      if(field[prop] && field[prop].length>0){
        field[prop].forEach(element => {
          this.field=this.setVariable(field,prop,element.changeableKey);
        });
      }
      })
      // this.field.options.forEach(opt => {
      //   if(field.optionDisplayKey) {
      //     try {
      //       let item = opt;
      //       opt.display = eval(field.optionDisplayKey);
      //     } catch {
      //       opt.display = opt;
      //     }
      //   } else {
      //     opt.display = opt;
      //   }
      // })
    }
    else{
      this.field = field;
    }
    this.setDataAttribute();
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
  }


  setDataAttribute() {
    if (this.field.dataAttr) {
      this.select._elementRef.nativeElement.setAttribute(`data-` + this.field.dataAttr, this.field.dataValue);
    }
  }
  // setGroup(group) {
  //   this.group = group;
  //   if(this.field.disabled===true){
  //     this.group.controls[this.field.formControl].disable();
  //   }

  setvariableBindValue(variableBindValue){
    this.variableBindValue = variableBindValue;
  }
  
  getVariable(id){ 
    if(this.service.variableList.length>0){
      return this.service.variableList.find(vr=>vr.id===id);
    }
  }
  setVariable(field,findProp,prop){
    let fProp= field[findProp].find(p=>p.changeableKey===prop);
    let id;
    if( fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType==="exVariable"){
      id=fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if(variable && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
  }
  setIndex(index){
    this.index = index;
  }
  returnFormControl(field){
    if(this.service.styleProptypes.map(p=>p.type).includes(field.propType) || field.propType == 'globalProp'){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else if(
      field.propType !== undefined && field.propType &&
      ( field.propType.includes('fxFlex') || 
        field.propType.includes('fxLayout') || 
        field.propType.includes('wrapping'))){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else{
      return field.formControl? field.formControl : field.name;
    }
  }
  evaluate(item, expression){
    try {
      expression = eval(expression);
    } catch {
    }
    return expression;
  }

}
