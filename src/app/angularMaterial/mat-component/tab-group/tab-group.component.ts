import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { TableProcessorService, ProcessControlsResult } from 'src/app/provider/data/extTable/table-processor.service';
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
  preview:boolean=false;
  customStyle;
  customStyleTab;
  customStyleAnchor;
  customStyleTabNav;
  pageData: any = {};
  variableList:any=[];
  sizeViewport;

  childCustomStyleTabNav: any = {};
  childCustomStyleTabGroup: any = {};
  childCustomStyleTabLabel: any = [];
  childCustomStyleTabContent: any = [];
  viewport: Viewport;


  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private variableService: VariableService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private customStylingService: WidgetsCustomStylingService,
    private outerTagCssHandler: OuterTagCssHandlerService,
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
        if (this.selectedField){
          this.resize[this.selectedField.id] = true;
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

  async onDrop(dropResult: NgxDndEvent<FieldConfig>, tabIndex: number, updateValueIn: number) {
    let droppedResult = this.containerUtil.getDroppedWidgets(this.field.value[tabIndex].value[updateValueIn].value, dropResult, this.field);
    if(droppedResult){
      this.field.value[tabIndex].value[updateValueIn].value = droppedResult.value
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
      if (this.service.selectedField) {
        previousField = this.service.selectedField;
      }
    });
    if (previousField) {
      if (previousField['id'] === field['id']) {
        return;
      }
    }
    this.service.selectedTab.next('property');
    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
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
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
      this.service.selectedTab.next('property');
    }
  }

 

  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id && field.type !=="step"){
        if (event.edges.right || event.edges.left) {
          element.width = (event.rectangle.width).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'width').value = (event.rectangle.width).toString() + "px";

          if (this.field.fxLayout && ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = (element.height + event.edges.bottom).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.bottom).toString() + "px";

          if ( this.field.fxLayout && ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = (element.height + event.edges.top).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.top).toString() + "px";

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
    // this.resizeItem(event, field, this.draggedArray);
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setChildCustomStyles();
  }
  getVariable(id){ 
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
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

  setChildCustomStyles() {
    this.childCustomStyleTabNav = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value, this.viewport);
    this.childCustomStyleTabGroup = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value, this.viewport);
    for (let index = 0; index < this.field?.value?.length; index++) {
      const element = this.field.value[index];
      this.childCustomStyleTabLabel.push(this.outerTagCssHandler.setOuterTagStylesForControls(element?.value[0]?.value, this.viewport));
      this.childCustomStyleTabContent.push(this.outerTagCssHandler.setOuterTagStylesForControls(element?.value[1]?.value, this.viewport));
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
      else if (tag.tagName == 'TabNav' && field.tabOrNav === "tabNav") {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true)
      }
      else if (tag.tagName == 'tabGroup') {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true)
      }
      else {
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
