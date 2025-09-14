import { Injectable, EventEmitter } from "@angular/core";
import { BehaviorSubject, Observable, Subject, from } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../../environments/environment";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PROPERTY_TYPES, WidgetService } from './materialDataObj';
import { AngularMaterialData } from './angularMaterialData';
import { CssContentObj } from './cssContentObj';
import { UntypedFormGroup, UntypedFormBuilder, Validators, AbstractControl } from '@angular/forms';
import { FieldConfig, ViewType, Viewport } from '../angularMaterial/field.interface';
import { HeadingEnum } from './data/headings/headings';
import { NgxDndEvent } from "../model/ngx-dnd.model";
import { CardWidget } from "./data/mat-card/card";
import { ButtonToggleWidget } from "./data/button-toggle/buttonToggle";
import { ToolbarWidget } from "./data/mat-toolbar/mat-toolbar";
import { ToolbarRowWidget } from "./data/mat-toolbar/mat-toolbar-row";
import { ChipListWidget } from "./data/mat-chip-list/mat-chiplist";
import { DatePickerWidget } from "./data/mat-datepicker/datepicker";
import { PropertiesService } from "./data/properties.service";
import { VariableService } from "../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { formFieldWidgets, simpleWidgets, spanWidgets } from "./data/widgets";
import { BackgroundType} from "../components/sidebar/right-sidebar-style-tab/background-section/models";
import { AssetsService } from "../components/sidebar/left-tabbed-side-bar/assets-tab/assets.service";
import { AssetResponse, ImageAsset } from "../models/AssetsModals";
import { ComponentMapperService } from "./component-mapper";
import { ObjectUtilService } from "./utils/object-util.service";
import { NumberUtilService } from "./utils/number-util.service";
import { OuterTagCssHandlerService } from "./outer-tag-css-handler.service";
declare var $: any;

@Injectable({
  providedIn: "root"
})
export class ServiceService {
  private openMenuSubject = new Subject<void>();
  openMenu$ = this.openMenuSubject.asObservable();
  updatedField: Subject<any> = new Subject<any>();
  updatedDragArray: Subject<any> = new Subject<any>();

  ctrltmp: any;
  simpleContainerWidgets = ['form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion', 'toolbar', 'toolbarRow', 'tabGroup', 'matList', 'simpleList', 'actionList', 'selectionList', 'navigationList', 'panelTitle', 'panelDescription','bottomSheet','snackbar', 'div'];
  complexContainerWidgets = ['tree', "card", "tab", "sideNav", "matExpansionPanel", "dialog"];
  applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    if (['input', 'toolbar', 'matList', 'button', 'autoComplete', 'select', 'checkbox', 'chiplist', 'radioButton', 'datePicker', 'textArea'].includes(dropResult.value.type) && (!dropResult.value.properties || dropResult.value.properties?.length <= 0)) {
      const newObj = this.widgetService.getWidgetWithDefaultConfig(dropResult.value.type);
      const index = draggedArray.findIndex(e => e.id === dropResult.value.id);
      if (index > -1) {
        draggedArray.splice(index, 1, newObj)
        dropResult.value = newObj;
      }
    }
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  getWidgetWithDefaultConfig(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    const newObj = this.widgetService.getWidgetWithDefaultConfig(dropResult.value.type
    );
    const index = draggedArray.findIndex(e => e.id === dropResult.value.id);
    if (index > -1) {
      draggedArray.splice(index, 1, newObj)
      dropResult.value = newObj;
    }
  }
  constructColumnDefObject(field: any, callOnce?) {
    let mainColumns = [];
    if (field.columnDefs.length > 0) {
      field.columnDefs.forEach(def => {
        //def.name, def.type , def.extendedProps
        let colobj = {};
        def.extendedProps?.forEach(extprop => {

          if (extprop.type !== 'propsArr') {
            if (callOnce && extprop.changeableKey == "advanced") {
              if (extprop.value) {
                colobj['cellRenderer'] = "fieldRendererComponent";
                colobj['cellRendererParams'] = {
                  value: {
                    controls: extprop.controls ? extprop.controls : []
                  }
                }
              }
            }
            else {
              if (extprop && extprop.linkVariable && extprop.variable
                && extprop.variable.variableData &&
                extprop.variable.variableType === "exVariable") {
                colobj[extprop.name] = this.findValueVar(extprop.variable, extprop.value);
              }
              else if (extprop && extprop.value) {
                colobj[extprop.name] = extprop.value;
              }
            }
          }
          else {
            let colReturned = this.constructColumnDefObject(extprop, true);
            colobj[extprop.name] = colReturned.length > 0 ? colReturned : '';
            if (colobj[extprop.name] === '') {
              delete colobj[extprop.name];
            }
          }

        });
        if (colobj !== undefined && colobj && Object.entries(colobj).length !== 0) {
          mainColumns.push(colobj);
        }
      })
    }
    return mainColumns;
  }

  checkfunctionProps(key, props) {
    return props.find(prop => prop.changeableKey === key).functype;
  }
  removeTypesFromVariable(value: any): any {
    if (Array.isArray(value)) {
      //objectlist
      value.forEach(
        (obj: any) => {
          let keys = Object.keys(obj);
          keys.forEach((key: any) => {
            if (key.includes('keyType')) {
              delete obj[key];
            }
          })
        }
      )
    }
    else if (typeof (value) === "object") {
      //object
      let keys = Object.keys(value);
      keys.forEach((key: any) => {
        if (key.includes('keyType')) {
          delete value[key];
        }
      })
    }
    return value;
  }
  getVariableBindValueAgGrid(gridField) {
    if (gridField.variable) {
      if (gridField.variable.variableType === "expression") {
        return gridField.variable.variableData;
      } else {
        return gridField.value;
      }
    } else {
      return '';
    }
  }
  updateDraggedArrayAndSetColDefs(array, field, coldefs) {
    if (field) {
      let element1;
      array.forEach(element => {
        if (['tree','form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion','matList','toolbar','toolbarRow'].includes(element.type)) {
          this.updateDraggedArrayAndSetColDefs(element.value, field, coldefs)
        }
        if (element.type === "card") {
          element.value.forEach(element1 => {
            this.updateDraggedArrayAndSetColDefs(element1.value, field, coldefs);
          });
        }
        if (element.type === "matExpansionPanel") {
          element.value.forEach(element1 => {
            this.updateDraggedArrayAndSetColDefs(element1.value, field, coldefs);
          });
        }
        if (element.id == field.id) {
          element1 = { ...element };

          if (element1.properties && element1.properties.find(prop => prop.changeableKey === field.changeableKey)) {
            let propIndex = element1.properties.findIndex(prop => prop.changeableKey === field.changeableKey);
            element1.properties[propIndex] = { ...field };
          }
        }
      });
      if (element1) {
        element1['colDefs'] = coldefs;
        let index = array.findIndex(arr => arr.id === element1.id);
        array[index] = element1;
      }
    }
  }

  findColumnProp(props, field) {
    for (let i = 0; i < props.length; i++) {
      const element = props[i];
      if (element.changeableKey == field.changeableKey) {
        return true;
      }
    }
    return false;
  }
  checkColumnProperty(type, field: FieldConfig) {
    if (type == 'agGrid') {
      let props = [
        ...this.propService.getColDefProps(field.id)
      ]
      if (field.changeableKey == "advanced") {
        return false;
      }
      else
        return this.findColumnProp(props, field);
    }
  }
  upgradeColDefs(coldefs, index, field, value) {
    if (coldefs.length > 0 && coldefs[index] && coldefs[index][field.changeableKey]) {
      coldefs[index][field.changeableKey] = value;
    }
    else if (coldefs.length > 0 && coldefs[index] && coldefs[index][field.changeableKey] === undefined) {
      coldefs[index][field.changeableKey] = value;
    }
    else {
      let obj = {};
      obj[field.changeableKey] = value;
      coldefs[index] = obj;
    }
    coldefs.forEach((obj: any) => {
      let keys = Object.keys(obj);
      keys.forEach(key => {
        if (obj[key] == null) {
          delete obj[key];
        }
      })
    })
    return coldefs;
  }

  getClassFromTag(type: any, tag: string) {
    let tags = this.getTagsArr(type);
    return tags?.find(t => t.tagName === tag).cssClassName.replace(/\./, '');
  }

  router = new BehaviorSubject("");
  currentRouter = this.router.asObservable();
  selectedField = null;
  selectedFieldSubject = new BehaviorSubject<any>(null);
  currentSelectedField = this.selectedFieldSubject.asObservable();
  selectedTab = new BehaviorSubject("tools");
  currentSelectedTab = this.selectedTab.asObservable();
  newVariablesList = [];
  newModifiedVariableList = [];
  draggedArray = new BehaviorSubject([]);
  currentDraggedArray = this.draggedArray.asObservable();
  completeDraggedArray: any;
  completeDraggedArrayBk: any[] = [];
  pageDataForNotes = new BehaviorSubject({ pageData: null, pageType: 'oldPage' });
  currentPageDataForNotes = this.pageDataForNotes.asObservable();
  currentPageData;
  variableData = new BehaviorSubject([]);
  serviceData = new BehaviorSubject([]);
  currentVariableData = this.variableData.asObservable();
  currentServiceData = this.serviceData.asObservable();
  draggedArrayStatus: any = 'no';
  currentControlId: any = '';
  currentProjectPageList: any = [];
  draggedArrayMouseDownElement: any;
  preview = new BehaviorSubject<Viewport>(null);
  currentpreview = this.preview.asObservable();
  redoArray: any = [];
  undoArray: any = [];
  currentField: any = [];
  nodeToObj: any = [];
  projectData: any;
  parameterPassingObject: BehaviorSubject<any>;
  mouseDownBubbled = false;
  fieldReadOnly = false;
  source: any;
  sourcePretty: any;
  css: any;
  methodsList = [];
  generateCode = new Subject<any>();
  generateCompData = this.generateCode.asObservable();
  currentProjectPageListObserver = new Subject<any[]>();
  currentProjectPagesList = this.currentProjectPageListObserver.asObservable();


  cssData = new BehaviorSubject<any>('');
  scriptData = new BehaviorSubject<any>('');
  currentScriptData = this.scriptData.asObservable();
  // for form
  controlArrayNotInclude = ['grid', 'gridTile', 'form', 'button'];
  controlObj = { scriptControls: { controlArray: [], formScript: '' }, dragggedArrayControl: [] }
  variableList: any = [];
  otherVariables: any = [];
  variableListObs: BehaviorSubject<any>;
  deleteMenu: EventEmitter<any>;
  eventList = ['dateChange', 'dateInput', 'onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'dateInput', 'dateChange', 'compareWith', 'onSubmit', 'contentChanged', 'backdropClick','menuOpened','menuClosed',
    'toggleChange', 'openedChange', 'selectionChange', 'openedE', 'closed', 'closedE', , 'optionSelected',
    'optionActivated', 'changeR', 'changeC', 'page',
    'closedStream', 'openedStream', 'monthSelected', 'yearSelected', 'viewChanged', 'selectionChange', 'animationDone',
    'interacted', 'autoActiveFirstOption', 'changeT', 'changeChip', 'classList', 'disableRipple', 'panelWidth', 'displayWith', 'activeOption', 'optionSelections', 'panelClosingActions', 'connectedTo', 'afterCollapse', 'afterExpand'
  ];
  globalList = ['*ngIf', 'customId', 'customName', 'customLabel', 'forForm', 'dir', 'title', 'hidden', 'accessKey', 'dataAttr', 'dataValue', 'dirname', 'lang', 'translate', 'tabindex', 'spellcheck'];
  styleProptypes = [
    {
      type: 'generalStyle',
      arrName: 'general',
    },
    {
      type: 'textStyle',
      arrName: 'text'
    },
    {
      type: 'backStyle',
      arrName: 'background'
    },
    {
      type: 'sizeStyle',
      arrName: 'sizeStyle'
    },
    {
      type: 'borderStyle',
      arrName: 'border'
    },
    {
      type: 'marginStyle',
      arrName: 'margin'
    },
    {
      type: 'paddingStyle',
      arrName: 'padding'
    },
    {
      type: 'positionStyle',
      arrName: 'position'
    },
    {
      type: 'style',
      arrName: 'style'
    },

  ]
  eventsProptypes = [
    {
      type: 'generalEvent',
      arrName: 'generalEvent',
    },
    {
      type: 'keyboardEvent',
      arrName: 'keyboardEvent'
    },
    {
      type: 'mouseEvent',
      arrName: 'mouseEvent'
    },
    {
      type: 'dragEvent',
      arrName: 'dragEvent'
    },
    {
      type: 'formEvent',
      arrName: 'formEvent'
    },
    {
      type: 'clipboardEvent',
      arrName: 'clipboardEvent'
    },
  ]
  globalProptypes = [
    {
      type: 'globalProp',
      arrName: 'globalProp'
    },
  ];

