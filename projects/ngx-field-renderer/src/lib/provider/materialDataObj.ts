import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { MatSelectWidget } from "./data/mat-select";
import { MatRadioBtnWidget } from "./data/mat-radio-button";
import { MatSlideToggleWidget } from "./data/mat-slide-toggle";
import { ValidatorName, ValidatorService } from "./data/validator.service";
import { StyleService } from "./data/styles.service";
import { MatAutoCompleteWidget } from './data/mat-auto-complete';
import { tabGroupAttributeName ,accordionName, AttributeService, CardAttributeName, ChiplistAttributeName,autoCompleteAttributeName, CommonAttributeName, CommonContainerAttributeName, commonValidator, defaultVariableData, GlobalAttributeName, ImgAttributeName, MatFormFieldAttributeName, PropertiesSubType, stepName, stepperName, expentionName, navGroupAttributeName, datePickerAttributeName } from "./data/attributes.service";
import { Validators } from "@angular/forms";
import { TextAreaWidget } from "./data/textarea";
import { DatePickerWidget } from "./data/datepicker";
import { ContainerWidget } from "./data/container";
import { CardWidget } from "./data/card";
import { ImageWidget } from "./data/image";
import { MatDividerWidget } from "./data/mat-divider";
import { MatProgressSpinnerWidget } from "./data/mat-progress-spinner";
import { MatIconsWidget } from "./data/mat-icon";
import { ChipListWidget } from "./data/chiplist";
import { HeadingEnum, HeadingWidget } from './data/headings';
import { AccordionWidget } from "./data/accordion";
import { PanelWidget } from "./data/panel";
import { StepperWidget } from "./data/stepper";
import { StepWidget } from "./data/step";
import { element } from "protractor";
import { tableWidget } from "./data/table";
import { sideNavWidget } from "./data/sideNav";
import { tabWidget } from "./data/tab";
import { tabGroupWidget } from "./data/mat-tab-group";
import { InputWidget } from "./data/input";
import { checkboxWidget } from "./data/checkbox";
import { buttonWidget } from "./data/button";
import { formWidget } from "./data/form";
import { agGridWidget } from "./data/agGrid";
import { PropertiesService } from "./data/properties.service";
import { JSDocTagName } from "@angular/compiler/src/output/output_ast";
import { WidgetUtilsService } from "./widget-utils.service";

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
    private validatorService: ValidatorService,
    private attributeService: AttributeService,
    private propService: PropertiesService,
    private inputWidget: InputWidget,
    private widgetUtilsService: WidgetUtilsService
    ) {
    this.resetWidgetList();
  }
  public widgetListSource = new BehaviorSubject([]);
  widgetList$ = this.widgetListSource.asObservable();
  
  getMatCard(objId){
    return this.getCardObj(objId);
  }
  getStructuredObject(objId, noOfCol){
    const flexobj = this.getContainerObj(objId,"flexLayout","view_column",noOfCol+" column Flex Layout");
    for (let index = 0; index < noOfCol; index++) {
      let objId1 = new Date().getTime() + index;
      flexobj.value.push(this.getFlex(objId1));
    }
    for (let index = 0; index < flexobj.value.length; index++) {
      const element = flexobj.value[index];
      element.fxFlex = "0 1 " + 100 / noOfCol;
      element.properties.find(prop => prop.name === "fxFlex").value = "0 1 " + 100 / noOfCol;
      
      // element.maxWidth = 100 / noOfCol + "%";
      // element.properties.find(prop => prop.name === "max-width").value = 100 / noOfCol + "%";
    }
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
    
    defaultValues[CommonContainerAttributeName.FXLAYOUT]="row normal";
    defaultValues[CommonContainerAttributeName.FXLAYOUTDIR]="row";
    defaultValues[CommonContainerAttributeName.FXFILL]=true;
    defaultValues[CommonContainerAttributeName.FXLAYOUTGAP]=null;
    defaultValues[CommonContainerAttributeName.FXFLEX]=100;
    defaultValues[CommonContainerAttributeName.FXFLEXOFFSET]=null;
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
      ...(this.styleService.getTagStyles(objId, `.${widgetType}-`, "",tags) as []),
      ...(this.styleService.getFlexContainerProps(objId,".flexLayout-","","container")|| []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      //...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    containerObj.properties.forEach(element => {
      if(element.name==="fxFlex"){
        element.value="100";
        containerObj.fxFlex="100";
      }
      if(element.name==="padding"){
        element.value="10";
        containerObj.padding="10"
      }
      if(element.name==="margin"){
        element.value="10";
        containerObj.margin="10"
      }
      if(element.name==="fxLayoutDir"){
        element.value="row";
        containerObj.fxLayoutDir="row"
      }
      if(element.name==="wrapping"){
        element.value="wrap";
        containerObj.wrapping="wrap"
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
    ...(this.styleService.getTagStyles(objId, ".table-","", tags) || []),
    ...(this.styleService.getTagEvents(objId,tags) as []),
    ...(this.styleService. getTagFlexChild(objId, ".table-", "",tags) as []),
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
  getStepObj(objId){
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
      GlobalAttributeName.FORM_CONTROL
    ];
    const commonAttributes = [
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]
    const stepAttr = [
      stepName.STEP_CONTROL,
      stepName.COLOR,
      stepName.LABEL,
      stepName.MAT_STEP_LABEL,
      stepName.OPTIONAL,
      stepName.EDITABLE,
      stepName.COMPLETED,
      stepName.HAS_ERROR,
      stepName.ERR_MSG,
      stepName.STATE,
      stepName.MAT_STEP_CONTENT,
      stepName.ACTIVE
    ]
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL]="step"+objId;
    // defaultValues[stepName.STEP_CONTROL]="step"+objId;
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="step"+objId;
    defaultValues[stepName.MAT_STEP_CONTENT]=false;
    defaultValues[stepName.ACTIVE]=false;
    defaultValues[stepName.EDITABLE]=true;
    // defaultValues[stepName.ICONTYPE]="fontLigature";

    var stepperObj: any = {
      ...StepWidget.getStepObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(stepAttr, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),

      id: objId
    };
    const stepObjectArray = this.attributeService.getstepAttributes(stepAttr, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "step"+objId;
      }
    }
    let tags=StepWidget.getTags();
    let nTags={...tags};
    delete nTags['icon'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    stepperObj.properties = [
      ...stepperObj.properties,
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...stepObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, ".step-", "",tags)),
      ...(this.styleService. getTagFlexChild(objId, ".step-", "",nTags) as []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...this.propService.getNestedWidgetProps(iconProps,objId,'IconStep'),
      ...this.propService.getNestedWidgetProps(iconBehavior,objId,'IconStep'),
      ...this.propService.getNestedWidgetProps(iconAccess,objId,'IconStep'),
    ];
    stepperObj.behavior = [
      ...(stepperObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    stepperObj.accessibility = [
      ...(stepperObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      stepperObj[prop]?.forEach(element => {
        if(element.changeableKey==="editable"){
          element.value = true;
          stepperObj[element.changeableKey]=true;
        }
        element.variable={...defaultVariableData};
      });
    });
    stepperObj.properties.forEach(prop => {
      if (prop.changeableKey == 'minHeight')
      {
        prop.value = 100;
        stepperObj[prop.changeableKey] = 100;
      }
      if(prop.changeableKey==="iconTypeIconStep"){
        stepperObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey==="iconIconStep"){
        prop.value=null;
        stepperObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey === "templateRef") {
        prop.propType = 'matStepProps'
      }
    });
    return stepperObj;

  }
  getStepperObj(objId){ 
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS, 
      GlobalAttributeName.FORM_CONTROL,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const stepperAttr = [
      stepperName.COLOR,
      stepperName.LABEL_POSITION,
      stepperName.ORIENTATION,
      stepperName.SELECTED_INDEX,
      stepperName.SELECTED,
      stepperName.DISABLE_RIPPLE,
      stepperName.LINEAR,
    ]
    const commonAttributes=[
       CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY
    ]
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    // defaultValues[GlobalAttributeName.FORM_CONTROL]="stepper"+objId;

    defaultValues[stepperName.ORIENTATION]="horizontal";

    const stepperObj: any = {
      ...StepperWidget.getStepperObj(objId,this),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(stepperAttr, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = StepperWidget.getTags();
    const stepperObjectArray = this.attributeService.getstepperAttributes(stepperAttr, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    stepperObj.properties = [
      ...stepperObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...stepperObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".matStepper-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".matStepper-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
      ...(this.styleService.getContainerProps(objId,".matStepper-","","container") as [])
    ];
    stepperObj.behavior = [
      ...(stepperObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    stepperObj.accessibility = [
      ...(stepperObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      stepperObj[prop]?.forEach(element => {
        if(element.changeableKey==="formControl"){
          element.label="formGroup";
          element.propType="matStepperProps"
        }
        if (element.changeableKey == 'templateRef') {
          element.propType = 'matStepperProps'
        }
        element.variable={...defaultVariableData};
      });
    });
    return stepperObj;

  }
  getAccordionObj(objId){
    const attributes = [
      accordionName.DISPLAY_MODE,accordionName.HIDE_TOGGLE,
      accordionName.MULTI, accordionName.TOGGLE_POSITION
    ];
    const globalAttributes = [
       GlobalAttributeName.HIDDEN,
       GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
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
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const CommonAttributes=[]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[accordionName.DISPLAY_MODE]="default";
    defaultValues[accordionName.HIDE_TOGGLE]=false;
    defaultValues[accordionName.TOGGLE_POSITION]="after";

    const accordionObj: any = {
      ...AccordionWidget.getAccordionObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(attributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(CommonAttributes, defaultValues),
      id: objId
    };
    const tags = AccordionWidget.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const attributesObjectArray = this.attributeService.getAccordionAttributes(attributes, objId);
    const common = this.attributeService.getCommonAttributes(CommonAttributes, objId);
    accordionObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...accordionObj.properties,
      ...common,
      ...formAttributesObjectArray,
      ...attributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...common.filter(attr => attr.proptype !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".accordion-", "",tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".accordion-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    accordionObj.behavior = [
      ...(accordionObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    accordionObj.accessibility = [
      ...(accordionObj.accessibility || []),
      ...common.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      accordionObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
        if(element.name==="padding"){
          element.value="10";
          accordionObj.padding="10"
        }
        if(element.name==="margin"){
          element.value="10";
          accordionObj.margin="10"
        }
        if (element.name == 'templateRef') {
          element.propType = 'matAccordionProps'
        }
      });
    });
    return accordionObj;
   
  }
  getExpansionPanelObj(objId){
    const attributes = [
      expentionName.TOGGLE_POSITION,
      expentionName.TITLE,expentionName.DESCRIPTION,
     expentionName.EXPANDED,
       expentionName.DISABLED,
      expentionName.HIDE_TOGGLE,
        expentionName.LAZY_RENDERING
    ];
    const globalAttributes = [
  //    GlobalAttributeName.NG_IF, 
      // GlobalAttributeName.CUSTOM_ID,
      // GlobalAttributeName.TITLE,
       GlobalAttributeName.HIDDEN,
      // GlobalAttributeName.DIR,
       GlobalAttributeName.DRAGGABLE,
      // GlobalAttributeName.ACCESS_KEY,
      // GlobalAttributeName.STYLE, GlobalAttributeName.TABINDEX,
      GlobalAttributeName.AUTOFOCUS,
      // GlobalAttributeName.DIRNAME,
      // GlobalAttributeName.LANG,
      // GlobalAttributeName.TRANSLATE, 
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const global1 = [
      // GlobalAttributeName.NG_IF
    ];
    const exp1 = [
     // expentionName.EXPANDED,expentionName.DISABLED,
    ]
    const commonAttributes=[]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[expentionName.HIDE_TOGGLE]=false;
    defaultValues[expentionName.TOGGLE_POSITION]="after";
    defaultValues[expentionName.TITLE]=null;
    defaultValues[expentionName.DESCRIPTION]=null;
    defaultValues[expentionName.LAZY_RENDERING]=false;
    defaultValues[GlobalAttributeName.FXFLEX]=undefined;

    const panelObj: any = {
      ...PanelWidget.getExpansionPanelObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(global1, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(exp1, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(attributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = PanelWidget.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const global1ObjectArray = this.attributeService.getGlobalAttributes(global1, objId);
    const attributesObjectArray = this.attributeService.getExpentionAttributes(attributes, objId);
    const exp1ObjectArray = this.attributeService.getExpentionAttributes(exp1, objId);
    const commonObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    panelObj.properties = [

      ...global1ObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...exp1ObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...panelObj.properties,
      ...attributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".matExpansionPanel-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".matExpansionPanel-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    panelObj.behavior = [
      ...(panelObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    panelObj.accessibility = [
      ...(panelObj.accessibility || []),
      ...commonObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      panelObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    return panelObj;

  }
  getDatePickerObj(objId){
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE,
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE,MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE,MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    const globalAttributes = [
       GlobalAttributeName.FORM_CONTROL , 
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const commonAttributes = [
      CommonAttributeName.MAX_DATE, CommonAttributeName.MIN_DATE,
      CommonAttributeName.PLACEHOLDER, CommonAttributeName.READONLY, CommonAttributeName.DATE_VALUE,
      CommonAttributeName.DISABLED, CommonAttributeName.DATE_FILTER, CommonAttributeName.MAT_DATE_PICKER,
      CommonAttributeName.PICKER_OR_RANGE, CommonAttributeName.COMPARISON_END,
      CommonAttributeName.COMPARISON_START, CommonAttributeName.SEPARATOR, CommonAttributeName.MAT_RANGE_PICKER,
      CommonAttributeName.VALUE_START, CommonAttributeName.VALUE_END, 
      CommonAttributeName.PLACEHOLDER_START, CommonAttributeName.PLACEHOLDER_END,
      CommonAttributeName.DISABLED_START, CommonAttributeName.DISABLED_END,
       CommonAttributeName.CUSTOM_NAME_START,
       CommonAttributeName.CUSTOM_NAME_END,
       CommonAttributeName.REQUIRED_START, CommonAttributeName.REQUIRED_MSG_START,
       CommonAttributeName.ERRORSTATEMATCHER_START,
       CommonAttributeName.REQUIRED_END, CommonAttributeName.REQUIRED_MSG_END,
       CommonAttributeName.FORM_CONTROL_START,
       CommonAttributeName.FORM_CONTROL_END,
       CommonAttributeName.ARIALABEL,
       CommonAttributeName.ARIA_LABELLEDBY,
   

    ];
    const inputAttr=[datePickerAttributeName.READONLY,datePickerAttributeName.READONLY_START,datePickerAttributeName.READONLY_END]
    const matDatePickerAttributes = [
      CommonAttributeName.RESTORE_FOCUS,CommonAttributeName.OPENED,CommonAttributeName.TOUCH_UI,
      CommonAttributeName.DISABLE_PICKER,
       CommonAttributeName.START_AT, CommonAttributeName.START_VIEW,
       CommonAttributeName.XPOSITION, CommonAttributeName.YPOSITION,
      CommonAttributeName.DATE_PICKER_COLOR, CommonAttributeName.CALENDAR_HEADER_COMPONENT,
      CommonAttributeName.CALENDAR_CLASS,CommonAttributeName.DATE_CLASS, CommonAttributeName.PANELCLASS
    ];
    const matToggleAttributes = [
      CommonAttributeName.FOR_TOGGLE,
      CommonAttributeName.DISABLE_RIPPLE, CommonAttributeName.DISABLE_TOGGLE,
      // CommonAttributeName.ICON_TOGGLE,CommonAttributeName.SVG_TOGGLE,
      CommonAttributeName.ICON_POSITION
    ]
    const actionButtonAttributes = [
      CommonAttributeName.ACTION_LABEL, CommonAttributeName.ACTION_DIRECTIVE, CommonAttributeName.ACTION_COLOR
    ]
    const cancelButtonAttributes = [
      CommonAttributeName.CANCEL_LABEL, CommonAttributeName.CANCEL_DIRECTIVE, CommonAttributeName.CANCEL_COLOR
    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = "legacy";
    defaultValues[MatFormFieldAttributeName.PREFIX_TYPE] = "span";
    defaultValues[MatFormFieldAttributeName.SUFFIX_TYPE] = "span";
    defaultValues[MatFormFieldAttributeName.LABEL] = "DatePicker";
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[CommonAttributeName.READONLY] = false;
    defaultValues[CommonAttributeName.PLACEHOLDER]="Enter";
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="datePicker"+objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL]="datePicker"+objId;
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[CommonAttributeName.DISABLE_RIPPLE]=false;
    defaultValues[CommonAttributeName.MAT_DATE_PICKER]=`picker${objId}`;
    defaultValues[CommonAttributeName.START_VIEW]="month";
    defaultValues[CommonAttributeName.FOR_TOGGLE]=`picker${objId}`;
    defaultValues[CommonAttributeName.RESTORE_FOCUS]=false;
    defaultValues[CommonAttributeName.OPENED]=false;
    defaultValues[CommonAttributeName.TOUCH_UI]=false;
    defaultValues[CommonAttributeName.DISABLE_PICKER]=false;
    defaultValues[CommonAttributeName.START_AT]=null;
    defaultValues[CommonAttributeName.DISABLE_TOGGLE]=false;
    defaultValues[CommonAttributeName.CALENDAR_HEADER_COMPONENT]=null;
    defaultValues[CommonAttributeName.ICON_POSITION]="matSuffix";
    defaultValues[CommonAttributeName.ACTION_DIRECTIVE]="mat-raised-button";
    defaultValues[CommonAttributeName.ACTION_COLOR]="primary";
    defaultValues[CommonAttributeName.CANCEL_DIRECTIVE]="mat-raised-button";
    defaultValues[CommonAttributeName.CANCEL_COLOR]="warn";
    defaultValues[CommonAttributeName.PICKER_OR_RANGE]="datePicker";
    defaultValues[CommonAttributeName.SEPARATOR]="-";
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";
    defaultValues[CommonAttributeName.DISABLED_START]=false;
    defaultValues[CommonAttributeName.DISABLED_END]=false;
    defaultValues[CommonAttributeName.PLACEHOLDER_START]="start date";
    defaultValues[CommonAttributeName.PLACEHOLDER_END]="end date";
    defaultValues[CommonAttributeName.CUSTOM_NAME_START]='start'+'datePicker'+objId;
    defaultValues[CommonAttributeName.CUSTOM_NAME_END]='end'+'datePicker'+objId;
    defaultValues[CommonAttributeName.FORM_CONTROL_START]='start'+'datePicker'+objId;
    defaultValues[CommonAttributeName.FORM_CONTROL_END]='end'+'datePicker'+objId;
    defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER]="false";


    const datePickerObj: any = {
      ...DatePickerWidget.getDatePickerObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matDatePickerAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matToggleAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(actionButtonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(cancelButtonAttributes, defaultValues),
      id: objId
    };
    const tags = DatePickerWidget.getTags();
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const matDatePickerAttributesObjectArray = this.attributeService.getCommonAttributes(matDatePickerAttributes, objId);
    const matToggleAttributesObjectArray = this.attributeService.getCommonAttributes(matToggleAttributes, objId);
    const actionButtonAttributesObjectArray = this.attributeService.getCommonAttributes(actionButtonAttributes, objId);
    const cancelButtonAttributesObjectArray = this.attributeService.getCommonAttributes(cancelButtonAttributes, objId);
    const InputAttributesObjectArray = this.attributeService.getDatepickerAttributes(inputAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "datePicker" + objId;
        element.propType = 'matDatePickerProps'
      }
    }
    for (let index = 0; index < matDatePickerAttributesObjectArray.length; index++) {
      const element = matDatePickerAttributesObjectArray[index];
      if(element){
        element.propType="matDatePickerProps";
      }
    }
    for (let index = 0; index < matToggleAttributesObjectArray.length; index++) {
      const element = matToggleAttributesObjectArray[index];
      if(element){
        element.propType="matToggleProps";
      }
    }
    for (let index = 0; index < actionButtonAttributesObjectArray.length; index++) {
      const element = actionButtonAttributesObjectArray[index];
      if(element){
        element.propType="applyButtonProps";
      }
    }
    for (let index = 0; index < cancelButtonAttributesObjectArray.length; index++) {
      const element = cancelButtonAttributesObjectArray[index];
      if(element){
        element.propType="cancelButtonProps";
      }
    }
    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if(element.changeableKey==="formControlStart" || element.changeableKey==="customNameStart"){
        element.value='start'+'datePicker'+objId
      }
      else if(element.changeableKey==="formControlEnd" || element.changeableKey==="customNameEnd"){
        element.value='end'+'datePicker'+objId
      }
    }
    let globalTags = {...tags};
    delete globalTags['buttonApply'];
    delete globalTags['buttonCancel'];
    delete globalTags['iconToggle'];
    delete globalTags['iconSuffix'];
    delete globalTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps1 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    let btnObj = JSON.parse(JSON.stringify({...this.getButtonObjNested(objId)}));
    let buttonProps = JSON.parse(JSON.stringify(btnObj.properties.filter(prop=>{
      if(prop.changeableKey==='tagGlobal'){
        let i = prop.options.findIndex(op=>op.tagLabel==='BtnIcon');
        prop.options.splice(i,1);
        return prop;
      }
      if(!prop.changeableKey.includes('BtnIcon') && 
        prop.changeableKey!=='matStepperNext'
       && prop.changeableKey!=='matStepperPrevious'){
        return prop;
      }
    })));
    let buttonPropsApply = JSON.parse(JSON.stringify(buttonProps));
    let buttonPropsCancel = JSON.parse(JSON.stringify(buttonProps));
    let btnObjBehaviorApply = JSON.parse(JSON.stringify(btnObj.behavior));
    let btnObjBehaviorCancel = JSON.parse(JSON.stringify(btnObj.behavior));
    datePickerObj.properties = [
      ...this.propService.getNestedWidgetProps(iconProps,objId,'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconBehavior,objId,'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconAccess,objId,'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconProps1,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess1,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconProps2,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess2,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(buttonPropsApply,objId,'Apply'),
      ...this.propService.getNestedWidgetProps(buttonPropsCancel,objId,'Cancel'),
      ...this.propService.getNestedWidgetProps(btnObjBehaviorApply,objId,'Apply'),
      ...this.propService.getNestedWidgetProps(btnObjBehaviorCancel,objId,'Cancel'),

      ...datePickerObj.properties,
      ...(this.attributeService.getGlobalTags(objId,globalTags) as []),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR &&  attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...matDatePickerAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...matToggleAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...InputAttributesObjectArray,
      // ...actionButtonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      // ...cancelButtonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.styleService.getTagStyles(objId, ".datepicker-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".datepicker-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    datePickerObj.properties.forEach(prop => {
      if(['labelApply','btnDirectiveApply','matFormFieldColorApply'].includes(prop.changeableKey)){
        prop.propType="applyButtonProps";
        prop.frequent=true;
      }
      if(['labelCancel','btnDirectiveCancel','matFormFieldColorCancel'].includes(prop.changeableKey)){
        prop.propType="cancelButtonProps";
        prop.frequent=true;
      }
      if(prop.changeableKey==="labelCancel"){
        datePickerObj[prop.changeableKey]="cancel";
        prop.value="cancel";
      }
      if(prop.changeableKey==="labelApply"){
        datePickerObj[prop.changeableKey]="apply";
        prop.value="apply";
      }
      if(prop.changeableKey==="btnDirectiveApply"){
        datePickerObj[prop.changeableKey]="mat-raised-button";
        prop.value="mat-raised-button";
      }
      if(prop.changeableKey==="btnDirectiveCancel"){
        datePickerObj[prop.changeableKey]="mat-raised-button";
        prop.value="mat-raised-button";
      }
      if(prop.changeableKey==="matFormFieldColorApply"){
        datePickerObj[prop.changeableKey]="primary";
        prop.value="primary";
      }
      if(prop.changeableKey==="matFormFieldColorCancel"){
        datePickerObj[prop.changeableKey]="warn";
        prop.value="warn";
      }
      if(prop.changeableKey==="iconTypeIconToggle"){
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconToggle"){
        prop.value=null;
        datePickerObj[prop.changeableKey] = null;
      }
      if(prop.changeableKey==="iconTypeIconPrefix"){
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconPrefix"){
        prop.value=null;
        datePickerObj[prop.changeableKey] = null;
      }
      if(prop.changeableKey==="iconTypeIconSuffix"){
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconSuffix"){
        prop.value=null;
        datePickerObj[prop.changeableKey] = null;
      }
      
    });
    datePickerObj.validation = this.attributeService.getValidators(validators, objId);
    datePickerObj.behavior = [
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...(datePickerObj.behavior || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    datePickerObj.accessibility = [
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...(datePickerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    datePickerObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop=>{
      datePickerObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    return datePickerObj;
  }
  getTextAreaObj(objId){
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE,
      ValidatorName.MAX_LENGTH, ValidatorName.MAX_LENGTH_MESSAGE, ValidatorName.MIN_LENGTH,ValidatorName.MIN_LENGTH_MESSAGE,
      ValidatorName.PATTERN, ValidatorName.PATTERN_MESSAGE,
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.FLOAT_LABEL,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE,MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE,MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    const globalAttributes = [
      GlobalAttributeName.FORM_CONTROL,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.DATA_ATTR, 
      GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE, 
    ];
    const extraProps =[{
      name: "readonly",
      type: "checkbox",
      label: "Read-only",
      value: false,
      changeableKey: "readonly",
      linkVariable: true,
      from: "rightSideBar",
      id: objId,
      propType: "selectedProps",
      variable:{...defaultVariableData}
    }]
    const commonAttributes = [
      CommonAttributeName.CDK_AUTOSIZE_MAX_ROWS, CommonAttributeName.CDK_AUTOSIZE_MIN_ROWS,
       //CommonAttributeName.MAT_FORM_FIELD_COLOR,
      CommonAttributeName.PLACEHOLDER, CommonAttributeName.VALUE,
      CommonAttributeName.DISABLED,
       CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY

    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = "fill";
    defaultValues[MatFormFieldAttributeName.LABEL] = "Type";
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[CommonAttributeName.READONLY] = false;
   // defaultValues[CommonAttributeName.FOR] = MatFormFieldAttributeName.LABEL;
    defaultValues[CommonAttributeName.PLACEHOLDER]="Enter";
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="textArea"+objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL]="textArea"+objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";
    defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER]="false";
    defaultValues[MatFormFieldAttributeName.PREFIX_TYPE]="span";
    defaultValues[MatFormFieldAttributeName.SUFFIX_TYPE]="span"
    defaultValues[CommonAttributeName.CDK_AUTOSIZE_MAX_ROWS]=2;
    defaultValues[CommonAttributeName.CDK_AUTOSIZE_MIN_ROWS]=2;
    

    var textAreaObj: any = {
      ...TextAreaWidget.getTextAreaObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = TextAreaWidget.getTags();
    let nTags={...tags};
    delete nTags['iconSuffix'];
    delete nTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps1 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "textArea"+objId;
      }
    }
    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if(element.name==="placeholder"){
        element.propType="selectedProps";
      }
    }
    textAreaObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...textAreaObj.properties,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...extraProps,
      ...(this.styleService.getTagStyles(objId, ".textarea-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".textarea-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2,objId,'IconPrefix'),
    ];
    textAreaObj.validation = this.attributeService.getValidators(validators, objId);
    textAreaObj.behavior = [
      ...(textAreaObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    textAreaObj.accessibility = [
      ...(textAreaObj.accessibility|| []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    textAreaObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop=>{
      textAreaObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    textAreaObj.properties.forEach(prop => {
      if(prop.changeableKey==="iconTypeIconPrefix"){
        textAreaObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey==="iconTypeIconSuffix"){
        textAreaObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconPrefix"){
        prop.value=''
      }
      if(prop.changeableKey=="iconIconSuffix"){
        prop.value=''
      }
      if (prop.changeableKey == "formControl") {
        prop.propType = 'selectedProps'
      }
      
    });
    textAreaObj['suffixType']="span";
    textAreaObj['prefixType']="span";
    return textAreaObj;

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
      ImgAttributeName.SRC,ImgAttributeName.ALT,ImgAttributeName.DIRECTIVE,
    ]
    const commonAttributes = [
      CommonAttributeName.ROLE,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="img"+objId;
    defaultValues[ImgAttributeName.CUSTOM_ID]=objId;
   // defaultValues[CommonAttributeName.ROLE] = 'img'

    const imgObj: any = {
      ...ImageWidget.getImageObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(ImageAttributes, defaultValues),
      id: objId
    };
    const tags = ImageWidget.getTags()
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
      ...(this.styleService.getTagStyles(objId, ".image-", "",tags) as []),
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
  getCardObj(objId){
  
    const cardAttributes = [
      CardAttributeName.HEADER_OR_GROUP,
      CardAttributeName.CHECK_GROUP,
      CardAttributeName.GROUP_TITLE,
      CardAttributeName.GROUP_SUBTITLE,
      CardAttributeName.SRC_GROUP,
      //  CardAttributeName.DIRECTIVE_GROUP,
      CardAttributeName.CHECK_HEADER,
      CardAttributeName.CARD_TITLE,
      CardAttributeName.CARD_SUB_TITLE,
      CardAttributeName.CARD_AVATAR,
      CardAttributeName.CHECK_CONTENT,
      CardAttributeName.CHECK_ACTIONS,
      CardAttributeName.ALIGN_BUTTON,
      CardAttributeName.CHECK_FOOTER,
      CardAttributeName.CONTAINER,
    //  CardAttributeName.CUSTOM_ID,
      CardAttributeName.DIRECTIVE,
      // CardAttributeName.DIRECTIVE_HEADER,
      CardAttributeName.SRC,
     
    ]
    const globalAttributes = [ 
      GlobalAttributeName.HIDDEN, 
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.FORM_CONTROL,
    ];
    const commonAttributes=[
      CommonAttributeName.ROLE
    ]
    const matFormFieldAttributes = [MatFormFieldAttributeName.TEMP_REF]
    const defaultValues = [];
    defaultValues[CardAttributeName.CHECK_FOOTER]=false;
    defaultValues[CardAttributeName.CHECK_CONTENT]=false;
    defaultValues[CardAttributeName.CHECK_HEADER]=false;
    defaultValues[CardAttributeName.DIRECTIVE]=false;
    defaultValues[CardAttributeName.CHECK_ACTIONS]=false;
    defaultValues[CardAttributeName.CHECK_GROUP]=false;
    defaultValues[CardAttributeName.CONTAINER]="card";
    defaultValues[CardAttributeName.CARD_AVATAR]=null;
    defaultValues[CardAttributeName.CUSTOM_ID]=objId;
    defaultValues[CardAttributeName.DIRECTIVE_GROUP]="md";
    defaultValues[CardAttributeName.DIRECTIVE_HEADER]="md";
    defaultValues[CardAttributeName.HEADER_OR_GROUP]="group";


    defaultValues[CardAttributeName.WIDTH]="unset";
    defaultValues[CardAttributeName.HEIGHT]="unset";
    defaultValues[CardAttributeName.FXLAYOUT]="row normal";
    defaultValues[CardAttributeName.FXLAYOUTDIR]="row";
    defaultValues[CardAttributeName.FXLAYOUTALIGN]="start start";
    defaultValues[CardAttributeName.FXLAYOUTALIGNH]="start";
    defaultValues[CardAttributeName.FXLAYOUTALIGNV]="start";
    defaultValues[CardAttributeName.FXFILL]=true;
    defaultValues[CardAttributeName.FXLAYOUTGAP]=null;
    defaultValues[CardAttributeName.FXFLEXOFFSET]=null;

    defaultValues[CardAttributeName.HEADER_FXLAYOUT]="row normal";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTDIR]="row";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGN]="start start";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGNH]="start";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGNV]="start";
    defaultValues[CardAttributeName.HEADER_FXFILL]=true;
    defaultValues[CardAttributeName.HEADER_FXLAYOUTGAP]=null;
    defaultValues[CardAttributeName.HEADER_FXFLEX]=undefined;
    defaultValues[CardAttributeName.HEADER_FXFLEXOFFSET]=null;

    defaultValues[CardAttributeName.CONTENT_FXLAYOUT]="row normal";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTDIR]="row";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGN]="start start";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGNH]="start";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGNV]="start";
    defaultValues[CardAttributeName.CONTENT_FXFILL]=true;
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTGAP]=null;
    defaultValues[CardAttributeName.CONTENT_FXFLEX]=undefined;
    defaultValues[CardAttributeName.CONTENT_FXFLEXOFFSET]=null;

    defaultValues[CardAttributeName.ACTION_FXLAYOUT]="row normal";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTDIR]="row";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGN]="start start";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGNH]="start";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGNV]="start";
    defaultValues[CardAttributeName.ACTION_FXFILL]=true;
    defaultValues[CardAttributeName.ACTION_FXLAYOUTGAP]=null;
    defaultValues[CardAttributeName.ACTION_FXFLEX]=undefined;
    defaultValues[CardAttributeName.ACTION_FXFLEXOFFSET]=null;
    
    defaultValues[CardAttributeName.FOOTER_FXLAYOUT]="row normal";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTDIR]="row";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGN]="start start";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGNH]="start";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGNV]="start";
    defaultValues[CardAttributeName.FOOTER_FXFILL]=true;
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTGAP]=null;
    defaultValues[CardAttributeName.FOOTER_FXFLEX]=undefined;
    defaultValues[CardAttributeName.FOOTER_FXFLEXOFFSET]=null;

    const cardObj: any = {
      ...CardWidget.getCardObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(cardAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    const cardAttributesObjectArray = this.attributeService.getCardAttributes(cardAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(matFormFieldAttributes, objId);
    
    let tags = CardWidget.getTags();
    let nTags={...tags};
    delete nTags['cardImage'];
    delete nTags['groupImage'];
    delete nTags['avatar'];
   const sizePorpsG=[
      {
        name: "groupDirective",
        type: "select",
        label: "Image Size",
        value: "md",
        changeableKey: "groupDirective",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "attribute",
        options:[" ","sm","md","lg","xl"]
      }
    ]
   const sizePorpsH=[
      {
        name: "headerDirective",
        type: "select",
        label: "Image Size",
        value: "md",
        changeableKey: "headerDirective",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "attribute",
        options:[" ","sm","md","lg","xl"]
      },
    ]
    let imgObj = JSON.parse(JSON.stringify({...this.getImageObj(objId)}));
    let imgProps1 =JSON.parse(JSON.stringify(imgObj.properties));
      imgProps1 =imgProps1.concat(...sizePorpsH);
    let imgAccess1 = JSON.parse(JSON.stringify(imgObj.accessibility));
    let imgProps2 =JSON.parse(JSON.stringify(imgObj.properties));
     imgProps2 =imgProps2.concat(...sizePorpsG);
    let imgAccess2 = JSON.parse(JSON.stringify(imgObj.accessibility));
    let imgProps3 =JSON.parse(JSON.stringify(imgObj.properties));
    let imgAccess3 = JSON.parse(JSON.stringify(imgObj.accessibility));
    cardObj.properties = [
      ...cardObj.properties,
      ...cardAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType!== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getCardFlexProps(objId, ".card-", "")),
      ...(this.styleService.getTagStyles(objId, ".card-", "",tags)),
      ...(this.styleService. getTagFlexChild(objId, ".card-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...this.propService.getNestedWidgetProps(imgProps1,objId,'CardImage'),
      ...this.propService.getNestedWidgetProps(imgAccess1,objId,'CardImage'),
      ...this.propService.getNestedWidgetProps(imgProps2,objId,'GroupImage'),
      ...this.propService.getNestedWidgetProps(imgAccess2,objId,'GroupImage'),
      ...this.propService.getNestedWidgetProps(imgProps3,objId,'Avatar'),
      ...this.propService.getNestedWidgetProps(imgAccess3,objId,'Avatar'),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
    ];
    cardObj.accessibility = [
      ...(cardObj.accessibility || []),
      
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop=>{
      cardObj[prop]?.forEach(element => {
        if(element.changeableKey==='width'){
          element.value=500;
          cardObj[element.changeableKey]=500;
        }
        if(element.changeableKey==='headerDirectiveCardImage'){
          cardObj[element.changeableKey]=element.value;
        }
        if(element.changeableKey==='groupDirectiveGroupImage'){
          cardObj[element.changeableKey]=element.value;
        }
        if (element.changeableKey === 'templateRef') {
          element.propType = 'cardProps';
        }
        if (element.changeableKey === 'formControl') {
          element.propType = 'cardProps';
          element.value = 'matCard' + objId;
        }
        element.variable={...defaultVariableData};
      });
    });
    return cardObj;
  }
  getsideNavObj(objId){
  
    const sideNavAttributes = [
    ]
    const globalAttributes = [ 
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes=[
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    const sideObj: any = {
      ...sideNavWidget.getSideNavObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(sideNavAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    // const cardAttributesObjectArray = this.attributeService.getCardAttributes(cardAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    let tags = sideNavWidget.getTags();
    sideObj.properties = [
      ...sideObj.properties,
      // ...cardAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.styleService.getSideNavProps(objId, ".sideNav-", "")),
      ...(this.styleService.getTagStyles(objId, ".sideNav-", "",tags)),

      // ...(this.styleService.getAndRenameFlexSideNav(objId, ".sideNav-", "")),
      ...(this.styleService.getFlexWidgetStyles(objId, ".sideNav-", "") || []),
      ...(this.styleService.getFlexLayoutStyles(objId, ".sideNav-", "") || []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
      ...(this.styleService.getTagFlexChild(objId, ".sideNav-", "",tags) as []),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      sideObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
        if(['fxFlex'].includes(element.changeableKey)){
          element.value=100;
          sideObj[element.changeableKey]=100;
        }
      });
    });
    return sideObj;
  }
  getTabGroupObj(objId){
  
    const tabGroupAttributes = [
      tabGroupAttributeName.ANIMATION_DURATION,tabGroupAttributeName.BACKGROUND_COLOR,tabGroupAttributeName.COLOR,tabGroupAttributeName.CONTENT_TAB_INDEX,tabGroupAttributeName.PRESERVE_CONTENT,tabGroupAttributeName.MAT_STRETCH_TABS,tabGroupAttributeName.DISABLE_PAGINATION,
      tabGroupAttributeName.DYNAMIC_HEIGHT, tabGroupAttributeName.HEADER_POSITION, tabGroupAttributeName.MAT_ALIGN_TABS, tabGroupAttributeName.SELECTED_INDEX, tabGroupAttributeName.TEMP_REF,
    ]
    const navGroupAttributes = [
      navGroupAttributeName.BACKGROUND_COLOR,navGroupAttributeName.SELECTED_INDEX,navGroupAttributeName.TAB_PANEL,navGroupAttributeName.PANEL_ID
    ]
    
    const globalAttributes = [

      GlobalAttributeName.HIDDEN,
     GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes=[
      CommonAttributeName.DISABLE_RIPPLE
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    const tabObj: any = {
      ...tabGroupWidget.getTabGroupObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(tabGroupAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
     const tabGroupAttributesObjectArray = this.attributeService.getTabGroupAttributes(tabGroupAttributes, objId);
     const navGroupAttributesObjectArray = this.attributeService.getNavGroupAttributes(navGroupAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    let tags= tabGroupWidget.getTags();
    tabObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...tabObj.properties,
      ...tabGroupAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...navGroupAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, ".tabGroup-", "",tags)),
      ...(this.styleService.getFlexContainerProps(objId,".tabGroup-","","container") || []),
      ...(this.styleService. getTagFlexChild(objId, ".tabGroup-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) || []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    PROPERTY_TYPES.forEach(prop=>{
      tabObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    tabObj.value.push(this.getTabObj(objId+2));
    // cardObj.cardContent.properties.forEach(element => {
    //   element.id=objId;
    // });
    return tabObj;
  }
  getTabObj(objId){
  
    const navAttributes = [
      navGroupAttributeName.ACTIVE,navGroupAttributeName.DEFAULT_TAB_INDEX,navGroupAttributeName.DISABLED,navGroupAttributeName.DISABLE_RIPPLE,
      navGroupAttributeName.ROUTER_LINK,navGroupAttributeName.ROUTER_LINK_ACTIVE,navGroupAttributeName.LABEL,
    ]
    const globalAttributes = [
    ];
    const commonAttributes=[
      CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    var tabObj: any = {
      ...tabWidget.getTabObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(navAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
     const navAttributesObjectArray = this.attributeService.getNavGroupAttributes(navAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    let tags =tabWidget.getTags();
    tabObj.properties = [
      ...tabObj.properties,
      ...navAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.styleService.getTagStyles(objId, ".tab-", "", tags)),
    //  ...(this.styleService.getFlexContainerProps(objId,".tab-","","container") || []),
      // ...(this.styleService.getFlexWidgetStyles(objId, ".tab-", "") || []),
      ...(this.styleService.getTagEvents(objId,tags) || []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".tab-", "",tags) as []),

    ];
    PROPERTY_TYPES.forEach(prop=>{
      tabObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    tabObj['accessibility'] = [
      ...(tabObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    return tabObj;
  }
  getSelectObj(objId) {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.APPEARANCE,
     MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.TEMP_REF, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE,MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE,MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    const globalAttributes = [
      GlobalAttributeName.FORM_CONTROL,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
      CommonAttributeName.MAT_OPTGROUP,
      CommonAttributeName.OPT_GROUP_LABEL,
      CommonAttributeName.OPTGROUP_DISABLE,
      CommonAttributeName.OPTIONS,
      CommonAttributeName.OPTION_DISPLAY_KEY, CommonAttributeName.SELECTED_VALUE_KEY,
      CommonAttributeName.OPTION_DISABLE,
       CommonAttributeName.VALUE,CommonAttributeName.MAT_SELECT_TRIGGER,
       CommonAttributeName.TYPE_AHEAD_DEBOUNCE_INTERVAL, CommonAttributeName.PANELCLASS,
      // CommonAttributeName.DISABLED,
      CommonAttributeName.DISABLE_OPTION_CENTERING, CommonAttributeName.DISABLE_RIPPLE,
       CommonAttributeName.MULTIPLE,
       //CommonAttributeName.MAT_FORM_FIELD_COLOR,
       CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY,

    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = "fill";
    defaultValues[MatFormFieldAttributeName.LABEL] = "Type";
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[ValidatorName.READONLY] = false;
    defaultValues[CommonAttributeName.OPTIONS] = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="select"+objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL]="select"+objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";
    defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER]="false";


    var selectObj: any = {
      ...MatSelectWidget.getMatSelectObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      id: objId
    };
    const tags = MatSelectWidget.getTags();
    let nTags={...tags};
    delete nTags['iconSuffix'];
    delete nTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps1 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "select"+objId;
      }
      if(element.name==="customId"){
        element.value = objId;
      }
    }
    selectObj.properties = [
      ...selectObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".select-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".select-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2,objId,'IconPrefix'),
    ];
    selectObj.validation = this.attributeService.getValidators(validators, objId);
    selectObj.behavior = [
      ...(selectObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    selectObj.accessibility = [
      ...(selectObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    selectObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop=>{
      selectObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    selectObj.properties.forEach(prop => {
      if(prop.changeableKey==="iconTypeIconPrefix"){
        selectObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey==="iconTypeIconSuffix"){
        selectObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconPrefix"){
        prop.value=null;
      }
      if(prop.changeableKey=="iconIconSuffix"){
        prop.value=null;
      }
      if (prop.changeableKey == "formControl") {
        prop.propType = 'selectedProps';
      }
      
    });
    selectObj['suffixType']="span";
    selectObj['prefixType']="span";
    return selectObj;
  }

  getRadioBtnObj(objId) {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes =[
    ]
    const defaultValues = [];
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    const radioBtnObj: any = {
      ...MatRadioBtnWidget.getMatRadioBtnObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = MatRadioBtnWidget.getTags();
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    let flexProps=[...this.styleService.getContainerProps(objId,".radioButton-","","container")];
    radioBtnObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...radioBtnObj.properties,
      ...commonAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, ".radiobutton-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".radiobutton-", "",tags) as []),
       ...(flexProps||[]),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    radioBtnObj.validation = this.attributeService.getValidators(validators, objId);
    radioBtnObj.behavior = [
      ...(radioBtnObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR)
    ];
    radioBtnObj.accessibility = [
      ...(radioBtnObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY)
    ];
   
    PROPERTY_TYPES.forEach(prop=>{
      radioBtnObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    return radioBtnObj;
  }
  getChiplistObj(objId) {
    const basicChipList = [
      ChiplistAttributeName.OBJECT_TYPE,
      ChiplistAttributeName.CHIPLIST_OPTIONS,
      ChiplistAttributeName.OPTION_DISPLAY_KEY,
      ChiplistAttributeName.SELECTED_VALUE_KEY, 
      ChiplistAttributeName.VALUE,
      ChiplistAttributeName.CHIPLIST_STACKED,
      ChiplistAttributeName.CHIP_LABEL,
      // ChiplistAttributeName.COLOR,
      ChiplistAttributeName.SELECTED,
      ChiplistAttributeName.DISABLE_RIPPLE,
      ChiplistAttributeName.SELECTABLE,
      ChiplistAttributeName.MULTIPLE,
      ChiplistAttributeName.REMOVABLE,
      ChiplistAttributeName.DISABLED,
      ChiplistAttributeName.ICON,
      // ChiplistAttributeName.SELECTABLE_CHIP,
      ChiplistAttributeName.ADD_ON_BLUR,
      ChiplistAttributeName.DISABLED_INPUT,
      ChiplistAttributeName.PLACEHOLDER,
      ChiplistAttributeName.SEPARATOR,
      ChiplistAttributeName.COMPARE_WITH,
      // ChiplistAttributeName.ALL_OPTIONS,
      // ChiplistAttributeName.DISPLAYO,
      // ChiplistAttributeName.VALUEO,
      // ChiplistAttributeName.FILTERED_OPTIONS,
      // ChiplistAttributeName.DISPLAYF,
      // ChiplistAttributeName.VALUEF,
      // ChiplistAttributeName.FILTER_FUNC,
      ChiplistAttributeName.ARIA_ORIENTATION,
      //ChiplistAttributeName.VALUE,
      ChiplistAttributeName.INPUT_ID,
    ];
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE,MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE,MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    
    const globalAttributes = [
      GlobalAttributeName.FORM_CONTROL,
       GlobalAttributeName.HIDDEN,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
      CommonAttributeName.DISABLED,
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]

    const defaultValues = [];
    defaultValues[ChiplistAttributeName.OBJECT_TYPE]="input";
   // defaultValues[ChiplistAttributeName.INPUT_ID]=objId;
    defaultValues[ChiplistAttributeName.SELECTED] = false;
    defaultValues[ChiplistAttributeName.REMOVABLE]=false;
    defaultValues[ChiplistAttributeName.ICON]="cancel";
    defaultValues[ChiplistAttributeName.SELECTABLE]=false;
    defaultValues[ChiplistAttributeName.ARIA_ORIENTATION]='vertical';
    defaultValues[ChiplistAttributeName.CHIPLIST_STACKED]=false;
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="chiplist"+objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL]="chiplist"+objId;
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = 'fill';
    defaultValues[MatFormFieldAttributeName.LABEL] = 'Type';
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[ValidatorName.READONLY] = false;
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";
    var chiplistObj: any = {
      ...ChipListWidget.getChipListObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(basicChipList, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      id: objId
    };
    const tags = ChipListWidget.getTags();
    let nTags={...tags};
    delete nTags['iconSuffix'];
    delete nTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps1 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const basicAttributesObjectArray = this.attributeService.getChiplistAttributes(basicChipList, objId);

    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if(element.name==="optionDisplayKey" ){
        element.propType="chiplistProp";
      }
      if(element.name==="value" || element.name === "selectedValueKey"){
        element.propType="chiplistPropI";
      }
      if(element.name === "disabled" ){
        element.propType="chipPropI";
      }
      
    }
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.propType="chiplistProp";
        element.value=objId;
      }
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "chiplist"+objId;
      }
    }
    chiplistObj.properties = [
      ...chiplistObj.properties,
      ...basicAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.styleService.getTagStyles(objId, ".chiplist-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".chiplist-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2,objId,'IconPrefix'),
    ];
    chiplistObj.validation = this.attributeService.getValidators(validators, objId);
    chiplistObj.behavior = [
      ...(chiplistObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    chiplistObj.accessibility = [
      ...(chiplistObj.accessibility || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    chiplistObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);

    PROPERTY_TYPES.forEach(prop=>{
      chiplistObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    chiplistObj.properties.forEach(prop => {
      if(prop.changeableKey==="iconTypeIconPrefix"){
        chiplistObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey==="iconTypeIconSuffix"){
        chiplistObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconPrefix"){
        prop.value=''
      }
      if(prop.changeableKey=="iconIconSuffix"){
        prop.value=''
      }
      if (prop.changeableKey == "formControl") {
        prop.propType = 'chiplistProp';
      }
      
    });
    chiplistObj['suffixType']="span";
    chiplistObj['prefixType']="span";
    return chiplistObj;
  }
  getToggleObj(objId) {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    
    const globalAttributes = [
      // GlobalAttributeName.FORM_CONTROL,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    //due to keeps above props top of list
    const commonAttributes = [
        CommonAttributeName.DISABLE_RIPPLE,
        CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY

    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = 'legacy';
    defaultValues[MatFormFieldAttributeName.LABEL] = 'Type';
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[CommonAttributeName.OPTIONS] = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME]='toggle'+objId;
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    // defaultValues[GlobalAttributeName.FORM_CONTROL] = 'toggle' + objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";


    const toggleObj: any = {
      ...MatSlideToggleWidget.getMatSlideToggleObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),

      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = MatSlideToggleWidget.getTags();
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const validationAttributesObjectArray = this.attributeService.getValidators(validators, objId);
    toggleObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...toggleObj.properties,
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...validationAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, ".toggle-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".toggle-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
    ];
    toggleObj.validation = this.attributeService.getValidators(validators, objId);
    toggleObj.behavior = [
      ...(toggleObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR)
    ];
    toggleObj.accessibility = [
      ...(toggleObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY)
    ];
    PROPERTY_TYPES.forEach(prop=>{
      toggleObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.changeableKey == 'formControl' || element.changeableKey == 'templateRef') {
          element.propType = 'matSlideToggleProps'
        }
      });
    });
    return toggleObj;
  }

  getAutoCompleteObj(objId) {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.TEMP_REF, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE,MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE,MatFormFieldAttributeName.SUFFIX_ICON,
      
    ];
    const globalAttributes = [
      GlobalAttributeName.FORM_CONTROL,
      GlobalAttributeName.CUSTOM_LABEL,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
        CommonAttributeName.PANELCLASS,
       CommonAttributeName.DISABLED, CommonAttributeName.DISABLE_RIPPLE,
       //CommonAttributeName.MAT_FORM_FIELD_COLOR,
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY

    ]
   
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = 'fill';
    defaultValues[MatFormFieldAttributeName.LABEL] = 'Type';
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[ValidatorName.READONLY] = false;
    defaultValues[CommonAttributeName.OPTIONS] = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME]='autocomplete'+objId;
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL] = 'autocomplete' + objId;
    defaultValues[CommonAttributeName.DISABLED]=false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT]="end";



    var autoCompleteObj: any = {
      ...MatAutoCompleteWidget.getMatAutoCompleteObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      id: objId
    };
    const tags = MatAutoCompleteWidget.getTags();
    let nTags={...tags};
    delete nTags['iconSuffix'];
    delete nTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps1 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customName" || element.name==="formControl"){
        element.value = "autocomplete"+objId;
      }
      if (element.name === "formControl") {
        element.propType = 'matAutoCompleteProp';
      }
    }
    autoCompleteObj.properties = [
      ...autoCompleteObj.properties,
      ...(this.attributeService.getGlobalTags(objId,nTags) as []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".autocomplete-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".autocomplete-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1,objId,'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2,objId,'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2,objId,'IconPrefix'),
    ];
    autoCompleteObj.validation = this.attributeService.getValidators(validators, objId);
    autoCompleteObj.behavior = [
      ...(autoCompleteObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    autoCompleteObj.accessibility = [
      ...(autoCompleteObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    autoCompleteObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop=>{
      autoCompleteObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    autoCompleteObj.properties.forEach(prop => {
      if(prop.changeableKey==="iconTypeIconPrefix"){
        autoCompleteObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey==="iconTypeIconSuffix"){
        autoCompleteObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconPrefix"){
        prop.value=''
      }
      if(prop.changeableKey=="iconIconSuffix"){
        prop.value=''
      }
      
    });
    autoCompleteObj['suffixType']="span";
    autoCompleteObj['prefixType']="span";
    return autoCompleteObj;
  }

  getDividerObj(objId) {
  const globalAttributes = [
   GlobalAttributeName.HIDDEN,
  GlobalAttributeName.DRAGGABLE,
  GlobalAttributeName.AUTOFOCUS,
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
  GlobalAttributeName.SPELLCHECK,
  GlobalAttributeName.TRANSLATE
   ];
    const commonAttributes = [
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    const dividerObj = {
      ...MatDividerWidget.getMatDividerObj(objId),
      id: objId, // Already in object?
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
    
    }
const tags = MatDividerWidget.getTags();
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    dividerObj.properties = [
      ...dividerObj.properties,
      ...globalAttributesObjectArray,
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagStyles(objId, ".divider-", "",tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".divider-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    dividerObj.accessibility = [
      ...(dividerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop=>{
      dividerObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.changeableKey == 'templateRef') {
          element.propType = 'matDividerProp'
        }
      });
    });
    return dividerObj;
  }

  getProgressSpinnerObj(objId){
    const commonAttributes=[
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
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
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE
    ];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;

    const spinnerObj = {
      ...MatProgressSpinnerWidget.getProgressSpinnerObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
    }
    const tags = MatProgressSpinnerWidget.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
    spinnerObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...spinnerObj.properties,
      // ...(this.styleService.getStyles(objId, ".progress-spinner-", ".mat-progress-spinner") || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY) ,
      ...(this.styleService.getTagStyles(objId, ".progressSpinner-", "",tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".progressSpinner-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    spinnerObj.accessibility = [
      ...(spinnerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];

    PROPERTY_TYPES.forEach(prop=>{
      spinnerObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    return spinnerObj;
  }
  
  getIconObj(objId){
    const globalAttributes = [
       GlobalAttributeName.HIDDEN,
       GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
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
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE
    ];
    const commonAttributes=[
      CommonAttributeName.ARIA_HIDDEN,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
    // defaultValues[CommonAttributeName.ICON_INFORMATION]="home";
    defaultValues[CommonAttributeName.ARIA_HIDDEN]=true;

    const iconObj = {
      ...MatIconsWidget.getIconObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),  
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),  
      id: objId // Already in object?
    }
    const tags = MatIconsWidget.getTags()
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);

    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
         const element = globalAttributesObjectArray[index];
         if(element.name==="customId"){
           element.value=objId;
         }
       }
    iconObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...iconObj.properties,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY) ,
      ...(this.styleService.getTagStyles(objId, ".icon-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".icon-", "") as []),
    ];
    iconObj.accessibility = [
      ...(iconObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop=>{
      iconObj[prop]?.forEach(element => {
        element.variable={...defaultVariableData};
      });
    });
    return iconObj;
  }
  getHeadingObj(objId, heading: HeadingEnum) {
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
       GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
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
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;

    const headingObj: any = {
      ...HeadingWidget.getHeadingObj(objId, heading),
      id: objId, // Already in object?
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),  
    }
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const tags = HeadingWidget.getTags(heading)
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
        const element = globalAttributesObjectArray[index];
        if(element.name==="customId"){
          element.value=objId;
        }
    }

    headingObj.properties = [
      ...headingObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, `.${heading}-`, "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.styleService.getFlexLayoutStyles(objId, `.${heading}-`, "") as []),
      // ...(this.attributeService.getGlobalTags(objId,tags) as []),

    ];
    headingObj.textWidgets = true;
    PROPERTY_TYPES.forEach(prop => {
      headingObj[prop]?.forEach(element => {
        if (element.changeableKey == 'templateRef') {
          element.propType = 'headingProps'
        }
        element.variable = {...defaultVariableData};
      });
    });
    return headingObj;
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
      ...(this.styleService.getTagStyles(objId, ".agGrid-", "",tags) as []),
      ...(this.styleService.getFlexContainerProps(objId,".agGrid-","","container")|| []),
      ...(this.styleService.getCommonInputEvents(objId) || []),
    ];
    PROPERTY_TYPES.forEach(prop => {
      gridObj[prop]?.forEach(element => {
        if(element.changeableKey==='width' || element.changeableKey==='height'){
          element.value=500;
          gridObj[element.changeableKey]=500;
        }
        element.variable = {...defaultVariableData};
      });
    });
    return gridObj;
  }
  getCheckboxObj(objId) {
    const globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const globalAttributesArray = this.attributeService.getGlobalAttributes(globalAttributes, objId)
    const formAttributesArray = this.attributeService.getFormFieldAttributes(formAttributes, objId)
    let checkboxObj={...checkboxWidget.getCheckboxObj(objId)};
    let tags = checkboxWidget.getTags();
    checkboxObj.properties=[
      ...checkboxObj.properties,
      ...(this.styleService.getTagStyles(objId, ".checkbox-", "",tags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".checkbox-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      ...formAttributesArray,
      ...globalAttributesArray,
    ];
    PROPERTY_TYPES.forEach(prop => {
      checkboxObj[prop]?.forEach(element => {
        if (element.changeableKey === 'formControl' || element.changeableKey === 'templateRef') {
          element.propType = 'matCheckProp';
        }
        if (element.changeableKey === 'formControl') {
          element.value = 'matCheckbox' + objId;
        }
      });
    });
    return checkboxObj;
  }
  getButtonObjNested(objId){
    let buttonObj={...buttonWidget.getButtonObj(objId)};
    let tags = buttonWidget.getTags();
    buttonObj.properties=[
      ...buttonObj.properties,
      ...(this.attributeService.getGlobalTags(objId,tags) as []),
      // ...(this.styleService.getFlexLayoutStyles(objId, ".button-", "") as []),
      ...(this.styleService.getTagFlexChild(objId, ".button-", "",tags) as []),
    ];
    delete buttonObj['tagFlex'];
    let index = buttonObj.properties.findIndex(prop=>prop.changeableKey==="tagFlex");
    buttonObj.properties.splice(index,1);
    return buttonObj;
  }
  getButtonObj(objId) {
    let buttonObj = { ...buttonWidget.getButtonObj(objId) };
    const tags = buttonWidget.getTags();
    let aTags = { ...tags };
    delete aTags['iconButton'];
    const globalAttributes = [
      GlobalAttributeName.FORM_CONTROL,]
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "formControl") {
        element.value = "matButton" + objId;
      }
    }
    let iconObj = JSON.parse(JSON.stringify({...this.widgetUtilsService.getIconObjNested(objId)}));
    let iconProps =JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    buttonObj.properties=[
      ...buttonObj.properties,
      ...this.propService.getNestedWidgetProps(iconProps,objId,'IconButton'),
      ...this.propService.getNestedWidgetProps(iconBehavior,objId,'IconButton'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'IconButton'),
      ...globalAttributesObjectArray,
      ...(this.styleService.getTagStyles(objId, ".button-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
      ...(this.attributeService.getGlobalTags(objId,aTags) as []),
      ...(this.styleService. getTagFlexChild(objId, ".button-", "",aTags) as []),
    ];
    buttonObj.properties.forEach(prop => {
      if(prop.changeableKey==="iconTypeIconButton"){
        buttonObj[prop.changeableKey] = prop.value;
      }
      if(prop.changeableKey=="iconIconButton"){
        prop.value=''
      }
      
    });
    return buttonObj;
  }
  getFormObj(objId){
    let formObj={...formWidget.getFormObj(objId)};
    let tags = formWidget.getTags()
    formObj.properties=[
      ...formObj.properties,
      ...(this.styleService.getTagStyles(objId, ".form-", "",tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".form-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    return formObj;
  }

  resetWidgetList() {
    const objId = new Date().getTime();
    const data = [
      this.getAgGridObj(objId),
      this.getImageObj(objId),
      this.inputWidget.getWidgetForSideBar(),
      this.getButtonObj(objId),
      this.getSelectObj(objId),
      this.getTextAreaObj(objId),
      this.getRadioBtnObj(objId),
      this.getAutoCompleteObj(objId),
      this.getChiplistObj(objId),
      this.getDividerObj(objId),
      this.getProgressSpinnerObj(objId),
      this.getIconObj(objId),
      this.getToggleObj(objId),
      this.getCheckboxObj(objId),
      this.getDatePickerObj(objId),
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
          {value: [], cols: 1, type: "gridTile", rows: 1, id: objId + 1, colColor: "lightblue",
            properties: [
            {
              name: "cellCol",
              value: 1,
              label: "Columns width",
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
          ]}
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
      this.getTableObj(objId),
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
      this.getAccordionObj(objId),
      this.getExpansionPanelObj(objId),
      this.getStepperObj(objId),
      {
        type: "slider",
        id: objId,
        formField: false,
        sideBarToolData: {
          image: "assets/images/slider.png",
          label: "Slider"
        },
        properties: []
      },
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
      this.getFormObj(objId),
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
      this.getMatCard(objId),
      this.getsideNavObj(objId),
      this.getTabGroupObj(objId),
      this.getFlex(objId),
      this.getHeadingObj(objId, HeadingEnum.H1),
      this.getHeadingObj(objId, HeadingEnum.H2),
      this.getHeadingObj(objId, HeadingEnum.H3),
      this.getHeadingObj(objId, HeadingEnum.H4),
      this.getHeadingObj(objId, HeadingEnum.H5),
      this.getHeadingObj(objId, HeadingEnum.H6),
      this.getHeadingObj(objId, HeadingEnum.Span),
      this.getHeadingObj(objId, HeadingEnum.P),
      this.getStructuredObject(objId,1),
      this.getStructuredObject(objId,2),
      this.getStructuredObject(objId,3),
      this.getStructuredObject(objId,4),
      this.getStructuredObject(objId,6)
    ];
    this.widgetListSource.next(data);
  }
  getWidgetlocalName(type){
    const obj={
      "agGrid": "ag-grid-angular",
      "button":"button",
      "input":"input",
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
      "list":"mat-list",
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
    const objId = new Date().getTime();
    const obj = {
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
      "button": this.getButtonObj(objId),
      "buttonNested":this.getButtonObjNested(objId),
      "input" : this.inputWidget.getWidgetObj(objId),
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
      "mat-radio-group" : this.getRadioBtnObj(objId),
      "mat-select": this.getSelectObj(objId),
      "textarea": this.getTextAreaObj(objId),
      "mat-autocomplete": this.getAutoCompleteObj(objId),
      "mat-chip-list":this.getChiplistObj(objId),
      "mat-divider": this.getDividerObj(objId),
      "mat-spinner": this.getProgressSpinnerObj(objId),
      "mat-progress-spinner": this.getProgressSpinnerObj(objId),
      "mat-icon": this.getIconObj(objId),
      "mat-checkbox": this.getCheckboxObj(objId),
      "mat-slide-toggle": this.getToggleObj(objId),
      "mat-datepicker": this.getDatePickerObj(objId),
      "mat-table":this.getTableObj(objId),

      "mat-list": {
        type: "list",
        id: objId,
        color: null,
        fontColor: null,
        fontSize: null,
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
      "mat-accordion":      this.getAccordionObj(objId),
      "mat-expansion-panel": this.getExpansionPanelObj(objId),
      "mat-tab-group": this.getTabGroupObj(objId),
      "mat-tab": this.getTabObj(objId),
      "mat-stepper": this.getStepperObj(objId),
      "mat-step": this.getStepObj(objId),
      "mat-slider": {
        type: "slider",
        id: objId,
        sideBarToolData: {
          image: "assets/images/t@3x.png",
          label: "Slider"
        },
        properties: []
      },
      "mat-progress-bar": {
        type: "progressBar",
        id: objId,
        sideBarToolData: {
          image: "assets/images/t@3x.png",
          label: "Progress bar"
        },
        properties: []
      },
      "mat-card": this.getMatCard(objId),
      "mat-sidenav-container":this.getsideNavObj(objId),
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
        value: [],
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
      "img": this.getImageObj(objId),
      "flexLayout": {...this.getFlex(objId)},
      "form":this.getFormObj(objId),
      "h1": this.getHeadingObj(objId, HeadingEnum.H1),
      "h2": this.getHeadingObj(objId, HeadingEnum.H2),
      "h3": this.getHeadingObj(objId, HeadingEnum.H3),
      "h4": this.getHeadingObj(objId, HeadingEnum.H4),
      "h5": this.getHeadingObj(objId, HeadingEnum.H5),
      "h6": this.getHeadingObj(objId, HeadingEnum.H6),
      "span": this.getHeadingObj(objId, HeadingEnum.Span),
      "p": this.getHeadingObj(objId, HeadingEnum.P),
    }
    return obj[node];
  }

  getWidgetWithDefaultConfig(type: string) {
    return this.widgetsDetails[type](new Date().getTime());
  }

  widgetsDetails = {
    input: this.inputWidget.getWidgetObj 
  }
}
