import { Component, HostListener, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams, IAfterGuiAttachedParams } from 'ag-grid-enterprise';
import { ResizeEvent } from 'angular-resizable-element';
import { environment } from '../../../environments/environment';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { PROPERTY_TYPES, WidgetService } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-field-renderer',
  templateUrl: './field-renderer.component.html',
  styleUrls: ['./field-renderer.component.scss']
})
export class FieldRendererComponent implements ICellRendererAngularComp{
  form: UntypedFormGroup;
  resize: any = {};
  applyFxFlexFillMap: any  = {};
  selectedControl={};
  selectedField: any = null;
  draggedArray;
  index;
  gridId;
  library = environment.library;
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.params?.value?.controls?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
    });
  }
  params:any;
  nform;
  formInit = false;
  agInit(params:any): void {
    this.params = params;
    this.appendRowIndexFormControl(this.params.rowIndex);
    this.form = this.createControl(this.params?.value?.controls);
    this.nform = this.createControl(this.ctrls);
    this.formInit = true;
  }
  constructor(
    private service: ServiceService,
    private fb: UntypedFormBuilder,
    private fxFlexFillClass : FxFLexFillClass,
    public widgetService: WidgetService,

  ) { 
    this.service.selectedField.subscribe(selectedField => {
      this.selectedField = selectedField;
      this.resize = {};
      this.selectedControl ={};
      if (this.selectedField && this.selectedField.field){
        this.resize[selectedField.field.id] = true;
        this.selectedControl[selectedField.field.id] = true;
      }
    });
    this.service.currentDraggedArray.subscribe(success => {
      this.draggedArray = success;
    });
  }
  container(field){
    if(field){
      if(['flexLayout','grid','card','sideNav','accordion','matExpansionPanel','tab','form','tabGroup','stepper','page'].includes(field.type)){
        return true;
      }
      else{
        return false
      }
    }
  }
  checkDropable(params){
    if(params?.node?.childIndex==0){
      return true;
    }
    else{
      return false;
    }
  }
  onResizeEnd(event: ResizeEvent, field1) {
    let field;
    this.params.value.controls.forEach(arr=>{
      if(arr.id===field1.id){
        field={...arr};
        if (event.edges.right || event.edges.left) {
          field.fxFlex = null;
          if(field.properties.find(prop=>prop.changeableKey==='fxFlex'))
          field.properties.find(prop=>prop.changeableKey==='fxFlex').value = null;
          field.width = event.rectangle.width;
          field.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;    
        }
        if (event.edges.bottom || event.edges.top ) {
          field.height = event.rectangle.height - 55;
          field.properties.find(prop=>prop.changeableKey==='height').value=event.rectangle.height;
        }
      }
    })
    if (field) {
      let index=this.params.value.controls.findIndex(arr=>arr.id===field.id);
      this.params.value.controls[index]=field;
      this.service.draggedArray.next(this.draggedArray);
    }
    
    
  }
  ctrls = [];
  appendRowIndexFormControl(rowIndex){
    this.ctrls = JSON.parse(JSON.stringify(this.params?.value?.controls));
    this.ctrls.forEach(control=>{
      if(control.formControl){
        control.formControl = control.formControl+rowIndex;
        let fcIndex = control.properties?.findIndex(prop=>prop.changeableKey==='formControl');
        if(fcIndex>=0){
          control.properties[fcIndex].value = control.formControl;
        }
      }
    });
  }
  refresh(params:any): boolean {
    this.params = params;
    this.appendRowIndexFormControl(this.params.rowIndex);
    this.form = this.createControl(this.params?.value?.controls);
    this.nform = this.createControl(this.ctrls);
    return false;
  }
 
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }
  setInsideTheControl(control){
    PROPERTY_TYPES.forEach((type:any)=>{
      if(control[type] && control[type].length>0){
        control[type].forEach(c=>{
          c.parentId=control.parentId;
          c.columnIndex=control.columnIndex;
        })
      }
    });
    return control;
  }
  updateControls(){
    let index = this.selectedField.field.properties.findIndex(p=>p.changeableKey=='columns');
    let coldefs = this.service.constructColumnDefObject(this.selectedField.field.properties[index],true);
    this.service.updateDraggedArrayAndSetColDefs(this.draggedArray,this.selectedField.field.properties[index],coldefs);
  }
  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if(this.selectedField.field.type=="agGrid"){
      if (dropResult.value.type === 'input') {
        const newObj = this.widgetService.getWidgetWithDefaultConfig('input');
        this.params.value.controls.splice(
          this.params.value.controls.findIndex(e => e.id === dropResult.value.id),
          1,
          newObj
        )
        dropResult.value = newObj;
      }

      this.applyDragElement(this.params.value.controls, dropResult);
      // this.form = this.createControl(this.ctrls);
      this.params.value.controls.forEach(control=>{
        control.parentId=this.selectedField.field.id;
        control.columnIndex=this.params.columnApi.columnModel.displayedColumns.findIndex(c=>c==this.params.column);
        control = this.setInsideTheControl(control);
      });
      
      this.appendRowIndexFormControl(this.params.rowIndex);
      this.form = this.createControl(this.params?.value?.controls);
      this.nform = this.createControl(this.ctrls);
      
      this.formInit=true;
      this.service.draggedArray.next(this.draggedArray);
      this.params.context.componentParent.gridApi.redrawRows()
      this.selectControl(dropResult.value);
      }
  }
 
   // to select child of container
   selectControl(field: FieldConfig) {
    if (this.service.mouseDownBubbled) {
      return;
    }    
    this.service.mouseDownBubbled = true;
    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField.next({ field });
    this.service.selectedTab.next('property');  
  }
  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  delete(field){
    let delIndex = this.params.value.controls.findIndex(p=>p.id==field.id);
    this.params.value.controls.splice(delIndex,1);
    this.appendRowIndexFormControl(this.params.rowIndex);
    this.form = this.createControl(this.params?.value?.controls);
    this.nform = this.createControl(this.ctrls);
    this.formInit=true;
    this.service.draggedArray.next(this.draggedArray);
    this.params.context.componentParent.gridApi.redrawRows()
  }
  resetItems(){
    this.service.selectedTab.next('');
  }
  ngOnDestroy() {
    this.params.value={};
  }
}
