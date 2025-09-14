import {
  ChangeDetectorRef,
  Component,
  HostListener,
  Injector,
  OnInit,
  ViewChild,
} from "@angular/core";
import { ServiceService } from "../../../provider/service.service";
import { ErrorStateMatcher } from "@angular/material/core";
import { PROPERTY_TYPES } from "src/app/provider/materialDataObj";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { environment } from "src/environments/environment";
import { GeneralEvents } from "src/app/provider/data/generalEvents";
import { FlatTreeControl, NestedTreeControl } from "@angular/cdk/tree";
import { NgxDndEvent } from "src/app/model/ngx-dnd.model";
import { ResizeEvent } from "angular-resizable-element";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
  MatTreeNestedDataSource,
} from "@angular/material/tree";
import { FormGroup, UntypedFormBuilder } from "@angular/forms";
import { FieldConfig, Viewport } from "../../field.interface";
import { takeUntil } from "rxjs/operators";
import { ReplaySubject } from "rxjs";
import { MatDialog } from "@angular/material/dialog";
import { WidgetsCustomStylingService } from "src/app/provider/widgets-custom-styling.service";
import { ProcessControlsResult, TableProcessorService } from "src/app/provider/data/extTable/table-processor.service";
import { ObjectUtilService } from "src/app/provider/utils/object-util.service";
import { UpdateDraggedArrayService } from "src/app/provider/utils/update-dragged-arr.service";
import { ContainerUtilService } from "src/app/provider/containers/container-util.service";
import { BreakpointStylesUtilService } from "src/app/provider/breakpoint-styles-util.service";

export class TodoItemFlatNode {
  name: string;
  level: number;
  expandable: boolean;
  disabled: any;
  matTreeNodePadding: any;
  matTreeNodePaddingIndent: any;
}

@Component({
  selector: "app-tree",
  templateUrl: "./tree.component.html",
  styleUrls: ["./tree.component.scss"],
})
export class TreeComponent extends GeneralEvents implements OnInit {
  viewport: Viewport;
  treeControl = new FlatTreeControl<any>(
    (node) => node.level,
    (node) => node.expandable
  );
  field: any;
  nestedTreeControl = new NestedTreeControl<any>((node) => node.children);
  nestedDataSource = new MatTreeNestedDataSource();
  hasChildNested = (_: number, node: any) =>
    !!this.evaluate(node, this.field.children);

  addNewItem(node: TodoItemFlatNode) {
    this.treeControl.expand(node);
  }

