import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { widgetBaseClass } from "../widgetBaseClass";
import { AttributeService, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, accordionName, defaultVariableData } from "../attributes.service";
import { StyleService } from "../styles.service";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { WidgetUtilsService } from "../../widget-utils.service";
import { PropertiesService } from "../properties.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";
@Injectable({ providedIn: "root" })
export class AccordionWidget implements IWidget {
  constructor(
    private attributeService: AttributeService,
    private styleService: StyleService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const attributes = [
      accordionName.DISPLAY_MODE, accordionName.HIDE_TOGGLE,
      accordionName.MULTI, accordionName.TOGGLE_POSITION
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[accordionName.DISPLAY_MODE] = "default";
    defaultValues[accordionName.HIDE_TOGGLE] = false;
    defaultValues[accordionName.TOGGLE_POSITION] = "after";

    const accordionObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(attributes, defaultValues),
      id: objId
    };
    const tags = this.getTags()
    const attributesObjectArray = this.attributeService.getAccordionAttributes(attributes, objId);
    accordionObj.properties = [
      ...accordionObj.properties,
      ...formAttributesObjectArray,
      ...attributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      // ...(this.styleService.getFlexLayoutStylesSimple(objId, ".accordion-", "") as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    accordionObj.behavior = [
      ...(accordionObj.behavior || []),
    ];
    accordionObj.accessibility = [
      ...(accordionObj.accessibility || []),
    ];
    PROPERTY_TYPES.forEach(prop => {
      accordionObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.name == 'templateRef') {
          element.propType = 'matAccordionProps'
        }
      });
    });
    return accordionObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Accordion',
        propType: 'matAccordionProps',
        value: [],
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
    ]
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "check_box_outline_blank",
        label: "Accordion"
      },
      formField: true,
      type: "accordion",
      id: objId,
    }
  }
  getCode(field: any, type?: any, formGroup?: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field) {
      str += `<mat-accordion
       class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
       ${this.codeGeneratorUtilsService.addStyle(field, '')}
       ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
       ${this.codeGeneratorUtilsService.addNgIf(field)}
       ${this.codeGeneratorUtilsService.addIdAttr(field)}
       ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'title', 'properties', 'title')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'spellcheck', 'properties', 'spellcheck')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tabindex', 'properties', 'tabindex')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dir', 'properties', 'dir')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dirname', 'properties', 'dirname')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'form', 'properties', 'form')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'lang', 'properties', 'lang')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'accessKey', 'properties', 'accessKey')}
       ${this.codeGeneratorUtilsService.addDataAttr(field)}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'displayMode', "properties", "displayMode")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hideToggle', "properties", "hideToggle")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'multi', "properties", "multi")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'togglePosition', "properties", "togglePosition")}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus', "behavior", "autofocus")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', "behavior", "hidden")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', "behavior", "draggable")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contenteditable', "behavior", "contenteditable")}
       >
       ${childCodeService.markupGenerator(field)}
       </mat-accordion>`

    }
    return str.trim();
  }
  public getObj(objId) {
    return {
      id: objId,
      name: "accordion",
      type: "accordion",
      from: "",
      formField: true,
      paddingTop: "20px",
      paddingBottom: "20px",
      sideBarToolData: {
        image: "check_box_outline_blank",
        label: "Accordion"
      },
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Accordion",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "styleChangerProp",
          options: [{ tagLabel: "Accordion", tagName: "Mat-accordion" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Accordion",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [{ tagLabel: "Accordion", tagName: "Mat-accordion" },]
        },
      ],
      value: [],
      accessibility: []

    };
  }
  public getTags() {
    return {
      accordion: {
        cssClassName: ".accordion-",
        type: "container",
        tagName: "",
      },
    }
  }
  public getRenderingProps() {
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
      "displayMode",
      "hideToggle",
      "multi",
      "togglePosition",
      "hideToggle"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "accordion-"
    ]
    return classes.map(cls => { return cls + id });
  }

}