import { Component, ElementRef, HostListener, Injector, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDatepicker, MatDatepickerInput } from '@angular/material/datepicker';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import * as moment from 'moment';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';
import { agGridWidget } from '../../../provider/data/agGrid';
import { GeneralEvents } from '../../../provider/data/generalEvents';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { FieldConfig } from '../../field.interface';
/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styles: ['.linkbtn{background: transparent;border: 0;}']
})
export class DatePickerComponent extends GeneralEvents implements OnInit {

  field: any;
  group: UntypedFormGroup;
  draggedArray: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  matcher = new MyErrorStateMatcher();
  variableBind:any='';
  show: boolean=true;
  clearbind: boolean=false;
  modalWidth = '1000px';
  @ViewChild('input1') input: ElementRef;
  // @ViewChild('formfield1', {static: false}) formField: ElementRef;
  compStart:any;
  compEnd:any;
  validationArray = ['requiredStart', 'requiredEnd','required'];
  minDate:Date;
  maxDate:Date;
  startValidations:any[]=[];
  endValidations:any[]=[];
  pageData: any = {};
  variableList:any=[];
  customStyleError;
  customStyle;
  customStyleButtonApply;
  customStyleButtonCancel;
  customStyleActions;
  customStyleIconToggle;
  customStyleToggle;
  customStyleInput;
  customStyleMatFormField;
  customStyleLabel;
  customStyleMatHint;
  customStyleSpanSuffix;
  customStyleSpanPrefix;
  customStyleIconPrefix;
  customStyleIconSuffix;
  customStyleInputStart;
  customStyleInputEnd;
  customStyleRangePicker;
  customStyleRangeInput;
  customStyleAction;
  selectedField;
  getVariableBinding;
  clearVariableBinding
  objectIconPrefix: any;
  objectIconSuffix: any;
  objectIconToggle: any;
  advancedPropChanged;
  generateOutputExtended:any;
  generateOutputTable:any;
  generateOutputAgGrid:any;
  public matDialog: MatDialog

