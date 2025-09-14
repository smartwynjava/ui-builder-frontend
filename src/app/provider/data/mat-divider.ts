import { Injectable } from '@angular/core';
import { PROPERTY_TYPES } from '../materialDataObj';
import { IWidget } from './IWidget';
import { AttributeService, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';
import { StyleService } from './styles.service';
import { CodeGeneratorUtilsService } from '../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../code-generator/events-code-generator.service';
import { ChildCodeGeneratorUtilsService } from '../code-generator/child-code-generator-utils.service';
import { GlobalPropertiesCodeGeneratorService } from '../code-generator/global-properties-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../code-generator/form-control-code-generator.service';
@Injectable({
  providedIn: "root"
})
export class MatDividerWidget implements IWidget {
  constructor(
    private attributeService: AttributeService,
    private styleService: StyleService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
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
      GlobalAttributeName.FORM, GlobalAttributeName.LANG,
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE
    ];
    const commonAttributes = [
    ];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    const dividerObj = {
      ...this.getObj(objId),
      id: objId, // Already in object?
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),

    }
    const tags = this.getTags();
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    dividerObj.properties = [
      ...dividerObj.properties,
      ...globalAttributesObjectArray,
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".divider-", "") as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    dividerObj.accessibility = [
      ...(dividerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop => {
      dividerObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.changeableKey == 'templateRef') {
          element.propType = 'matDividerProp'
        }
      });
    });
    return dividerObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Divider',
        propType: 'matDividerProp',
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
        image: "horizontal_rule",
        label: "divider"
      },
      formField: true,
      type: "divider",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
      const properties = ['inset', 'vertical']
      let propertiesStr = ''

      properties.forEach(p => {
        if (field.hasOwnProperty(p)) {
          propertiesStr += `[${p}]="${field[p]}" `
        }
      });

      return `
      <mat-divider
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, '')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      ${this.codeGeneratorUtilsService.addNgIfTags(field,'')}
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
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill")}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign")}
        ${propertiesStr}

      ></mat-divider>
     `;
  }
  public getObj(objId) {
    return {
      id: objId,
      customId: objId,
      name: "divider",
      type: "divider",
      inset: false,
      vertical: false,
      css:{
        "divider":{
          "1440":{
            width: "200px",
            height: "25px"
          }
        }
      },
      backgroundColor: "lightgrey",
      formField: true,
      validation: [
      ],
      sideBarToolData: {
        image: "horizontal_rule",
        label: "Divider"
      },
      properties: [

        {
          name: "inset",
          type: "checkbox",
          value: false,
          label: "Inset",
          linkVariable: true,
          changeableKey: "inset",
          id: objId,
          from: "rightSideBar",
          propType: "matDividerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "vertical",
          type: "checkbox",
          value: false,
          label: "Vertical",
          linkVariable: true,
          changeableKey: "vertical",
          id: objId,
          from: "rightSideBar",
          propType: "matDividerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Divider",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Divider", tagName: "Mat-divider" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Divider",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [{ tagLabel: "Divider", tagName: "Mat-divider" },]
        },
      ],
      behavior: [
      ],
      accessibility: []
    };
  }
  getTags() {
    return {
      divider: {
        cssClassName: ".divider-",
        type: "simple",
        tagName: "",
      },
    };
  }
  public getRenderingProps() {
    return [
      //general attributes
      "contenteditable",
      "spellcheck",
      "dirname",
      "readonly",
      "disableripple",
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
      "readonly",
      //widget attributes
      "inset",
      "vertical",
      //common in all attributes
      "id",
      "type",
      "name",
      "formField",
      "customId",
      "parentId",
      "columnIndex",
      "style",
      "class",
      "ngIF",
      "customName",
      //accesibility
      "ariaLabel",
      "ariaLabelledby",
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "divider-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
