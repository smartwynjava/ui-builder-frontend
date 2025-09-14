import { ChangeDetectorRef, Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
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
import { NumberUtilService } from 'src/app/provider/utils/number-util.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-mat-stepper',
  templateUrl: './mat-stepper.component.html',
  styleUrls: ['./mat-stepper.component.scss']
})
export class MatStepperComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  preview: boolean = false;
  selectedControl = {}
  pageData: any = {};
  variableList: any = [];
  customStyle = {};
  childCustomStyle = [];
  customStyleIconStep;
  objectIconStep;
  sizeViewport;
  childCustomStyleStepper: any = {};
  childCustomStyleStep: any = [];
  stepIcon: any = {};
  viewport: Viewport;

  setSuffixOrPrefix(field) {
    let fieldKeys = Object.keys(field);
    this.objectIconStep = {};
    this.objectIconStep['customStyle'] = this.customStylingService.setStylesMainWidget(field, 'IconStep', false);
    if (field?.properties) {
      fieldKeys?.forEach(element => {
        if (element.includes("IconStep")) {
          let key = element
          key = key.replace('IconStep', '')
          this.objectIconStep[key] = field[element];
        }
      });
    }
    return this.objectIconStep;
  }

  container(field) {
    if (field) {
      if (['flexLayout', 'grid', 'matTable', 'card', 'sideNav', 'accordion','toolbar', 'matExpansionPanel', 'tab', 'form', 'tabGroup', 'stepper'].includes(field.type)) {
        return true;
      }
      else {
        return false
      }
    }
  }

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
    private numberUtil: NumberUtilService,
    private breakpointStyleUtil: BreakpointStylesUtilService

  ) {
    if (!environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
    }
  }

  ngOnInit() {
    if (!environment.library) {
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = this.service.selectedField;
        this.resize = {};
        this.selectedControl = {};
        if (this.selectedField) {
          this.resize[this.selectedField.id] = true;
          this.selectedControl[this.selectedField.id] = true;
          this.setStylesBasedOnViewPort(this.field, this.viewport);
          for (let index = 0; index < this.field?.value.length; index++) {
            const step = this.field.value[index];
            this.stepIcon[step.id] = this.setSuffixOrPrefix(step);
          }
        }
      });
    }
    this.group = this.createControl();
    if (this.from === "preview") {
      this.preview = false;
    }
    else {
      this.preview = true;
    }
  }

  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  
  async onDrop(dropResult: NgxDndEvent<FieldConfig>, index: number) {
    if (dropResult.value.type !== 'form') {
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
    else {  
      this.delete(dropResult.value);
      this.service.openSnackBar('cannot drop a form inside a step!', 'close');
    }
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {   
    dropResult.value.formField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile", "stepper"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }

  // to select child of container
  selectControl(field: FieldConfig) {
    if (environment.library) {
      return;
    }
    if (this.from !== "preview") {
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

  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout', 'panelContent', 'panelActions', 'panelHeader', 'card', 'cardContent', 'cardAction', 'cardFooter', 'cardHeader', 'stepper', 'step', 'accordion','toolbar', 'matExpansionPanel'].includes(draggedArray[i].type)) {
        if (draggedArray[i].type === "step") {
          field = draggedArray[i];
        }
        this.spliceMethod(draggedArray[i].value, field, controlField);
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
      if (element.id === field.id && field.type !== "step") {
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

          if (this.field.fxLayout && ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = (element.height + event.edges.top).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.top).toString() + "px";

          if (this.field.fxLayout && ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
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
    if (field.type !== "step") {
      this.service.resizeItem(event, this.field, field, this.draggedArray);
      this.cd.detectChanges();
      this.service.draggedArray.next(this.draggedArray);
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
    }
  }

  setField(field) {
    if (environment.library) {
      this.from = "preview";
    }
    if (field.from !== "rightSideBar" && !environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        this.variableList = res;
        PROPERTY_TYPES.forEach(prop => {
          if (field[prop] && field[prop].length > 0) {
            field[prop].forEach(element => {
              this.field = this.setVariable(field, prop, element.changeableKey);
            });
          }
        })
      })
    }
    else {
      this.field = field;
    }
    for (let index = 0; index < this.field?.value.length; index++) {
      const step = this.field.value[index];
      this.stepIcon[step.id] = this.setSuffixOrPrefix(step);
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setChildCustomStyles()
  }
  setGroup(group){
    this.group = group;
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

  setChildCustomStyles() {
    this.childCustomStyleStepper = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value, this.viewport);
    for (let index = 0; index < this.field?.value?.length; index++) {
      const step = this.field?.value[index];
      this.childCustomStyleStep.push(this.outerTagCssHandler.setOuterTagStylesForControls(step?.value), this.viewport);
    }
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
    if (field?.type == 'stepper' && field.value.length) {
      this['childCustomStyle'] = [];
      let stylesToLoadParent: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, '', viewport);
      field.value.forEach((element, index) => {
        let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(element, '', viewport);
        let stepStyles = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
        if(stylesToLoadParent && stylesToLoadParent['height']){
          stepStyles['height'] = `${this.numberUtil.convertToNumber(stylesToLoadParent['height']) - 75}px`;
        }
        this.childCustomStyle.push(stepStyles);
      });
    }
  }

  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setChildCustomStyles();
    }
  }

  checkCustomLabel(labelField) {
    return Array.isArray(labelField);
  }

}
