import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { MatSelectWidget } from "./data/mat-select/mat-select";
import { MatRadioBtnWidget } from "./data/mat-radio-button/mat-radio-button";
import { MatSlideToggleWidget } from "./data/slide-toggle/mat-slide-toggle";
import { ValidatorName, ValidatorService } from "./data/validator.service";
import { StyleService } from "./data/styles.service";
import { MatAutoCompleteWidget } from './data/mat-autocomplete/mat-auto-complete';
import { tabGroupAttributeName, accordionName, AttributeService, CardAttributeName, ChiplistAttributeName, autoCompleteAttributeName, CommonAttributeName, CommonContainerAttributeName, commonValidator, defaultVariableData, GlobalAttributeName, ImgAttributeName, MatFormFieldAttributeName, PropertiesSubType, stepName, stepperName, matExpansionPanelAttributeName, navGroupAttributeName, datePickerAttributeName } from "./data/attributes.service";
import { TextAreaWidget } from "./data/text-area/textarea";
import { DatePickerWidget } from "./data/mat-datepicker/datepicker";
import { ContainerWidget } from "./data/container";
import { CardWidget } from "./data/mat-card/card";
import { ImageWidget } from "./data/image/image";
import { MatDividerWidget } from "./data/mat-divider";
import { MatProgressSpinnerWidget } from "./data/mat-progress-spinner/mat-progress-spinner";
import { MatIconsWidget } from "./data/mat-icon";
import { ChipListWidget } from "./data/mat-chip-list/mat-chiplist";
import { HeadingEnum, HeadingWidget } from './data/headings/headings';
import { MatExpansionPanelWidget } from "./data/mat-expansion-panel/mat-expansion-panel";
import { StepperWidget } from "./data/mat-stepper/stepper";
import { StepWidget } from "./data/mat-stepper/step";
import { tableWidget } from "./data/table";
import { SideNavWidget } from "./data/side-nav/sideNav";
import { TabWidget } from "./data/mat-tabs/tab";
import { TabGroupWidget } from "./data/mat-tabs/mat-tab-group";
import { InputWidget } from "./data/input";
import { MenuWidget } from "./data/menu";
import { ButtonToggleWidget } from "./data/button-toggle/buttonToggle";
import { TooltipWidget } from "./data/mat-tooltip/tooltip";
import { checkboxWidget } from "./data/mat-checkbox/checkbox";
import { ButtonWidget } from "./data/mat-button/button";
import { FormWidget } from "./data/form/form";
import { agGridWidget } from "./data/agGrid";
import { PropertiesService } from "./data/properties.service";
import { WidgetUtilsService } from "./widget-utils.service";
import { MatListWidget } from "./data/mat-list/mat-list";
import { TreeWidget } from "./data/mat-tree/tree";
import { ToolbarWidget } from "./data/mat-toolbar/mat-toolbar";
import { ToolbarRowWidget } from "./data/mat-toolbar/mat-toolbar-row";
import { BadgeWidget } from "./data/badge";
import { SliderWidget } from "./data/mat-slider/slider";
import { ProgressBarWidget } from "./data/progress-bar";
import { TableWidget } from "./data/extTable/table";
import { FieldConfig } from "../angularMaterial/field.interface";
import { MatDialogWidget } from "./data/dialog/mat-dialog";
import { MatBottomSheetWidget } from "./data/bottom-sheet/mat-bottom-sheet";
import { SnackbarWidget } from "./data/snackbar/snackbar";
import { AccordionWidget } from "./data/accordion/accordion";
import { DivWidget } from "./data/containerComponent/div";
import { idGeneratorService } from "./utils/id-generator.service";
import { FileUploadWidget } from "./data/file-upload/file-upload";

export enum PropertyType {
  properties = "properties",
  matFormFieldProperties = "matFormFieldProperties",
  validation = "validation",
  behavior = "behavior",
  accessibility = "accessibility",
  inputs = "inputs",
  outputs = "outputs"
}

export const PROPERTY_TYPES = Object.keys(PropertyType);

