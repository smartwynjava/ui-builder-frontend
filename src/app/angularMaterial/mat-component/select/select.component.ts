import { Component, ElementRef, EventEmitter, Injector, OnInit, Output, ViewChild } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { UntypedFormGroup } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MatSelect } from '@angular/material/select';
import { AttchVariableModalComponent } from 'src/app/shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { ExtendedPropertiesRendererServiceService } from '../../extTable/column-definition-panel/services/extended-properties-renderer-service.service';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { ClearVariableBindingService } from 'src/app/provider/attach-variable/clear-variable-binding.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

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
  generateExternalOutput: any;
  viewport: Viewport;
  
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
    private customStylingService: WidgetsCustomStylingService,
    public objectUtilService: ObjectUtilService,
    private variableService: VariableService,
    private injector: Injector,
    private extendedPropService: ExtendedPropertiesRendererServiceService,
    private tableProcessor: TableProcessorService,
    private clearVariableService: ClearVariableBindingService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res=>{
      //   this.variableList=res;
      // })
    }
  }
  xyz=(a,b)=>{return true}

  clearAndLoadVariableBind() {
    this.variableBind = '';
    if (this.field.from !== "rightSideBar") {
      return;
    }
    if (this.selectedField && this.selectedField.type == "agGrid" && this.service.checkColumnProperty(this.selectedField.type, this.field)) {
      this.getVariableBinding.emit({
        field: this.field, setVBValue: (value_from_parent => {
          this.variableBind = value_from_parent;
        })
      });
    }
    this.variableBind = this.clearVariableService.getVariableBindVal(this.field);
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
        if (this.service.selectedField){
          this.selectedField = this.service.selectedField;
        }
      })
      this.clearAndLoadVariableBind();
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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
    else if(this.extendedPropService.isExtendedProp(field) || this.updateDraggedArrService.checkIfConfigProp(field)){
      field.value = event;
      this.generateExternalOutput.emit(field);
    }
    else if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      let specialProps = agGridWidget.getColumnDefPanels().map(p=>p.propType);
      if(specialProps.includes(field.propType)){
        field.value = event;
        this.generateOutputExtended.emit(field);
      }
    }
    else if (this.tableProcessor.checkParentIsTable(field)) {
      let mainDraggedArray = this.tableProcessor.changeVal(this.mainDraggedArray, event, field);
      this.service.draggedArray.next(mainDraggedArray);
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
        this.service.selectedField = this.selectedField;
        this.service.selectedFieldSubject.next(null);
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
    let dragArrayElement = this.objectUtilService.findObjID(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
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
          }
          else if(propElement.list && propElement.list!='simple'){
            this.selectedField[propElement.changeableKey]=[];
            propElement.value=null;
            propElement.variable.variableData=null;
            propElement.readonly=true;
          }
          else{
            this.selectedField[propElement.changeableKey]=null;
            propElement.value=null;
            propElement.variable.variableData=null;
            propElement.readonly=false;
          }
        } 
      });
      this.service.selectedField = this.selectedField;
      this.service.selectedFieldSubject.next(null);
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
    let updateField = this.objectUtilService.copyObject(this.selectedField);
    updateField = this.clearVariableService.clearBinding(updateField,this.field);
    if (this.field && this.tableProcessor.checkParentIsTable(this.field) && this.selectedField) {
      let mainDraggedArray = this.tableProcessor.updateField(this.mainDraggedArray, '', updateField);
      this.service.selectedField = updateField;
      this.service.selectedFieldSubject.next(null);
      this.service.draggedArray.next(mainDraggedArray);
      this.clearAndLoadVariableBind();
    }
    else if(this.field.parentId>=0 && this.field.columnIndex>=0){
      this.clearBindingAgGrid();
    }
    else{
      if (this.extendedPropService.isExtendedProp(this.field) || this.updateDraggedArrService.checkIfConfigProp(this.field)) {
        if (this.field) {
          if (this.field && this.field.variable && (this.field.variable.variableData !== null && this.field.variable.variableData !== "" && this.field.variable.variableData !== undefined)) {
            if (this.field.list !== 'simple') {
              this.field.value = null;
              this.field.variable.variableData = null;
              this.field.readonly = true;
            }
            else {
              this.field.value = null;
              this.field.variable.variableData = null;
              this.field.readonly = false;
            }
          }
          this.generateExternalOutput.emit(this.field);
          this.clearAndLoadVariableBind();
          return;
        }
      }
      if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
          if (this.field) {
            if(this.field && this.field.variable && (this.field.variable.variableData!==null && this.field.variable.variableData!=="" && this.field.variable.variableData!==undefined)){
              if(this.field.list!=='simple'){
                // dragArrayElement['colDefs'][gridField.changeableKey]=[];
                this.field.value=null;
                this.field.variable.variableData=null;
                this.field.readonly=true;
              }
              else{
                // dragArrayElement['colDefs'][gridField.changeableKey]=null;
                this.field.value=null;
                this.field.variable.variableData=null;
                this.field.readonly=false;
              }
              // dragArrayElement['colDefs'] = this.service.upgradeColDefs(dragArrayElement['colDefs'],this.index,gridField,null)
            }
            this.clearVariableBinding.emit(this.field);
            this.clearAndLoadVariableBind();
            return;
          }
      }
      else{
        let mainDraggedArr = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.mainDraggedArray, updateField))
        this.service.selectedField = updateField;
        this.service.selectedFieldSubject.next(null);
        this.service.draggedArray.next(mainDraggedArr);
        this.clearAndLoadVariableBind();
      }      
    }
  }
  clearBinding1() {
    let dragArrayElement = this.objectUtilService.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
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
    if(this.extendedPropService.isExtendedProp(this.field) || this.updateDraggedArrService.checkIfConfigProp(this.field)){
      dialogConfig.data = {
        type: "externalProp",
        property: this.field
      }
    }
    else if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      dialogConfig.data ={ type: "AgGridColumns", index:this.index, property: this.field};
    }
    else
    dialogConfig.data = { valueOrCheck: data.valueOrCheck, property: data.property };
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.componentInstance.attachVariable.subscribe((field)=>{
      this.attachVariable.emit(field);
    }) 
    modalDialog.componentInstance.externalVariableAttached.subscribe((field)=>{
      this.generateExternalOutput.emit(field);
    }) 
    modalDialog.afterClosed().subscribe(res => {
      this.clearAndLoadVariableBind();
    })
  }

  setField(field) {
    if(field.from!=="rightSideBar" && !environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        this.variableList=res;
        PROPERTY_TYPES.forEach(prop=>{
        if(field[prop] && field[prop].length>0){
          field[prop].forEach(element => {
            this.field=this.setVariable(field,prop,element.changeableKey);
          });
        }
        })
        this.setSuffixOrPrefix(this.field);
      })
    }
    else{
      this.field = field;
      this.setSuffixOrPrefix(this.field);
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
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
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

  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
      else if (tag.tagName == 'MatFormField') {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }

}