  constructor(
    public service: ServiceService,
    private injector: Injector,
    private variableService: VariableService
  ) {
    super(service);
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res=>{
        this.variableList=res;
      })
      this.service.currentSelectedField.subscribe((field: any) => {
        if(field){
          this.selectedField = field.field;
        }
      })
    }
   }
   @HostListener('window:resize', ['$event'])
   onResize($event, windowObj = window) {
       const innerWidth = $event.target ? $event.target.innerWidth : windowObj.innerWidth;
       this.modalWidth = innerWidth < 960 ? '98%' : '1000px';
   }
   openModal(data) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    dialogConfig.position =  {top: '5%'}
    dialogConfig.data ={ valueOrCheck: data.valueOrCheck, property: this.field};
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind();
      this.show=true;
    })
  }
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
    this.objectIconToggle={};
    this.objectIconToggle['customStyle']=this.customStyleIconToggle;
    fieldKeys?.forEach(element => {
        if(element.includes("IconSuffix")){
          let key=element;
          key=key.replace('IconSuffix','')
          this.objectIconSuffix[key]=field[element];
        }
        else if((element.includes("IconPrefix"))){
          let key=element;
          key=key.replace('IconPrefix','')
          this.objectIconPrefix[key]=field[element];
        }
        else if((element.includes("IconToggle"))){
          let key=element;
          key=key.replace('IconToggle','')
          this.objectIconToggle[key]=field[element];
        }
    });
  }
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
        // const dragArrayIndex = this.mainDraggedArray.findIndex(item => item.id.toString() === this.field.id.toString());
      
      });
      this.clearAndLoadVariableBind();
      this.show=true;
    }
    // this.element.nativeElement;
    // document.getElementsByTagName("mat-datepicker")[0].setAttribute(`#${this.field.matDatepicker}`,"")
    this.setStyles(this.field,'datePicker');
    this.setSuffixOrPrefix(this.field);
  }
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
          if(this.selectedField[type] && this.field.label === "Date Value"){
            if(this.selectedField.variable){
              if (this.selectedField.variable.variableType === "expression") {
                this.variableBind= this.selectedField.variable.variableData;
                break;
  
              } else {
                let obj = this.selectedField[type].find(prop=>prop.label === "Date Value");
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
      for (const type of PROPERTY_TYPES) {
        let properties;
        if(dragArrayElement[type] && this.field.label === "Date Value"){
          if(dragArrayElement.variable){
            if (dragArrayElement.variable.variableType === "expression") {
              this.variableBind= dragArrayElement.variable.variableData;
              break;
  
            } else {
              let obj = dragArrayElement[type].find(prop=>prop.label === "Date Value");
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


  async changeVal(event, field) {
    if (field.from !== "rightSideBar") {
      return;
    }
    if(environment.library){
      return;
    }
    if (this.field.inputType === 'number') {
      if (event < 0) {
        this.service.openSnackBar("Number is not less than zero.", "close");
        return;
      }
    }
    if (field.componentType) {
      if (field.componentType === 'grid') {
        if (field.name === 'cellCol') {
          if (this.service.draggedArrayMouseDownElement.column < event) {
            this.service.openSnackBar('Please change number of column in each row first!', 'close');
            return;
          }
        }
        // ============ rows =============
        await this.service.changeGridCellProperty(this.mainDraggedArray, event, field);
        this.service.draggedArray.next(this.mainDraggedArray);
        return;
      } else {
        if (field.componentType === 'rowHeight') {
          await this.service.changeGridCellProperty(this.mainDraggedArray, event, field);
          this.service.draggedArray.next(this.mainDraggedArray);
          return;
        }
      }
    }
    if (field.grid || field.type === 'accordion') {
      await this.service.manageControlProperty(this.mainDraggedArray, field, event);
      this.service.draggedArray.next(this.mainDraggedArray);
      // ======================= grid ==========================
      return;
    }
    if(field.parentId && field.columnIndex>=0){
      //agGrid=>columnfield
      this.service.updateColdefControlsValue(this.mainDraggedArray,event,field,this.selectedField);
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    else if(this.selectedField && this.selectedField.type=="agGrid" && field.changeableKey=="advanced"){
      field.value = event;
      this.advancedPropChanged.emit(field);
    }
    else if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      let specialProps = agGridWidget.getColumnDefPanels().map(p=>p.propType);
      if(specialProps.includes(field.propType)){
        // let objToSend={};
        // objToSend['value']=event;
        // objToSend['field']=field;
        // this.generateOutputAgGrid.emit(objToSend);
        field.value = event;
        this.generateOutputExtended.emit(field);
      }
    }
    else if(['colDef','headerText','stickyHeaderCol','stickyFooter','stickyHeader','stickyFooterCol','stickyEndHeaderCol','stickyEndFooterCol','cellValue','cssClassFriendlyName','sticky','stickyEnd','sort','draggable','footerText','header'].includes(field.changeableKey)){
      let objToSend={};
      objToSend['value']=event;
      objToSend['field']=field;
      this.generateOutputTable.emit(objToSend);
    }
    else{
      await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
      this.service.draggedArray.next(this.mainDraggedArray);

    }
  }
  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    this.openModal({valueOrCheck: 'input', property: this.field});
  }
  clearBindingAgGrid(){
    if(this.field.comparisonEnd){
      this.compEnd= moment(this.field.comparisonEnd);
    }
    if(this.field.comparisonStart){
      this.compStart= moment(this.field.comparisonStart);
    }
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    }
    this.field.value=null;
    let propElement;
    if(dragArrayElement){
      PROPERTY_TYPES.forEach(prop=>{
        propElement = this.selectedField[prop]?.find(prop => prop.changeableKey === this.field.changeableKey);
        if(propElement && propElement.label==="Date Value" && propElement.variable){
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
            if(propElement.changeableKey==="comparisonStart"){
              // simpleElement[propElement.changeableKey]=moment('');
              this.compStart=null;
            } 
            else if(propElement.changeableKey==="comparisonEnd"){
              // simpleElement[propElement.changeableKey]=moment('');
              this.compEnd==null;
            } 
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
      if(this.field.comparisonEnd){
        this.compEnd= moment(this.field.comparisonEnd);
      }
      if(this.field.comparisonStart){
        this.compStart= moment(this.field.comparisonStart);
      }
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
            if(propElement && propElement.label==="Date Value" && dragArrayElement.variable){
              dragArrayElement.value=null;
              dragArrayElement.variable.variableData=null;
            }
            else if(propElement && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
              if(propElement.list && propElement.list!='simple'){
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
                if(propElement.changeableKey==="comparisonStart"){
                  // simpleElement[propElement.changeableKey]=moment('');
                  this.compStart=null;
                } 
                else if(propElement.changeableKey==="comparisonEnd"){
                  // simpleElement[propElement.changeableKey]=moment('');
                  this.compEnd==null;
                } 
              }
            } 
          });
          this.service.selectedField.next({field:dragArrayElement});
        }
        this.service.draggedArray.next(this.mainDraggedArray);
        // this.clearAndLoadVariableBind();
        // this.show=true;
      }
    }
  }
  clearBinding1(){
    this.show=false;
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

    if(this.field.comparisonEnd){
      this.compEnd= moment(this.field.comparisonEnd);
    }
    if(this.field.comparisonStart){
      this.compStart= moment(this.field.comparisonStart);
    }
    this.field.value='';
    if(propElement){
      if(propElement.changeableKey==="dateValue"){
        simpleElement.value='';
        simpleElement.variable.variableData=null;
      } 
      
      else if(propElement.changeableKey==="options" && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
        simpleElement[propElement.changeableKey]=[];
        propElement.variable.variableData=null;
      } 
      else if(propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
        simpleElement[propElement.changeableKey]='';
        if(propElement.changeableKey==="comparisonStart"){
          // simpleElement[propElement.changeableKey]=moment('');
          this.compStart=null;
        } 
        else if(propElement.changeableKey==="comparisonEnd"){
          // simpleElement[propElement.changeableKey]=moment('');
          this.compEnd==null;
        } 
        propElement.variable.variableData=null;
      }

    }
    else if(matPropElement){
      simpleElement[matPropElement.changeableKey]='';
      matPropElement.variable.variableData=null;
    }
    else if(validationElement){
      simpleElement[validationElement.changeableKey]='';
      validationElement.variable.variableData=null;
    }
    else if(behaviorElement){
      simpleElement[behaviorElement.changeableKey]='';
      behaviorElement.variable.variableData=null;
    }
    if(propElement && propElement.changeableKey==="options" && propElement.variable && (propElement.variable.variableData===null || propElement.variable.variableData===undefined || propElement.variable.variableData===""))
    {
      this.show=true;
      // this.field.readonly=true;
    }
    else{
      this.field.readonly=false;
    }
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  setDataAndStyle() {
    if (this.field.dataAttr && this.input) {
      this.input.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
    // if (this.field.matDatepicker && this.matdatepicker) {
    //   this.matdatepicker.nativeElement.setAttribute(`#${this.field.matDatepicker}`);
    // }
    // else if(!this.field.matDatepicker){
    //   this.matdatepicker.nativeElement.setAttribute(`#picker`);

    // }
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
    }
    else{
      this.field = field;
    } 
    
    this.setDataAndStyle();
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
    if(this.field.comparisonEnd){
      this.compEnd= moment(this.field.comparisonEnd);
    }
    else if(this.field.comparisonEnd===undefined || this.field.comparisonEnd===null || this.field.comparisonEnd === ""){
      this.compEnd=null;
    }
    if(this.field.comparisonStart){
      this.compStart= moment(this.field.comparisonStart);
    }
    else if(this.field.comparisonStart===undefined || this.field.comparisonStart===null || this.field.comparisonStart === ""){
      this.compStart=null;
    }
    // const dragArrayElement = this.mainDraggedArray.find(item => item.id.toString() === this.field.id.toString());
    //  if(this.field.from!=="rightSideBar" && this.field.pickerOrRange==="dateRangePicker"){
    //    this.startValidations=[];
    //    this.endValidations=[];
    //   if(dragArrayElement && dragArrayElement.properties){
    //     for (let index = 0; index < dragArrayElement.properties.length; index++) {
    //       const element = dragArrayElement.properties[index];
    //       if(element.name==="requiredStart" || element.name === "requiredMessageStart"){
    //         this.startValidations.push(element);
    //       }
    //       else if(element.name === "requiredEnd" || element.name === "requiredMessageEnd"){
    //         this.endValidations.push(element);
    //         }
            
    //       }
    //     }
    //  }
    this.setStyles(this.field,'datePicker');
    this.setSuffixOrPrefix(this.field);
  }

  setGroup(group) {
    this.group = group; 
  
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }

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

}
