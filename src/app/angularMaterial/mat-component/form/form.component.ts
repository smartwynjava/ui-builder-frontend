import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ResizeEvent } from 'angular-resizable-element';
import { PROPERTY_TYPES, WidgetService } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { TableProcessorService, ProcessControlsResult } from 'src/app/provider/data/extTable/table-processor.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';


@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styles: ['.dyn-form{border: 1px solid black; border-style: dotted}']
})
export class FormComponent implements OnInit {
  customStyle;
  customStyleChild: any = {};
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  sizeViewport;

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  pageData: any = {};
  variableList:any=[];
  viewport: Viewport;


  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private variableService: VariableService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private breakpointStyleUtil: BreakpointStylesUtilService

    ) { 
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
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
    }
    else{
      this.preview=true;
      this.dndClass['dnd-container-no-space'] = this.preview;
    }
    if(!environment.library){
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  container(field){
    if(field){
      if(['flexLayout','grid','matTable','card','sideNav','accordion','toolbar','matExpansionPanel','tab','form','tabGroup','stepper','matList'].includes(field.type)){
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

  // onResizeEnd(event: ResizeEvent, field) {
  //   this.resizeItem(event, field, this.draggedArray);
  // }
  onResizeEnd(event: ResizeEvent, field) {
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
  }
  
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : ''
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

  selectControl(field: FieldConfig) {
    if(this.from!=='preview'){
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

  setField(field) {
    if(environment.library){
      this.from='preview';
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
    };
    this.customStyleChild = this.outerTagCssHandler.setOuterTagStylesForControls(this.field?.value, this.viewport);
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
  resetItems(){
    this.service.selectedTab.next('');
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

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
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
      this.customStyleChild = this.outerTagCssHandler.setOuterTagStylesForControls(this.field?.value, this.viewport);
    }
  }

}
