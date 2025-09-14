import { AfterViewInit, Component, ElementRef, EventEmitter, HostListener, Injector, OnInit, Output, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, FormGroupDirective, NgForm, UntypedFormBuilder } from "@angular/forms";
import { FieldConfig, Viewport } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AttchVariableModalComponent } from 'src/app/shared/components/attch-variable-modal/attch-variable-modal.component';

import {ErrorStateMatcher} from '@angular/material/core';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { ReplaySubject, Subject } from 'rxjs';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { propsToAdd } from '../../extTable/column-definition-panel/data/columnDefProperties';
import { ColumnDefinitionServiceService } from '../../extTable/column-definition-panel/services/column-definition-service.service';
import { ExtendedPropertiesRendererServiceService } from '../../extTable/column-definition-panel/services/extended-properties-renderer-service.service';
import { TableUtilService } from '../../extTable/column-definition-panel/services/table-util.service';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { ClearVariableBindingService } from 'src/app/provider/attach-variable/clear-variable-binding.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { AttachVariableService } from 'src/app/provider/attach-variable/attach-variable.service';
import { SharedVariableService } from 'src/app/provider/shared-variable.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styles: [`
  .linkbtn {
    background: transparent;border: 0;
  }
  `]
})
export class InputComponent implements OnInit,AfterViewInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: any;
  group: UntypedFormGroup;
  draggedArray: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  matcher = new MyErrorStateMatcher();
  variableBind:any='';
  txtChanged: string;
  txtQueryChanged: Subject<string> = new Subject<string>();
  txtQueryChangedFxFlex: Subject<string> = new Subject<string>();
  clearbind: boolean=false;
  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  //accessibilityArray = ['ariaLabel']
  modalWidth = '1000px';
  formevent: any;
  formfield: any; 
  // index:number;
  @ViewChild('input1') input: ElementRef;
  generateOutputTable:any;
  generateOutputAgGrid:any;
  generateOutputExtended:any;
  customStyleError;
  customStyle;
  customStyleMatFormField;
  customStyleLabel;
  customStyleMatHintLeft;
  customStyleMatHintRight;
  customStyleSpanSuffix;
  customStyleSpanPrefix;
  customStyleIconPrefix;
  objectIconPrefix;
  customStyleIconSuffix;
  objectIconSuffix;
  selectedField;
  index:any;
  attachVariable;
  variableBindValue;
  getVariableBinding;
  clearVariableBinding;
  generateExternalOutput: any;
  excludedKeys: string[] = Object.keys(PROPERTY_TYPES);
  viewport: Viewport;

  setSuffixOrPrefix(field) {
    let fieldKeys=Object.keys(field);
    this.objectIconSuffix={};
    this.objectIconSuffix['customStyle']=this.customStyleIconSuffix;
    this.objectIconPrefix={};
    this.objectIconPrefix['customStyle']=this.customStyleIconPrefix;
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
    public objectUtilService: ObjectUtilService,
    private fb: UntypedFormBuilder,
    private variableService: VariableService,
    private injector: Injector,
    private extendedPropService: ExtendedPropertiesRendererServiceService,
    private tableProcessor: TableProcessorService,
    private clearVariableService: ClearVariableBindingService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private customStylingService: WidgetsCustomStylingService,
    public attachVariableUtil: AttachVariableService,
    public sharedVariable: SharedVariableService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });

      this.txtQueryChanged.pipe(
      debounceTime(1000), // wait 1 sec after the last event before emitting last event
      distinctUntilChanged()) // only emit if value is different from previous value
      .subscribe(model => {
        // console.log('calling method');
        // this.txtQuery = model;
        this.changeVal(this.formevent, this.formfield)
        // Call your function which calls API or do anything you would like do after a lag of 1 sec
        // this.getDataFromAPI(this.txtQuery);
      });
      this.txtQueryChangedFxFlex
        .pipe(debounceTime(1000))
        .subscribe((model) => {
          this.changeVal(this.formevent, this.formfield);
        });
    }
   //  console.log('aria field display >> >> ',this.field.ariaLabel = 'news') 
   
  }
  
  returnFormControl(field){
    if(this.service.styleProptypes.map(p=>p.type).includes(field.propType) || field.propType == 'globalProp'){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else{
      return field.formControl? field.formControl : field.name;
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
    });
    modalDialog.componentInstance.externalVariableAttached.subscribe((field)=>{
      this.generateExternalOutput.emit(field);
    }) 
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind();
    })
  }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if (this.service.selectedField){
          this.selectedField = this.service.selectedField;
        }
      })
      this.clearAndLoadVariableBind();
      this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res=>{
      //   this.variableList=res;
      // })
    }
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

  onFieldChange(event, field){
    if(environment.library){
      return;
    }
    this.formevent= event;
    this.formfield = field;
    if(field.name  === 'fxFlex'){
      this.txtQueryChangedFxFlex.next(event);
    }
    else{
      this.txtQueryChanged.next(event);
    }
  }

  async changeVal(event, field) {
    if(environment.library){
      return;
    }
    if (field.from !== "rightSideBar") {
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
      else if(this.selectedField?.type === "matTable" && ['colDef','headerText','cellValue','cssClassFriendlyName','sticky','stickyEnd','sort','draggable','footerText','header'].includes(field.changeableKey)){
        let objToSend={};
        objToSend['value']=event;
        objToSend['field']=field;
        this.generateOutputTable.emit(objToSend);
      }
      else if (this.tableProcessor.checkParentIsTable(field)) {
        let mainDraggedArray = this.tableProcessor.changeVal(this.mainDraggedArray, event, field);
        this.service.draggedArray.next(mainDraggedArray);
      }
      else if (field['isImageSource']) {
        let url = {
          type: 'Url',
          url: event
        }
        await this.service.changeValFromPropertyTab(this.mainDraggedArray, url, field);
        this.service.draggedArray.next(this.mainDraggedArray);
      }
      else{
        await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
        this.service.draggedArray.next(this.mainDraggedArray);
      }
    
   
   
  }
  getUrlValue(field) {
    if (field.value) {
      if (Object.keys(field.value).length > 0) {
        return field?.value?.url
      }
      return '';
    }
    return '';
  }
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, this.group);
  }

  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
   
    this.openModal({valueOrCheck: 'input', property: this.field});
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
        if(propElement && propElement.label==="Value" && propElement.variable){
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
    if (this.attachVariableUtil.isAdvanceProperty(this.field) && this.sharedVariable.isWidgetIncludesAdvProperty[this.selectedField.type]) {
      let property = this.attachVariableUtil.getAdvanceProperty(this.field);
      updateField = this.clearVariableService.clearBinding(updateField, property);
    }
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

  setDataAndStyle() {
    if (this.field.dataAttr && this.input) {
      this.input.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }
  ngAfterViewInit() {
    if (this.field.dataAttr && this.input) {
      this.input.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }
  pageData: any ={};
  getPageData(){
    this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
      this.pageData=pageData.pageData;
    });
  }
  variableList:any=[];
  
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
      if(variable  && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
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
            this.field = this.setVariable(field,prop,element.changeableKey);
          });
        }
        })
        this.setSuffixOrPrefix(this.field);
      });
    }
    else{
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    this.setDataAndStyle();
    this.setStylesBasedOnViewPort(this.field, this.viewport);

    if (this.field.disabled === true) {
      if (this.group.controls[this.field.formControl]) {
        this.group.controls[this.field.formControl].disable();
      }
    }
  }
  setIndex(index) {
    this.index = index;
  }
  setvariableBindValue(variableBindValue){
    this.variableBindValue = variableBindValue;
  }
  

  setGroup(group) {
    this.group = group;
    if (this.field.disabled === true) {
      if (this.group.controls[this.field.formControl]) {
        this.group.controls[this.field.formControl].disable();
      }
    }
  }
  // setIndex(index){
  //   this.index=index;
  // }
  setUsername(field){
    if(field.linkVariable === false){
      return '';
    }
    else if(field.linkVariable === true){
      return '';
    }
    else if(field.name && field.name.includes('fx')){
      return '';
    }
    else{
      return 'Username'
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
