import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-tab-group',
  templateUrl: './tab-group.component.html',
  styleUrls: ['./tab-group.component.scss']
})
export class TabGroupComponent implements OnInit {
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
  applyFxFlexFillMap: any  = {};
  preview:boolean=false;
  dndClass={};
  customStyle;
  customStyleTab;
  customStyleAnchor;
  customStyleTabNav;
  pageData: any = {};
  variableList:any=[];

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.field.value?.forEach(element => {
      element.value?.forEach(val=>{
        this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, event.target.innerWidth);
      })
    });
  }
  setStyles(field: any) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
    if(field.type=="tabGroup" && field.value && field.value.length){
      field.value.forEach(element => {
        this.setStyles(element);
      });
    }
  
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

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.service.selectedField.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = selectedField;
        this.resize = {};
        if (this.selectedField && this.selectedField.field){
          this.resize[selectedField.field.id] = true;
        }
      });
    }
    this.group = this.createControl();
    
    if(this.from==="preview"){
      this.preview=false;
      this.dndClass['dnd-container'] = this.preview;

    }
    else{
      this.preview=true;
      this.dndClass['dnd-container'] = this.preview;
    }
    this.setStyles(this.field);

    // const objId = new Date().getTime();
    // let stepDefault= this.attr.getStepObj(objId);
    // this.field.value.push(stepDefault);
  }

  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
      this.applyDragElement(this.draggedArray, dropResult);
      this.group = this.createControl();
      this.service.draggedArray.next(this.draggedArray);
      this.selectControl(dropResult.value);
  }
  private createControl() {
    let group = this.fb.group({});
    this.field.value.forEach(element => {
    group=this.service.addControl(element.value, group);
    });
    return group;
  }
  // private createControl() {
  //   const group = this.fb.group({});
  //   return this.service.addControl(this.field.value, group);
  // }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    
    dropResult.value.formField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile","stepper","tabGroup"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  getSelectedData(field) {
    if (this.service.mouseDownBubbled) {
      this.service.mouseDownBubbled = false;
      return;
    }
    let previousField = {};
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success) {
        previousField = success.field;
      }
    });
    if (previousField) {
      if (previousField['id'] === field['id']) {
        return;
      }
    }
    this.service.selectedTab.next('property');
    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField.next({ field });
  }
  // to select child of container
  selectControl(field: FieldConfig) {
    if(environment.library){
      return;
    }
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
  deleteFormControl(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','cardContent','cardAction','cardFooter','cardHeader','stepper','step','accordion','matExpansionPanel', 'tabGroup','tab'].includes(draggedArray[i].type)) {
        if(draggedArray[i].type==="tab"){
          field=draggedArray[i];
        }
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
      if (element.id === field.id && field.type !=="step"){
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (this.field.fxLayout && ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;

          if ( this.field.fxLayout && ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.top;

          if (this.field.fxLayout &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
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
  delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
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
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    });
    if(this.field.class){
      this.dndClass[this.field.class] = true;
    }
    this.setStyles(this.field);

  }
  getVariable(id){ 
    if(this.service.variableList.length>0){
      return this.service.variableList.find(vr=>vr.id===id);
    }
  }
  setVariable(field,findProp,prop){
    let fProp= field[findProp]. find(p=>p.changeableKey===prop);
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
