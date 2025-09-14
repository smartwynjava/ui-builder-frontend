import { AfterViewInit, Component, ElementRef, Injector, OnInit, ViewChild } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatCheckbox } from '@angular/material/checkbox';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
// import { EndPoints } from 'src/app/provider/endPoints';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { takeUntil } from 'rxjs/operators';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { ReplaySubject } from 'rxjs';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { GeneralEvents } from 'src/app/provider/data/generalEvents';
import { environment } from 'src/environments/environment';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { ExtendedPropertiesRendererServiceService } from '../../extTable/column-definition-panel/services/extended-properties-renderer-service.service';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { ClearVariableBindingService } from 'src/app/provider/attach-variable/clear-variable-binding.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styles: ['.linkbtn{background: transparent;border: 0;}']
})

export class CheckboxComponent extends GeneralEvents implements OnInit, AfterViewInit{
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: FieldConfig;
  group: UntypedFormGroup;
  mainDraggedArray: any = [];
  draggedArray: any;
  currentPageInfo: any;
  variableBind:any='';
  clearbind: boolean=false;
  customStyle: any;
  customStyleError: any;
  customStyleSpan: any;
  index:any
  generateOutputTable:any;
  generateOutputAgGrid:any;
  generateOutputExtended:any;
  attachVariable;
  variableBindValue;
  getVariableBinding;
  clearVariableBinding;
  advancedPropChanged;
  generateExternalOutput: any;
  viewport: Viewport;

  validationArray = ['required'];
  @ViewChild('matStepperPrevCheckbox') matStepPrev: MatCheckbox;
  @ViewChild('matStepperNextCheckbox') matStepNext: MatCheckbox;
  selectedField;

  constructor(
    public injector: Injector,
    private customStylingService: WidgetsCustomStylingService,
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    // public endPoints: EndPoints,
    private fb: UntypedFormBuilder,
    private variableService: VariableService,
    private extendedPropService: ExtendedPropertiesRendererServiceService,
    private tableProcessor: TableProcessorService,
    private clearVariableService: ClearVariableBindingService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    public matDialog: MatDialog,
    private breakpointStyleUtil: BreakpointStylesUtilService,
  ) {
    super(service, matDialog, injector);
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
    }
    console.log('field >> checkbox >>',this.field)
  }
  
  returnFormControl(field){
    if(this.service.styleProptypes.map(p=>p.type).includes(field.propType) || field.propType == 'globalProp'){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else{
      return field.formControl? field.formControl : field.name;
    }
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

  pageData: any = {};
  variableList:any=[];
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;      
      });
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if(this.service.selectedField){
          this.selectedField = this.service.selectedField;
        }
      })
      this.clearAndLoadVariableBind();
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res=>{
      //   this.variableList=res;
      // })
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  openModal(data) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    dialogConfig.position =  {top: '5%'}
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
    dialogConfig.data ={ valueOrCheck: data.valueOrCheck, property: this.field};
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.componentInstance.attachVariable.subscribe((field)=>{
      this.attachVariable.emit(field);
    }) 
    modalDialog.componentInstance.externalVariableAttached.subscribe((field)=>{
      this.generateExternalOutput.emit(field);
    }) 
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind();
      this.service.draggedArray.next(this.mainDraggedArray);

    })
  }
  async changeVal(event, field) {
    if(environment.library){
      return;
    }
    if (field.from !== "rightSideBar") {
      return;
    }
    if (field.grid) {
      await this.service.manageControlProperty(this.mainDraggedArray, field, event);
      this.service.draggedArray.next(this.mainDraggedArray);
      return;
    }
    if(field.parentId && field.columnIndex>=0){
      //agGrid=>columnfield
      this.service.updateColdefControlsValue(this.mainDraggedArray,event,field,this.selectedField);
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    else if(this.extendedPropService.isExtendedProp(field) || this.updateDraggedArrService.checkIfConfigProp(field)){
      field.value = event;
      this.generateExternalOutput.emit(field);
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
    else if (this.selectedField?.type === "matTable" && ['colDef', 'headerText', 'stickyHeaderCol', 'stickyFooter', 'stickyHeader', 'stickyFooterCol', 'stickyEndHeaderCol', 'stickyEndFooterCol', 'cellValue', 'cssClassFriendlyName', 'sticky', 'stickyEnd', 'sort', 'draggable', 'footerText', 'header'].includes(field.changeableKey)) {
      let objToSend={};
      objToSend['value']=event;
      objToSend['field']=field;
      this.generateOutputTable.emit(objToSend);
    }
    else if(this.tableProcessor.checkParentIsTable(field)){
      let mainDraggedArr = this.tableProcessor.changeVal(this.mainDraggedArray,event,field);
      this.service.draggedArray.next(mainDraggedArr);
    }
    else{
      await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
      this.service.draggedArray.next(this.mainDraggedArray);

    }
  }
 
  createControl(array: FieldConfig[]) {
    return this.service.addControl(array, this.group);
  }
  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    
    this.openModal({valueOrCheck:'checkbox', property:this.field});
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
          propElement.value=false;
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
            propElement.value=false;
            propElement.variable.variableData=null;
            propElement.readonly=true;
          }
          else{
            this.selectedField[propElement.changeableKey]=null;
            propElement.value=false;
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
    // this.clearAndLoadVariableBind();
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
            if(this.field.list && this.field.list!=='simple'){
              // dragArrayElement['colDefs'][gridField.changeableKey]=[];
              this.field.value=null;
              this.field.variable.variableData=null;
              this.field.readonly=true;
            }
            else{
              // dragArrayElement['colDefs'][gridField.changeableKey]=null;
              this.field.value=false;
              this.field.checked=false;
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
        updateField.checked = false;
        let mainDraggedArr = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.mainDraggedArray, updateField))
        this.service.selectedField = updateField;
        this.service.selectedFieldSubject.next(null);
        this.service.draggedArray.next(mainDraggedArr);
        this.clearAndLoadVariableBind();
      }
    }
  }

  @ViewChild('checkbox1') checkbox: MatCheckbox;
  ngAfterViewInit(): void {
    // // console.log(this.checkbox.);
    // if(this.field.dataAttr && this.field.dataValue!==null){
    // this.checkbox._elementRef.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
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
      })
    }
    else{
      this.field = field;
    }
    if(this.checkbox && this.field.dataAttr && this.field.dataValue!==null){
    this.checkbox._elementRef.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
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
  disableCheck(field){
    // if(field.name === 'addHeader'){
    //   if(true){
    //     return true;
    //   }
    // }
    // else if(field.name === 'addTitleGroup'){
    //   if(true){
    //     return true;
    //   }
    // }
    // else{
    //   return false;
    // }
  }
  setIndex(index){
    this.index = index;
  }
  setvariableBindValue(variableBindValue){
    this.variableBindValue = variableBindValue;
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
      else if (tag.tagName == 'Span') {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }



  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }
}
