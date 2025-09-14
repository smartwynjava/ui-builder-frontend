import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';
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
  setStyles(field: any, type:any) {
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
  constructor(
    public service: ServiceService,
    public matDialog: MatDialog,
    private fb: UntypedFormBuilder,
    private variableService: VariableService,

  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
        this.variableList=res;
      })
    }
  }

  clearAndLoadVariableBind() {
    this.variableBind = '';
    const dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement){
      for (const type of PROPERTY_TYPES) {
        let properties;
        if (dragArrayElement[type]) {
          properties = dragArrayElement[type].find(prop => prop.label === this.field.label);
          if (properties) {
            this.variableBind = this.getVariableBindValue(dragArrayElement[type], this.field.label);
            break;
          }
        }
      }
    }
  }

  private getVariableBindValue(propsArray: any[], label) {
    const formFieldIndex = propsArray.findIndex(val => val.label === label);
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
      this.clearAndLoadVariableBind();
      this.show=true;
    }
    this.setStyles(this.field,'toggle')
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
  clearBinding(){
    this.show=false;
    const dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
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


    this.field.value=false;
    if(propElement){
      dragArrayElement[propElement.changeableKey]=false;
        propElement.variable.variableData=null; 
        dragArrayElement.properties.find(prop=>prop.label===this.field.label).variable=null;
        dragArrayElement.properties.find(val=>val.label===this.field.label).value=false;
  
    }
    else if(matPropElement){
      dragArrayElement[matPropElement.changeableKey]=false;
      dragArrayElement.matFormFieldProperties.find(prop=>prop.label===this.field.label).variable=null;
      dragArrayElement.matFormFieldProperties.find(val=>val.label===this.field.label).value=false;

    }
    else if(validationElement){
      dragArrayElement[validationElement.changeableKey]=false;
      dragArrayElement.validation.find(val=>val.label===this.field.label).variable=null;
      dragArrayElement.validation.find(val=>val.label===this.field.label).value=false;

    }
    else if(behaviorElement){
      dragArrayElement[behaviorElement.changeableKey]=false;
      dragArrayElement.behavior.find(val=>val.label===this.field.label).variable=null;
      dragArrayElement.behavior.find(val=>val.label===this.field.label).value=false;
    }
  
    this.field.readonly=false;
    this.service.draggedArray.next(this.mainDraggedArray);
    
  //  this.service.selectedField.next({field:dragArrayElement});
    console.log("fieldValue here> clearbinding > ", this.field,"binding> draggedaray", this.mainDraggedArray);
  }
  @ViewChild('toggle1') toggle: MatSlideToggle;
  ngAfterViewInit(): void {
  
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
    if(this.toggle && this.field.dataAttr && this.field.dataValue!==null){
    this.toggle._elementRef.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
    this.setStyles(this.field, 'toggle');
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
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
  setGroup(group) {
    this.group = group;
  
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }

  }
}
