import { Injectable, Injector } from "@angular/core";
import { widgetBaseClass } from "../widgetBaseClass";
import { IWidget } from "../IWidget";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { GlobalAttributeName, stepperName, CommonAttributeName, MatFormFieldAttributeName, PropertiesSubType, defaultVariableData, AttributeService } from "../attributes.service";
import { StyleService } from "../styles.service";
import { StepWidget } from "./step";
import { AngularMaterialData } from "../../angularMaterialData";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
@Injectable({ providedIn: "root" })
export class StepperWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private stepWidget: StepWidget,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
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
      stepperName.HEADER_POSITION,
      stepperName.DISABLE_RIPPLE,
      stepperName.LINEAR,
    ]
    const commonAttributes = [
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[stepperName.ORIENTATION] = "horizontal";

    const stepperObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(stepperAttr, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = this.getTags();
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
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      // flex properties
      // ...(this.styleService. getTagFlexChild(objId, ".matStepper-", "",tags) as []),
      // ...(this.styleService.getContainerProps(objId,".matStepper-","","container") as [])
    ];
    stepperObj.behavior = [
      ...(stepperObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    stepperObj.accessibility = [
      ...(stepperObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop => {
      stepperObj[prop]?.forEach(element => {
        if (element.changeableKey === "formControl") {
          element.label = "formGroup";
          element.propType = "matStepperProps";
          stepperObj['formControl'] = "stepper" + objId;
        }
        if (element.changeableKey == 'templateRef') {
          element.propType = 'matStepperProps'
        }
        element.variable = { ...defaultVariableData };
      });
    });
    return stepperObj;

  }
  getPanels() {
    return [
      {
        name: 'Mat Stepper',
        propType: 'matStepperProps',
        value: []
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },

    ]
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "table_chart",
        label: "Stepper/ Wizard"
      },
      formField: true,
      type: "stepper",
      id: objId
    }
  }
  getCode(field: any, type?: any, formGroup?: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
      let str = '';
      if (field) {
        str += `<mat-stepper
       class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
       ${this.codeGeneratorUtilsService.addStyle(field, '')}
       ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
       ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
       ${this.codeGeneratorUtilsService.addfxLayout(field)}
       ${this.codeGeneratorUtilsService.addfxLayoutAlign(field)}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', "properties", "color")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'orientation', "properties", "orientation")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selectedIndex', "properties", "selectedIndex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'labelPosition', "properties", "labelPosition")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selected', "properties", "selected")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'headerPosition', "properties", "headerPosition")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', "properties", "disableripple")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'linear', "properties", "linear")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus', "behavior", "autofocus")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', "behavior", "hidden")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', "behavior", "draggable")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contenteditable', "behavior", "contenteditable")}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
       ${this.formCodeGenerator.generateFormGroupStr(field, type)}
       >
       ${field.formControl ? childCodeService.markupGenerator(field, "stepperFormControl") : childCodeService.markupGenerator(field)}
       </mat-stepper>`
      }
      return str.trim();
  }
  getObj(objId) {
    return {
      id: objId,
      name: "stepper",
      type: "stepper",
      fxFlex: "0",
      from: "",
      customId: objId,
      formField: true,
      formControl: "stepper" + objId,
      generateFormControl: true,
      css:{
        stepper:{
          1440:{
            height: "300px",
            width: "300px"
          }
        }
      },
      tagEvent: "MatStepper",
      sideBarToolData: {
        image: "table_chart",
        label: "Stepper/ Wizard"
      },
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatStepper",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatStepper", tagName: "Mat-stepper" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatStepper",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatStepper", tagName: "Mat-stepper" },]
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatStepper",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatStepper", tagName: "Mat-stepper" },]
        },
        {
          name: "stepper",
          type: "button",
          class: "bg-color",
          id: objId,
          color: "primary",
          label: "Add a Step",
          from: "rightSideBar",
          propType: "matStepperProps",
          matStepperNext: false,
          matStepperPrevious: false
        },
        {
          name: "animationDone",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "animationDone",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "animationDone",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'generalEvent'
        },
        {
          name: "selectionChange",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "selectionChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "selectionChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'generalEvent'
        },

      ],
      value: [
        this.stepWidget.getWidgetObj(objId + 2)
      ],
      accessibility: []
    };
  }
  getTags() {
    return {
      matStepper: {
        cssClassName: ".matStepper-",
        type: "container",
        tagName: "",
      }
    }
  }
  getRenderingProps() {
    return [
      "id",
      "type",
      "name",
      "formField",
      "customId",
      "inputType",
      "value",
      "parentId",
      "columnIndex",
      "btnDirective",
      "disableripple",
      "style",
      "class",
      "ngIF",
      "draggable",
      "accesskey",
      "hidden",
      "title",
      "translate",
      "disabled",
      "autofocus",
      "tabindex",
      "dir",
      "lang",
      "forForm",
      "customName",
      "fxLayout",
      "fxLayoutAlign",
      "formGroup",
      "formControlName",
      "color",
      "disableripple",
      "labelPosition",
      "linear",
      "orientation",
      "selected",
      "selectedIndex"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "matStepper-",
    ]
    return classes.map(cls => { return cls + id });
  }
}