  flexProptypes = [
    {
      type: 'fxFlexFill',
      arrName: 'containerfxFlexFillStyle'
    },
    {
      type: 'fxFlex',
      arrName: 'containerfxFlexStyle'
    },
    {
      type: 'fxFlexOrder',
      arrName: 'containerfxFlexOrderStyle'
    },
    {
      type: 'fxFlexOffset',
      arrName: 'containerfxFlexOffsetStyle'
    },
    {
      type: 'fxFlexAlign',
      arrName: 'containerfxFlexAlignStyle'
    },
  ]
  form: any;
  widgetValueKeys = {
    input: 'value',
    select: 'value',
    checkbox: 'value',
    textArea: 'value',
    datePicker: 'dateValue',
    chiplist: 'value',
  }

  simpleWidgets = simpleWidgets;
  formFieldWidgets = formFieldWidgets;
  spanWidgets = spanWidgets;

  componentMapper: { [key: string]: any };
  constructor(
    public http: HttpClient,
    public snackBar: MatSnackBar,
    public widgetService: WidgetService,
    private angularMaterialData: AngularMaterialData,
    private cssContentObj: CssContentObj,
    private fb: UntypedFormBuilder,
    private variableService : VariableService,
    private assetsService: AssetsService,
    private propService: PropertiesService,
    public buttonToggleWidget: ButtonToggleWidget,
    public toolbarWidget: ToolbarWidget,
    public toolbarRowWidget: ToolbarRowWidget,
    private chiplistWidget: ChipListWidget,
    private componentMapperService: ComponentMapperService,
    private objectUtilService: ObjectUtilService,
    private numberUtilService: NumberUtilService,
    private datepickerWiget: DatePickerWidget,
    private cardWidget: CardWidget,
    private outerTagCssHandler: OuterTagCssHandlerService,
  ) {
    this.componentMapper = this.componentMapperService.componentMapper;
    this.parameterPassingObject = new BehaviorSubject<any>("");
    this.variableListObs = new BehaviorSubject<any>("");
    this.currentDraggedArray.subscribe(success => {
      this.completeDraggedArray = success;
      this.completeDraggedArrayBk = [...success];
      this.widgetService.resetWidgetList();
    });
    this.currentSelectedField.subscribe(selectedField => {
      this.currentField = selectedField;
    });
    this.deleteMenu = new EventEmitter<any>();

    if (!this.isInIframe()) {
      this.currentPageDataForNotes.pipe().subscribe(pageData => {
        this.currentPageData = pageData.pageData;
      });
    }
  }

  isInIframe() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  getWebkitVisibilityStr(values) {
    let visibilityStr = '';
    if (Array.isArray(values)) {
      values?.forEach(item => {
        if (!(item.hidden)) {
          let str = '';
          if (item.type === 'move') {
            str = ` translate3d(${item.axis.xAxis}, ${item.axis.yAxis}, ${item.axis.zAxis})`;
          }
          else if (item.type === 'scale') {
            str = ` scale3d(${item.axis.xAxis}, ${item.axis.yAxis}, ${item.axis.zAxis})`;
          }
          else if (item.type === 'rotate') {
            str = ` rotateX(${item.axis.xAxis}) rotateY(${item.axis.yAxis}) rotateZ(${item.axis.zAxis})`;
          }
          else if (item.type === 'skew') {
            str = ` skew(${item.axis.xAxis}, ${item.axis.yAxis})`;
          }
          str = str.trim();
          visibilityStr += str;
          if (visibilityStr.charAt(0) == ' ') {
            visibilityStr = str.substring(1);
          }
        }
      })
    }
    return visibilityStr;
  }


  getBackdropFilterStr(values) {
    if (values) {
      let backdropFilterStr = '';
      values?.forEach(item => {
        if (!(item.hidden)) {
          let str = '';
          str = ` ${item.type}(${item.amount})`;
          backdropFilterStr += str;
          if (backdropFilterStr.charAt(0) == ' ') {
            backdropFilterStr = str.substring(1);
          }
        }
      })
      return backdropFilterStr;
    }
    return '';
  }

