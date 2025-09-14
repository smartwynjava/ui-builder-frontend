import { ChangeDetectorRef, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject, of } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { ProcessControlsResult, TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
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
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  preview:boolean=false;
  selectedControl = {};
  pageData: any = {};
  variableList:any=[];
  sizeViewport;
  customStyle;
  customStyleSideNav;
  customStyleSideNavLeft;
  customStyleSideNavRight;
  customStyleSideNavContent;
  customStyleDrawer;
  customStyleDrawerLeft;
  customStyleDrawerRight;
  customStyleDrawerContent;

  childCustomStyleSideNavLeft: any = {};
  childCustomStyleSideNavRight: any = {};
  childCustomStyleSideNavContent: any = {};
  viewport: Viewport;

  constructor(  public service: ServiceService,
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
  container(field){
    if(field){
      if(['tree','flexLayout','grid','matTable','card','sideNav','accordion','toolbar','toolbar','matExpansionPanel','tab','form','tabGroup','stepper'].includes(field.type)){
        return true;
      }
      else{
        return false
      }
    }
  }
  ngOnInit(): void {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = this.service.selectedField;
        this.resize = {};
        this.selectedControl = {};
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
  async onDrop(dropResult: NgxDndEvent<FieldConfig>, index: number) {
    let droppedResult = this.containerUtil.getDroppedWidgets(this.field.value[index].value, dropResult, this.field);
    if (droppedResult) {
      this.field.value[index].value = droppedResult.value;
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
  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.isFormField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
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

  private createControl() {
    let group = this.fb.group({});
    this.field.value.forEach(element => {
     group=this.service.addControl(element.value, group);
    });
    return group;
  }
  delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }
  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (['tree','form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','stepper','step','toolbar','accordion','matExpansionPanel','sideNav'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if(["cardContent","cardAction","cardHeader","cardFooter","sideNavLeft","sideNavRight","sideNavContainer"].includes(draggedArray[i].type)){
        draggedArray[i].value = draggedArray[i].value.filter((item) => {
          return item.id !== controlField.id;
        })
      }
      else{

        if (draggedArray[i].id === field.id) {
          for (let j = 0; j < draggedArray[i].value.length; j++) {
            if (draggedArray[i].value[j].id === controlField.id) {
              draggedArray[i].value.splice(j, 1)
            }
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
          element.width = (event.rectangle.width).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'width').value = (event.rectangle.width).toString() + "px";

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = (element.height + event.edges.bottom).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.bottom).toString() + "px";

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = (element.height + event.edges.top).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.top).toString() + "px";

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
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
  // dragLeft(event){
  //   console.log("drag",event);
  //   debugger;
  //   event.sourceComponent.cancel.emit();
  // }
  onResizeEnd(event: ResizeEvent, field) {
    // this.resizeItem(event, field, this.draggedArray);
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
  }
  applyFxFlexFillMap: any  = {};

 
  @ViewChild('sideNav1') sidenav: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.sidenav) {
      this.sidenav.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }

  
  setField(field) {
    console.log(field);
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
    this.setDataAndStyle();
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setChildCustomStyles(this.field);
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

  setChildCustomStyles(field) {
    if (field?.type === 'sideNav') {
      this.childCustomStyleSideNavLeft = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[1].value, this.viewport);
      this.childCustomStyleSideNavRight = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[2].value, this.viewport);
      this.childCustomStyleSideNavContent = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[0].value, this.viewport);
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else if (tag.tagName == 'Drawer' && field?.sideNavOrDrawer === 'drawer') {
        this['customStyle' + tag?.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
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
      this.setChildCustomStyles(this.field);
    }
  }

}
