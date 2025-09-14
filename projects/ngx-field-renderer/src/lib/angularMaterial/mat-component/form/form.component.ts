import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ResizeEvent } from 'angular-resizable-element';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { PROPERTY_TYPES, WidgetService } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styles: ['.dyn-form{border: 1px solid black; border-style: dotted}']
})
export class FormComponent implements OnInit {
  customStyle;
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  fxlayout: any;
  fxlayoutalign: any;
  selectedField: any = null;
  resize: any = {};

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  applyFxFlexFillMap: any  = {};
  pageData: any = {};
  variableList:any=[];
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    if(!environment.library){
      this.field.value?.forEach(element => {
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
      });
    }
  }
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
    private widgetService: WidgetService,

    ) { 
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
        this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
          this.variableList=res;
        }
        );
      }
    }
    preview:boolean=false;
    dndClass={};
    selectedControl={}

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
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
    if(!environment.library){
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
   this.setStyles(this.field,'form')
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

  resizeItem(event, field, dArray) {
    if(!environment.library){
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
  }

  onResizeEnd(event: ResizeEvent, field) {
    this.resizeItem(event, field, this.draggedArray);
  }
  
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : ''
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
    this.service.draggedArray.next(this.draggedArray);
    this.selectControl(dropResult.value);
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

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
        if( field['fxLayoutAlignh'] && !field['fxLayoutAlignv']){
          this['fxlayoutalign']=field['fxLayoutAlignh'];
        }
        else if( field['fxLayoutAlignv'] && !field['fxLayoutAlignh']){
          this.fxlayoutalign=field['fxLayoutAlignv'];
        } 
        else if(field['fxLayoutAlignh'] && field['fxLayoutAlignv']){
          this['fxlayoutalign']=field['fxLayoutAlignh'] + ' ' + field['fxLayoutAlignv'];
        }
        else {
          this.fxlayoutalign='unset'
        }
      }
      else if( field['fxLayoutAlignh'+fieldName] && field['fxLayoutAlignv'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName];
      }
      else if( field['fxLayoutAlignv'+fieldName] && field['fxLayoutAlignh'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignv'+fieldName];
      }
      else if(field['fxLayoutAlignh'+fieldName] && field['fxLayoutAlignv'+fieldName]){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
      }
    }
  }
  setFxLayout(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if( field['fxLayoutDir'] && !field['wrapping']){
          this['fxlayout']=field['fxLayoutDir'];
        }
        else if( field['wrapping'] && !field['fxLayoutDir']){
          this['fxlayout']=field['wrapping'];
        }
        else if(field['fxLayoutDir'] && field['wrapping']){
          this['fxlayout']=field['fxLayoutDir'] + ' ' + field['wrapping'];
        }
      }
      else if( field['wrapping'+fieldName] && field['fxLayoutDir'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['wrapping'+fieldName];
      }
      else if( field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName];
      }
      else if(field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName] + ' ' + field['wrapping'+fieldName];
      }
    }
  }
  setField(field) {
    if(environment.library){
      this.from='preview';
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
    this.setFxLayoutAlign(this.field);
    this.setFxLayout(this.field);
    if(this.field.class){
      this.dndClass[this.field.class] = true;
    }

    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    });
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
