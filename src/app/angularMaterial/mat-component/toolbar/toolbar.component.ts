import { ChangeDetectorRef, Component, ElementRef, HostListener, OnInit, ViewChild } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { FieldConfig, Viewport } from "../../field.interface";
import { ServiceService } from "src/app/provider/service.service";
import { PROPERTY_TYPES, WidgetService } from "src/app/provider/materialDataObj";
import { FxFLexFillClass } from "src/app/provider/fxFlexFillClass";
import { ReplaySubject } from "rxjs";
import { GeneralEvents } from "src/app/provider/data/generalEvents";
import { environment } from "src/environments/environment";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { ResizeEvent } from "angular-resizable-element";
import { takeUntil } from "rxjs/operators";
import { NgxDndEvent } from "src/app/model/ngx-dnd.model";
import { ToolbarRowWidget } from "src/app/provider/data/mat-toolbar/mat-toolbar-row";
import { ContainerUtilService } from "src/app/provider/containers/container-util.service";
import { TableProcessorService, ProcessControlsResult } from "src/app/provider/data/extTable/table-processor.service";
import { ObjectUtilService } from "src/app/provider/utils/object-util.service";
import { UpdateDraggedArrayService } from "src/app/provider/utils/update-dragged-arr.service";
import { WidgetsCustomStylingService } from "src/app/provider/widgets-custom-styling.service";
import { NumberUtilService } from "src/app/provider/utils/number-util.service";
import { OuterTagCssHandlerService } from "src/app/provider/outer-tag-css-handler.service";
import { BreakpointStylesUtilService } from "src/app/provider/breakpoint-styles-util.service";

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',

})
export class ToolbarComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  preview: boolean = false;
  pageData: any = {};
  variableList: any = [];
  customStyle: any;
  customStyles: any;
  childCustomStyle = {};
  childCustomStyleToolbarRow = [];
  sizeViewport;
  arr = [];
  public moveItem = true;
  viewport: Viewport;
  
  setMoveOnMouseDown() {
    this.moveItem = false;
  }
  setMoveOnMouseUp() {
    this.moveItem = true;
  }

  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private numberUtil: NumberUtilService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    if (!environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
    }
  }
  selectedControl = {};

  container(field) {
    if (field) {
      if (['flexLayout', 'grid', 'matTable', 'card', 'sideNav', 'accordion', 'toolbar', 'matExpansionPanel', 'tab', 'form', 'tabGroup', 'stepper'].includes(field.type)) {
        return true;
      }
      else {
        return false
      }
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  
  async onDrop(dropResult: NgxDndEvent<FieldConfig>, updateValueIn: string, index?: number) {
    let droppedResult;
    if (updateValueIn === 'value') {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field.value, dropResult, this.field);
      if (droppedResult) {
        this.field.value = droppedResult.value
      }
    }
    if (updateValueIn === 'nestedValue') {
      droppedResult = this.containerUtil.getDroppedWidgets(this.field.value[index].value, dropResult, this.field);
      if (droppedResult) {
        this.field.value[index].value = droppedResult.value
      }
    }
    if (droppedResult) {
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
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile", "matExpansionPanel"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  // to select child of container
  selectControl(field: FieldConfig) {
    if (this.from !== 'preview') {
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
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = (event.rectangle.width).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'width').value = (event.rectangle.width).toString() + 'px';
          if (this.field.fxLayout == undefined) {
            element.fxFlex = undefined;
          }
          else if (['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          if (isNaN(element.height)) {
            element.height = 0;
          }
          element.height = (element.height + event.edges.bottom).toString() + 'px';
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.bottom).toString() + "px";
          if (this.field.fxLayout == undefined) {
            element.fxFlex = undefined;
          }
          else if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = (element.height + event.edges.top).toString() + "px";
          element.properties.find(prop => prop.changeableKey === 'height').value = (element.height + event.edges.top).toString() + "px";

          if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        this.cd.detectChanges();
        this.service.draggedArray.next(this.draggedArray);
      } else if (Array.isArray(element.value)) {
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
    this.group = this.createControl();
    this.setChildCustomStyles();
  }
  getVariable(id) {
    if (this.variableList.length > 0) {
      return this.variableList.find(vr => vr.id === id);
    }
  }
  setVariable(field, findProp, prop) {
    let fProp = field[findProp].find(p => p.changeableKey === prop);
    let id;
    if (fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType === "exVariable") {
      id = fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if (variable && fProp.value && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop] = this.service.getValueOfVariable(variable, fProp.value).actualValue;
      }
      return field;
    }
    else {
      return field;
    }
  }
  resetItems() {
    this.service.selectedTab.next('');
  }
  onRightClick(event, field) {
    event.stopPropagation();
    this.service.openContextMenu(event, field);
  }

  setChildCustomStyles() {
    this.childCustomStyleToolbarRow = [];
    for (let index = 0; index < this.field?.value?.length; index++) {
      const step = this.field?.value[index];
      this.childCustomStyleToolbarRow.push(this.outerTagCssHandler.setOuterTagStylesForControls(step?.value, this.viewport));
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    if (field?.type === "toolbar") {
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
      if (field?.type == 'toolbar' && field.value.length) {
        this['childCustomStyle'] = {};
        let stylesToLoadParent: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, '', viewport);
        field.value.forEach((element, index) => {
          let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(element, '', viewport);
          let toolbarChildStyles = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
          if (stylesToLoadParent && stylesToLoadParent['height'] && !toolbarChildStyles['height']) {
            toolbarChildStyles['height'] = `${this.numberUtil.convertToNumber(stylesToLoadParent['height']) - 75}px`;
          }
          this.childCustomStyle[element.id] = toolbarChildStyles;
        });
      }
    }
  }

  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setChildCustomStyles();
    }
  }
}
