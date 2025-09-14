
import { Injectable } from '@angular/core';
import { IWidget } from '../IWidget';
import { AttributeService, CommonAttributeName, GlobalAttributeName, PropertiesSubType, defaultVariableData } from '../attributes.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { StyleService } from '../styles.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';

@Injectable({ providedIn: 'root' })
export class MatProgressSpinnerWidget implements IWidget {

  constructor(
    private attributeService: AttributeService,
    private styleService: StyleService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
  ) { }

  getWidgetObj = (objId: any, name?: any) => {
    const commonAttributes = [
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
      GlobalAttributeName.FORM, GlobalAttributeName.LANG,
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE
    ];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;

    const spinnerObj = {
      ...this.getProgressSpinnerObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
    }
    const tags = this.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    spinnerObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...spinnerObj.properties,
      // ...(this.styleService.getStyles(objId, ".progress-spinner-", ".mat-progress-spinner") || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".progressSpinner-", "") as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    spinnerObj.accessibility = [
      ...(spinnerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];

    PROPERTY_TYPES.forEach(prop => {
      spinnerObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.propType == "attribute") {
          element.propType = "generalProp";
        }
      });
    });
    return spinnerObj;
  }

  getPanels() {
    return [
      {
        name: 'Mat Spinner',
        propType: 'matSpinnerProp',
        value: []
      },
      {
        name: 'General',
        propType: 'generalProp',
        value: []
      },
      {
        name: 'Accessibility',
        propType: "accessibility",
        value: [],
      },

    ]
  }

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "donut_large",
        label: "Progress Spinner"
      },
      formField: true,
      type: "spinner",
      id: objId
    }
  }

  getCode(field: any, type?: any, formGroup?: any) {
    return `
      <mat-progress-spinner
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
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'mode')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'diameter')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'strokeWidth')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${field.mode === 'determinate' ? this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'value') : ''}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
      ></mat-progress-spinner>
     `;
  }

  public getProgressSpinnerObj(objId) {
    return {
      id: objId,
      customId: objId,
      name: "spinner",
      type: "spinner",
      mode: "indeterminate",
      matFormFieldColor: "primary",
      strokeWidth: '',
      diameter: '100',
      formField: true,
      validation: [
      ],
      sideBarToolData: {
        image: "donut_large",
        label: "Progress Spinner"
      },
      properties: [

        {
          name: "mode",
          value: 'indeterminate',
          label: "Mode",
          type: "select",
          linkVariable: true,
          changeableKey: "mode",
          options: ["indeterminate", "determinate"],
          id: objId,
          from: "rightSideBar",
          propType: "matSpinnerProp",
          variable: { ...defaultVariableData }
        },
        {
          // check if this inputValue means something
          // it is used in matinput and in code as well
          name: "value",
          value: undefined,
          label: "Value",
          type: "input",
          inputType: "number",
          linkVariable: true,
          changeableKey: "value",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matSpinnerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "diameter",
          value: '100',
          label: "diameter",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "diameter",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matSpinnerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "strokeWidth",
          value: '',
          label: "Stroke Width",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "strokeWidth",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matSpinnerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "matFormFieldColor",
          value: "primary",
          label: "Mat Spinner Color",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matFormFieldColor",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matSpinnerProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "templateRef",
          value: null,
          label: "Template Ref",
          type: "input",
          inputType: "text",
          changeableKey: "templateRef",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matSpinnerProp",
          linkVariable: false,
        },
        // {
        //   name: "customId",
        //   value: objId,
        //   label: "Id",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "customId",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute"
        // },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "ProgressSpinner",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "ProgressSpinner", tagName: "Mat-spinner" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "ProgressSpinner",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [{ tagLabel: "ProgressSpinner", tagName: "mat-spinner" },]
        },
      ],
      behavior: [],
      accessibility: []
    };
  }

  public getTags() {
    return {
      progressSpinner: {
        cssClassName: ".progressSpinner-",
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
      "mode",
      "diameter",
      "strokeWidth",
      "formControl",
      "value",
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

  public getClasses(id: string): string[] {
    let classes: string[] = [
      "progressSpinner-",

    ]
    return classes.map(cls => { return cls + id });
  }
}
