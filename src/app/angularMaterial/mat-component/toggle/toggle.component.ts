import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { ClearVariableBindingService } from 'src/app/provider/attach-variable/clear-variable-binding.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { ExtendedPropertiesRendererServiceService } from '../../extTable/column-definition-panel/services/extended-properties-renderer-service.service';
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
  selector: 'app-toggle',
  templateUrl: 'toggle.component.html',
  styles: []
})

export class ToggleComponent implements OnInit, AfterViewInit{
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: FieldConfig;
  group: UntypedFormGroup;
  mainDraggedArray: any = [];
  draggedArray: any;
  currentPageInfo: any;
  variableBind:any='';
  show: boolean=true;
  clearbind: boolean=false;
  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  pageData: any = {};
  variableList:any=[];
  customStyle={};
  customStyleSpan={};
  customStyleError={};
  selectedField;
  getVariableBinding;
  generateExternalOutput: any;
  clearVariableBinding;
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    public matDialog: MatDialog,
    private fb: UntypedFormBuilder,
    private variableService: VariableService,
    private tableProcessor: TableProcessorService,
    private clearVariableService: ClearVariableBindingService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private extendedPropService: ExtendedPropertiesRendererServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private breakpointStyleUtil: BreakpointStylesUtilService

  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
      //   this.variableList=res;
      // })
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

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;      
      });
      this.clearAndLoadVariableBind();
      this.show=true;
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
      if (this.service.selectedField){
        this.selectedField = this.service.selectedField;
      }
    })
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
  showErr= true;
  async changeVal(event, field) { 
    if(environment.library){
      return;
    }
    this.showErr=!event
    if (field.from !== "rightSideBar") {
      return;
    }
    if (field.grid) {
      await this.service.manageControlProperty(this.mainDraggedArray, field, event);
      this.service.draggedArray.next(this.mainDraggedArray);
      return;
    }
    await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
    this.service.draggedArray.next(this.mainDraggedArray);
    
  }
  createControl(array: FieldConfig[]) {
    return this.service.addControl(array, this.group);
  }
  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    
    this.openModal({valueOrCheck:'toggle', property:this.field});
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
  
  @ViewChild('toggle1') toggle: MatSlideToggle;
  ngAfterViewInit(): void {
  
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
    if(this.toggle && this.field.dataAttr && this.field.dataValue!==null){
    this.toggle._elementRef.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    if (this.field.disabled === true && this.field.formControl) {   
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
  setGroup(group) {
    this.group = group;
  
    if(this.field.disabled===true && this.field.formControl){
      this.group.controls[this.field.formControl].disable();
    }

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