  getWidgetTag(field) {
    if (this.simpleWidgets.includes(field.type) || field.type === "spinner"
      || (field.type === "chiplist" && field.objectType && field.objectType === "simple")
      || (field.type === "tabGroup" && field.tabOrNav && field.tabOrNav !== 'tabNav')
      || (field.type === "sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer === 'sideNav')) {
      return '';
    }
    if (field.type === 'radioButton') {
      return 'RadioGroup';
    }
    if (this.formFieldWidgets.includes(field.type)
      || (field.type === "chiplist" && field.objectType && ['input', 'autocomplete'].includes(field.objectType))) {
      return 'MatFormField';
    }
    if (this.spanWidgets.includes(field.type)) {
      return 'Span';
    }
    if (field.type === "tabGroup" && field.tabOrNav && field.tabOrNav === 'tabNav') {
      return 'TabNav';
    }
    if (field.type === "sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer === 'drawer') {
      return 'Drawer';
    }
  }
  determineWidgetBasedProperty(field, property) {
    return this.outerTagCssHandler.determineWidgetBasedProperty(field, property);
  }
  determineResizableWidth(field) {
    if (!['span', 'spinner'].includes(field.type)) {
      return true
    }
  }
  determineResizableHeight(field) {
    if (field.type === "chiplist" && field.objectType === 'simple') {
      return true;
    }
    if (!['input', 'autocomplete', 'textArea', 'select', 'spinner', 'datePicker', 'span', 'chiplist'].includes(field.type)) {
      return true;
    }
  }

  getMethodsFromScript(script) {
    return new Promise((resolve, reject) => {
      this.postApi('page/return-method-names', script, {}).pipe().subscribe(success => {
        if (success.status === 200) {
          resolve(success?.body?.classes[0]?.fields);
        }
        else {
          reject(null);
        }
      }, error => {
        reject(null);
      })
    })
  }

  getVariableList(pageData) {
    return new Promise((resolve, reject) => {
      if (!pageData || (pageData && pageData.pid === undefined)) {
        resolve([]);
      }
      this.getApi('variable/details/' + pageData.pid, 1).subscribe(success => {
        if (success.status === 200) {
          this.variableList = success.body;
          resolve(this.variableList);
        } else {
          this.variableList = [];
          resolve(this.variableList);

        }
      }, error => {
        this.variableList = [];
        resolve(this.variableList);

      });

    })
  }
  getVariableListOthers(pageData) {
    return new Promise((resolve, reject) => {
      if (!pageData && !pageData.pid) {
        resolve([]);
      }
      this.getApi('variable/details/' + pageData.pid, 1).subscribe(success => {
        if (success.status === 200) {
          this.otherVariables = success.body;
          resolve(this.otherVariables);
        } else {
          this.otherVariables = [];
          resolve(this.otherVariables);

        }
      }, error => {
        this.otherVariables = [];
        resolve(this.otherVariables);

      });

    })
  }

  checkWidgetInsideComponent(array: FieldConfig[], inStep: boolean, inDialog: boolean) {
    let containerWidgets = JSON.parse(JSON.stringify(this.simpleContainerWidgets));
    containerWidgets = this.containerWidgets.splice(this.containerWidgets.indexOf('step'), 1).splice(this.containerWidgets.indexOf('stepper'), 1);
    for (let index = 0; index < array.length; index++) {
      const element = array[index];
      if (["step", "stepper"].includes(element.type)) {
        array[index].value = this.checkWidgetInsideComponent(element.value, true, inDialog);
      }
      else if (['dialog'].includes(element.type)) {
        for (let j = 0; j < element.value.length; j++) {
          const element1 = element.value[j];
          array[index].value[j].value = this.checkWidgetInsideComponent(element1.value, inStep, true);
        }
      }
      else if (containerWidgets.includes(element.type)) {
        array[index].value = this.checkWidgetInsideComponent(element.value, inStep, inDialog);
      }
      else if (this.complexContainerWidgets.includes(element.type) && element.type !== 'dialog') {
        for (let j = 0; j < element.value.length; j++) {
          const element1 = element.value[j];
          array[index].value[j].value = this.checkWidgetInsideComponent(element1.value, inStep, inDialog);
        }
      }
      if (element.type == 'button') {
        for (let k = 0; k < array[index]?.properties?.length; k++) {
          const prop = array[index].properties[k];
          if (['matStepperNext', 'matStepperPrevious'].includes(prop.changeableKey)) {
            array[index].insideStep = inStep;
            array[index].properties[k].insideStep = inStep;
            if (!inStep) {
              array[index].properties[k].value = false;
              array[index].matStepperPrevious = false;
              array[index].matStepperNext = false;
            }
          }
          if (['matDialogClose'].includes(prop.changeableKey)) {
            array[index].properties[k].ngIF = inDialog;
          }
        }
      }
    }
    return array;
  }

  checkStep(draggedArr, inStep, dropResult: any) {
    draggedArr.forEach(element => {
      if (element.type == 'step' || element.type == 'stepper' || element.type == 'toolbar' || element.type == 'toolbarRow') {
        this.checkStep(element.value, true, dropResult);
      }

      else if (element.type == 'form' || element.type == 'card' || element.type == 'flexLayout') {
        this.checkStep(element.value, inStep, dropResult);
      }
      else if (element.type == 'button' && inStep) {
        element.insideStep = true;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'matStepperNext' || element1.changeableKey == 'matStepperPrevious') {
            element1.insideStep = true;
          }

        });
      }
      else if (element.type == 'button' && !inStep) {
        element.insideStep = false;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'matStepperNext' || element1.changeableKey == 'matStepperPrevious') {
            element1.insideStep = false;
            element1.value = false;
            dropResult.value.matStepperPrevious = false;
            dropResult.value.matStepperNext = false;
          }

        });
      }
    });
    // this.draggedArray.next(draggedArr);
  }
  getHTML(pageData) {
    let html = "";

    if (pageData.controlDescription) {
      const controlData = JSON.parse(
        pageData.controlDescription
      );
      return this.angularMaterialData.getHTML(controlData);
    } else {
      return html;
    }
  }
  evaluateNgIf(field, changeableKey) {
    if (field && field.properties) {
      let prop = field.properties.find(prop => prop.changeableKey === changeableKey);
      if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
        let value = prop.variable.variableData.trim();
        let exp = this.expToHTML(value);
        return this.evalSafe(exp);
      }
      else if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType !== "exVariable" && prop.value !== "") {
        return this.evalSafe(prop.value);
      }
      else if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable") {
        let value = JSON.parse(prop.variable.variableData.dataValue)[0].dataValue;
        // let flag = this.expToHTML(value);

        return this.evalSafe(value);

      }
      else if (field && field[changeableKey] && field[changeableKey] !== "" && field[changeableKey] !== null) {
        return this.evalSafe(field.ngIF);
      }
      else return true;
    }
    else return true;
  }
  evaluate(field) {
    // eval(condition) will evaluate javascript code and execute it.
    if (field && field.properties) {
      let prop = field.properties.find(prop => prop.changeableKey === "ngIF");
      if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
        let value = prop.variable.variableData.trim();
        let exp = this.expToHTML(value);
        return this.evalSafe(exp);
      }
      else if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType !== "exVariable" && prop.value !== "") {
        return this.evalSafe(prop.value);
      }
      else if (prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable") {
        let value = JSON.parse(prop.variable.variableData.dataValue)[0].dataValue;
        // let flag = this.expToHTML(value);

        return this.evalSafe(value);

      }
      else if (field && field.ngIF && field.ngIF !== "" && field.ngIF !== null) {
        return this.evalSafe(field.ngIF);
      }
      else return true;
    }
    else return true;
  }

  evalSafe(exp: string) {
    try {
      const s = eval(exp);
      return s;
    } catch {
      return exp;
    }
  }

  deleteTypesfromStr(dataValue: any) {
    let str = "";
    let obj = JSON.parse(dataValue);
    obj?.forEach(element => {
      let keys = Object.keys(element);
      keys.forEach(key => {
        if (key.includes('keyType')) {
          let newKey = key.replace("keyType", "");
          if (element[key] == "jsonType" && typeof element[newKey] !== "object") {
            if (element[newKey].includes("onClick")) {
              element[newKey] = this.getJsonValue(element[newKey]);
              
            } else {
              element[newKey] = JSON.parse(element[newKey]);
            }
           }
          else if (element[key] == "date") {
            element[newKey] = new Date(element[newKey]);
           }
          delete element[key];
        }
      })
    });
    str = JSON.stringify(obj);
    return str;
  }

  deleteTypesfromStrForEditing(dataValue: any) {
    let str = "";
    let obj = JSON.parse(dataValue);
    obj?.forEach(element => {
      let keys = Object.keys(element);
      keys.forEach(key => {
        if (key.includes('keyType')) {
          delete element[key];
        }
      })
    });
    str = JSON.stringify(obj);
    return str;
  }

  getJsonValue(element){
  
  }
  
  getCSS(pageData) {
    var css = "";
    this.cssContentObj.finalCssString = '';
    if (pageData.controlDescription) {
      const controlData = JSON.parse(
        pageData.controlDescription
      );
      // const controlData = JSON.parse(pageData.controlDescription);

      console.log("pageData", pageData);
      for (let i = 0; i < controlData.length; i++) {
        console.log('controlData[i] ===>>', controlData[i]);
        const element = controlData[i];
        css = this.cssContentObj.getCssContent(element);
      }

    }
    if (css.indexOf('{') + 1 === css.indexOf('}')) {
      //empty
      return this.cssContentObj.finalCssString = '';
    }
    else
      return css;
  }

  splitCss(css: string, cssdata: string, draggedArray) {
    let startindex = 0, endIndex = 0;
    let strPart1 = '', strPart2 = '';
    let prev = '', current = '';
    css = css.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g, '');;
    cssdata = cssdata.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g, '');
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if (element.properties) {
        for (let i = 0; i < element.properties.length; i++) {
          if (css.indexOf(element.properties[i].cssClass) >= 0) {
            startindex = css.indexOf(element.properties[i].cssClass);
            endIndex = css.indexOf(`}`, startindex) + 2;
            strPart1 += css.slice(startindex, endIndex);
            break;
          }
        }
      }
    }
    strPart2 = css.replace(strPart1, cssdata);
    return { part1: strPart1, part2: strPart2 }
  }

  resetCssArr(arr) {
    arr.forEach(widget => {
      widget = this.resetCssProps(widget);
    });
    return arr;
  }

  resetCssProps(matData) {
    matData['css'] = {};
    return matData
  }

  setCSSforWidget(matData, existingObj) {
    let propTypes = Object.keys(this.cssProps);
    let allCssProps = existingObj?.properties.filter(prop => propTypes.includes(prop.propType) && prop.name !== 'class');
    matData.properties.forEach(matProp => {
      allCssProps?.forEach(existProp => {
        if (existProp.changeableKey === matProp.changeableKey) {
          matData[existProp.changeableKey] = existProp.value;
          matProp.value = existProp.value;
        }
      });
    });
    return matData
  }

  searchProperties(control, prop) {
    let foundControl;
    for (let i = 0; i < PROPERTY_TYPES.length; i++) {
      const proptype = PROPERTY_TYPES[i];
      if (control[proptype] && control[proptype].length > 0) {
        foundControl = control[proptype].find(p => p.changeableKey === prop);
        if (foundControl) {
          break;
        }
      }
    }
    return foundControl;
  }

  setInsideTheControl(control) {
    PROPERTY_TYPES.forEach((type: any) => {
      if (control[type] && control[type].length > 0) {
        control[type].forEach(c => {
          c.parentId = control.parentId;
          c.columnIndex = control.columnIndex;
        })
      }
    });
    return control;
  }

  findControlInControl(controlsArr, control) {
    let setElement;
    if (controlsArr.length > 0) {
      for (let index = 0; index < controlsArr.length; index++) {
        const element = controlsArr[index];
        if (['tree','form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion', 'toolbar','toolbarRow','tabGroup','matList'].includes(element.type)) {
          this.findControlInControl(element.value, control)
        }
        if (element.type === "card") {
          element.value.forEach(element1 => {
            this.findControlInControl(element1.value, control);
          });
        }
        if (element.type === "tab") {
          element.value.forEach(element1 => {
            this.findControlInControl(element1.value, control);
          });
        }
        if (element.type === "sideNav") {
          element.value.forEach(element1 => {
            this.findControlInControl(element1.value, control);
          });
        }
        if (element.type === "matExpansionPanel") {
          element.value.forEach(element1 => {
            this.findControlInControl(element1.value, control);
          });
        }
        if (element.id === control.id) {
          setElement = control;
        }
      }
      if (setElement) {
        let index = controlsArr.findIndex(arr => arr.id == setElement.id);
        controlsArr[index] = setElement;
      }
    }
    // return controlsArr;
  }

  setId(property1, id) {
    property1.properties?.forEach(element => {
      element.forEach(element1 => {
        if (element1.formArray === true) {
          this.setId(element1, id)
        }
        element1.id = id;
      });
    })
  }

  checkEnterpriseProp(gridObj, propsArr) {
    let propNames: any = Object.keys(gridObj);
    let flag = false;
    let flagCol = false;
    if (gridObj.colDefs && gridObj.colDefs.length > 0) {
      for (let i = 0; i < gridObj.colDefs.length; i++) {
        let colPropName = Object.keys(gridObj.colDefs[i]);
        for (let j = 0; j < colPropName.length; j++) {
          const colprop = colPropName[j];
          if (this.isEnterprisePropCol(propsArr, colprop)) {
            flagCol = true;
            break;
          }
          else {
            flagCol = false
          }
        }
      }
    }

    for (let i = 0; i < propNames.length; i++) {
      if (this.isEnterpriseProp(gridObj, propNames[i])) {
        flag = true;
        break;
      }
      else {
        flag = false
      }
    }

    return flag || flagCol;
  }
  isEnterpriseProp(gridObj, prop) {
    if (gridObj.properties?.find(p => p.changeableKey === prop)?.type === 'checkbox'
      && gridObj.properties?.find(p => p.changeableKey === prop)?.value === true
      && gridObj.properties?.find(p => p.changeableKey === prop)?.enterprise) {
      return true;
    }
    else if (gridObj.properties?.find(p => p.changeableKey === prop)?.type === 'checkbox'
      && gridObj.properties?.find(p => p.changeableKey === prop)?.value === false
      && gridObj.properties?.find(p => p.changeableKey === prop)?.enterprise) {
      return false;
    }
    else if (gridObj.properties?.find(p => p.changeableKey === prop)?.enterprise) {
      return true;
    }
  }
  isEnterprisePropCol(arr, prop) {
    if (arr?.find(p => p.changeableKey === prop)?.enterprise) {
      return true;
    }
  }

  convertToNumber: any = ['column', 'rowHeight', 'marginLeft', 'marginRight', 'marginTop',
    'marginBottom', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  removePx: any = ['rowHeight', 'marginLeft', 'marginRight', 'marginTop', 'marginBottom',
    'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  checkchild = {
    'mat-form-field': ['mat-select', 'input', 'textarea', 'mat-chip-list', 'mat-autocomplete', 'mat-date-range-input'],
    'span': ['mat-checkbox', 'mat-slide-toggle'],
    'mat-radio-group': ['mat-radio-button']
  }

  updateCssClass(element: any, id: string) { //.card-header-1234
    const classParts = element.cssClass.split('-');
    let idStartIndex = element.cssClass.indexOf(classParts[classParts.length - 1]),
      idEndIndex = element.cssClass.indexOf('.', idStartIndex);
    if (idEndIndex < 0) {
      idEndIndex = element.cssClass.length;
    }
    let strToChange = element.cssClass.substr(idStartIndex, idEndIndex - (idStartIndex));
    element.cssClass = element.cssClass.replace(strToChange, id);
    return element;
  }

  getTagClasses(wType) {
    let classes = [];
    if (this.componentMapper[wType] === undefined) {
      return [];
    }
    else {
      if (wType == 'h1' || wType == 'h2' || wType == 'h3' || wType == 'h4' || wType == 'h5' || wType == 'h6' || wType == 'span' || wType == 'p' || wType == 'flexLayout') {
        classes = classes.concat([...Object.values(this.componentMapper[wType].getTags(wType)).map((tag: any) => tag.cssClassName)]);
        return classes;
      }
      else {
        classes = classes.concat([...Object.values(this.componentMapper[wType].getTags()).map((tag: any) => tag.cssClassName)]);
        return classes;
      }
    }
  }
  getTagsArr(widget) {
    if (this.componentMapper[widget] === undefined) {
      return [];
    }
    if (widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout') {
      return (Object.values(this.componentMapper[widget].getTags(widget)) as any[]);
    }
    else {
      return (Object.values(this.componentMapper[widget].getTags()) as any[]);
    }
  }
  getTagFromClass(widget, className) {
    if (this.componentMapper[widget] === undefined) {
      return null
    }
    if (widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout') {
      return (Object.values(this.componentMapper[widget].getTags(widget)) as any[])
        ?.find((t: any) => t.cssClassName == className)?.tagName;
    }
    else {
      return (Object.values(this.componentMapper[widget].getTags()) as any[])
        ?.find((t: any) => t.cssClassName == className)?.tagName;
    }
  }
  getTags(widget) {
    if (widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout') {
      return Object.values(this.componentMapper[widget].getTags(widget));
    }
    else {
      return Object.values(this.componentMapper[widget].getTags());
    }
  }

  getClassfromStr(str) {
    let classActual: any = str.split('-');
    classActual.splice(classActual.length - 1, 1);
    classActual = classActual.join('-');
    classActual = '.' + classActual + '-';
    return classActual;
  }

  getCurrentPageData() {
    return this.currentPageData;
  }

  expToHTML(value: string): string {
    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{([\w.]+)}}/g, "$1");
  }

  getValueOfVariable(foundVariable: any, value: any) {
    const objOrList = this.objectUtilService.objectOrList(value);

    if (objOrList.type === "simple") {
      let dataValue;
      if (foundVariable.variableType === "objectJson") {
        dataValue = JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
        dataValue = JSON.parse(foundVariable.dataValue);
      let actual = dataValue[0] ? dataValue[0].dataValue: dataValue;
      if (actual == undefined) { actual = dataValue }
      let mat = '{{' + objOrList.value + '}}';
      return {
        actualValue: actual,
        matValue: mat
      }
    }
    else if (objOrList.type === "object") {
      // field is fieldname
      let dataValue;
      if (foundVariable.variableType === "objectJson") {
        dataValue = JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
        dataValue = JSON.parse(foundVariable.dataValue);
      if (Array.isArray(dataValue) && dataValue[0]) {
        dataValue = dataValue[0]
      }
      let keys = JSON.parse(foundVariable.objectValue);
      let actual;
      let key;
      if (dataValue.length && dataValue.length > 0) {
        for (let c = 0; c < dataValue.length; c++) {
          for (let j = 0; j < keys.length; j++) {
            if (dataValue[c] === objOrList.index) {
              let x = keys[j].keyName;
              key = keys[j].keyName;
              actual = dataValue[c][x];
            }
          }
        }
      }
      else {
        if (this.numberUtilService.isNumeric(objOrList.index)) actual = dataValue[keys[objOrList.index].keyName];
        else actual = dataValue[objOrList.index]
      }

      let mat = '{{' + foundVariable.variableName + '[' + key + ']' + '}}';
      return {
        actualValue: actual,
        matValue: mat
      }
    }
    else if (objOrList.type === "list") {
      let dataValue;
      if (foundVariable.variableType === "objectJson") {
        dataValue = JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
        dataValue = JSON.parse(foundVariable.dataValue);
      let actual = dataValue[objOrList.index]?.dataValue ? dataValue[objOrList.index]?.dataValue : dataValue[objOrList.index];
      let mat = '{{' + foundVariable.variableName + '[' + objOrList.index + ']' + '}}';
      return {
        actualValue: actual,
        matValue: mat
      }
    }
    else if (objOrList.type === "objectList") {
      let dataValue;
      if (foundVariable.variableType === "objectJson") {
        dataValue = JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
        dataValue = JSON.parse(foundVariable.dataValue);
      let keys = JSON.parse(foundVariable.objectValue);
      let key = 0;
      let index = 0; let actual;
      actual = dataValue[objOrList.index][objOrList.key];
      let mat = '{{' + foundVariable.variableName + '[' + objOrList.index + ']' + `['` + objOrList.key + `']` + '}}';
      return {
        actualValue: actual,
        matValue: mat
      }
    }
  }

  getVariablesList(pgData: any): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!pgData) {
        resolve(null);
      }
      this.getApi('variable/details/' + pgData.id, 1).subscribe(success => {
        if (success.status === 200) {
          this.variableList = success.body;
          resolve(this.variableList);
        } else {
          this.variableList = [];
          resolve(this.variableList);
        }
      }, error => {
        this.variableList = [];
        resolve(this.variableList);
      });
    });
  }

  pushInUndoArray(currentControlArray) {
    if (this.undoArray.length) {
      if (JSON.stringify(this.undoArray[this.undoArray.length - 1]) !== JSON.stringify(currentControlArray)) {
        this.undoArray.push(currentControlArray);
      }
    } else {
      this.undoArray.push(currentControlArray);
    }
  }

  async getVariable(value: string, compareWith: string) {
    await this.variableService.getVariablesByPageId(this.getCurrentPageData().pid).subscribe(res => {
      this.variableList = res;
    })
    if (this.variableList.length > 0) {
      return this.variableList.find(vr => vr[compareWith] === value);
    }
  }

  async findValueVar(propVar, value) {
    let variable;
    if (propVar.variableData.id) {
      await this.getVariable(propVar.variableData.variableName, 'variableName').then(res => {
        variable = res;
      });
    }
    if (variable && value && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
      let retValue = this.getValueOfVariable(variable, value).actualValue;
      if (variable.variableType === "objectStructured") {
        let typesRemoved = this.removeTypesFromVariable(retValue);
        if(variable.isList==="true"){
          return typesRemoved;
        }
        else{
          return typesRemoved[0];
        }
      }
      else {
        return retValue;
      }
    }
  }

  constructColumnObject(field) {
    let mainColumns = [];
    if (field && field.properties && field.properties.find(prop => prop.changeableKey === "columns")) {
      let prop = field.properties.find(prop => prop.changeableKey === "columns");
      prop.properties?.forEach((prop, index) => {
        let col = {};
        prop.forEach(property => {
          if (property && property.linkVariable && property.variable
            && property.variable.variableData &&
            property.variable.variableType === "exVariable") {
            col[property.name] = this.findValueVar(property.variable, property.value);
          }
          else if (property && property.value) {
            col[property.name] = property.value;
          }

        });
        if (col !== undefined && col && Object.entries(col).length !== 0) {
          mainColumns.push(col);
        }
      });
    }
    return mainColumns;
  }
  getRowArrays(field, col) {
    let row = [];
    if (field && field.properties && field.properties.find(prop => prop.changeableKey === "additionalHeadersFooters")) {
      let prop = field.properties.find(prop => prop.changeableKey === "additionalHeadersFooters");
      let header1 = [];
      prop.properties[col].forEach((key, j) => {
        if (key.type === "formArray" && key.changeableKey === "header") {
          //keyname values in properties[[{keyname}],[{keyname}]]
          key.properties?.forEach(head => {
            let obj = {};
            // header1.push(head[0].value);
            head.forEach(element => {
              if (element.value !== null)
                obj[element.changeableKey] = element.value;
            });
            header1.push(obj);

          });
        }
      });
      header1 = header1.filter(res => Object.entries(res).length > 0);
      if (header1.length > 0) {
        row = header1;
      }

    }
    if (row.length > 0) {
      return row;
    }
    else {
      return [];
    }
  }
  constructAdditionalHeadersFootersObject(field) {
    let mainHeadersFooters = [];
    let column = {};
    if (field && field.properties && field.properties.find(prop => prop.changeableKey === "additionalHeadersFooters")) {
      let prop = field.properties.find(prop => prop.changeableKey === "additionalHeadersFooters");
      prop.properties?.forEach((prop, index) => {
        let col = [];
        let sticky;
        let stickyFooter;
        prop.forEach(property => {
          column = {};
          if (property.changeableKey === "header" && property.type === "formArray") {

            let arr = this.getRowArrays(field, index);
            if (arr.length > 0) {
              col = arr;
            }
          }
          else if (property.changeableKey === "stickyHeader") {
            sticky = property.value;
          }
          else if (property.changeableKey === "stickyFooter") {
            stickyFooter = property.value;
          }
          if (col !== undefined && col.length > 0 && sticky !== undefined && stickyFooter !== undefined) {
            column['headerColumn'] = col;
            column['stickyHeader'] = sticky;
            column['stickyFooter'] = stickyFooter;
          }
          if (column !== undefined && column && Object.entries(column).length !== 0) {
            mainHeadersFooters.push({ ...column });
          }
        });
      });
    }
    return mainHeadersFooters;
  }
  constructAdditionalHeaderRow(mainHeadersFooters) {
    let aHeaders = [];
    mainHeadersFooters.forEach(element => {
      let header = [];
      header = element.headerColumn?.filter((res) => !!res.headerText).map((res) => res.colDef);
      if (header.length > 0) {
        let obj = {};
        obj['headers'] = header;
        obj['stickyHeader'] = element.stickyHeader;
        if (obj && Object.entries(obj).length > 0)
          aHeaders.push(obj);
      }
    });
    return aHeaders;
  }
  constructAdditionalFooterRow(mainHeadersFooters) {
    let aFooters = [];
    mainHeadersFooters.forEach(element => {
      let footer = [];
      footer = element.headerColumn?.filter((res) => !!res.footerText).map((res) => res.colDef);
      if (footer.length > 0) {
        let obj = {};
        obj['footers'] = footer;
        obj['stickyFooter'] = element.stickyFooter;
        if (obj && Object.entries(obj).length > 0)
          aFooters.push(obj);
      }
    });
    return aFooters;
  }
  constructMainHeadersArray(mainColumns) {
    let mainHeaders = [];
    mainHeaders = mainColumns.filter((res) => !!res.headerText).map(res => res.colDef);
    return mainHeaders.filter(res => res !== null && res !== undefined);
  }
  constructMainFootersArray(mainColumns) {
    let mainFooters = [];
    mainFooters = mainColumns.filter((res) => !!res.footerText).map(res => res.colDef);
    return mainFooters.filter(res => res !== null && res !== undefined);
  }
  constructObjFooterArray(field) {
    let footerArr = []
    let footers = [];
    if (field && field.properties && field.properties.find(prop => prop.changeableKey === "columns")) {
      let prop = field.properties.find(prop => prop.changeableKey === "columns");
      prop.properties?.forEach((property, i) => {
        property.forEach((key, j) => {
          if (key.type === "formArray" && key.changeableKey === "footerKeyValue") {
            //keyname values in properties[[{keyname}],[{keyname}]]
            let footer = [];
            key.properties?.forEach(footerKeyValue => {
              if (footerKeyValue[0].value !== null && footerKeyValue[0].value !== '') {
                footer.push(footerKeyValue[0].value);
              }
            });
            if (footer.length > 0) {
              footerArr.push(footer);
            }
          }
        });
      });
      let foot = [];
      if (footerArr.length > 0) {
        let tempHeaderArr = footerArr;
        let indexOfLongestArray = tempHeaderArr.reduce((acc, f, idx) => {
          return f.length > tempHeaderArr[acc].length ? idx : acc
        }, 0);
        if (indexOfLongestArray >= 0) {
          for (let i = 0; i < footerArr[indexOfLongestArray].length; i++) {
            foot = footerArr.map(item => {
              if (item[i] == undefined) {
                return '';
              }
              return item[i]
            });
            if (foot.length > 0) {
              footers.push(foot);
              // headers.filter(res=>res!=[]);
            }
          }
        }
        // else{
        //   headers.push([]);
        // }
      }
    }
    return footers;
  }
  constructObjHeaderArray(field) {
    let headerArr = []
    let headers = [];
    if (field && field.properties && field.properties.find(prop => prop.changeableKey === "columns")) {
      let prop = field.properties.find(prop => prop.changeableKey === "columns");
      prop.properties?.forEach((property, i) => {
        property.forEach((key, j) => {
          if (key.type === "formArray" && key.changeableKey === "keyName") {
            //keyname values in properties[[{keyname}],[{keyname}]]
            let header1 = [];
            key.properties?.forEach(keyName => {
              if (keyName[0].value !== null && keyName[0].value !== '') {
                header1.push(keyName[0].value);
              }
            });
            if (header1.length > 0) {
              headerArr.push(header1);
            }
          }
        });
      });
      let header = [];
      if (headerArr.length > 0) {
        let tempHeaderArr = headerArr;
        let indexOfLongestArray = tempHeaderArr.reduce((acc, f, idx) => {
          return f.length > tempHeaderArr[acc].length ? idx : acc
        }, 0);
        if (indexOfLongestArray >= 0) {
          for (let i = 0; i < headerArr[indexOfLongestArray].length; i++) {
            header = headerArr.map(item => {
              if (item[i] == undefined) {
                return '';
              }
              return item[i]
            });
            if (header.length > 0) {
              headers.push(header);
              // headers.filter(res=>res!=[]);
            }
          }
        }
        // else{
        //   headers.push([]);
        // }
      }
    }
    return headers;
  }
  
  updateColAgGrid(array, event, id, index) {

    var minMaxArray = ['min', 'max'];
    let element;

    array.forEach(element2 => {
      if (['tree','form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion','toolbar','toolbarRow', 'tabGroup', 'matList'].includes(element2.type)) {
        this.updateColAgGrid(element2.value, event, id, index)
      }
      if (element2.type === "card") {
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value, event, id, index);
        });
      }
      if (element2.type === "tab") {
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value, event, id, index);
        });
      }
      if (element2.type === "sideNav") {
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value, event, id, index);
        });
      }
      if (element2.type === "matExpansionPanel") {
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value, event, id, index);
        });
      }


      if (element2.id === id) {
        element = { ...element2 };
        if (element.controls) {
          if (element.controls.length > 0 && index < element.controls.length) {
            element.controls[index].push(event);
          }
          else if (element.controls.length > 0 && index >= element.controls.length) {
            element.controls.push([]);
            element.controls[index].push(event);
          }
          else if (element.controls.length < 0) {
            element.controls.push([]);
            element.controls[index].push(event);
          }
        }
      }

    });
    if (element) {
      let index = array.findIndex(arr => arr.id == element.id);
      array[index] = element;
    }

  }

  getBodyOfFunction(body: string) {
    let newBody = body.replace(/\n*/g, '').match(/\{(.+?)\}+$/g);
    if (newBody && newBody.length > 0) {
      return newBody[0];
    }
    else return '{}';
  }
  advancedPropMap = {
    'iconPrefix': 'iconIconPrefix',
    'iconIconPrefix': 'iconPrefix',
    'iconSuffix': 'iconIconSuffix',
    'iconIconSuffix': 'iconSuffix',
    'src': 'srcCardImage',
    'srcCardImage': 'src',
    'srcGroupImage': 'srcGroup',
    'srcGroup': 'srcGroupImage',
    'cardAvatar': 'srcAvatar',
    'srcAvatar': 'cardAvatar',
    'iconButton': 'iconIconButton',
    'iconIconButton': 'iconButton',
  }
  widgetsContainingOtherWidgets = ['card', 'button', 'autoComplete', 'chiplist',
    'datePicker', 'input', 'stepper', 'textArea', 'select','snackbar']
  updateColdefControlsValue(array, event, field, selectedField) {
    if (field.from !== "rightSideBar" && field.type !== "agGrid") {
      return;
    }
    var minMaxArray = ['min', 'max'];
    let element;

    array.forEach(element2 => {
      if (['tree','form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion','toolbar','toolbarRow', 'tabGroup', 'matList'].includes(element2.type)) {
        this.updateColdefControlsValue(element2.value, event, field, selectedField)
      }
      if (['card', 'tab', 'sideNav', 'matExpansionPanel'].includes(element2.type)) {
        element2.value.forEach(element1 => {
          this.updateColdefControlsValue(element1.value, event, field, selectedField);
        });
      }

      if (element2.id === field.parentId) {
        element = { ...element2 };
        if (field.type === 'events') {
          //handle event callbacks here.
          let func = field.options.find(option => option.name === event.name);
          let bodyFunc = this.getBodyOfFunction(func.text);
          let args = func.arguments.map(arg => {
            return arg.name;
          });
          selectedField[field.changeableKey] = {
            functionCB: "this." + func.name,
            body: bodyFunc,
            args: args,
            parameters: event?.parameters
          }
          const propIndex = selectedField.properties.findIndex(
            (x) => x.changeableKey === field.changeableKey
          );
          if (propIndex >= 0) {
            selectedField.properties[propIndex]["value"] = event;
          }
        }
        else if (field.changeableKey) {

          if (field.changeableKey === "matStepperNext") {
            selectedField['matStepperNext'] = event;
            const propIndex1 = selectedField.properties.findIndex(
              x => x.changeableKey === field.name
            );
            if (propIndex1 >= 0) {
              selectedField.properties[propIndex1]["value"] = event;
            }

            if (field.changeableKey === "matStepperNext") {
              selectedField["matStepperNext"] = event;
              const propIndex1 = selectedField.properties.findIndex(
                (x) => x.changeableKey === field.name
              );
              if (propIndex1 >= 0) {
                selectedField.properties[propIndex1]["value"] = event;
              }
              if (event) {
                selectedField["matStepperPrevious"] = false;
                const propIndex = selectedField.properties.findIndex(
                  (x) => x.changeableKey === "matStepperPrevious"
                );
                if (propIndex >= 0) {
                  selectedField.properties[propIndex]["value"] = false;
                }
              }
            }
            else if (field.changeableKey === "matStepperPrevious") {
              selectedField["matStepperPrevious"] = event;
              const propIndex1 = selectedField.properties.findIndex(
                (x) => x.changeableKey === field.name
              );
              if (propIndex1 >= 0) {
                selectedField.properties[propIndex1]["value"] = event;
              }
              if (event) {
                selectedField["matStepperNext"] = false;
                const propIndex = selectedField.properties.findIndex(
                  (x) => x.changeableKey === "matStepperNext"
                );
                if (propIndex >= 0) {
                  selectedField.properties[propIndex]["value"] = false;
                }
              }
            }

          }
          else if (field.changeableKey == 'pickerOrRange') {
            let vari = {
              apiUrl: "",
              methodName: "",
              parameter: "",
              pipes: [],
              requestType: "",
              serviceName: "",
              variableData: "",
              variableName: "",
              variableType: ""
            }
            let propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'labelCancel'
            );
            if (propIndex >= 0) {
              selectedField['labelCancel'] = '';
              selectedField.properties[propIndex]["value"] = '';
              selectedField.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
            propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'labelAction'
            );
            if (propIndex >= 0) {
              selectedField['labelAction'] = '';
              selectedField.properties[propIndex]["value"] = '';
              selectedField.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
            propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'touchUi'
            );
            if (propIndex >= 0) {
              selectedField['touchUi'] = false;
              selectedField.properties[propIndex]["value"] = false;
              selectedField.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
            selectedField['pickerOrRange'] = event;
            const propIndex2 = selectedField.properties.findIndex(
              x => x.changeableKey === 'pickerOrRange'
            );
            if (propIndex2 >= 0) {
              selectedField.properties[propIndex2]["value"] = event;
            }

          }
          else {
            if (field.changeableKey === "iconType") {
              if (event === "fontLigature") {
                selectedField['svgIcon'] = null;
                selectedField['fontSet'] = null;
                selectedField['iconFont'] = null;
                selectedField['properties'].forEach(prop => {
                  if (['svgIcon', 'fontSet', 'iconFont'].includes(prop.changeableKey)) {
                    prop.value = null;
                  }
                });
              }
              if (event === "svgIcon") {
                selectedField['icon'] = null;
                selectedField['fontSet'] = null;
                selectedField['iconFont'] = null;
                selectedField['properties'].forEach(prop => {
                  if (['icon', 'fontSet', 'iconFont'].includes(prop.changeableKey)) {
                    prop.value = null;
                  }
                });
              }
              if (event === "fontGlyph") {
                selectedField['svgIcon'] = null;
                selectedField['icon'] = null;
                selectedField['properties'].forEach(prop => {
                  if (['svgIcon', 'icon'].includes(prop.changeableKey)) {
                    prop.value = null;
                  }
                });
              }
            }
            if (field.changeableKey === "checked") {
              selectedField['value'] = event;
            }
            if (field.changeableKey === 'tabOrNav') {
              selectedField.value.forEach(element11 => {
                if (field.value == "tabNav") {
                  element11['childType'] = 'nav';
                }
                else if (field.value == "tabGroup") {
                  element11['childType'] = 'tab';
                }
              });

            }
            if (Object.keys(this.advancedPropMap).includes(field.changeableKey)
              && this.widgetsContainingOtherWidgets.includes(selectedField.type)) {
              let newChangeableKey = this.advancedPropMap[field.changeableKey];
              selectedField[newChangeableKey] = event;
              selectedField.properties.forEach(element1 => {
                if (element1.changeableKey == newChangeableKey) {
                  element1.value = event;
                }
              });
            }
            selectedField[field.changeableKey] = event;
            PROPERTY_TYPES.forEach(prop => {
              if (selectedField[prop]) {
                const propIndex = selectedField[prop].findIndex(
                  x => x.changeableKey === field.changeableKey
                );
                if (propIndex >= 0) {
                  selectedField[prop][propIndex]["value"] = event;
                }
              }
            });

          }
          if (selectedField.validation) {
            for (let u = 0; u < selectedField.validation.length; u++) {
              if (selectedField.inputType === "number") {
                if (minMaxArray.includes(selectedField.validation[u].name)) {
                  selectedField.validation[u].inputType = "number";
                }
              } else if (selectedField.inputType === "date") {
                if (minMaxArray.includes(selectedField.validation[u].name)) {
                  selectedField.validation[u].inputType = "date";
                }
              }
            }
          }
        }
        let colDefIndex = element.properties.findIndex(prop => prop.changeableKey == "columns");
        let colDefObj = element.properties[colDefIndex];
        colDefObj = this.updateColumnDefAndProps(colDefObj, selectedField);
        // let advIndex = colDefObj.columnDefs[selectedField.columnIndex].extendedProps.findIndex(p=>p.changeableKey=="advanced");
        // let fieldIndex = colDefObj.columnDefs[selectedField.columnIndex].extendedProps[advIndex].controls.findIndex(c=>c.id==selectedField.id);
        // colDefObj.columnDefs[selectedField.columnIndex].extendedProps[advIndex].controls[fieldIndex]=selectedField;
        element.properties[colDefIndex] = colDefObj;
        let updatedColdef = this.constructColumnDefObject(colDefObj, true);
        element['colDefs'] = updatedColdef;
      }

    });
    if (element) {
      let index = array.findIndex(arr => arr.id == element.id);
      array[index] = element;
    }
    let selectionChange = ['tagFlex', 'tagStyle', 'tagEvent', 'tagGlobal', 'iconType', 'tagAccess', 'pickerOrRange', 'container', 'addHeader', 'addActions', 'addTitleGroup',
      'headerOrGroup', 'directiveImg', 'objectType', 'addSideNavContent', 'addSideNavLeft',
      'addSideNavRight', 'sideNavOrDrawer', 'rowModelType', 'enterpriseOrNot', 'btnDirective', 'tabOrNav', 'iconTypeIcon'];
    if (selectedField && selectionChange.includes(field.changeableKey)) {
      this.selectedField = selectedField;
      this.selectedFieldSubject.next(null);
    }
  }
  updateColumnDefAndProps(colObj, updatedField) {
    let advIndex = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps?.findIndex(p => p.changeableKey == "advanced");
    if (colObj?.columnDefs[updatedField.columnIndex]?.extendedProps[advIndex]?.controls?.length > 0) {
      this.findControlInControl(colObj.columnDefs[updatedField.columnIndex].extendedProps[advIndex].controls, updatedField);
      if (colObj.columnDefs[updatedField.columnIndex].extendedProps[advIndex].controls.length > 0) {
        return colObj;
      }
      else {
        let childIndex = colObj.columnDefs[updatedField.columnIndex].extendedProps.findIndex(p => p.changeableKey == "children");
        let childObj = colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex];
        childObj = this.updateColumnDefAndProps(childObj, updatedField);
        colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex] = childObj;
        return colObj;
      }
    }
    else {
      let childIndex = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps?.findIndex(p => p.changeableKey == "children");
      let childObj = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps[childIndex];
      childObj = this.updateColumnDefAndProps(childObj, updatedField);
      colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex] = childObj;
      return colObj;
    }
  }
  containerWidgets = ['tree','form', 'grid', 'gridTile', 'flexLayout',
    'stepper', 'step', 'accordion','toolbar','toolbarRow', 'tabGroup', 'card',
    'tab', 'sideNav', 'matExpansionPanel', 'matList',
    "cardContent", "panelHeader", "panelContent", "panelActions",
    "cardAction", "cardHeader", "cardFooter", "sideNavContainer", "sideNavLeft",
    "sideNavRight", "tabLabel", "tabContent"];
  processHeight(field, property) {
    let fieldHeight
    if (!field[property] || field[property] === null || field[property] === '') {
      fieldHeight = 0;
    }
    else {
      fieldHeight = field[property].includes('px') ? Number(field[property].replace('px', '').trim()) : field[property] == 'unset' ? 0 : field[property]
    }
    return fieldHeight;
  }
  setFieldHeightWidth(value, field, property, parentField, topOrBottom?) {
    let tag = this.getWidgetTag(field);
    if (property === 'width') {
      if (parentField.fxLayoutDir === undefined || ['row', 'row-reverse'].includes(parentField.fxLayoutDir)) {
        field[('fxFlex' + tag).trim()] = undefined;
        if (field.properties.find(prop => prop.changeableKey === ('fxFlex' + tag).trim())) {
          field.properties.find(prop => prop.changeableKey === ('fxFlex' + tag).trim()).value = 0;
        }
      }
      field[('width' + tag).trim()] = value.toString() + "px";
      field.properties.find(prop => prop.changeableKey === ('width' + tag).trim()).value = value.toString() + "px";
    }
    else if (property === 'height') {
      if (parentField.fxLayoutDir === undefined || ['column', 'column-reverse'].includes(parentField.fxLayoutDir)) {
        field[('fxFlex' + tag).trim()] = undefined;
        if (field.properties.find(prop => prop.changeableKey === ('fxFlex' + tag).trim())) {
          field.properties.find(prop => prop.changeableKey === ('fxFlex' + tag).trim()).value = 0;
        }
      }
      let fieldHeight = this.processHeight(field, ('height' + tag).trim());
      if (topOrBottom === 'top') {
        field[('height' + tag).trim()] = (fieldHeight + (value * (-1))).toString() + "px";
      }
      else if (topOrBottom === 'bottom') {
        field[('height' + tag).trim()] = (fieldHeight + value).toString() + "px";
      }
      field.properties.find(prop => prop.changeableKey === ('height' + tag).trim()).value = (fieldHeight + value).toString() + "px";
    }
    return field;
  }
  resizeItem(event, parentField, field, dArray) {
    //changes in current field
    if (event.edges.right || event.edges.left) {
      field = this.setFieldHeightWidth(event.rectangle.width, field, 'width', parentField);
    }
    if (event.edges.bottom) {
      field = this.setFieldHeightWidth(event.edges.bottom, field, 'height', parentField, 'bottom');
    }
    if (event.edges.top) {
      field = this.setFieldHeightWidth(event.edges.top, field, 'height', parentField, 'top');
    }
    this.updateDraggedArray(dArray, field);
  }

  updateDraggedArray(array, field) {
    let element;
    array.forEach(element2 => {
      if (['tree','form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion', 'tabGroup', 'matList','toolbar','toolbarRow'].includes(element2.type)) {
        this.updateDraggedArray(element2.value, field)
      }
      if (element2.type === "card") {
        element2.value.forEach(element1 => {
          this.updateDraggedArray(element1.value, field);
        });
      }
      if (element2.type === "tab") {
        element2.value.forEach(element1 => {
          this.updateDraggedArray(element1.value, field);
        });
      }
      if (element2.type === "sideNav") {
        element2.value.forEach(element1 => {
          this.updateDraggedArray(element1.value, field);
        });
      }
      if (["matExpansionPanel", "matList"].includes(element2.type)) {
        element2.value.forEach(element1 => {
          this.updateDraggedArray(element1.value, field);
        });
      }
      if (element2.id === field.id) { //found the element from draggedArray
        element = { ...element2 };
        element = { ...field };
      }
    });
    //update the draggedArray passed
    if (element) {
      let index = array.findIndex(arr => arr.id == element.id);
      array[index] = element;
    }

  }

  setUpdatedValue(dragArrayElement: FieldConfig, field: FieldConfig, updatedValue: any, updateDragArrayElement: boolean, keyToUpdate: any): FieldConfig {
    if (updateDragArrayElement && keyToUpdate) {
      dragArrayElement[keyToUpdate] = updatedValue;
    }
    PROPERTY_TYPES.forEach(prop => {
      if (dragArrayElement[prop]) {
        const propIndex = dragArrayElement[prop].findIndex(
          x => x.changeableKey === field.changeableKey
        );
        if (propIndex >= 0) {
          dragArrayElement[prop][propIndex]["value"] = updatedValue;
        }
      }
    });
    return dragArrayElement;
  }

  changeValFromPropertyTab(array, event, field, index?) {
    if (field.from !== "rightSideBar" && field.type !== "agGrid") {
      return;
    }
    var minMaxArray = ['min', 'max'];
    let element;

    array.forEach(element2 => {
      if (this.simpleContainerWidgets.includes(element2.type)) {
        this.changeValFromPropertyTab(element2.value, event, field);
        if (element2.id !== field.id) {
          let element = JSON.parse(JSON.stringify(element2));
          if (element) {
            let index = array.findIndex(arr => arr.id == element.id);
            if (index >= 0) {
              array[index] = element;
            }
          }
        }
      }
      
      if (this.complexContainerWidgets.includes(element2.type)) {
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value, event, field);
        });
        if (element2.id !== field.id) {
          let element = JSON.parse(JSON.stringify(element2));
          if (element) {
            let index = array.findIndex(arr => arr.id == element.id);
            if (index >= 0) {
              array[index] = element;
            }
          }
        }
      }
      if (element2.type === '') {
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value, event, field);
        });
        if (element2.id !== field.id) {
          let element = JSON.parse(JSON.stringify(element2));
          if (element) {
            let index = array.findIndex(arr => arr.id == element.id);
            if (index >= 0) {
              array[index] = element;
            }
          }
        }
      }
      if (['matList','simpleList','actionList','selectionList','navigationList'].includes(element2.type)) {
        element2.value.forEach(element1 => {
          if (element1.type == element2.objectType + 'List') {
            if (element1.value && element1.value.length) {
              this.changeValFromPropertyTab(element1.value, event, field);
            }
          }
        });
      }

      if (element2.id === field.id) {
        element = { ...element2 };

        if (field.changeableKey) {
          if (field.changeableKey === "matStepperNext") {
            if (event) {
              element["matStepperPrevious"] = false;
              const propIndex = element.properties.findIndex(
                (x) => x.changeableKey === "matStepperPrevious"
              );
              if (propIndex >= 0) {
                element.properties[propIndex]["value"] = false;
              }
            }
          }
          if (field.changeableKey === "matStepperPrevious") {
            if (event) {
              element["matStepperNext"] = false;
              const propIndex = element.properties.findIndex(
                (x) => x.changeableKey === "matStepperNext"
              );
              if (propIndex >= 0) {
                element.properties[propIndex]["value"] = false;
              }
            }
          }
          if (field.changeableKey == 'pickerOrRange') {
            let vari = {
              apiUrl: "",
              methodName: "",
              parameter: "",
              pipes: [],
              requestType: "",
              serviceName: "",
              variableData: "",
              variableName: "",
              variableType: ""
            }
            let propIndex = element.properties.findIndex(
              x => x.changeableKey === 'labelCancel'
            );
            if (propIndex >= 0) {
              element['labelCancel'] = '';
              element.properties[propIndex]["value"] = '';
              element.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
            propIndex = element.properties.findIndex(
              x => x.changeableKey === 'labelAction'
            );
            if (propIndex >= 0) {
              element['labelAction'] = '';
              element.properties[propIndex]["value"] = '';
              element.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
            propIndex = element.properties.findIndex(
              x => x.changeableKey === 'touchUi'
            );
            if (propIndex >= 0) {
              element['touchUi'] = false;
              element.properties[propIndex]["value"] = false;
              element.properties[propIndex]["variable"] = vari;
              propIndex = -1;
            }
          }
          if (field.changeableKey == "formControl" && element.type == "stepper") {
            if (event.length > 0) {
              element.value.forEach(val => {
                if (val.type == 'step') {
                  val.formControl = null;
                  val.properties.find(p => p.changeableKey == "formControl").value = null;
                }
              })
            }
          }
          if (field.changeableKey == "formControl" && element.type == "step") {
            if (event.length > 0) {
              element.stepControl = null;
              element.properties.find(p => p.changeableKey == "stepControl").value = null;
            }
          }
          if (field.changeableKey === "iconType") {
            if (event === "fontLigature") {
              element['svgIcon'] = null;
              element['fontSet'] = null;
              element['iconFont'] = null;
              element['properties'].forEach(prop => {
                if (['svgIcon', 'fontSet', 'iconFont'].includes(prop.changeableKey)) {
                  prop.value = null;
                }
              });
            }
            if (event === "svgIcon") {
              element['icon'] = null;
              element['fontSet'] = null;
              element['iconFont'] = null;
              element['properties'].forEach(prop => {
                if (['icon', 'fontSet', 'iconFont'].includes(prop.changeableKey)) {
                  prop.value = null;
                }
              });
            }
            if (event === "fontGlyph") {
              element['svgIcon'] = null;
              element['icon'] = null;
              element['properties'].forEach(prop => {
                if (['svgIcon', 'icon'].includes(prop.changeableKey)) {
                  prop.value = null;
                }
              });
            }
          }
          if (field.changeableKey === 'tabOrNav' && element) {
            element.value.forEach(element11 => {
              if (field.value == "tabNav") {
                element11['childType'] = 'nav';
              }
              else if (field.value == "tabGroup") {
                element11['childType'] = 'tab';
              }
            });
          }
          if (element.type === "checkbox" && field.changeableKey === "checked") {
            element = this.setUpdatedValue(element, field, event, true, "value");
          }
          else {
            field.value = event;
            element = this.setUpdatedValue(element, field, event, true, field.changeableKey);
          }
          if (element.validation) {
            for (let u = 0; u < element.validation.length; u++) {
              if (element.inputType === "number") {
                if (minMaxArray.includes(element.validation[u].name)) {
                  element.validation[u].inputType = "number";
                }
              } else if (element.inputType === "date") {
                if (minMaxArray.includes(element.validation[u].name)) {
                  element.validation[u].inputType = "date";
                }
              }
            }
          }
        }
      }

    });
    if (element) {
      let index = array.findIndex(arr => arr.id == element.id);
      array[index] = element;
    }
    let selectionChange = ['tagFlex', 'tagStyle', 'tagEvent', 'tagGlobal', 'iconType', 'suffixType', 'prefixType',
      'tagAccess', 'pickerOrRange', 'container', 'addHeader', 'addActions', 'addTitleGroup',
      'headerOrGroup', 'directiveImg', 'objectType', 'addSideNavContent', 'addSideNavLeft',
      'addSideNavRight', 'sideNavOrDrawer', 'rowModelType', 'enterpriseOrNot', 'btnDirective', 'tabOrNav',
      'iconTypeIconToggle', 'iconTypeIcon', , 'iconTypeIconStep', 'iconTypeIconSuffix', 'iconTypeIconPrefix', 'iconTypeIconButton'];
    if (element && selectionChange.includes(field.changeableKey)) {
      this.selectedField = element;
      this.selectedFieldSubject.next(null);
    }
    if (field.changeableKey === 'tabOrNav' && element) {
      element.value.forEach(element11 => {
        if (field.value == "tabNav") {
          element11['childType'] = 'nav';
        }
        else if (field.value == "tabGroup") {
          element11['childType'] = 'tab';
        }
      });

    }
    else if (['iconPrefix','listItemIcon','listItemImage', 'iconIconPrefix', 'iconSuffix', 'iconIconSuffix', 'iconIconSuffix', 'cardAvatar', 'srcGroup', 'src', 'srcAvatar', 'srcListAvatar','srcCardImage', 'srcGroupImage', 'iconButton', 'iconIconButton'].includes(field.changeableKey) && element) {
      if (field.changeableKey == 'iconPrefix' || field.changeableKey == 'listItemIcon') {
        element['iconIconPrefix'] = field.value;
        if (element.properties) {
          element.properties.forEach(element1 => {
            if (element1.changeableKey == 'iconIconPrefix') {
              element1.value = field.value;
            }
          });
        }
      }
      else if (field.changeableKey == 'iconSuffix') {
        element['iconIconSuffix'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'iconIconSuffix') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'iconIconSuffix') {
        element['iconSuffix'] = field.value;
        element.matFormFieldProperties.forEach(element1 => {
          if (element1.changeableKey == 'iconSuffix') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'iconIconPrefix') {
        element['iconPrefix'] = field.value;
        element['listItemIcon'] = field.value;
        if (element.matFormFieldProperties) {
          element.matFormFieldProperties.forEach(element1 => {
            if (element1.changeableKey == 'iconPrefix' || element1.changeableKey == 'listItemIcon' ) {
              element1.value = field.value;
            }
          });
        }
      }
      else if (field.changeableKey == 'src' && field.propType == 'cardPropsImg') {
        element['srcCardImage'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'srcCardImage') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'srcCardImage') {
        element['src'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'src' && element1.propType == 'cardPropsImg') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'srcGroupImage') {
        element['srcGroup'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'srcGroup' && element1.propType == 'cardPropsG') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'srcGroup' && field.propType == 'cardPropsG') {
        element['srcGroupImage'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'srcGroupImage') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'cardAvatar') {
        element['srcAvatar'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'srcAvatar') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'srcAvatar' || field.changeableKey == 'listItemImage') {
        element['cardAvatar'] = field.value;
        if (field.srcListAvatar) {
          element['srcListAvatar'] = field.value;
        }
        if (element.properties) {
          element.properties.forEach(element1 => {
            if (element1.changeableKey == 'cardAvatar' || element1.changeableKey == 'srcListAvatar' ) {
              element1.value = field.value;
            }
          });
        }
      }
      else if (field.changeableKey == 'srcListAvatar') {
        element['listItemImage'] = field.value;
        if (element.matFormFieldProperties) {
          element.matFormFieldProperties.forEach(element1 => {
            if (element1.changeableKey == 'listItemImage' ) {
              element1.value = field.value;
            }
          });
        }
      }
      else if (field.changeableKey == 'iconButton') {
        element['iconIconButton'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'iconIconButton') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'iconIconButton' && element.type == 'button') {
        element['iconButton'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'iconButton' && element1.propType == 'matButtonProp') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'postIconButton') {
        element['iconPostIconButton'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'iconPostIconButton') {
            element1.value = field.value;
          }
        });
      }
      else if (field.changeableKey == 'iconPostIconButton' && element.type == 'button') {
        element['postIconButton'] = field.value;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'postIconButton' && element1.propType == 'matButtonProp') {
            element1.value = field.value;
          }
        });
      }
    }


  }

  checkNgIFPresent(field: FieldConfig, changeableKey: string){
    if(!field || field[changeableKey] === undefined || field[changeableKey] == null){
      return true;
    }
    return field[changeableKey];
  }

  changeValFromStyleTab(array, properties, tag, id, viewport?: Viewport) {
    let selectedField;
    array.forEach(element2 => {
      if (this.simpleContainerWidgets.includes(element2.type)) {
        this.changeValFromStyleTab(element2.value,  properties, tag, id, viewport);
        if (element2.id !== id) {
          let element = JSON.parse(JSON.stringify(element2));
          if (element) {
            let index = array.findIndex(arr => arr.id == element.id);
            if (index >= 0) {
              array[index] = element;
            }
          }
        }
      }
      
      if (this.complexContainerWidgets.includes(element2.type)) {
        element2.value.forEach(element1 => {
          this.changeValFromStyleTab(element1.value,  properties, tag, id, viewport);
        });
        if (element2.id !== id) {
          let element = JSON.parse(JSON.stringify(element2));
          if (element) {
            let index = array.findIndex(arr => arr.id == element.id);
            if (index >= 0) {
              array[index] = element;
            }
          }
        }
      }
      if (['matList','simpleList','actionList','selectionList','navigationList'].includes(element2.type)) {
        element2.value.forEach(element1 => {
          if (element1.type == element2.objectType + 'List') {
            if (element1.value && element1.value.length) {
              this.changeValFromStyleTab(element1.value,  properties, tag, id, viewport);
            }
          }
        });
      }
      if (element2.id === id) {
        selectedField = { ...element2 };
      }
    });
    if (viewport && selectedField) {
      let styles: any = {};
      if (properties) {
        Object.keys(properties).forEach((key) => {
          if(key === 'class'){
            selectedField['class'+tag] = properties[key];
          }
          else{
            styles[key] = properties[key];
          }
        });
      }
      if(tag == ""){
        tag = selectedField?.type;
      }
      let matchingTagIndex = -1;
      let matchingBreakpointIndex = -1;
      if (selectedField?.css) {
          Object.entries(selectedField.css).some(([tag1, tagObj]) => {
              if (tag === tag1) {
                  matchingTagIndex = 0;
                  Object.entries(tagObj).some(([breakpointWidth, bpExistingStyles]) => {
                      if (breakpointWidth === viewport?.width?.toString()) {
                          matchingBreakpointIndex = 0;
                          selectedField.css[tag][breakpointWidth] = { ...bpExistingStyles, ...styles };
                          return true;
                      }
                  });
                  return true;
              }
          });
      }
      if (!selectedField?.css) {
        selectedField.css = {};
      }
      if (matchingTagIndex > -1 && matchingBreakpointIndex === -1) {
        selectedField.css[tag][viewport.width.toString()] = styles;
      }
      else if (matchingTagIndex === -1 || matchingBreakpointIndex === -1) {
        selectedField.css[tag] = {};
        selectedField.css[tag][viewport.width.toString()] = styles;
      }
      let index = array.findIndex(arr => arr.id == selectedField.id);
      array[index] = selectedField;
      this.selectedField = selectedField;
    }
  }

  changeGridCellProperty(mainArray, event, field) {
    if (field.from !== "rightSideBar") {
      return;
    }
    mainArray.forEach(element => {
      if (element.type === 'flexLayout' || element.type === 'form' || element.type === 'grid' || element.type === 'gridTile') {
        this.changeGridCellProperty(element.value, event, field);
      }
      if (element.id === this.draggedArrayMouseDownElement.id) {
        if (this.currentField.field.gridOverGrid === true) {
          this.manageControlOfGrid(element, field, event);
          element[field.changeableKey] = Number(event);
          element.properties.forEach((val, i) => {
            if (val.name === field.name) {
              element[field.changeableKey] = Number(event);
              val["value"] = Number(event);
            }
          });
          element.properties.forEach(prop => {
            if (prop.name === field.name) {
              prop['value'] = Number(event);
            }
          });
          return;
        } else {
          element[field.changeableKey] = Number(event);
          element.properties.forEach((val) => {
            if (val.name === field.name) {
              element[field.changeableKey] = Number(event);
              val["value"] = Number(event);
            }
          });
          element.properties.forEach(prop => {
            if (prop.name === field.name) {
              prop['value'] = Number(event);
            }
          });
        }
      }
    });
  }

  manageControlOfGrid(contArr, field, event) {
    contArr[field.changeableKey] = Number(event);
    contArr.properties.forEach(prop => {
      if (prop.name === field.name) {
        prop['value'] = Number(event);
      }
    });
    return contArr;
  }

  manageControlProperty(mainArray, field, event) {
    mainArray.forEach(element => {
      if (element.type === 'flexLayout' || element.type === 'form' || element.type === 'grid' || element.type === 'gridTile' || element.type === 'accordion'  || element.type === 'toolbar'|| element.type === 'expansionPanel' || element.type === 'matList') {
        this.manageControlProperty(element.value, field, event);
      }
      if (element.id === this.draggedArrayMouseDownElement.id) {
        if (element.id === field.id) {
          element[field.changeableKey] = event;
          const propIndex = element.properties.findIndex(
            x => x.name === field.name
          );
          if (propIndex >= 0) {
            element.properties[propIndex]["value"] = event;
          }
        }
      }
    });
  }

  postApi(endPoint, data, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.post(environment.baseUrl + endPoint, data, {
      headers,
      observe: "response"
    });
  }

  getApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.get(environment.baseUrl + endPoint, {
      headers,
      observe: "response"
    });
  }

  deleteApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.delete(environment.baseUrl + endPoint, {
      headers,
      observe: "response"
    });
  }

  putApi(endPoint, data, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.put(environment.baseUrl + endPoint, data, {
      headers,
      observe: "response"
    });
  }

  addAnimation(id, animationClass) {
    $("#" + id).addClass(animationClass);
    setTimeout(() => {
      $("#" + id).removeClass(animationClass);
    }, 1000);
  }

  returnError(response) {
    if (response) {
      if (response.error) {
        if (response.error.message) {
          return { show: true, msg: response.error.message };
        } else {
          return { show: true, msg: "Internal server error." };
        }
      } else {
        return { show: true, msg: "Internal server error." };
      }
    } else {
      return { show: true, msg: "Internal server error." };
    }
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 2000,
      horizontalPosition: "right"
    });
  }

  getFormControl(field: FieldConfig, type: string): AbstractControl {
    if (['button', 'span'].includes(field.type)) {
      return;
    }
    if (['tree','flexLayout', 'grid', 'gridTile', 'form', 'card', 'cardGroup', 'cardContent', 'cardAction', 'cardHeader', 'cardFooter', 'accordion', 'toolbar','expansionPanel', "sideNav", "sideNavContainer", "sideNavLeft", "sideNavRight", "tab", "tabContent", "tabLabel","matList"].includes(field.type)) {
      const group = this.fb.group({});
      (field.value || []).forEach(subField => {
        const ctrl = this.getFormControl(subField, '');
        if (ctrl) {
          group.addControl(subField.name, ctrl);
        }
      });
      return group;
    } else {
      if (field.type === "datePicker" && field.from !== 'rightSideBar' && type === "start") {
        return this.fb.control(field.valueStart, this.bindValidationsStartDate(field.properties || []))
      }
      else if (field.type === "datePicker" && field.from !== 'rightSideBar') {
        return this.fb.control(field.dateValue, this.bindValidations(field.validation || []))
      }
      else if (field.type === "datePicker" && field.from !== 'rightSideBar' && type === "end") {
        return this.fb.control(field.valueEnd, this.bindValidationsEndDate(field.properties || []))
      }
      else if (field.type === "radioButton") {
        return this.fb.control(!this.checkIfItemExpression(field.checked) ? field.checked : '', this.bindValidations(field.validation || []));
      }
      else
        return this.fb.control(field.value, this.bindValidations(field.validation || []));
    }
  }
  
  createForm(field) {
    const group = this.fb.group({});
    if (field && field.properties) {
      field.properties.forEach(arr => {
        arr.forEach(prop => {
          const control = this.fb.control(prop.value);
          group.addControl(prop.name, control);
        });
      });
    }
    return group;
  }

  // generate form controls
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.addControl(array, group);
  }

  // add form controls -->> group = form group, array = dragged array
  addControl(array: FieldConfig[], group: UntypedFormGroup): UntypedFormGroup {
    const formFieldWidgets = ["tree","input", "toolbar", "matList", "checkbox", "select", "textArea", "radioButton", "datePicker", "autoComplete", "divider", "spinner", "icon", "toggle", "chiplist", "matTable", "sideNav", "sideNavContainer", "sideNavLeft", "sideNavRight", "tab", "tabContent", "tabLabel", "slider"];

    const noFormWidgets = ["matList", "simpleList", "navigationList", "actionList", "dialog", "matDialogTitle", "matDialogContent", "matDialogActions",
      "selectionList", "grid", "gridTile", "flexLayout", "accordion", "bottomSheet", 'snackbar',
      "toolbar", 'toolbarRow', "stepper", "step", "tabGroup", "tab",
      "form", "card", "cardGroup", "cardAction", "cardFooter",
      "cardHeader", "cardContent", "matExpansionPanel", "panelContent",
      "panelActions", "panelHeader", "tabLabel", "tabContent", "panelTitle", "panelDescription"]
    array?.forEach(field => {
      if (field) {
        if (noFormWidgets.includes(field.type)) {
          return this.addControl(field.value, group);
        }
        else {
          if (formFieldWidgets.includes(field.type)) {
            let formControlData = this.getFormControl(field, '');
            let formControlKey: string = "";
            if (field.from !== 'rightSideBar') {
              if (field.type === 'datePicker') {
                formControlKey = field.formControl;
                group.addControl(field.formControlStart, this.getFormControl(field, 'start'));
                group.addControl(field.formControlEnd, this.getFormControl(field, 'end'));
              }
              else if (field.formControl && (field.type === "chiplist" && (field.objectType === "input" || field.objectType === "autocomplete"))) {
                formControlKey = field.formControl;
              }
              else if (field.formControl && field.type !== "chiplist") {
                formControlKey = field.formControl;
              }
              else if (field.name) {
                formControlKey = field.name;
              }
              group.addControl(formControlKey, formControlData);
            }
          }
        }
      }
    });
    return group;
  }

  checkIfItemExpression(field) {
    return typeof (field) !== 'boolean' ? field?.indexOf('item') >= 0 : false;
  }

  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i = 0; i < validations.length; i++) {
        if (this.validationArray.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'required') {
              validList.push(Validators[validations[i].name]);
            } else if (validations[i].name === 'minLength') {
              validList.push(Validators.minLength(Number(validations[i].value)));
            } else if (validations[i].name === 'maxLength') {
              validList.push(Validators.maxLength(Number(validations[i].value)));
            } else if (validations[i].name === 'pattern') {
              validList.push(Validators.pattern(RegExp(validations[i].value)));
            }
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }
  validationArrayStartDate = ['requiredStart'];
  bindValidationsStartDate(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i = 0; i < validations.length; i++) {
        if (this.validationArrayStartDate.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'requiredStart') {
              validList.push(Validators['required']);
            }
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }
  validationArrayEndDate = ['requiredEnd'];
  bindValidationsEndDate(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i = 0; i < validations.length; i++) {
        if (this.validationArrayEndDate.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'requiredEnd') {
              validList.push(Validators['required']);
            }
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }

  cssProps = {
    'marginStyle': ['margin', 'marginLeft', 'marginRight', 'marginTop', 'marginBottom'],
    'paddingStyle': ['padding', 'paddingTop', 'paddingRight', 'paddingLeft', 'paddingBottom'],
    'sizeStyle': ['height', 'width', 'minHeight', 'maxHeight', 'minWidth', 'maxWidth', 'overflow'],
    'positionStyle': ['position', 'clear', 'float'],
    'textStyle': ['fontSize', 'fontStyle', 'textAlign', 'fontFamily', 'fontColor', 'fontWeight', 'lineHeight'],
    'backStyle': ['background', 'backgroundColor', 'backgroundPosition', 'backgroundImage', 'backgroundRepeat', 'backgroundAttachment', 'backgroundSize'],
    'generalStyle': ['style', 'display', 'cursor'],
    'borderStyle': ['border', 'borderWidth', 'borderColor', 'borderRadius'],
  };

  updateTagsList(field, i, key) {
    let top = [];
    if (field.type === "chiplist") {
      let optionss = [];
      let obj = this.chiplistWidget.getChipListObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.objectType == "simple") {
        field.properties[i]['options'].forEach(element => {
          if (!(['ChipAutocomplete', 'ChipInput'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.objectType == "input") {
        field.properties[i]['options'].forEach(element => {
          if (!(['ChipAutocomplete'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.objectType == "autocomplete") {
        optionss = field.properties[i]['options'];
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0].options = optionss;
      }
    }
    else if (field.type === "datePicker") {
      let optionss = []
      let obj = this.datepickerWiget.getWidgetObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.pickerOrRange == "datePicker") {
        field.properties[i]['options'].forEach(element => {
          if (!(['DateRangePicker', 'InputStart', 'InputEnd'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.pickerOrRange == "dateRangePicker") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Datepicker', 'Input'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "card") {
      let optionss = []
      let obj = this.cardWidget.getCardObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.headerOrGroup == "header") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Group', 'GroupImage', 'InputEnd'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.headerOrGroup == "group") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Header', 'Avatar', 'CardImage'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "sideNav") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['sideNav'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.sideNavOrDrawer == "sideNav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Drawer', 'DrawerLeft', 'DrawerRight', 'DrawerContent'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        // field.properties[i].value='SideNav';
        field.tagGlobal = 'SideNav';
        // field.tagStyle='SideNav';
        field.tagEvent = 'SideNav';
      }
      if (field.sideNavOrDrawer == "drawer") {
        field.properties[i]['options'].forEach(element => {
          if (!(['SideNav', 'SideNavLeft', 'SideNavRight', 'SideNavContent'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'Drawer';
        field.tagGlobal = 'Drawer';
        field.tagStyle = 'Drawer';
        field.tagEvent = 'Drawer';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "tabGroup") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['tabGroup'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.tabOrNav == "tabGroup") {
        field.properties[i]['options'].forEach(element => {
          if (!(['TabNav'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'TabGroup';
        field.tagGlobal = 'TabGroup';
        field.tagStyle = 'TabGroup';
        field.tagEvent = 'TabGroup';
      }
      if (field.tabOrNav == "tabNav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['TabGroup'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'TabNav';
        field.tagGlobal = 'TabNav';
        field.tagStyle = 'TabNav';
        field.tagEvent = 'TabNav';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "tab") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['tab'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == key).options;
      field.properties[i].options = opt;
      if (field.childType == "tab") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Anchor'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'MatTab';
        field.tagGlobal = 'MatTab';
        field.tagStyle = 'MatTab';
        field.tagEvent = 'MatTab';
      }
      if (field.childType == "nav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['MatTab'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'Anchor';
        field.tagGlobal = 'Anchor';
        field.tagStyle = 'Anchor';
        field.tagEvent = 'Anchor';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else {
      top[0] = field.properties[i];
    }
    if (top.length) {
      return top[0];
    }
  }
  updateTagsListFlex(field, i) {
    let top = [];
    if (field.type === "chiplist") {
      let optionss = [];
      let obj = this.chiplistWidget.getChipListObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.objectType == "simple") {
        field.properties[i]['options'].forEach(element => {
          if (!(['ChipAutocomplete', 'ChipInput'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.objectType == "input") {
        field.properties[i]['options'].forEach(element => {
          if (!(['ChipAutocomplete'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.objectType == "autocomplete") {
        optionss = field.properties[i]['options'];
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0].options = optionss;
      }
    }
    else if (field.type === "datePicker") {
      let optionss = []
      let obj = this.datepickerWiget.getWidgetObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.pickerOrRange == "datePicker") {
        field.properties[i]['options'].forEach(element => {
          if (!(['DateRangePicker', 'InputStart', 'InputEnd'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.pickerOrRange == "dateRangePicker") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Datepicker', 'Input'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "card") {
      let optionss = []
      let obj = this.cardWidget.getCardObj(field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.headerOrGroup == "header") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Group', 'GroupImage', 'InputEnd'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (field.headerOrGroup == "group") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Header', 'Avatar', 'CardImage'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "sideNav") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['sideNav'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.sideNavOrDrawer == "sideNav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Drawer', 'DrawerLeft', 'DrawerRight', 'DrawerContent'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'SideNav';
        field.tagGlobal = 'SideNav';
        field.tagStyle = 'SideNav';
        field.tagEvent = 'SideNav';
        field.tagFlex = 'SideNav';
      }
      if (field.sideNavOrDrawer == "drawer") {
        field.properties[i]['options'].forEach(element => {
          if (!(['SideNav', 'SideNavLeft', 'SideNavRight', 'SideNavContent'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'Drawer';
        field.tagGlobal = 'Drawer';
        field.tagStyle = 'Drawer';
        field.tagEvent = 'Drawer';
        field.tagFlex = 'Drawer';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "tabGroup") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['tabGroup'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.tabOrNav == "tabGroup") {
        field.properties[i]['options'].forEach(element => {
          if (!(['TabNav'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'TabGroup';
        field.tagGlobal = 'TabGroup';
        field.tagStyle = 'TabGroup';
        field.tagEvent = 'TabGroup';
        field.tagFlex = 'TabGroup';
      }
      if (field.tabOrNav == "tabNav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['TabGroup'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'TabNav';
        field.tagFlex = 'TabNav';
        field.tagGlobal = 'TabNav';
        field.tagStyle = 'TabNav';
        field.tagEvent = 'TabNav';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else if (field.type === "tab") {
      let optionss = []
      let obj = this.widgetService.widgetsDetails['tab'](field.id);
      let opt = obj.properties.find(prop => prop.changeableKey == 'tagFlex').options;
      field.properties[i].options = opt;
      if (field.childType == "tab") {
        field.properties[i]['options'].forEach(element => {
          if (!(['Anchor'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'MatTab';
        field.tagFlex = 'MatTab';
        field.tagGlobal = 'MatTab';
        field.tagStyle = 'MatTab';
        field.tagEvent = 'MatTab';
      }
      if (field.childType == "nav") {
        field.properties[i]['options'].forEach(element => {
          if (!(['MatTab'].includes(element.tagLabel))) {
            optionss.push(element);
          }
        });
        field.properties[i].value = 'Anchor';
        field.tagFlex = 'Anchor';
        field.tagGlobal = 'Anchor';
        field.tagStyle = 'Anchor';
        field.tagEvent = 'Anchor';
      }
      if (optionss.length > 0) {
        top[0] = field.properties[i];
        top[0]['options'] = optionss;
      }
    }
    else {
      top[0] = field.properties[i];
    }
    if (top.length) {
      return top[0];
    }
  }

  openContextMenu(event, field) {
    if (field && field?.id) {
      this.selectedField = null;
      this.selectedField = field;
      this.selectedFieldSubject.next(null);
    }
    this.deleteMenu.emit(event);
  }
  checkInsideList(draggedArr, inList, dropResult: NgxDndEvent<FieldConfig>) {
    draggedArr.forEach(element => {
      if (element.type == 'card') {
        element.value.forEach(cardElement => {
          this.checkInsideList(cardElement.value, inList, dropResult);
        })
      }
      if (element.type == 'form' || element.type == 'flexLayout' || element.type == 'step' || element.type == 'stepper') {
        this.checkInsideList(element.value, inList, dropResult);
      }
      if (element.type == 'matList') {
        element.value.forEach(listElement => {
          this.checkInsideList(listElement.value, true, dropResult);
        })
      }
      if (['icon','img'].includes(element.type) && inList) {
        element.insideList = true;
        element.properties.forEach(element1 => {
          if (['matListIcon','matListAvatar'].includes(element1.changeableKey)){
            this.setInsideListProp(element1, inList, dropResult);
          }
        });
      }
      if (['icon','img'].includes(element.type) && !inList) {
        element.insideList = false;
        element.properties.forEach(element1 => {
          if (['matListIcon','matListAvatar','matLine'].includes(element1.changeableKey)){
            this.setInsideListProp(element1, inList, dropResult);
          }
        });
      }
      if (Object.values(HeadingEnum).includes(element.type)) {
        element.insideList = inList;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'matLine' || element1.changeableKey == 'matSubheader') {
            this.setInsideListProp(element1, inList, dropResult);
          }
        });
      }
      if (inList && !element.subTag && element.type !== 'matList') {
        element.insideList = true;
        element.properties.forEach(element1 => {
          if (element1.changeableKey == 'matLine') {
            this.setInsideListProp(element1, inList, dropResult);
          }
        });
      }
    });
  }
  setInsideListProp(element, inList, dropResult) {
    element.insideList = inList;
    return element
  }

  
  getSplittedExpression(givenExp: string, listItemKey) {
    let keys = [];

    for (let i = 0; i < givenExp.length; i++) {
      let currentChar = givenExp.charAt(i);

      if (givenExp.substring(i, (listItemKey.length) + i) == listItemKey) {
        for (let j = i + listItemKey.length; j < givenExp.length; j++) {
          if (givenExp.charAt(j) == ".") {
            // keys.push(givenExp.substring(i + (listItemKey.length) + 1, j));
            keys.push({ type: 'VAR', value: givenExp.substring(i + (listItemKey.length) + 1, j) })
            i = j - 1;
            break;
          } else if (givenExp.charAt(j) + givenExp.charAt(j + 1) == "['") {
            let nextIndex = givenExp.indexOf("'", j + 2);
            // keys.push(givenExp.substring(j + 2, nextIndex));
            keys.push({ type: 'VAR', value: givenExp.substring(j + 2, nextIndex) })

            i = nextIndex + 1;
            break;
          }
          else if (givenExp.charAt(j) + givenExp.charAt(j + 1) == "[\"") {
            let nextIndex = givenExp.indexOf("\"", j + 2);
            keys.push({ type: 'VAR', value: givenExp.substring(j + 2, nextIndex) })
            // keys.push(givenExp.substring(j + 2, nextIndex));
            i = nextIndex + 1;
            break;
          }
        }
      }
      else if (givenExp.charAt(i) + givenExp.charAt(i + 1) == "['") {
        let nextIndex = givenExp.indexOf("'", i + 2);
        keys.push({ type: 'VAR', value: givenExp.substring(i + 2, nextIndex) });
        i = nextIndex + 1;
      }
      else if (givenExp.charAt(i) + givenExp.charAt(i + 1) == "[\"") {
        let nextIndex = givenExp.indexOf("\"", i + 2);
        keys.push({ type: 'VAR', value: givenExp.substring(i + 2, nextIndex) });

        i = nextIndex + 1;
      }
      else if (givenExp.charAt(i) + givenExp.charAt(i + 1) == "].") {
        let nextIndex: number = -1;
        for (let j = i + 1; j < givenExp.length; j++) {
          if ([" ", "+", "[", "."].includes(givenExp.charAt(j))) {
            nextIndex = j;
            break;
          }
        }
        keys.push({ type: "VAR", value: givenExp.substring(i + 2, nextIndex) });

      }
      else if (givenExp.charAt(i) == "." && givenExp.charAt(i + 1) !== "[") {
        let nextIndex: number = -1;
        for (let j = i + 1; j < givenExp.length; j++) {
          if ([" ", ".", "["].includes(givenExp.charAt(j)) || j + 1 == givenExp.length) {
            nextIndex = j;
            break;
          }
        }
        let addConst = nextIndex + 1 == givenExp.length ? 1 : 0;
        keys.push({ type: 'VAR', value: givenExp.substring(i + 1, nextIndex + addConst) });
        i = nextIndex - 1;
      }
      else if (["'", `"`].includes(currentChar)) {
        let nextIndex = givenExp.indexOf(currentChar, i + 1);
        keys.push({ type: 'STR', value: givenExp.substring(i + 1, nextIndex) })
        i = nextIndex;
      }
      else if ([`+`].includes(currentChar)) {
        keys.push({ type: 'OP', value: currentChar })
      }
    }
    keys = keys.filter((key) => key.value !== '.');
    return keys;
  }

  getValueFromExp(splitedValue, listItemValue) {
    let valueFromExp: string = '';
    var variableValue: any = listItemValue;
    splitedValue.forEach((element: any, i) => {

      switch (element.type) {

        case "VAR": {

          if (i + 1 != splitedValue.length) {
            if (splitedValue[i + 1].type != "OP")
              variableValue = variableValue[element.value];
            else if (typeof variableValue[element.value] == "string") {
              valueFromExp += variableValue[element.value];
            }
          }
          else {
            if (typeof variableValue[element.value] == "string") {
              valueFromExp += variableValue[element.value];
            }
          }
          break;
        }
        case "STR": {
          valueFromExp += element.value;
          break;
        }
        case "OP": {
          variableValue = listItemValue;
          break;
        }
      }
    })
    if (valueFromExp && valueFromExp.length > 0) {
      return valueFromExp;
    }
    else {
      return BackgroundType.LinearGradient;
    }
  }
  getShadowList(value:string) {
      return value.split(',');
  }

  getCssChangeableKey(key) {
    let obj = {
      'position':'position',
      'display': 'display',
      'flex-direction': 'flexDirection',
      'align-items': 'alignItems',
      'justify-content': 'justifyContent',
      'gap': 'gap',
      'flex-wrap': 'flexWrap',
      'align-content': 'alignContent',
      'overflow': 'overflow',
      'width': 'width',
      'min-width': 'minWidth',
      'max-width': 'maxWidth',
      'padding-left': 'paddingLeft',
      'padding-top': 'paddingTop',
      'padding-right': 'paddingRight',
      'padding-bottom': 'paddingBottom',
      'cursor': 'cursor',
      'border': 'border',
      'border-radius': 'radius',
      'background': 'background',
      'background-color': 'backgroundColor',
      'background-image': 'backgroundImage',
      'background-size': 'backgroundSize',
      'background-repeat': 'backgroundRepeat',
      'background-attachment': 'backgroundAttachment',
      'background-position': 'backgroundPosition',
      'background-clip': 'backgroundClip',
      '-webkit-background-clip': 'backgroundClip',
      'height': 'height',
      'min-height': 'minHeight',
      'max-height': 'maxHeight',
      'font-style': 'fontStyle',
      'font-size': 'fontSize',
      'line-height': 'lineHeight',
      'color': 'fontColor',
      'text-align': 'textAlign',
      'font-family': 'fontFamily',
      'font-weight': 'fontWeight',
      'object-fit': 'objectFit',
      'text-decoration': 'textDecoration',
      'letter-spacing': 'letterSpacing',
      'text-indent': 'textIndent',
      'text-transform': 'textTransform',
      'direction': 'direction',
      'white-space': 'whiteSpace',
      'column-count': 'columnCount',
      'column-gap': 'columnGap',
      'column-rule-style': 'columnRuleStyle',
      'column-rule-width': 'columnRuleWidth',
      'column-rule-color': 'columnRuleColor',
      'column-span': 'columnSpan',
      'border-top': 'borderTop',
      'border-left': 'borderLeft',
      'border-right': 'borderRight',
      'border-bottom': 'borderBottom',
      'text-shadow': 'textShadow',
      'margin-left': 'marginLeft',
      'margin-top': 'marginTop',
      'margin-right': 'marginRight',
      'margin-bottom': 'marginBottom',
      'object-position': 'objectPosition',
      'top': 'top',
      'bottom': 'bottom',
      'left': 'left',
      'right': 'right',
      'z-index': 'zIndex',
      'opacity': 'opacity',
      'outline-color':'outlineColor',
      'outline-width': 'outlineWidth',
      'outline-offset': 'outlineOffset',
      'outline-style': 'outlineStyle',
      'mix-blend-mode': 'blending',
      'box-shadow': 'boxShadow',
      'transform': 'transform',
      '-webkit-transform': 'transform',
      'filter':'filter',
      'backdrop-filter': 'backdropFilter',
      'backface-visibility': 'backface',
      'perspective': 'perspective',
      'perspective-origin': 'perspectiveOrigin',
      'transform-origin': 'transformOrigin',
      'transition': 'transition',

    }
    return obj[key];
  }
  
  setImageSource(url, field: FieldConfig, propKey: string, tagName: string) {
    if (url.substring(0, 7) == "images/") {
      let currProject = this.getCurrentPageData();
      let assets: ImageAsset[];
      this.assetsService.getAssetsByProjectID(currProject?.projectId.toString()).subscribe((assets: AssetResponse[]) => {
        assets = assets;
        let index = url.lastIndexOf('/');
        if (index > -1) {
          let name = url.substring(index + 1);
          assets.forEach(asset => {
            if (name == asset.name) {
              field[propKey + tagName] = { type: 'Asset', url: asset.path, fileData: asset };
              let existingIndex = field.properties.findIndex(prop => prop.changeableKey === propKey + tagName);
              field['properties'][existingIndex].value = { type: 'Asset', url: asset.path, fileData: asset };
            }
          })
        }
      });
    }
    else {
      field[propKey + tagName] = { type: 'Url', url: url };
      let existingIndex = field.properties.findIndex(prop => prop.changeableKey === propKey + tagName);
      field['properties'][existingIndex].value = { type: 'Url', url: url };
    }
  }
  openMenu() {
    this.openMenuSubject.next();
  }
}
