import { AfterViewInit, Component, ElementRef, Injector, OnInit, ViewChild } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { MatCheckbox } from '@angular/material/checkbox';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
// import { EndPoints } from '../../../provider/endPoints';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { takeUntil } from 'rxjs/operators';
import { agGridWidget } from '../../../provider/data/agGrid';
import { ReplaySubject } from 'rxjs';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { GeneralEvents } from '../../../provider/data/generalEvents';
import { environment } from '../../../environments/environment';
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
  show: boolean=true;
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
  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  @ViewChild('matStepperPrevCheckbox') matStepPrev: MatCheckbox;
  @ViewChild('matStepperNextCheckbox') matStepNext: MatCheckbox;
  public matDialog: MatDialog
  selectedField;

  constructor(
    private injector: Injector,
    public service: ServiceService,
    // public endPoints: EndPoints,
    private fb: UntypedFormBuilder,
    private variableService: VariableService

  ) {
    super(service);
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
    }
    console.log('field >> checkbox >>',this.field)
  }
  
  returnFormControl(field){
    // return field.formControl ? field.formControl : field.name;
    // if((field.name.includes('fxFlexFill'))){  
    //   return field.changeableKey ? field.changeableKey : field.formControl ;
    // }
    // else{
    //   return field.formControl ? field.formControl : field.name;
    // }
    if(this.service.styleProptypes.map(p=>p.type).includes(field.propType) || field.propType == 'globalProp'){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else if(( field.propType !== undefined && field.propType.includes('fxFlex'))){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else{
      return field.formControl? field.formControl : field.name;
    }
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
            if (properties && this.selectedField) {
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
  pageData: any = {};
  variableList:any=[];
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;      
      });
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if(field){
          this.selectedField = field.field;
        }
      })
      this.clearAndLoadVariableBind();
      this.show=true;
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res=>{
        this.variableList=res;
      })
    }
    this.setStyles(this.field, 'checkbox')
  }
  openModal(data) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    dialogConfig.position =  {top: '5%'}
    if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
      dialogConfig.data ={ type: "AgGridColumns", index:this.index, property: this.field};
    }
    else
    dialogConfig.data ={ valueOrCheck: data.valueOrCheck, property: this.field};
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.componentInstance.attachVariable.subscribe((field)=>{
      this.attachVariable.emit(field);
    }) 
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind();
      this.show=true;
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
              this.show = true;
          }
          else if(propElement.list && propElement.list!='simple'){
            this.selectedField[propElement.changeableKey]=[];
            propElement.value=false;
            propElement.variable.variableData=null;
            propElement.readonly=true;
            this.show = true;
          }
          else{
            this.selectedField[propElement.changeableKey]=null;
            propElement.value=false;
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
    // this.clearAndLoadVariableBind();
  }
  clearBinding(){
    // this.show = false;
    if(this.field.parentId>=0 && this.field.columnIndex>=0){
      this.clearBindingAgGrid();
    }
    else{
      if(this.selectedField && this.selectedField.type=="agGrid" && this.service.checkColumnProperty(this.selectedField.type,this.field)){
        if (this.field) {
          if(this.field && this.field.variable && (this.field.variable.variableData!==null && this.field.variable.variableData!=="" && this.field.variable.variableData!==undefined)){
            if(this.field.list && this.field.list!=='simple'){
              // dragArrayElement['colDefs'][gridField.changeableKey]=[];
              this.field.value=null;
              this.field.variable.variableData=null;
              this.field.readonly=true;
              // this.show = true;
            }
            else{
              // dragArrayElement['colDefs'][gridField.changeableKey]=null;
              this.field.value=false;
              this.field.checked=false;
              this.field.variable.variableData=null;
              this.field.readonly=false;
              // this.show=false;
            }
            // dragArrayElement['colDefs'] = this.service.upgradeColDefs(dragArrayElement['colDefs'],this.index,gridField,null)
          }
          this.clearVariableBinding.emit(this.field);
          this.clearAndLoadVariableBind();
          // this.show=true;
          return;
        }
    }
      else{
        let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
        if(dragArrayElement===undefined  || dragArrayElement===null){
          dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
        }
        this.field.value=false;
        this.field.checked=false;
        let propElement;
        if(dragArrayElement){
          PROPERTY_TYPES.forEach(prop=>{
            propElement = dragArrayElement[prop]?.find(prop => prop.changeableKey === this.field.changeableKey);
            if(propElement && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
              
                dragArrayElement[propElement.changeableKey]=false;
                propElement.value=false;
                propElement.variable.variableData=null;
                propElement.readonly=false;
            }
                // this.show=false;
          
          });
          this.service.selectedField.next({field:dragArrayElement});
        }
        this.service.draggedArray.next(this.mainDraggedArray);
      }
    }
    // this.clearAndLoadVariableBind();
    // this.show=true;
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
}