@Injectable()
export class WidgetService {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private propService: PropertiesService,
    private inputWidget: InputWidget,
    private matIconsWidget: MatIconsWidget,
    private imageWidget: ImageWidget,
    private dialogWidget: MatDialogWidget,
    private matListWidget: MatListWidget,
    private treeWidget:  TreeWidget,
    private bottomSheetWidget: MatBottomSheetWidget,
    private menuWidget: MenuWidget,
    private buttonToggleWidget: ButtonToggleWidget,
    private toolbarWidget: ToolbarWidget,
    private toolbarRowWidget: ToolbarRowWidget,
    private badgeWidget: BadgeWidget,
    private tooltipWidget: TooltipWidget,
    private sliderWidget: SliderWidget,
    private progressBarWidget: ProgressBarWidget,
    private widgetUtilsService: WidgetUtilsService,
    private tableWidget: TableWidget,
    private autocompleteWidget: MatAutoCompleteWidget,
    private selectWidget: MatSelectWidget,
    private buttonWidget: ButtonWidget,
    private checkboxWidget: checkboxWidget,
    private chipListWidget: ChipListWidget,
    private radioButtonWidget: MatRadioBtnWidget,
    private datePickerWidget: DatePickerWidget,
    private textareaWidget: TextAreaWidget,
    private dividerWidget: MatDividerWidget,
    private matSlideToggleWidget: MatSlideToggleWidget,
    private cardWidget: CardWidget,
    private tabGroupWidget: TabGroupWidget,
    private tabWidget: TabWidget,
    private snackbarWidget: SnackbarWidget,
    private panelWidget: MatExpansionPanelWidget,
    private accordionWidget: AccordionWidget,
    public sideNavWidget: SideNavWidget,
    public divWidget: DivWidget,
    public stepperWidget: StepperWidget,
    public stepWidget: StepWidget,
    public headingWidget: HeadingWidget,
    public fileUploadWidget: FileUploadWidget,
    private idGenerator: idGeneratorService,
    private spinnerWidget: MatProgressSpinnerWidget,
    private formWidget: FormWidget
    ) {
    this.resetWidgetList();
  }
  public widgetListSource = new BehaviorSubject([]);
  widgetList$ = this.widgetListSource.asObservable();

  getStructuredObject(objId, noOfCol){
    const flexobj = this.getContainerObj(objId,"flexLayout","view_column",noOfCol+" column Flex Layout");
    for (let index = 0; index < noOfCol; index++) {
      let objId1 = this.idGenerator.generateNumericId() + index;
      flexobj.value.push(this.getFlex(objId1));
    }
    // for (let index = 0; index < flexobj.value.length; index++) {
    //   const element = flexobj.value[index];
    //   element.fxFlex = "0 1 " + 100 / noOfCol;
    //   element.properties.find(prop => prop.name === "fxFlex").value = "0 1 " + 100 / noOfCol;
    //   element.maxWidth = 100 / noOfCol + "%";
    //   element.properties.find(prop => prop.name === "max-width").value = 100 / noOfCol + "%";
    // }
    // flexobj.wrapping="normal";
    // flexobj.properties.find(prop=>prop.changeableKey==="wrapping").value="normal";
    flexobj.structure = true;
    flexobj.formField = false;
  return flexobj;
  }
  getFlex(objId){
    let obj=this.getContainerObj(objId,'flexLayout',"view_comfy_alt","Flex Layout");
    obj.formField=true;
    return obj;

  }
  getTabGroup(objId){
    return this.getContainerObj(objId,'tabGroup',"assets/images/GridLine@2x.png","tabGroup");

  }
  getContainerObj(objId, widgetType, sidebarImage, sidebarLabel ){
    const containerAttributes = [
      MatFormFieldAttributeName.TEMP_REF,
    ]
    const globalAttributes=[
      GlobalAttributeName.NG_IF,
      GlobalAttributeName.CUSTOM_ID,
      GlobalAttributeName.CUSTOM_LABEL,
      GlobalAttributeName.TITLE,
      GlobalAttributeName.DIR,
      GlobalAttributeName.ACCESS_KEY,
      GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.TABINDEX,
      GlobalAttributeName.DIRNAME,
      GlobalAttributeName.FORM,GlobalAttributeName.LANG
    ]
    const defaultValues = [];

    // defaultValues[CommonContainerAttributeName.FXLAYOUT]="row normal";
    // defaultValues[CommonContainerAttributeName.FXLAYOUTDIR]="row";
    // defaultValues[CommonContainerAttributeName.FXFILL]=true;
    // defaultValues[CommonContainerAttributeName.FXLAYOUTGAP]=null;
    // defaultValues[CommonContainerAttributeName.FXFLEX]=100;
    // defaultValues[CommonContainerAttributeName.FXFLEXOFFSET]=null;
    defaultValues[CommonContainerAttributeName.CUSTOM_ID]=objId;


    const containerObj: any = {
      ...ContainerWidget.getContainerObj(objId,widgetType, sidebarImage, sidebarLabel),
      ...this.attributeService.getObjectKeysForAttributes(containerAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    const tags = ContainerWidget.getTags(widgetType)
    const containerAttributesObjectArray = this.attributeService.getFormFieldAttributes(containerAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);

    containerObj.properties = [
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...containerObj.properties,
      ...containerAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      // ...(this.styleService.getFlexContainerProps(objId,".flexLayout-","","container")|| []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      //...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    containerObj.properties.forEach(element => {
      if(element.name==="fxFlex"){
        element.value="100";
        containerObj.fxFlex="100";
      }
      if(element.name==="min-height"){
        element.value = "50px";
        containerObj.minHeight = "50px"
      }
      if (element.name === "templateRef") {
        element.propType = "attribute";
      }
      element.variable={...defaultVariableData};

    });

    return containerObj;
  }
  getTableObj(objId){
    const globalAttributes = [
      // GlobalAttributeName.NG_IF,
      // GlobalAttributeName.CUSTOM_ID,
      // GlobalAttributeName.TITLE,
      GlobalAttributeName.HIDDEN,
      // GlobalAttributeName.DIR,
      GlobalAttributeName.DRAGGABLE,
      // GlobalAttributeName.ACCESS_KEY,
      GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
      // GlobalAttributeName.STYLE, GlobalAttributeName.TABINDEX,
      GlobalAttributeName.AUTOFOCUS,
      // GlobalAttributeName.DIRNAME,
      // GlobalAttributeName.FORM,GlobalAttributeName.LANG,
      // GlobalAttributeName.TRANSLATE,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const commonAttributes = [
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;

    const tableObj: any={
     ...tableWidget.getTableObj(objId),
     ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
     ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
     id:objId
    }
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    const tags = tableWidget.getTags();
    tableObj.properties=[
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray,
      ...tableObj.properties,
    // ...(this.styleService.getStyles(objId, ".matTable-", "") || []),
    ...(this.styleService.getTagEvents(objId,tags) as []),
    // ...(this.styleService. getTagFlexChild(objId, ".table-", "",tags) as []),
    ...(this.attributeService.getGlobalTags(objId,tags) as []),
    ]

    tableObj.behavior = [
      ...(tableObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];

    tableObj.properties.forEach(element => {
      element.variable={...defaultVariableData};
    });

    return tableObj;
  }
  getImageObj(objId){


    const globalAttributes = [
      GlobalAttributeName.NG_IF,
      GlobalAttributeName.CUSTOM_ID,
      GlobalAttributeName.CUSTOM_LABEL,
      GlobalAttributeName.TITLE,
      GlobalAttributeName.DIR,
      GlobalAttributeName.ACCESS_KEY,
      GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.TABINDEX,
      GlobalAttributeName.DIRNAME,
      GlobalAttributeName.FORM,GlobalAttributeName.LANG,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE,
      GlobalAttributeName.DRAGGABLE,

    ];
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF]
    const ImageAttributes = [
      ImgAttributeName.SRC, ImgAttributeName.ALT, ImgAttributeName.DIRECTIVE,
      ImgAttributeName.MATLISTAVATAR,
    ]
    const commonAttributes = [
      CommonAttributeName.ROLE,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="img"+objId;
    defaultValues[ImgAttributeName.CUSTOM_ID]=objId;
   // defaultValues[CommonAttributeName.ROLE] = 'img'

    const imgObj: any = {
      ...this.imageWidget.getImageObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(ImageAttributes, defaultValues),
      id: objId
    };
    const tags = this.imageWidget.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const imageAttributesObjectArray = this.attributeService.getImageAttributes(ImageAttributes, objId);
    let formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    for (let index = 0; index < formAttributesObjectArray.length; index++) {
      if (formAttributesObjectArray[index].changeableKey === "templateRef") {
        formAttributesObjectArray[index].propType = 'attribute';
      }
    }
    imgObj.properties = [
      ...imgObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...formAttributesObjectArray,
      ...imageAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".image-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    imgObj.behavior = [
      ...(imgObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    imgObj.accessibility = [
      ...(imgObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    return imgObj;

  }

  getAgGridObj(objId){
    let widget:agGridWidget = new agGridWidget(this.propService);
    // let tags=inputWidget.getTags();
    const globalAttributes = [
      GlobalAttributeName.CUSTOM_ID,
      //GlobalAttributeName.CUSTOM_LABEL,
      GlobalAttributeName.TITLE, GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DIR, GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.ACCESS_KEY,
      GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.STYLE, GlobalAttributeName.TABINDEX,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.DIRNAME,
      GlobalAttributeName.FORM,GlobalAttributeName.LANG
    ];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    let gridObj:any={
      ...widget.getAgGridwithProps(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
    };
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);

    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
        const element = globalAttributesObjectArray[index];
        if(element.name==="customId"){
          element.value=objId;
        }
        element.propType="globalProps"
    }
    const tags = agGridWidget.getTags();
    gridObj.properties=[
      ...gridObj.properties,
      ...globalAttributesObjectArray,
      // ...(this.styleService.getFlexContainerProps(objId,".agGrid-","","container")|| []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    PROPERTY_TYPES.forEach(prop => {
      gridObj[prop]?.forEach(element => {
        if(element.changeableKey==='width' || element.changeableKey==='height'){
          element.value = "500px";
          gridObj[element.changeableKey] = "500px";
        }
        element.variable = {...defaultVariableData};
      });
    });
    return gridObj;
  }

  resetWidgetList() {
    const objId = this.idGenerator.generateNumericId();
    const data = [
      this.tableWidget.getWidgetForSideBar(objId),
      this.getAgGridObj(objId),
      this.imageWidget.getWidgetForSideBar(objId),
      this.matListWidget.getWidgetForSideBar(objId),
      this.inputWidget.getWidgetForSideBar(objId),
      this.dialogWidget.getWidgetForSideBar(objId),
      this.treeWidget.getWidgetForSideBar(objId),
      this.bottomSheetWidget.getWidgetForSideBar(objId),
      this.menuWidget.getWidgetForSideBar(objId),
      this.buttonToggleWidget.getWidgetForSideBar(objId),
      this.toolbarWidget.getWidgetForSideBar(objId),
      this.badgeWidget.getWidgetForSideBar(objId),
      this.tooltipWidget.getWidgetForSideBar(objId),
      this.sliderWidget.getWidgetForSideBar(objId),
      this.progressBarWidget.getWidgetForSideBar(objId),
      this.buttonWidget.getWidgetForSideBar(objId),
      this.selectWidget.getWidgetForSideBar(objId),
      this.textareaWidget.getWidgetForSideBar(objId),
      this.radioButtonWidget.getWidgetForSideBar(objId),
      this.autocompleteWidget.getWidgetForSideBar(objId),
      this.chipListWidget.getWidgetForSideBar(objId),
      this.dividerWidget.getWidgetForSideBar(objId),
      this.spinnerWidget.getWidgetForSideBar(objId),
      this.matIconsWidget.getWidgetObj(objId),
      this.matSlideToggleWidget.getWidgetForSideBar(objId),
      this.checkboxWidget.getWidgetForSideBar(objId),
      this.datePickerWidget.getWidgetForSideBar(objId),
      this.panelWidget.getWidgetForSideBar(objId),
      this.divWidget.getWidgetForSideBar(objId),
      {
        type: "grid",
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "Grid"
        },
        column: 4,
        rows: 1,
        rowHeight: 80,
        formField: false,
        id: objId,
        value: [
          {
            value: [], cols: 1, type: "gridTile", rows: 1, id: objId + 1, colColor: "lightblue",
            properties: [
              {
                name: "cellCol",
                value: 1,
                label: "tytColumns width",
                type: "input",
                inputType: "number",
                changeableKey: "cols",
                id: objId + 1,
                from: "rightSideBar",
                readonly: false,
                componentType: "grid",
                propType: "attribute"
              },
              {
                name: "cellRow",
                value: 1,
                label: "Rows",
                type: "input",
                inputType: "number",
                changeableKey: "rows",
                id: objId + 1,
                from: "rightSideBar",
                readonly: false,
                componentType: "grid",
                propType: "attribute"
              },
            ]
          }
        ],
        properties: [
          {
            name: "grid",
            value: 4,
            label: "columns per row",
            type: "select",
            inputType: "text",
            changeableKey: "column",
            id: objId,
            from: "rightSideBar",
            options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            propType: "attribute"
          },
          {
            name: "height",
            value: 80,
            label: "Row height",
            type: "input",
            inputType: "number",
            changeableKey: "rowHeight",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: "rowHeight",
            propType: "attribute"
          },
          {
            name: "grid",
            type: "button",
            class: "",
            id: objId,
            color: "primary",
            label: "Add grid cell",
            from: "rightSideBar",
            propType: "attribute"
          }
        ]
      },
      {
        type: "span",
        id: objId,
        value: "Content",
        formField: false,
        sideBarToolData: {
          image: "assets/images/Span@3x.png",
          label: "Span"
        },
        properties: [
          {
            name: "content",
            value: "Content",
            label: "Span content",
            type: "input",
            inputType: "text",
            changeableKey: "value",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "attribute"
          }
        ]
      },
      // this.getTableObj(objId),
      {
        type: "ngContainer",
        id: objId,
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "Ng-container"
        },
        value: "No Data",
        properties: [
          {
            name: "value",
            value: "No Data",
            label: "Value",
            type: "input",
            inputType: "text",
            linkVariable: false,
            changeableKey: "value",
            id: objId,
            from: "rightSideBar",
            propType: "attribute"
          },
        ]
      },
      {
        type: "list",
        id: objId,
        color: null,
        fontColor: null,
        fontSize: null,
        formField: false,
        height: null,
        sideBarToolData: {
          image: "assets/images/Listingicon@3x.png",
          label: "List"
        },
        properties: [
          {
            name: "background-color",
            value: null,
            label: "Background color",
            type: "select",
            inputType: "text",
            linkVariable: false,
            changeableKey: "color",
            id: objId,
            from: "rightSideBar",
            options: ["#cecece", "#000", "#fff", "#454545"],
            propType: "style",
            cssClass: ".list-" + objId + ".mat-list"
          },
          {
            name: "font-color",
            value: null,
            label: "Font color",
            type: "select",
            inputType: "text",
            linkVariable: false,
            changeableKey: "fontColor",
            id: objId,
            from: "rightSideBar",
            options: ["#cecece", "#000", "#fff", "#454545"],
            propType: "style",
            cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
          },
          {
            name: "font-size",
            value: null,
            label: "Font size",
            type: "input",
            inputType: "number",
            linkVariable: false,
            changeableKey: "fontSize",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "style",
            cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
          },
          {
            name: "height",
            value: null,
            label: "Row height",
            type: "input",
            inputType: "number",
            linkVariable: false,
            changeableKey: "height",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "style",
            cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
          }
        ]
      },
      this.accordionWidget.getWidgetForSideBar(objId),
      this.stepperWidget.getWidgetForSideBar(objId),
      // {
      //   type: "slider",
      //   id: objId,
      //   formField: false,
      //   sideBarToolData: {
      //     image: "assets/images/slider.png",
      //     label: "Slider"
      //   },
      //   properties: []
      // },
      {
        type: "progressBar",
        id: objId,
        formField: false,
        sideBarToolData: {
          image: "assets/images/Progressbar.png",
          label: "Progress bar"
        },
        properties: []
      },
      this.formWidget.getWidgetForSideBar(objId),
      {
        type: "image",
        formField: false,
        multiple: false,
        validation: [
          {
            name: "required",
            type: "checkbox",
            label: "Required",
            value: false,
            // changeableKey: "required",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "validation",
            addToValidators: true
          },
          {
            name: "required-message",
            value: "",
            label: "Required error Message",
            type: "input",
            inputType: "text",
            linkVariable: false,
            // changeableKey: "label",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "validation",
            addToValidators: false
          }
        ],
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "Image uploader"
        },
        id: objId,
        value: [
        ],
        properties: [
          {
            name: "multiple",
            type: "checkbox",
            label: "multiple",
            value: false,
            changeableKey: "multiple",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "attribute"
          }
        ]
      },
      this.cardWidget.getWidgetForSideBar(objId),
      this.sideNavWidget.getWidgetForSideBar(objId),
      this.tabGroupWidget.getWidgetForSideBar(objId),
      this.getFlex(objId),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H1),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H2),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H3),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H4),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H5),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.H6),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.Span),
      this.headingWidget.getWidgetForSideBar(objId, HeadingEnum.P),
      this.getStructuredObject(objId, 1),
      this.getStructuredObject(objId, 2),
      this.getStructuredObject(objId, 3),
      this.getStructuredObject(objId, 4),
      this.getStructuredObject(objId, 6)
    ];
    data.forEach(el => {
      if (el.type !== 'matList') {
        if (el['properties']) {
          el['properties'] = el['properties'].concat(this.getListPropForOtherWidget(objId));
          el['properties'].forEach(prop=>{
            if (prop['linkVariable']) {
              prop['variable'] = { ...defaultVariableData };
            }
          })
        }
      }
      
    })
    this.widgetListSource.next(data);
  }
  getWidgetlocalName(type){
    const obj={
      "agGrid": "ag-grid-angular",
      "tooltip": "tooltip",
      "button":"button",
      "buttonToggle":"mat-button-toggle-group",
      "toolbar":"mat-toolbar",
      "toolbarRow":"mat-toolbar-row",
      "input":"input",
      "tree":"tree",
      "menu":"menu",
      "radioButton":"mat-radio-group",
      "select":"mat-select",
      "textArea":"textarea",
      "autoComplete":"mat-autocomplete",
      "chiplist":"mat-chip-list",
      "divider":"mat-divider",
      "spinner":"mat-spinner",
      "icon":"mat-icon",
      "checkbox":"mat-checkbox",
      "toggle":"mat-slide-toggle",
      "datePicker":"mat-datepicker",
      "matTable":"mat-table",
      "matList": "mat-list",
      "accordion":"mat-accordion",
      "matExpansionPanel":"mat-expansion-panel",
      "tabGroup":"mat-tab-group",
      "tab":"mat-tab",
      "stepper":"mat-stepper",
      "step":"mat-step",
      "card":"mat-card",
      "sideNav":"mat-sidenav-container",
      "cardContent":"mat-card-content",
      "sideNavContainer":"mat-sidenav-content",
      "sideNavLeft":"mat-sidenavleft",
      "sideNavRight":"mat-sidenavright",
      "panelHeader":"mat-expansion-panel-header",
      "panelActions":"mat-action-row",
      "panelContent":"contentPanel",
      "cardAction":"mat-card-actions",
      "cardFooter":"mat-card-footer",
      "cardHeader":"mat-card-header",
      "cardGroup":"mat-card-title-group",
      "img": "img",
      "flexLayout": "flexLayout",
      "form":"form",
      "h1": "h1",
      "h2": "h2",
      "h3": "h3",
      "h4": "h4",
      "h5": "h5",
      "h6": "h6",
      "span": "span",
      "p": "p",
    }
    return obj[type];
  }
  // used in parsing html template into json object(dragArray)
  getObjFromNode(node) {
    var objId = this.idGenerator.generateNumericId();
    const obj = {
      "snackbar": this.snackbarWidget.getWidgetObj(objId),
      "ag-grid-angular": this.getAgGridObj(objId),
      "mat-grid-list" : {
        type: "grid",
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "Grid"
        },
        column: null,
        rows: null,
        rowHeight: null,
        id: objId,
        value: [],
        properties: [
          {
            name: "grid",
            value: null,
            label: "columns per row",
            type: "select",
            inputType: "text",
            changeableKey: "column",
            id: objId,
            from: "rightSideBar",
            options: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
            propType: "attribute"
          },
          {
            name: "height",
            value: null,
            label: "Row height",
            type: "input",
            inputType: "number",
            changeableKey: "rowHeight",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: "rowHeight",
            propType: "attribute"
          },
          {
            name: "grid",
            type: "button",
            class: "",
            color: "primary",
            label: "Add grid cell",
            from: "rightSideBar",
            propType: "attribute"
          }
        ]
      },
      "mat-grid-tile": {
        value: [],
        cols: null,
        rows: null,
        id: objId,
        type: "gridTile",
        colColor: null,
        properties: [
          {
            name: "cellCol",
            value: null,
            label: "Columns width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: "grid",
            propType: "attribute"
          },
          {
            name: "cellRow",
            value: null,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: "grid",
            propType: "attribute"
          },
        ]
      },
      "mat-table-ext" : this.tableWidget.getWidgetObj(objId),
      "button": this.buttonWidget.getWidgetObj(objId),
      "buttonNested":this.buttonWidget.getButtonObjNested(objId),
      "mat-button-toggle-group": this.buttonToggleWidget.getWidgetObj(objId),
      "mat-toolbar": this.toolbarWidget.getWidgetObj(objId),
      "mat-toolbar-row": this.toolbarRowWidget.getWidgetObj(objId),
      "input" : this.inputWidget.getWidgetObj(objId),
      "dialog" : this.dialogWidget.getWidgetObj(objId),
      "mat-dialog-title" : this.dialogWidget.getChildWidgets(objId, 'mat-dialog-title'),
      "mat-dialog-content" : this.dialogWidget.getChildWidgets(objId, 'mat-dialog-content'),
      "mat-dialog-actions" : this.dialogWidget.getChildWidgets(objId, 'mat-dialog-actions'),
      "mat-tree" : this.treeWidget.getWidgetObj(objId),
      "bottomSheet" : this.bottomSheetWidget.getWidgetObj(objId),
      "mat-menu-trigger" : this.menuWidget.getWidgetObj(objId),
      "mat-menu" : this.menuWidget.getWidgetObj(objId),
      "tooltip":this.tooltipWidget.getWidgetObj(objId),
      "mat-badge" : this.badgeWidget.getWidgetObj(objId),
      "slider": this.sliderWidget.getWidgetObj(objId),
      "progressBar" : this.progressBarWidget.getWidgetObj(objId),
      "ngContainer": {
        type: "ngContainer",
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "ngContainer"
        },
        value: "",
        properties: [
          {
            name: "value",
            value: "",
            label: "Value",
            type: "input",
            inputType: "text",
            linkVariable: false,
            changeableKey: "value",
            id: objId,
            from: "rightSideBar",
            propType: "attribute"
          },
        ].concat([...this.styleService.getStyles(objId, ".ngContainer-", "",'') as []])
      },
      "mat-radio-group" : this.radioButtonWidget.getWidgetObj(objId),
      "mat-select": this.selectWidget.getWidgetObj(objId),
      "textarea": this.textareaWidget.getWidgetObj(objId),
      "mat-autocomplete": this.autocompleteWidget.getWidgetObj(objId),
      "mat-chip-list":this.chipListWidget.getWidgetObj(objId),
      "mat-divider": this.dividerWidget.getWidgetObj(objId),
      "mat-spinner": this.spinnerWidget.getWidgetObj(objId),
      "mat-progress-spinner": this.spinnerWidget.getWidgetObj(objId),
      "mat-icon": this.matIconsWidget.getWidgetObj(objId),
      "mat-checkbox": this.checkboxWidget.getWidgetObj(objId),
      "mat-slide-toggle": this.matSlideToggleWidget.getWidgetObj(objId),
      "mat-datepicker": this.datePickerWidget.getWidgetObj(objId),
      "mat-table": this.getTableObj(objId),
      "mat-list": this.matListWidget.getWidgetObj(objId, node),
      "mat-action-list": this.matListWidget.getWidgetObj(objId, node),
      "mat-nav-list": this.matListWidget.getWidgetObj(objId, node),
      "mat-selection-list": this.matListWidget.getWidgetObj(objId, node),
      "mat-accordion": this.accordionWidget.getWidgetObj(objId),
      "mat-expansion-panel": this.panelWidget.getWidgetObj(objId),
      "mat-tab-group": this.tabGroupWidget.getWidgetObj(objId),
      "mat-tab": this.tabWidget.getWidgetObj(objId),
      "mat-stepper": this.stepperWidget.getWidgetObj(objId),
      "mat-step": this.stepWidget.getWidgetObj(objId),
      // "mat-slider": {
      //   type: "slider",
      //   id: objId,
      //   sideBarToolData: {
      //     image: "assets/images/t@3x.png",
      //     label: "Slider"
      //   },
      //   properties: []
      // },
      "mat-progress-bar": {
        type: "progressBar",
        id: objId,
        sideBarToolData: {
          image: "assets/images/t@3x.png",
          label: "Progress bar"
        },
        properties: []
      },
      "mat-card": this.cardWidget.getWidgetObj(objId),
      "mat-sidenav-container":this.sideNavWidget.getWidgetObj(objId),
      "mat-card-content": {
        type: "cardContent",
        id: objId,
        value: [],
        properties: []
      },
      "mat-sidenav-content": {
        type: "sideNavContainer",
        id: objId,
        value: [],
        properties: []
      },
      "mat-sidenavleft": {
        type: "sideNavLeft",
        id: objId,
        value: [],
        properties: []
      },
      "mat-sidenavright": {
        type: "sideNavRight",
        id: objId,
        value: [],
        properties: []
      },

      "mat-expansion-panel-header": {
        type: "panelHeader",
        id: objId,
        value: [
          {
            type: "panelTitle",
            id: objId + 99,
            value: [],
            properties: [],
            sideBarToolData: {
              image: "assets/images/GridLine@2x.png",
              label: "panelTitle",
            },
          },
          {
            type: "panelDescription",
            id: objId + 7999,
            value: [],
            properties: [],
            sideBarToolData: {
              image: "assets/images/GridLine@2x.png",
              label: "panelDescription",
            },
          },
        ],
        properties: [],
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "panelHeader"
        },
      },
      "mat-action-row": {
        type: "panelActions",
        id: objId,
        value: [],
        properties: [],
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "panelActions"
        },
      },
      "contentPanel": {
        type: "panelContent",
        id: objId,
        value: [],
        properties: [],
        sideBarToolData: {
          image: "assets/images/GridLine@2x.png",
          label: "panelContent"
        },
      },
      "mat-card-actions": {
        type: "cardAction",
        id: objId,
        value: [],
        properties: []
      },
      "mat-card-footer": {
        type: "cardFooter",
        id: objId,
        value: [],
        properties: []
      },
      "mat-card-header": {
        type: "cardHeader",
        id: objId,
        value: [],
        properties: []
      },
      "mat-card-title-group": {
        type: "cardGroup",
        id: objId,
        value: [],
        properties: []
      },
      "img": this.imageWidget.getWidgetObj(objId),
      "flexLayout": {...this.getFlex(objId)},
      "form": this.formWidget.getWidgetObj(objId),
      "h1": this.headingWidget.getWidgetObj(objId, HeadingEnum.H1),
      "h2": this.headingWidget.getWidgetObj(objId, HeadingEnum.H2),
      "h3": this.headingWidget.getWidgetObj(objId, HeadingEnum.H3),
      "h4": this.headingWidget.getWidgetObj(objId, HeadingEnum.H4),
      "h5": this.headingWidget.getWidgetObj(objId, HeadingEnum.H5),
      "h6": this.headingWidget.getWidgetObj(objId, HeadingEnum.H6),
      "span": this.headingWidget.getWidgetObj(objId, HeadingEnum.Span),
      "p": this.headingWidget.getWidgetObj(objId, HeadingEnum.P),
      "div": this.divWidget.getWidgetObj(objId)
    }
    let newObj = obj[node];
    if(newObj){
      newObj['existingClasses'] = [];
    }
    
    /*if (newObj.type !== 'matList') {
      newObj['properties'] = newObj['properties'].concat(this.getListPropForOtherWidget(objId));
    }
    newObj['properties'].forEach(prop => {
      if (prop['linkVariable']) {
        prop['variable'] = { ...defaultVariableData };
      }
    })*/
    return newObj;
  }
  getListPropForOtherWidget(objId) {
    let props = [
      {
        name: "matSubheader",
        value: false,
        label: "Mat Subheader",
        type: "checkbox",
        special1: true,
        inputType: "text",
        insideList: false,
        linkVariable: false,
        changeableKey: "matSubheader",
        id: objId,
        from: "rightSideBar",
        propType: "",
      },
      {
        name: "matLine",
        value: false,
        label: "Mat Line",
        type: "checkbox",
        special1: true,
        inputType: "text",
        insideList: false,
        linkVariable: false,
        changeableKey: "matLine",
        id: objId,
        from: "rightSideBar",
        propType: "attribute",
      },
    ]
    return props;
  }
  
  getWidgetWithDefaultConfig(type: string) {
    if (Object.keys(this.widgetWithExtraDetails).includes(type)) {
      return this.widgetWithExtraDetails[type](this.idGenerator.generateNumericId(), type);
    }
      return this.widgetsDetails[type](this.idGenerator.generateNumericId());
  }
  
  widgetsDetails = {
    input: this.inputWidget.getWidgetObj,
    table: this.tableWidget.getWidgetObj,
    dialog: this.dialogWidget.getWidgetObj,
    matList: this.matListWidget.getWidgetObj,
    tree: this.treeWidget.getWidgetObj,
    bottomSheet: this.bottomSheetWidget.getWidgetObj,
    menu: this.menuWidget.getWidgetObj, 
    buttonToggle: this.buttonToggleWidget.getWidgetObj,
    toolbar: this.toolbarWidget.getWidgetObj,
    badge: this.badgeWidget.getWidgetObj,
    tooltip: this.tooltipWidget.getWidgetObj,
    slider: this.sliderWidget.getWidgetObj,
    progressBar: this.progressBarWidget.getWidgetObj,
    autoComplete:this.autocompleteWidget.getWidgetObj,
    select:this.selectWidget.getWidgetObj,
    button: this.buttonWidget.getWidgetObj,
    checkbox: this.checkboxWidget.getWidgetObj,
    chiplist: this.chipListWidget.getWidgetObj,
    radioButton: this.radioButtonWidget.getWidgetObj,
    datePicker: this.datePickerWidget.getWidgetObj,
    textArea: this.textareaWidget.getWidgetObj,
    divider: this.dividerWidget.getWidgetObj,
    toggle: this.matSlideToggleWidget.getWidgetObj,
    card: this.cardWidget.getWidgetObj,
    tabGroup: this.tabGroupWidget.getWidgetObj,
    tab: this.tabWidget.getWidgetObj,
    matExpansionPanel: this.panelWidget.getWidgetObj,
    accordion: this.accordionWidget.getWidgetObj,
    sideNav: this.sideNavWidget.getWidgetObj,
    div: this.divWidget.getWidgetObj,
    stepper: this.stepperWidget.getWidgetObj,
    step: this.stepWidget.getWidgetObj,
    img: this.imageWidget.getWidgetObj,
    fileUploader: this.fileUploadWidget.getWidgetObj,
    spinner: this.spinnerWidget.getWidgetObj,
    form: this.formWidget.getWidgetObj,
  }
  
  widgetWithExtraDetails = {
    "h1": this.headingWidget.getWidgetObj,
    "h2": this.headingWidget.getWidgetObj,
    "h3": this.headingWidget.getWidgetObj,
    "h4": this.headingWidget.getWidgetObj,
    "h5": this.headingWidget.getWidgetObj,
    "h6": this.headingWidget.getWidgetObj,
    "span": this.headingWidget.getWidgetObj,
    "p": this.headingWidget.getWidgetObj,
  }
}