  private _transformer = (node: any, level: number) => {
    return {
      expandable:
        !!this.evaluate(node, this.field.children),
      name: this.evaluate(node, this.field.optionDisplayKey),
      disabled: this.evaluate(node, this.field.nodeDisabled),
      matTreeNodePaddingIndent: this.getTreeNodePaddingIndent(node, level),
      matTreeNodePadding: this.evaluate(node, this.field.matTreeNodePadding) ? this.evaluate(node, this.field.matTreeNodePadding) : this.field.matTreeNodePadding,
      level: level,
    };
  };
  getTreeNodePaddingIndent = (node, level) => {
    let property = this.field?.properties.filter(prop => prop.changeableKey == "matTreeNodePaddingIndent")[0];
    if (property.variable.variableType == "expression") {
      return eval(this.field.matTreeNodePaddingIndent);
    }
    return this.evaluate(node, this.field.matTreeNodePaddingIndent) ? this.evaluate(node, this.field.matTreeNodePaddingIndent) : this.field.matTreeNodePaddingIndent
  }
  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  constructor(
    public service: ServiceService,
    private variableService: VariableService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    public matdialog:MatDialog,
    public inject:Injector,
    public customStylingService: WidgetsCustomStylingService,
    private objectUtilService: ObjectUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private containerUtils: ContainerUtilService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    super(service,matdialog,inject);
  }
  hasChild = (_: number, node: any) => node.expandable;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  group: FormGroup;
  draggedArray: any = [];
  preview: boolean = false;
  customStyles: any;
  applyFxFlexFill = false;
  pageData: any = {};
  customStyleMatButtonToggle: any;
  customStyle: any;
  customStyleMatTreeNode: any;
  customStyleMatNestedTreeNode: any;
  customStyleIconButton: any;
  variableList: any = [];
  objectIcon;
  dndClass = {};
  mainDraggedArray: any = [];
  currentPageInfo: any;
  from: any;
  variableBind: any = "";
  selectedField: any = null;
  show: boolean = false;
  txtChanged: string;
  clearbind: boolean = false;
  fxFlexChildMap: any = {};
  formevent: any;
  formfield: any;
  customStyleMatMenu;
  customStyleMatMenuItem;
  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  fxFlexOrderChildMap:any={};
  fxFlexOffsetChildMap:any={};
  fxFlexMap: any = {};
  fxFlexOrderMap: any = {};
  fxFlexOffsetMap: any = {};
  fxFlexAlignMap: any = {};
  fxLayoutGapMap: any = {};
  fxFlexAlignChildMap:any={};
  resize: any = {};
  selectedControl = {};
  @ViewChild("childMenu") public childMenu;
  container(field) {
    if (field) {
      if (
        [
          "tree",
          "flexLayout",
          "grid",
          "matTable",
          "card",
          "sideNav",
          "accordion",
          "toolbar",
          "matExpansionPanel",
          "tab",
          "form",
          "tabGroup",
          "stepper",
        ].includes(field.type)
      ) {
        return true;
      } else {
        return false;
      }
    }
  }
  setFlexChildProps(field){
    for (let index = 0; index < field?.value?.length; index++) {
      const controlField = field.value[index];
      if(controlField.type!=='tabLabel' &&  controlField.type!=='tabContent'){
        this.setFlexChildProps(controlField);
      }
      if(Array.isArray(controlField.value) && controlField.value.length>0){
        this.setFlexChildProps(controlField);
      }
    }
  }
  onRightClick(event, field) {
    event.stopPropagation();
    this.service.openContextMenu(event, field);
  }
  setSuffixOrPrefix(field) {
    const fieldKeys = Object.keys(field);
    this.objectIcon = {};
    this.objectIcon["customStyle"] = this.customStyleIconButton;

    fieldKeys?.forEach((element) => {
      if (element.includes("IconButton")) {
        let key = element;
        key = key.replace("IconButton", "");
        this.objectIcon[key] = field[element];
      }
    });
  }
  @HostListener("window:resize", ["$event"])
  onResize(event) {}
  onResizeEnd(event: ResizeEvent, field) {
    this.service.resizeItem(event, this.field, field, this.draggedArray);
    this.cd.detectChanges();
    this.service.draggedArray.next(this.draggedArray);
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
  }
  resetItems() {
    this.service.selectedTab.next("");
  }
  ngOnInit() {
    this.dataSource.data = this.field.options;
    this.nestedDataSource.data = this.field.options;
    if (!environment.library) {
      this.service.currentDraggedArray.subscribe((success) => {
        this.draggedArray = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      if (this.field.from !== "rightSideBar") {
      }
    }
    this.service.selectedFieldSubject
      .pipe(takeUntil(this.destroyed$))
      .subscribe((selectedField) => {
        this.selectedField = this.service.selectedField;
        this.resize = {};
        this.selectedControl = {};
        if (this.selectedField) {
          this.resize[this.selectedField.id] = true;
          this.selectedControl[this.selectedField.id] = true;
        }
      });
    if (this.from === "preview") {
      this.preview = false;
      this.dndClass["dnd-container-no-space"] = this.preview;
    } else {
      this.preview = true;
      this.dndClass["dnd-container-no-space"] = this.preview;
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.group = this.createControl();
  }

  onDrop(dropResult: NgxDndEvent<any>, index: number) {
    let controls = this.containerUtils.getDroppedWidgets(this.field.value[index].value, dropResult, this.selectedField)?.value;
    // this.group = this.service.createControl(controls)
    this.drop(controls,index);
  }
  async drop(dropResult: FieldConfig[], index: number) {
    this.field.value[index].value = dropResult;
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
      draggedArray = this.objectUtilService.copyObject(this.service.checkWidgetInsideComponent(draggedArray, false, false));
      this.service.draggedArray.next(draggedArray);
    }
  }
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  selectControl(field: FieldConfig) {
    if (this.from !== "preview") {
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
      this.service.selectedTab.next("property");
    }
  }

  delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(
    draggedArray: FieldConfig[],
    field: FieldConfig,
    controlField: FieldConfig
  ) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (
        [
          "tree",
          "form",
          "grid",
          "gridTile",
          "flexLayout",
          "panelContent",
          "panelActions",
          "panelHeader",
          "card",
          "cardContent",
          "cardAction",
          "cardFooter",
          "cardHeader",
          "cardGroup",
          "stepper",
          "step",
          "accordion",
          "toolbar",
          "matExpansionPanel",
        ].includes(draggedArray[i].type)
      ) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if (draggedArray[i].id === field.id) {
        for (let j = 0; j < draggedArray[i].value.length; j++) {
          if (draggedArray[i].value[j].id === controlField.id) {
            draggedArray[i].value.splice(j, 1);
          }
        }
      }
    }
    return draggedArray;
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(
    draggedArray: FieldConfig[],
    dropResult: NgxDndEvent<FieldConfig>
  ) {
    dropResult.value.formField = true;
    draggedArray.forEach((element) => {
      if (
        [
          "flexLayout",
          "form",
          "grid",
          "gridTile",
          "matExpansionPanel",
          "tree",
        ].includes(element.type)
      ) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  setFlexProps(field, property, container) {
    let map = {};
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const fieldName = this.responsiveSuffixes[index];
      if (container == '') {
        if (fieldName === '' && field[property]) {
          map[property] = field[property];
        }
        else if (field[property + fieldName]) {
          map[property + fieldName] = field[property + fieldName];
        }
      }
      else {
        if (fieldName === '' && field[property + container]) {
          map[property + container] = field[property + container];
        }
        else if (field[property + container + fieldName]) {
          map[property + container + fieldName] = field[property + container + fieldName];
        }
      }
    }
    return map;
  }
  setfxChildMaps(field) {
    this.fxFlexMap['fxFlex'] = this.setFlexProps(field, 'fxFlex', '');
    this.fxFlexMap['fxFlexMatListItem'] = this.setFlexProps(field, 'fxFlex', 'MatListItem');
    this.fxFlexMap['fxFlexMatSelectionList'] = this.setFlexProps(field, 'fxFlex', 'MatSelectionList');
    this.fxFlexMap['fxFlexMatSelectionListOption'] = this.setFlexProps(field, 'fxFlex', 'MatSelectionListOption');
    this.fxFlexMap['fxFlexMatNavList'] = this.setFlexProps(field, 'fxFlex', 'MatNavList');
    this.fxFlexMap['fxFlexMatNavListItem'] = this.setFlexProps(field, 'fxFlex', 'MatNavListItem');
    this.fxFlexMap['fxFlexMatActionList'] = this.setFlexProps(field, 'fxFlex', 'MatActionList');
    this.fxFlexMap['fxFlexMatActionListItem'] = this.setFlexProps(field, 'fxFlex', 'MatActionListItem');
    
    this.fxFlexOrderMap['fxFlexOrder'] = this.setFlexProps(field, 'fxFlexOrder', '');
    this.fxFlexOrderMap['fxFlexOrderMatListItem'] = this.setFlexProps(field, 'fxFlexOrder', 'MatListItem');
    this.fxFlexOrderMap['fxFlexOrderMatSelectionList'] = this.setFlexProps(field, 'fxFlexOrder', 'MatSelectionList');
    this.fxFlexOrderMap['fxFlexOrderMatSelectionListOption'] = this.setFlexProps(field, 'fxFlexOrder', 'MatSelectionListOption');
    this.fxFlexOrderMap['fxFlexOrderMatNavList'] = this.setFlexProps(field, 'fxFlexOrder', 'MatNavList');
    this.fxFlexOrderMap['fxFlexOrderMatNavListItem'] = this.setFlexProps(field, 'fxFlexOrder', 'MatNavListItem');
    this.fxFlexOrderMap['fxFlexOrderMatActionList'] = this.setFlexProps(field, 'fxFlexOrder', 'MatActionList');
    this.fxFlexOrderMap['fxFlexOrderMatActionListItem'] = this.setFlexProps(field, 'fxFlexOrder', 'MatActionListItem');
    
    this.fxFlexOffsetMap['fxFlexOffset'] = this.setFlexProps(field, 'fxFlexOffset', '');
    this.fxFlexOffsetMap['fxFlexOffsetMatListItem'] = this.setFlexProps(field, 'fxFlexOffset', 'MatListItem');
    this.fxFlexOffsetMap['fxFlexOffsetMatSelectionList'] = this.setFlexProps(field, 'fxFlexOffset', 'MatSelectionList');
    this.fxFlexOffsetMap['fxFlexOffsetMatSelectionListOption'] = this.setFlexProps(field, 'fxFlexOffset', 'MatSelectionListOption');
    this.fxFlexOffsetMap['fxFlexOffsetMatNavList'] = this.setFlexProps(field, 'fxFlexOffset', 'MatNavList');
    this.fxFlexOffsetMap['fxFlexOffsetMatNavListItem'] = this.setFlexProps(field, 'fxFlexOffset', 'MatNavListItem');
    this.fxFlexOffsetMap['fxFlexOffsetMatActionList'] = this.setFlexProps(field, 'fxFlexOffset', 'MatActionList');
    this.fxFlexOffsetMap['fxFlexOffsetMatActionListItem'] = this.setFlexProps(field, 'fxFlexOffset', 'MatActionListItem');
    
    this.fxFlexAlignMap['fxFlexAlign'] = this.setFlexProps(field, 'fxFlexAlign', '');
    this.fxFlexAlignMap['fxFlexAlignMatListItem'] = this.setFlexProps(field, 'fxFlexAlign', 'MatListItem');
    this.fxFlexAlignMap['fxFlexAlignMatSelectionList'] = this.setFlexProps(field, 'fxFlexAlign', 'MatSelectionList');
    this.fxFlexAlignMap['fxFlexAlignMatSelectionListOption'] = this.setFlexProps(field, 'fxFlexAlign', 'MatSelectionListOption');
    this.fxFlexAlignMap['fxFlexAlignMatNavList'] = this.setFlexProps(field, 'fxFlexAlign', 'MatNavList');
    this.fxFlexAlignMap['fxFlexAlignMatNavListItem'] = this.setFlexProps(field, 'fxFlexAlign', 'MatNavListItem');
    this.fxFlexAlignMap['fxFlexAlignMatActionList'] = this.setFlexProps(field, 'fxFlexAlign', 'MatActionList');
    this.fxFlexAlignMap['fxFlexAlignMatActionListItem'] = this.setFlexProps(field, 'fxFlexAlign', 'MatActionListItem');
    
    this.fxLayoutGapMap['fxLayoutGap'] = this.setFlexProps(field, 'fxLayoutGap', '');
    this.fxLayoutGapMap['fxLayoutGapMatListItem'] = this.setFlexProps(field, 'fxLayoutGap', 'MatListItem');
    this.fxLayoutGapMap['fxLayoutGapMatSelectionList'] = this.setFlexProps(field, 'fxLayoutGap', 'MatSelectionList');
    this.fxLayoutGapMap['fxLayoutGapMatSelectionListOption'] = this.setFlexProps(field, 'fxLayoutGap', 'MatSelectionListOption');
    this.fxLayoutGapMap['fxLayoutGapMatNavList'] = this.setFlexProps(field, 'fxLayoutGap', 'MatNavList');
    this.fxLayoutGapMap['fxLayoutGapMatNavListItem'] = this.setFlexProps(field, 'fxLayoutGap', 'MatNavListItem');
    this.fxLayoutGapMap['fxLayoutGapMatActionList'] = this.setFlexProps(field, 'fxLayoutGap', 'MatActionList');
    this.fxLayoutGapMap['fxLayoutGapMatActionListItem'] = this.setFlexProps(field, 'fxLayoutGap', 'MatActionListItem');
  }
  setFxLayoutAlign(field: any, container: string) {
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if (variableName === '' || fieldName === '') {
        if (field['fxLayoutAlignh' + container] !== undefined && field['fxLayoutAlignv' + container] === undefined) {
          this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container] = field['fxLayoutAlignh' + container];
        }
        else if (field['fxLayoutAlignv' + container] !== undefined && field['fxLayoutAlignh' + container] === undefined) {
          this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container] = field['fxLayoutAlignv' + container];
        }
        else if (field['fxLayoutAlignh' + container] !== undefined && field['fxLayoutAlignv' + container] !== undefined) {
          this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container] = field['fxLayoutAlignh' + container] + ' ' + field['fxLayoutAlignv' + container];
        }
        else {
          this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container] = undefined;
        }
      }
      else if (field['fxLayoutAlignh' + container + fieldName] !== undefined && field['fxLayoutAlignv' + container + fieldName] === undefined) {
        this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container + fieldName] = field['fxLayoutAlignh' + container + fieldName];
      }
      else if (field['fxLayoutAlignv' + container + fieldName] !== undefined && field['fxLayoutAlignh' + container + fieldName] === undefined) {
        this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container + fieldName] = field['fxLayoutAlignv' + container + fieldName];
      }
      else if (field['fxLayoutAlignh' + container + fieldName] !== undefined && field['fxLayoutAlignv' + container + fieldName] !== undefined) {
        this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container + fieldName] = field['fxLayoutAlignh' + container + fieldName] + ' ' + field['fxLayoutAlignv' + container + fieldName];
      }
      else {
        this['fxLayoutAlignMap' + container]['fxLayoutAlign' + container + fieldName] = undefined;
      }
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
      this.variableService
        .getVariablesByPageId(
          this.service.currentPageData.pid || this.pageData?.pid
        )
        .subscribe((res) => {
          this.variableList = res;
          PROPERTY_TYPES.forEach((prop) => {
            if (field[prop] && field[prop].length > 0) {
              field[prop].forEach((element) => {
                this.field = this.setVariable(
                  field,
                  prop,
                  element.changeableKey
                );
              });
            }
          });
          this.setSuffixOrPrefix(this.field);
        });
    } else {
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    this.group = this.createControl();
    this.dndClass[this.field.class] = true;
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  getVariable(id) {
    if (this.variableList.length > 0) {
      return this.variableList.find((vr) => vr.id === id);
    }
  }
  setVariable(field, findProp, prop) {
    const fProp = field[findProp].find((p) => p.changeableKey === prop);
    let id;
    if (
      fProp &&
      fProp.variable &&
      fProp.variable.variableData &&
      fProp.variable.variableType === "exVariable"
    ) {
      id = fProp.variable.variableData.id;
      const variable = this.getVariable(id);
      if (
        variable &&
        fProp.value &&
        !["restApi", "serviceVariable"].includes(variable.targetAction)
      ) {
        field[prop] = this.service.getValueOfVariable(
          variable,
          fProp.value
        ).actualValue;
      }
      return field;
    } else {
      return field;
    }
  }

  evaluate(item, expression) {
    try {
      expression = eval(expression);
    } catch {}
    return expression;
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


  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }
}
