import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { TableProcessorService, ProcessControlsResult } from 'src/app/provider/data/extTable/table-processor.service';
import { FxFLexFillClass } from 'src/app/provider/fxFlexFillClass';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { environment } from 'src/environments/environment';
import { FieldConfig, Viewport } from '../../field.interface';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';
@Component({
  selector: 'app-mat-expansion-panel',
  templateUrl: './mat-expansion-panel.component.html',
  styleUrls: ['./mat-expansion-panel.component.scss']
})
export class MatExpansionPanelComponent implements OnInit {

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
  customStyle;
  customStylePanelHeader;
  customStylePanelActions;
  customStylePanelTitle;
  customStylePanelDescription;
  customStyleFlex;
  customStylePanelHeaderFlex;
  customStylePanelActionsFlex;
  customStylePanelTitleFlex;
  customStylePanelDescriptionFlex;
  childCustomStyleContent;
  childCustomStyleActions;
  childCustomStyleTitle;
  childCustomStyleDescription;
  preview:boolean=false;
  pageData: any = {};
  variableList:any=[];
  sizeViewport;
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private variableService: VariableService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private customStylingService: WidgetsCustomStylingService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
    }
   }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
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

    }
    else{
      this.preview=true;
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }

  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>, index: number, type?) {
    let droppedResult
    if (type == 'title') {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field?.value[index]?.value[0].value, dropResult, this.field);
    } else if (type == 'description') {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field?.value[index]?.value[1].value, dropResult, this.field);
    } else if (type == 'header') {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field?.value[index]?.value[2].value, dropResult, this.field);
    } else {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field?.value[index]?.value, dropResult, this.field);
    }

    if (droppedResult) {
      if (type == 'title') {
        this.field.value[index].value[0].value = droppedResult.value;
      } else if (type == 'description') {
        droppedResult = this.containerUtil.getDroppedWidgets(this.field?.value[index]?.value[1].value, dropResult, this.field);
        this.field.value[index].value[1].value = droppedResult.value;
      } else if (type == 'header') {
        this.field.value[index].value[2].value = droppedResult.value;
      } else {
        this.field.value[index].value = droppedResult.value;
      }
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
    let group = this.fb.group({});
    this.field.value.forEach(element => {
     group=this.service.addControl(element.value, group);
    });
    return group;
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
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
  selectedControl={};
  container(field){
    if(field){
      if(['tree','flexLayout','grid','matTable','card','sideNav','accordion','toolbar','matExpansionPanel','tab','form','tabGroup','stepper'].includes(field.type)){
        return true;
      }
      else{
        return false
      }
    }
  }


  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;

          if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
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
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
    // this.resizeItem(event, field, this.draggedArray);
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
    this.setChildCustomStyles();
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

  setChildCustomStyles() {
    this.childCustomStyleTitle = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[2].value[0].value, this.viewport);
    this.childCustomStyleDescription = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[2].value[1].value, this.viewport);
    this.childCustomStyleActions = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[1].value, this.viewport);
    this.childCustomStyleContent = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[0].value, this.viewport);
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
        this['customStyleFlex'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true, true);
      }
      else {
        if (['PanelHeader', 'PanelActions', 'PanelTitle', 'PanelDescription'].includes(tag.tagName)) {
          this['customStyle' + tag.tagName + 'Flex'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true, true)
          this['customStyle' + tag.tagName + 'Flex']['height'] = "100%";
          this['customStyle' + tag.tagName + 'Flex']['width'] = "100%";
        }
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }

  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setChildCustomStyles();
    }
  }



}
