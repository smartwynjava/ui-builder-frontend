import { Component, OnInit, ChangeDetectorRef, HostListener, } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { FxFLexFillClass } from 'src/app/provider/fxFlexFillClass';
import { PROPERTY_TYPES, WidgetService } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { TableUtilService } from '../../extTable/column-definition-panel/services/table-util.service';
import { TableCustomComponentsRenderer } from '../../extTable/table/custom-components/table-custom-components-renderer/table-custom-components-renderer.component';
import { TableRendererUtilService } from '../../extTable/table/custom-components/table-custom-components-renderer/table-renderer-util.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { ProcessControlsResult, TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';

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
  marginClassMap: any  = {};
  selectedControl={}
  customStyle;
  preview:boolean=false;
  sizeViewport;
  dndClass={};
  pageData: any = {};
  variableList:any=[];
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, event.target.innerWidth);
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
    private tableUtil: TableUtilService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private customStylingService: WidgetsCustomStylingService
  ) { 
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
      //   this.variableList=res;
      // })
    }
   
  }
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
        this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, window.innerWidth);
        this.field.value?.forEach(element => {
          this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
        });
      });
      this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = this.service.selectedField;
        this.resize = {};
        this.selectedControl ={};
        if (this.selectedField){
          this.resize[this.selectedField.id] = true;
          this.selectedControl[this.selectedField.id] = true;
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
    this.setStyles(this.field,"flexLayout");
  }
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag=>{
      if(tag.tagName==''){
        this['customStyle']=this.customStylingService.setStylesMainWidget(field, tag.tagName, true)
      }
      else{
        this['customStyle'+tag.tagName]=this.customStylingService.setStylesMainWidget(field, tag.tagName, false)
      }
    })
  }
  container(field){
    if(field){
      if(['flexLayout','grid','matTable','card','sideNav','accordion','toolbar','matExpansionPanel','tab','form','tabGroup','stepper'].includes(field.type)){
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
    let droppedResult = this.containerUtil.getDroppedWidgets(this.field.value, dropResult, this.field);
    if(droppedResult){
      this.field.value = droppedResult.value
      this.group = this.createControl();
      if (this.tableProcessor.checkParentIsTable(this.field)) {
        let tableResult: ProcessControlsResult = this.tableProcessor.processControls(this.field, this.draggedArray, "value");
        if (tableResult) {
          this.field = tableResult.updatedField;
          tableResult.updatedDraggedArr = this.service.checkWidgetInsideComponent(tableResult.updatedDraggedArr, false, false);
          this.service.draggedArray.next(tableResult.updatedDraggedArr);
        }
      }
      else {
        let draggedArray = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.draggedArray, this.field));
        draggedArray = this.service.checkWidgetInsideComponent(draggedArray, false, false);
        this.service.draggedArray.next(draggedArray);
        this.selectControl(droppedResult.currentObj);
      }
    }
  }
  
  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    if (['input', 'toolbar', 'matList', 'button', 'autoComplete', 'select', 'checkbox', 'chiplist', 'radioButton', 'datePicker', 'textArea'].includes(dropResult.value.type) && (!dropResult.value.properties || dropResult.value.properties?.length <= 0)) {
      const newObj = this.widgetService.getWidgetWithDefaultConfig(dropResult.value.type);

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
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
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
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','cardContent','cardGroup','cardAction','cardFooter','cardHeader','stepper','step','toolbar','accordion','matExpansionPanel'].includes(draggedArray[i].type)) {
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

  onResizeEnd(event: ResizeEvent, field) {
    this.moveItem=true;
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
  }
  fxLayoutMap:any={};
  fxLayoutGapMap:any={};
  fxLayoutAlignMap:any={};
  fxLayoutGap;

  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  setFxLayoutAlign(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if( field['fxLayoutAlignh']!==undefined && field['fxLayoutAlignv']===undefined){
          this.fxLayoutAlignMap['fxlayoutalign']=field['fxLayoutAlignh'];
        }
        else if( field['fxLayoutAlignv']!==undefined && field['fxLayoutAlignh']===undefined){
          this.fxLayoutAlignMap['fxlayoutalign']=field['fxLayoutAlignv'];
        } 
        else if(field['fxLayoutAlignh']!==undefined && field['fxLayoutAlignv']!==undefined){
          this.fxLayoutAlignMap['fxlayoutalign']=field['fxLayoutAlignh'] + ' ' + field['fxLayoutAlignv'];
        }
        else {
          this.fxLayoutAlignMap['fxlayoutalign']='';
        }
      }
      else if( field['fxLayoutAlignh'+fieldName]!==undefined && field['fxLayoutAlignv'+fieldName]===undefined){
        this.fxLayoutAlignMap['fxlayoutalign'+fieldName]=field['fxLayoutAlignh'+fieldName];
      }
      else if( field['fxLayoutAlignv'+fieldName]!==undefined && field['fxLayoutAlignh'+fieldName]===undefined){
        this.fxLayoutAlignMap['fxlayoutalign'+fieldName]=field['fxLayoutAlignv'+fieldName];
      }
      else if(field['fxLayoutAlignh'+fieldName]!==undefined && field['fxLayoutAlignv'+fieldName]!==undefined){
        this.fxLayoutAlignMap['fxlayoutalign'+fieldName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
      }
      else {
        this.fxLayoutAlignMap['fxlayoutalign'+fieldName]='';
      }
    }
  }
  setFxLayout(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutDir'] && field['wrapping']){
          if(field["wrapping"]==='normal'){
            this.fxLayoutMap['fxlayout']=field['fxLayoutDir'];
          }
          else
          this.fxLayoutMap['fxlayout']=field['fxLayoutDir'] + ' ' + field['wrapping'];
        }
        else if( field['fxLayoutDir'] && field['wrapping']===undefined){
          this.fxLayoutMap['fxlayout']=field['fxLayoutDir'];
        }
        else if( field['wrapping'] && field['fxLayoutDir']===undefined){
          this.fxLayoutMap['fxlayout']=field['wrapping'];
        }
        else if( field['fxLayoutDir']){
          this.fxLayoutMap['fxlayout']=field['fxLayoutDir'];
        }
        else{
          this['fxlayout']=undefined;
          this.fxLayoutMap['fxlayout']=undefined;
        }
      }
      else if(field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]){
        if(field['wrapping'+fieldName]==='normal'){
          this.fxLayoutMap['fxlayout'+fieldName]=field['fxLayoutDir'+fieldName];
        }
        else{
          this.fxLayoutMap['fxlayout'+fieldName]=field['fxLayoutDir'+fieldName] + ' ' + field['wrapping'+fieldName];;
        }

      }
      else if( field['wrapping'+fieldName] && field['fxLayoutDir'+fieldName]===undefined){
        this.fxLayoutMap['fxlayout'+fieldName]=field['wrapping'+fieldName];;
      }
      else if( field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]===undefined){
        this.fxLayoutMap['fxlayout'+fieldName]=field['fxLayoutDir'+fieldName];
      }
      else if(field['fxLayoutDir'+fieldName]){
        this.fxLayoutMap['fxlayout'+fieldName]=field['fxLayoutDir'+fieldName];
      }
      else{
        this.fxLayoutMap['fxlayout'+fieldName]=undefined;
      }
    }
  }
  setFlexProps(field,property){
    let map={};
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const fieldName = this.responsiveSuffixes[index];
      if(fieldName==='' && field[property]){
        map[property]=field[property];
      }
      else if(field[property+fieldName]){
        map[property+fieldName]=field[property+fieldName];
      }
    }
    return map;
  }

  setField(field) {
    if(environment.library){
      this.from="preview";
    }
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
    this.group = this.createControl();

    if(this.field.class){
      this.dndClass[this.field.class] = true;
    }
  }
  
  

  setGroup(group){
    this.group=group;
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
  onRightClick(event,field){
    event.stopPropagation();
    this.service.openContextMenu(event,field);
 }
  public moveItem=true;
  setMoveOnMouseDown(){
    this.moveItem=false;
  }
  setMoveOnMouseUp(){
    this.moveItem=true;
  }
  getStyles(field) {
    let styles = {
      'position': this.service.determineWidgetBasedProperty(field, 'position'),
      'clear': this.service.determineWidgetBasedProperty(field, 'clear'),
      'float': this.service.determineWidgetBasedProperty(field, 'float'),
      'top': this.service.determineWidgetBasedProperty(field, 'top'),
      'bottom': this.service.determineWidgetBasedProperty(field, 'bottom'),
      'left': this.service.determineWidgetBasedProperty(field, 'left'),
      'right': this.service.determineWidgetBasedProperty(field, 'right'),
      'z-index': this.service.determineWidgetBasedProperty(field, 'zIndex'),
      'margin-left': this.service.determineWidgetBasedProperty(field, 'marginLeft'),
      'margin-top': this.service.determineWidgetBasedProperty(field, 'marginTop'),
      'margin-right': this.service.determineWidgetBasedProperty(field, 'marginRight'),
      'margin-bottom': this.service.determineWidgetBasedProperty(field, 'marginBottom'),
      'margin': this.service.determineWidgetBasedProperty(field, 'margin') ? this.service.determineWidgetBasedProperty(field, 'margin') : '  ',
      'min-width': this.service.determineWidgetBasedProperty(field, 'minWidth'),
      'max-width': this.service.determineWidgetBasedProperty(field, 'maxWidth'),
      'display': this.service.determineWidgetBasedProperty(field, 'display'),
      'gap': this.field['gridColumnGap'] + ' ' + field['gridRowGap'],
      'width': this.service.determineWidgetBasedProperty(field, 'width'),
      '-webkit-flex': this.getFlexStyleStr(field, ''),
      '-ms-flex': this.getFlexStyleStr(field, ''),
      'flex': this.getFlexStyleStr(field,''),
      '-webkit-align-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-ms-flex-item-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-ms-grid-row-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-webkit-order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
      '-ms-flex-order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
      'order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
      // ...this.service.setStylesMainWidget(field, '')
    }
    let keys = Object.keys(styles);
    let styleObj = {};
    keys.forEach(key => {
      if (styles[key]) {
        if (key == 'gap') {
          if (!(styles[key].includes('undefined'))) {
            styleObj[key] = styles[key];
          }
        }
        else {
          styleObj[key] = styles[key];
        }
      }
    })
    return styleObj;
  
  }
  getFlexStyleStr(field,tagName) {
    if (field['flex' + tagName] == 'custom' && (field['flexGrow' + tagName] || field['flexGrow' + tagName] || field['flexBasis' + tagName]) ) {
      let str = `${field['flexGrow' + tagName]} ${field['flexGrow' + tagName]} ${field['flexBasis' + tagName]}`;
      return str;
    }
    else {
      return field['flex' + tagName];
      
    }
  }
  
}