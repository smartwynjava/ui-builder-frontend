import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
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
import { TableUtilService } from '../../extTable/column-definition-panel/services/table-util.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-mat-list',
  templateUrl: './mat-list.component.html',
  styleUrls: ['./mat-list.component.scss']
})
export class MatListComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  pageData: any = {};
  variableList: any = [];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  applyFxFlexFillMap: any = {};
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  preview: boolean = false;
  dndClass = {};
  selectedControl = {};
  sizeViewport;
  customStyle: any = {};
  customStyleDivider: any = {};
  customStyleMatSelectionList: any = {};
  customStyleMatSelectionListOption: any = {};
  customStyleMatNavList: any = {};
  customStyleMatNavListItem: any = {};
  customStyleMatActionList: any = {};
  customStyleMatActionListItem: any = {};
  customStyleMatListItem: any = {};
  optionDisplayValue: string[] = [];
  customStyles: any;
  customStyleListItemIcon;
  objectListItemIcon;
  childCustomStyleList: any = {};
  id = "draggable1";
  viewport: Viewport;

  @ViewChild('matList1') matList: ElementRef;
  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
    private fxFlexFillClass: FxFLexFillClass,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private objectUtilService: ObjectUtilService,
    private containerUtil: ContainerUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    this.service.selectedFieldSubject.subscribe(selectedField => {
      this.selectedField = this.service.selectedField;
      this.resize = {};
      this.selectedControl = {};
      if (this.selectedField) {
        this.resize[this.selectedField.id] = true;
        this.selectedControl[this.selectedField.id] = true;
      }
    });
    this.service.currentDraggedArray.subscribe(success => {
      this.draggedArray = success;
    });
  }
  setSuffixOrPrefix(field) {
    let fieldKeys = Object.keys(field);
    this.objectListItemIcon = {};
    this.objectListItemIcon['customStyle'] = this.customStyleListItemIcon;
    if (field?.properties) {
      fieldKeys?.forEach(element => {
        if (element.includes("ListItemIcon")) {
          let key = element
          key = key.replace('ListItemIcon', '')
          this.objectListItemIcon[key] = field[element];
        }
      });
    }
  }
  ngOnInit(): void {
    if (!environment.library) {
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
        this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, window.innerWidth);
        this.field.value?.forEach(element => {
          element.value?.forEach(val => {
            this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, window.innerWidth);
          })
        });
      });
      this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = this.service.selectedField;
        this.resize = {};
        this.selectedControl = {};
        if (this.selectedField && this.selectedField.field) {
          this.resize[selectedField.field.id] = true;
          this.selectedControl[selectedField.field.id] = true;
        }
      });
    }
    this.group = this.createControl();

    if (this.from === "preview") {
      this.preview = false;
      this.dndClass['dnd-container-no-space'] = this.preview;
    }
    else {
      this.preview = true;
      this.dndClass['dnd-container-no-space'] = this.preview;
    }
    this.customStyles = {
      color: this.field?.fontColor,
      "font-style": this.field?.fontStyle,
      "font-family": this.field?.fontFamily,
      "font-size": this.field?.fontSize,
      height: this.field?.height,
      "min-height": this.field?.minHeight,
      "max-height": this.field?.maxHeight,
      "min-width": this.field?.minWidth,
      "max-width": this.field?.maxWidth,
      width: "-webkit-fill-available",
      "text-align": this.field?.textAlign,
      display: this.field?.display,
      cursor: this.field?.cursor,
      border: this.field?.border,
      "border-width": this.field?.borderWidth,
      "border-color": this.field?.borderColor,
      "border-style": this.field?.borderStyle,
      "border-radius": this.field?.borderRadius,
      margin: this.field?.margin,
      "margin-left": this.field?.marginLeft,
      "margin-right": this.field?.marginRight,
      "margin-bottom": this.field?.marginBottom,
      "margin-top": this.field?.marginTop,
      padding: this.field?.padding,
      "padding-left": this.field?.paddingLeft,
      "padding-right": this.field?.paddingRight + "",
      "padding-bottom": this.field?.paddingBottom + "",
      "padding-top": this.field?.paddingTop + "",
      background: this.field?.background,
      "background-color": this.field?.backgroundcolor,
      "background-image": this.field?.backgroundimage,
      "background-repeat": this.field?.backgroundrepeat,
      "background-attachment": this.field?.backgroundattachment,
      "background-position": this.field?.backgroundposition,
      "background-size": this.field?.backgroundsize,
      "text-shadow": this.field["textShadow"],
    };
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
    this.setFxLayoutAlign(this.field, '');
    this.setFxLayoutAlign(this.field, 'MatListItem');
    this.setFxLayoutAlign(this.field, 'MatSelectionList');
    this.setFxLayoutAlign(this.field, 'MatSelectionListOption');
    this.setFxLayoutAlign(this.field, 'MatNavList');
    this.setFxLayoutAlign(this.field, 'MatNavListItem');
    this.setFxLayoutAlign(this.field, 'MatActionList');
    this.setFxLayoutAlign(this.field, 'MatActionListItem');
    this.setFxLayout(this.field, '');
    this.setFxLayout(this.field, 'MatListItem');
    this.setFxLayout(this.field, 'MatSelectionList');
    this.setFxLayout(this.field, 'MatSelectionListOption');
    this.setFxLayout(this.field, 'MatNavList');
    this.setFxLayout(this.field, 'MatNavListItem');
    this.setFxLayout(this.field, 'MatActionList');
    this.setFxLayout(this.field, 'MatActionListItem');

  }
  setField(field) {
    if (field.from !== "rightSideBar" && !environment.library) {
      if (field.options) {
        this.getOptionDisplayValue(field);
      }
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
      this.group = this.createControl();
      this.setDataAndStyle();
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setFxLayoutAlign(this.field, '');
      this.setFxLayoutAlign(this.field, 'MatListItem');
      this.setFxLayoutAlign(this.field, 'MatSelectionList');
      this.setFxLayoutAlign(this.field, 'MatSelectionListOption');
      this.setFxLayoutAlign(this.field, 'MatNavList');
      this.setFxLayoutAlign(this.field, 'MatNavListItem');
      this.setFxLayoutAlign(this.field, 'MatActionList');
      this.setFxLayoutAlign(this.field, 'MatActionListItem');
      this.setFxLayout(this.field, '');
      this.setFxLayout(this.field, 'MatListItem');
      this.setFxLayout(this.field, 'MatSelectionList');
      this.setFxLayout(this.field, 'MatSelectionListOption');
      this.setFxLayout(this.field, 'MatNavList');
      this.setFxLayout(this.field, 'MatNavListItem');
      this.setFxLayout(this.field, 'MatActionList');
      this.setFxLayout(this.field, 'MatActionListItem');
      this.setfxChildMaps(this.field);
      this.setChildCustomStyles();
      this.setSuffixOrPrefix(this.field);
    }
    else {
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    if (this.field.class) {
      this.dndClass[this.field.class] = true;
    }
  }

  fxLayoutMap: any = {};
  fxLayoutMapMatSelectionList: any = {};
  fxLayoutMapMatSelectionListOption: any = {};
  fxLayoutMapMatNavList: any = {};
  fxLayoutMapMatNavListItem: any = {};
  fxLayoutMapMatActionList: any = {};
  fxLayoutMapMatActionListItem: any = {};
  fxLayoutMapMatListItem: any = {};
  fxLayoutAlignMap = {};
  fxLayoutAlignMapMatSelectionList: any = {};
  fxLayoutAlignMapMatSelectionListOption: any = {};
  fxLayoutAlignMapMatNavList: any = {};
  fxLayoutAlignMapMatNavListItem: any = {};
  fxLayoutAlignMapMatActionList: any = {};
  fxLayoutAlignMapMatActionListItem: any = {};
  fxLayoutAlignMapMatListItem: any = {};
  fxFlexMap: any = {};
  fxFlexOrderMap: any = {};
  fxFlexOffsetMap: any = {};
  fxFlexAlignMap: any = {};
  fxLayoutGapMap: any = {};
  fxFlex: any = {};
  fxFlexOrder: any = {};
  fxFlexOffset: any = {};
  fxFlexAlign: any = {};
  fxLayoutGap: any = {};
  fxlayoutalign = {};
  fxlayoutalignMatSelectionList: any = {};
  fxlayoutalignMatSelectionListOption: any = {};
  fxlayoutalignMatNavList: any = {};
  fxlayoutalignMatNavListItem: any = {};
  fxlayoutalignMatActionList: any = {};
  fxlayoutalignMatActionListItem: any = {};
  fxlayoutalignMatListItem: any = {};
  fxlayout = {};
  fxlayoutMatSelectionList: any = {};
  fxlayoutMatSelectionListOption: any = {};
  fxlayoutMatNavList: any = {};
  fxlayoutMatNavListItem: any = {};
  fxlayoutMatActionList: any = {};
  fxlayoutMatActionListItem: any = {};
  fxlayoutMatListItem: any = {};
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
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
  container(field) {
    if (field) {
      if (['matList', 'flexLayout', 'grid', 'matTable', 'card', 'sideNav', 'accordion', 'toolbar', 'matExpansionPanel', 'tab', 'form', 'tabGroup', 'stepper'].includes(field.type)) {
        return true;
      }
      else {
        return false
      }
    }
  }
  setFxLayout(field, container) {
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if (variableName === '' || fieldName === '') {
        if (field['fxLayoutDir' + container] && field['wrapping' + container]) {
          if (field['wrapping' + container] === 'normal') {
            this['fxLayoutMap' + container]['fxLayout' + container] = field['fxLayoutDir' + container]
          }
          else
            this['fxLayoutMap' + container]['fxLayout' + container] = field['fxLayoutDir' + container] + ' ' + field['wrapping' + container];
        }
        else if (field['fxLayoutDir' + container] && field['wrapping' + container] === undefined) {
          this['fxLayoutMap' + container]['fxLayout' + container] = field['fxLayoutDir' + container];
        }
        else if (field['wrapping' + container] && field['fxLayoutDir' + container] === undefined) {
          this['fxLayoutMap' + container]['fxLayout' + container] = field['wrapping' + container];
        }
        else if (field['fxLayoutDir' + container]) {
          this['fxLayoutMap' + container]['fxLayout' + container] = field['fxLayoutDir' + container];
        }
        else {
          this['fxLayoutMap' + container]['fxLayout' + container] = undefined;
        }
      }
      else if (field['fxLayoutDir' + container + fieldName] && field['wrapping' + container + fieldName]) {
        if (field['wrapping' + container + fieldName] === 'normal') {
          this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = field['fxLayoutDir' + container + fieldName]
        }
        else
          this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = field['fxLayoutDir' + container + fieldName] + ' ' + field['wrapping' + container + fieldName];
      }
      else if (field['wrapping' + container + fieldName] && field['fxLayoutDir' + container + fieldName] === undefined) {
        this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = field['wrapping' + container + fieldName];
      }
      else if (field['fxLayoutDir' + container + fieldName] && field['wrapping' + container + fieldName] === undefined) {
        this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = field['fxLayoutDir' + container + fieldName];
      }
      else if (field['fxLayoutDir' + container + fieldName]) {
        this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = field['fxLayoutDir' + container + fieldName];
      }
      else {
        this['fxLayoutMap' + container]['fxLayout' + container + fieldName] = undefined;
      }
    }
  }

  setDataAndStyle() {
    if (this.field.dataAttr && this.matList) {
      this.matList.nativeElement.setAttribute(`data-` + this.field.dataAttr, this.field.dataValue);
    }
  }
  ngAfterViewInit() {
    if (this.field.dataAttr && this.matList) {
      this.matList.nativeElement.setAttribute(`data-` + this.field.dataAttr, this.field.dataValue);
    }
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
      if (variable && fProp.value && fProp.type !== "imgSource" && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop] = this.service.getValueOfVariable(variable, fProp.value).actualValue;
      } else if (variable && fProp.value && fProp.type == "imgSource" && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop] = {
          type: "Url",
          url: this.service.getValueOfVariable(variable, fProp.value).actualValue
        };
      }
      // fProp.variable=
      return field;
    }
    else {
      return field;
    }
  }
  setGroup(group) {
    this.group = group;
    if (this.field.disabled === true && Object.keys(this.group.controls).length > 0) {
      this.group.controls[this.field.formControl].disable();
    }
  }


  checkInsideList(control) {
    PROPERTY_TYPES.forEach((type: any) => {
      if (control[type] && control[type].length > 0) {
        control[type].forEach(c => {
          c.parentId = control.parentId;
        })
      }
    });
    return control;
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if (this.service.selectedField.type === "matList" && dropResult.value !== undefined) {
      let droppedResult = this.containerUtil.getDroppedWidgets(this.field.value, dropResult, this.field);
      if(droppedResult){
        this.field.value = droppedResult.value;
        this.field.value.forEach(control => {
          control.parentId = this.service.selectedField.id;
          control = this.checkInsideList(control);
        });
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
  }
  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  fxFlexChildMap:any={};
  fxFlexOrderChildMap:any={};
  fxFlexOffsetChildMap:any={};
  fxFlexAlignChildMap:any={};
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
  selectControl(field: FieldConfig) {
    if (this.service.mouseDownBubbled) {
      return;
    }    
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
      this.service.selectedTab.next('property');
    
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
      if (["flexLayout", "form", "grid", "gridTile","stepper","tabGroup","matList"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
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
  bindIteratorValue(field, value) {
    if (value) {
      field['listItemValue'] = value;
      field['listItemKey'] = 'item';
    }
    return JSON.parse(JSON.stringify(field));
  }
  getOptionDisplayValue(field) {
    let options = field.options;
    for (let index = 0; index < options.length; index++) {
      let item = options[index];
      if (typeof item == "object") {
        this.optionDisplayValue[index] = this.checkDisplayKey(item, field);
      }
      else if (["string", "number"].includes(typeof item)) {
        this.optionDisplayValue[index] = item;
      }
    }

  }
  delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }
  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout', 'panelContent', 'panelActions', 'panelHeader', 'card', 'cardContent', 'cardAction', 'cardFooter', 'cardHeader', 'cardGroup', 'stepper', 'step', 'accordion', 'toolbar', 'matExpansionPanel','matList'].includes(draggedArray[i].type)) {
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
  getStyle(field) {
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
      'flex': this.getFlexStyleStr(field, ''),
      '-webkit-align-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-ms-flex-item-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-ms-grid-row-self': this.service.determineWidgetBasedProperty(field, 'alignSelf'),
      '-webkit-order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
      '-ms-flex-order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
      'order': this.service.determineWidgetBasedProperty(field, 'flexOrder'),
    }
  }
  getFlexStyleStr(field, tagName) {
    if (field['flex' + tagName] == 'custom' && (field['flexGrow' + tagName] || field['flexGrow' + tagName] || field['flexBasis' + tagName])) {
      let str = `${field['flexGrow' + tagName]} ${field['flexGrow' + tagName]} ${field['flexBasis' + tagName]}`;
      return str;
    }
    else {
      return field['flex' + tagName];
    }
  }
  checkDisplayKey(item, field) {
    let key = field['optionsDisplayKey'];
    let options = field.options
    if (key) {
      if (key.includes(field['listItemKey'])) {
        let splitedValue = this.service.getSplittedExpression(key, field['listItemKey']) as [];
        let valueFromExp = this.service.getValueFromExp(splitedValue, item);
        if (valueFromExp) {
          return valueFromExp;
        }
      }
    }
    else {
      key = Object.keys(item);
      for (let i = 0; i < key.length; i++) {
        let val = item[key[i]];
        if (typeof val == 'string') {
          this.setDisplayItemKey(field['listItemKey'], key[i], field)
          return val;
        }
      }
    }
  }
  setDisplayItemKey(listItemKey, key, field) {
    let optionsDisplayKey = `${listItemKey}['${key}']`
    field['optionsDisplayKey'] = optionsDisplayKey;
    field.properties.forEach(element => {
      if (element.changeableKey == 'optionsDisplayKey') {
        element.value = optionsDisplayKey;
        element['readonly'] = true;
        element['variable'] = {
          variableData: optionsDisplayKey,
          variableType: "expression"
        }
      }
    });
  }
  evaluate(item, expression) {
    try {
      expression = eval(expression);
    } catch { }
    return expression;
  }
  setChildCustomStyles() {
    this.childCustomStyleList = this.outerTagCssHandler.setOuterTagStylesForControls(this.field.value, this.viewport);
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (['', 'MatNavList','MatSelectionList', 'MatActionList'].includes(tag?.tagName)) {
        this['customStyle' + tag?.tagName?.trim()] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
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
  checkListAvatar(value, name?) {
    if (value !== undefined) {
      if (typeof value === 'string' && value.length > 0) {
        return true;
      }
      if (value.url) {
        return true;
      }
    }
    return false;
  }
  checkIconPosition(value, name) {
    if (value == name) {
      return true;
    }
    else {
      return false;
    }
  }
  isItemEmpty(obj) {
    if (obj.hasOwnProperty('disabled')) {
      delete obj.disabled;
    }
    if (obj.hasOwnProperty('class') && obj.class.length == 0) {
      delete obj.class;
    }
    if (obj.hasOwnProperty('iconPosition') && Object.keys(obj).length == 1) {
      delete obj.iconPosition;
    }
    if (obj.hasOwnProperty('classListItemIcon') && obj.classListItemIcon.length == 0) {
      delete obj.classListItemIcon;
    }
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  }
}

