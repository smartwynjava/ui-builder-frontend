import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss']
})
export class AccordionComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  fxlayout: any;
  fxlayoutalign: any;
  selectedField: any = null;
  resize: any = {};
  preview:boolean=false;
  dndClass={};
  pageData: any = {};
  variableList:any=[];
  customStyle: any;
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
  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,

    ) { 
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
        this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
          this.variableList=res;
        })
      }
    }
    selectedControl={};
    applyFxFlexFillMap: any  = {};
    @HostListener('window:resize', ['$event'])
    onResize(event) {
      this.field.value?.forEach(element => {
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
      });
    }
    container(field){
      if(field){
        if(['flexLayout','grid','matTable','card','sideNav','accordion','matExpansionPanel','tab','form','tabGroup','stepper'].includes(field.type)){
          return true;
        }
        else{
          return false
        }
      }
    }
    ngOnInit() {
      if(!environment.library){
        this.service.currentDraggedArray.subscribe(success => {
          this.draggedArray = success;
        });
        this.service.selectedField.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
          this.selectedField = selectedField;
          this.resize = {};
          this.selectedControl ={};
          if (this.selectedField && this.selectedField.field){
            this.resize[selectedField.field.id] = true;
            this.selectedControl[selectedField.field.id] = true;
          }
        });
      }
      this.group = this.createControl();
      
      if(this.from==="preview"){
        this.preview=false;
        this.dndClass['dnd-container-no-space'] = this.preview;
        // this.dndClass['dnd-container'] = this.preview;
        // this.dndClass['wrapping-container'] = true;

      }
      else{
        this.preview=true;
        this.dndClass['dnd-container-no-space'] = this.preview;
      }
      this.setStyles(this.field, 'accordion')
  }

  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    
    if(dropResult.value.type==="matExpansionPanel"){
      this.applyDragElement(this.draggedArray, dropResult);
      this.group = this.createControl();
      this.service.draggedArray.next(this.draggedArray);
      this.selectControl(dropResult.value);
    }
    else {
      
      this.service.draggedArray.next(this.draggedArray);
      dropResult.value=null;
      // this.applyDragElement(this.draggedArray, dropResult);
      // this.group = this.createControl();
      // this.service.draggedArray.next(this.draggedArray);
      // this.selectControl(dropResult.value);
      // (this.drakeStore as any).drake.cancel(true);
      this.service.openSnackBar("Please drop matExpansionPanel only!", "close");
      return;
    }
   
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile","matExpansionPanel"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  
  // to select child of container
  selectControl(field: FieldConfig) {
    if(this.from!=='preview'){
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField.next({ field });
      this.service.selectedTab.next('property');
    }
  }

  // to delete child component
  delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {

    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','cardContent','cardAction','cardFooter','cardHeader','cardGroup','stepper','step','accordion','matExpansionPanel'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value,field, controlField);
      }
      if (draggedArray[i].id === field.id) {
        for (let j = 0; j < draggedArray[i].value.length; j++) {
          if (draggedArray[i].value[j].id === controlField.id) {
            draggedArray[i].value.splice(j, 1)
          }
        }
      }
    }
    return draggedArray;
  }

  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (this.field.fxLayout==undefined) {
            element.fxFlex = undefined;
          }
          else if (['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          if(isNaN(element.height)){
            element.height=0;
          }
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;
          if (this.field.fxLayout==undefined) {
            element.fxFlex = undefined;
          }
           else if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.top;

          if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        this.cd.detectChanges();
        this.service.draggedArray.next(this.draggedArray);
      } else if (Array.isArray(element.value)) {
        // console.log('element data array');
        this.resizeItem(event, field, element.value);
      }
    });
  }

  onResizeEnd(event: ResizeEvent, field) {
    this.resizeItem(event, field, this.draggedArray);
  }

  setField(field) {
    if(environment.library){
      this.from="preview";
    }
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
    this.group = this.createControl();
    this.fxlayout = this.field.fxLayoutDir + ' ' + this.field.wrapping;
    this.fxlayoutalign = this.field.fxLayoutAlignh + ' ' + this.field.fxLayoutAlignv;
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    });
    if(this.field.class){
      this.dndClass[this.field.class] = true;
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

  resetItems(){
    this.service.selectedTab.next('');
  }
}
