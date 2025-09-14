import { Component, ElementRef, HostListener, Injector, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDatepicker, MatDatepickerInput } from '@angular/material/datepicker';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import * as moment from 'moment';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { ClearVariableBindingService } from 'src/app/provider/attach-variable/clear-variable-binding.service';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { GeneralEvents } from 'src/app/provider/data/generalEvents';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { AttchVariableModalComponent } from 'src/app/shared/components/attch-variable-modal/attch-variable-modal.component';
import { environment } from 'src/environments/environment';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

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
  customStyleMatHintLeft;
  customStyleMatHintRight;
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
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    public injector: Injector,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
    private tableProcessor: TableProcessorService,
    private clearVariableService: ClearVariableBindingService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    public matDialog: MatDialog,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    super(service, matDialog, injector);
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res=>{
      //   this.variableList=res;
      // })
      this.service.currentSelectedField.subscribe((field: any) => {
        if(this.service.selectedField){
          this.selectedField = this.service.selectedField;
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
    }
    // this.element.nativeElement;
    // document.getElementsByTagName("mat-datepicker")[0].setAttribute(`#${this.field.matDatepicker}`,"")
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
  }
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
    else if (this.tableProcessor.checkParentIsTable(field)) {
      let mainDraggedArray = this.tableProcessor.changeVal(this.mainDraggedArray, event, field);
      this.service.draggedArray.next(mainDraggedArray);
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
    let dragArrayElement = this.objectUtilService.findObjID(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.mainDraggedArray, parseInt(this.selectedField.parentId), 'value');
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
        if(this.field.changeableKey==="comparisonStart"){
          this.compStart=null;
        } 
        else if(this.field.changeableKey==="comparisonEnd"){
          this.compEnd==null;
        } 
        let mainDraggedArr = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.mainDraggedArray, updateField))
        this.service.selectedField = updateField;
        this.service.selectedFieldSubject.next(null);
        this.service.draggedArray.next(mainDraggedArr);
        this.clearAndLoadVariableBind();
      }
    }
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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