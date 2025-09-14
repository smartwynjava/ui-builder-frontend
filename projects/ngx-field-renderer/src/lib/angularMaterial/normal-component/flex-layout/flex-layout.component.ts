import { Component, OnInit, ChangeDetectorRef, HostListener, } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { filter, take, takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { element } from 'protractor';
import { PROPERTY_TYPES, WidgetService } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-flex-layout',
  templateUrl: './flex-layout.component.html',
  styleUrls: ['./flex-layout.component.scss']
})

export class FlexLayoutComponent implements OnInit {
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
  selectedControl={}

  preview:boolean=false;
  dndClass={};
  pageData: any = {};
  variableList:any=[];
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
    });
  }
  over(event){
    event.container.addEventListener('mouseover',function(){
      event.container.style.boxShadow="1px 1px 5px pink;";
    })
  }
 
  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,
    private widgetService: WidgetService,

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
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    this.service.applyDragElement(this.draggedArray, dropResult);
    this.group = this.createControl();
    if(dropResult.value.type=='button'){
       this.service.checkStep(this.draggedArray,false,dropResult)
     }
     if(this.field?.parentId>=0 && this.field.columnIndex>=0){
       dropResult.value.parentId = this.field.parentId;
       dropResult.value.columnIndex = this.field.columnIndex;
       dropResult.value = this.service.setInsideTheControl(dropResult.value);
      }
      // let pId:any = this.service.findParentObjId(this.draggedArray,dropResult.value);
    this.service.draggedArray.next(this.draggedArray);
    this.selectControl(dropResult.value);
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    if (dropResult.value.type === 'input') {
      const newObj = this.widgetService.getWidgetWithDefaultConfig('input');
      draggedArray.splice(
        draggedArray.findIndex(e => e.id === dropResult.value.id),
        1,
        newObj
      )
      dropResult.value = newObj;
    }
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  // to select child of container
  selectControl(field: FieldConfig) {
    if(environment.library){
      return;
    }
    if(this.from!=="preview"){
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
  resetItems(){
    this.service.selectedTab.next('');
  }

  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','cardContent','cardGroup','cardAction','cardFooter','cardHeader','stepper','step','accordion','matExpansionPanel'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if (draggedArray[i].id === field.id) {
        for (let j = 0; j < draggedArray[i].value.length; j++) {
          if (draggedArray[i].value[j].id === controlField.id) {
            draggedArray[i].value.splice(j, 1)
          }
        }
      }
      else if(draggedArray[i].id===field.parentId){
        //agGrid 
        for (let j = 0; j < field.value.length; j++) {
          if (field.value[j].id === controlField.id) {
            field.value.splice(j, 1);
          }
        }
        //updatedField = flex = field; update it in coldef of aggrid;
        let colIndex = draggedArray[i].properties.findIndex(prop=>prop.changeableKey==='columns');
        let  columnObj = draggedArray[i].properties[colIndex];
        columnObj = this.service.updateColumnDefAndProps(columnObj,field);
        draggedArray[i].properties[colIndex]=columnObj;
        let updatedColdef = this.service.constructColumnDefObject(columnObj,true);
        draggedArray[i]['colDefs']=updatedColdef;

      }
    }
    return draggedArray;
  }
  resizeItem(event, field, dArray) {
    dArray.forEach((element) => {
      // console.log('element', element);
      if (element.id === field.id || element.id===field.parentId) {
        if (event.edges.right || event.edges.left) {
          field.width = event.rectangle.width;
          field.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            field.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          field.height = (typeof(field.height)!=='number'?0:field.height) + event.edges.bottom;
          field.properties.find(prop=>prop.changeableKey==='height').value=field.height + event.edges.bottom;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            field.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          field.height=typeof(field.height)!=='number'?0:field.height;
          field.height = field.height + (event.edges.top*(-1));
          field.properties.find(prop=>prop.changeableKey==='height').value=field.height + event.edges.top;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            field.fxFlex = undefined;
          }
        }
        if(field.parentId>=0){
          //agGrid
          let fIndex = this.field.value.findIndex(control=>control.id==field.id);
          this.field.value[fIndex] = field;
          let colIndex = element.properties.findIndex(prop=>prop.changeableKey==='columns');
          let  columnObj = element.properties[colIndex];
          columnObj = this.service.updateColumnDefAndProps(columnObj,this.field);
          element.properties[colIndex]=columnObj;
          let updatedColdef = this.service.constructColumnDefObject(columnObj,true);
          element['colDefs']=updatedColdef;
        }
        else{
          let fIndex = this.field.value.findIndex(control=>control.id==field.id);
          this.field.value[fIndex] = field;
          element={...field};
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

  fxlayoutxs;
  fxlayoutsm;
  fxlayoutmd;
  fxlayoutlg;
  fxlayoutxl;
  fxlayoutltsm;
  fxlayoutltmd;
  fxlayoutltlg;
  fxlayoutltxl;
  fxlayoutgtxs;
  fxlayoutgtsm;
  fxlayoutgtmd;
  fxlayoutgtlg;

  fxlayoutalignxs;
  fxlayoutalignsm;
  fxlayoutalignmd;
  fxlayoutalignlg;
  fxlayoutalignxl;
  fxlayoutalignltsm;
  fxlayoutalignltmd;
  fxlayoutalignltlg;
  fxlayoutalignltxl;
  fxlayoutaligngtxs;
  fxlayoutaligngtsm;
  fxlayoutaligngtmd;
  fxlayoutaligngtlg;

  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  setFxLayoutAlign(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if( field['fxLayoutAlignh']!==undefined && field['fxLayoutAlignv']===undefined){
          this['fxlayoutalign']=field['fxLayoutAlignh'];
        }
        else if( field['fxLayoutAlignv']!==undefined && field['fxLayoutAlignh']===undefined){
          this.fxlayoutalign=field['fxLayoutAlignv'];
        } 
        else if(field['fxLayoutAlignh']!==undefined && field['fxLayoutAlignv']!==undefined){
          this['fxlayoutalign']=field['fxLayoutAlignh'] + ' ' + field['fxLayoutAlignv'];
        }
        else {
          this.fxlayoutalign=undefined;
        }
      }
      else if( field['fxLayoutAlignh'+fieldName]!==undefined && field['fxLayoutAlignv'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName];
      }
      else if( field['fxLayoutAlignv'+fieldName]!==undefined && field['fxLayoutAlignh'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignv'+fieldName];
      }
      else if(field['fxLayoutAlignh'+fieldName]!==undefined && field['fxLayoutAlignv'+fieldName]!==undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
      }
      else {
        this['fxlayoutalign'+variableName]=undefined;
      }
    }
  }
  setFxLayout(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutDir'] && field['wrapping']){
          this['fxlayout']=field['fxLayoutDir'] + ' ' + field['wrapping'];
        }
        else if( field['fxLayoutDir'] && field['wrapping']===undefined){
          this['fxlayout']=field['fxLayoutDir'];
        }
        else if( field['wrapping'] && field['fxLayoutDir']===undefined){
          this['fxlayout']=field['wrapping'];
        }
        else if( field['fxLayoutDir']){
          this['fxlayout']=field['fxLayoutDir'];
        }
        else{
          this['fxlayout']=undefined;
        }
      }
      else if(field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName] + ' ' + field['wrapping'+fieldName];
      }
      else if( field['wrapping'+fieldName] && field['fxLayoutDir'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['wrapping'+fieldName];
      }
      else if( field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName];
      }
      else if(field['fxLayoutDir'+fieldName]){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName];
      }
      else{
        this['fxlayout'+variableName]=undefined;
      }
    }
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
    this.setFxLayout(this.field);
    this.setFxLayoutAlign(this.field);
    if(this.field.class){
      this.dndClass[this.field.class] = true;
    }
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    });
  }

  setGroup(group){
    this.group=group;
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
}