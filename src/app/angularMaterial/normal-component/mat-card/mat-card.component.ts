import { Component, OnInit, ChangeDetectorRef, HostListener, ElementRef, ViewChild, } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { PROPERTY_TYPES, WidgetService } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { ProcessControlsResult, TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';


@Component({
  selector: 'app-mat-card',
  templateUrl: './mat-card.component.html',
  styleUrls: ['./mat-card.component.scss']
})

export class MatCardComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: any;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  fxlayout: any;
  fxlayoutalign: any;
  fxlayoutHeader: any;
  fxlayoutalignHeader: any;
  fxlayoutContent: any;
  fxlayoutalignContent: any;
  fxlayoutAction: any;
  fxlayoutalignAction: any;
  fxlayoutFooter: any;
  fxlayoutalignFooter: any;
  fxlayoutGroup: any;
  fxlayoutalignGroup: any;
  preview:boolean=false;
  dndClass={};
  selectedControl = {};
  pageData: any = {};
  variableList:any=[];
  customStyle={};
  customStyleFlex={};
  customStyleContent={};
  customStyleHeader={};
  customStyleFooter={};
  customStyleAction={};
  customStyleContentFlex={};
  customStyleHeaderFlex={};
  customStyleFooterFlex={};
  customStyleActionFlex={};
  customStyleGroup={};
  customStyleTitle={};
  customStyleSubTitle={};
  customStyleAvatar={};
  customStyleCardImage={};
  customStyleGroupImage={};
  childCustomStyleHeader: any = {};
  childCustomStyleContent: any = {};
  childCustomStyleAction: any = {};
  childCustomStyleFooter: any = {};
  viewport: Viewport;
  sizeViewport;
  
  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private variableService: VariableService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    public widgetService: WidgetService,
    private customStylingService: WidgetsCustomStylingService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private breakpointStyleUtil: BreakpointStylesUtilService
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
        this.draggedArray = success;;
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
      this.dndClass['dnd-container-card'] = this.preview;

    }
    else{
      this.preview=true;
      this.dndClass['dnd-container-card'] = this.preview;
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    // this.service.setStyles(this.field,'card');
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

  private createControl() {
    let group = this.fb.group({});
    this.field.value.forEach(element => {
     group=this.service.addControl(element.value, group);
    });
    return group;
  }

  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.top;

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

  onResizeEnd(event: ResizeEvent, field) {
    // this.resizeItem(event, field, this.draggedArray);
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
  }

  @ViewChild('cardd') card: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.card) {
      this.card.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }

  customField
  setField(field) {
    if(environment.library){
      this.from="preview";
    }
    console.log(field);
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
    if (field) {
      this.customField = {};
      this.customField = { ...field };
    }
    this.setDataAndStyle();
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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
        if (variable && fProp.value && fProp.type != "imgSource" && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
          field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
        } else if (variable && fProp.value && fProp.type == "imgSource" && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
          field[prop] = {
            type: "Url",
            url: this.service.getValueOfVariable(variable, fProp.value).actualValue
          };
        }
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

  setChildCustomStyles() {
    this.childCustomStyleHeader = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[3].value, this.viewport);
    this.childCustomStyleContent = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[0].value, this.viewport);
    this.childCustomStyleAction = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[1].value, this.viewport);
    this.childCustomStyleFooter = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value[2].value, this.viewport);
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
        if (['Content', 'Header', 'Footer', 'Action'].includes(tag.tagName)) {
          this['customStyle' + tag.tagName + 'Flex'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true, true)
          this['customStyle' + tag.tagName + 'Flex']['height']="100%";
          this['customStyle' + tag.tagName + 'Flex']['width']="100%";
        }
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }


  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setChildCustomStyles()
    }
  }
  showDroppable(value) {
    if (this.from=='preview' && value.length > 0) {
      return true
    } else if (this.from !== 'preview') {
      return true;
    }
    return false;
  }
}
