import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { Injectable } from '@angular/core';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { AttributeService, CommonAttributeName, defaultVariableData, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType } from '../attributes.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { WidgetTag } from "../tag";
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';

@Injectable({ providedIn: 'root' })
export class ToolbarRowWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
  ) {
  }
  getWidgetObj = (objId) => {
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
    const toolbarRowAttr = [
    ]
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    var toolbarObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),

      id: objId
    };

    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customName") {
        element.value = "toolbarRow" + objId;
      }
    }
    let tags = this.getTags();
    let nTags = { ...tags };
    toolbarObj.properties = [
      ...toolbarObj.properties,
      ...(this.attributeService.getGlobalTags(objId, nTags) as []),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    toolbarObj.behavior = [
      ...(toolbarObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    toolbarObj.accessibility = [
      ...(toolbarObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop => {
      toolbarObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    return toolbarObj;
  }
  getPanels() {
    return [
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'ariaFrom',
        value: [],
      },
    ]
  }
  getTags(): WidgetTag {
    return {
      matToolbarRow: {
        cssClassName: ".toolbarRow-",
        type: "simple",
        tagName: "",
      },
    }
  }
  getCode(field: any, type: any, formGroup: any): string {

    return `
          <mat-toolbar-row
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'value', 'properties', 'value')}
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
            ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
            ${this.codeGeneratorUtilsService.addStyle(field, '')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'name')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matFormFieldColor')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'defaultColor')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
            ${this.formCodeGenerator.generateFormControlStr(field, type)}
            ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}>
            ${this.createOptGroupOROptionsStr(field, "toolbarRow")}
          </mat-toolbar-row>`;
  }
  getRenderingProps = () => {
    return [
      "id",
      "type",
      "name",
      "matFormFieldColor",
      "inputType",
      "columnIndex",
      "checked",
      "svgIcon",
      "matToolbarRowContent",
      "editable",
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
      "styleToolbar",
      "styleOptions",
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  getObj(objId) {
    return {
      id: objId,
      type: "toolbarRow",
      name: "toolbarRow",
      class: "",
      inputType: "toolbarRow",
      matGroupName: "font style",
      label: "",
      dir: null,
      tabindex: null,
      textAlign: null,
      lang: null,
      title: "Title",
      color: "primary",
      matFormFieldColor: "primary",
      radius: "",
      fontSize: null,
      fontStyle: null,
      dataValue: null,
      dataAttr: null,
      minHeight: null,
      matAutocomplete: null,
      accesskey: null,
      maxHeight: null,
      minWidth: null,
      maxWidth: null,
      cssString: null,
      contenteditable: null,
      dirname: null,
      forForm: null,
      fontColor: null,
      width: null,
      borderRadius: null,
      onInputChange: null,
      onInput: null,
      onFocus: null,
      onCopy: null,
      onCut: null,
      onPaste: null,
      radiusTopLeft: "",
      radiusTopRight: "",
      radiusBottomLeft: "",
      radiusBottomRight: "",
      borderStyle: "",
      borderTop: "",
      borderTopStyle: "",
      borderTopColor: "",
      borderTopWidth: "",
      checked: false,
      disableripple: false,
      buttonDisable: false,
      optionDisable: false,
      borderBottom: "",
      borderBottomStyle: "",
      borderBottomColor: "",
      borderBottomWidth: "",
      borderLeft: "",
      borderLeftStyle: "",
      borderLeftColor: "",
      borderLeftWidth: "",
      borderRight: "",
      borderRightStyle: "",
      borderRightColor: "",
      appearance: "standard",
      options: [],
      borderRightWidth: "",
      data: null,
      fxFlexOffset: null,
      blur: null,
      check: null,
      event: "",
      fxFlexAlign: "auto",
      fxFlexOrder: null,
      fxFlex: undefined,
      formField: true,
      disabled: false,
      autofocus: false,
      formaction: null,
      formenctype: null,
      formmethod: null,
      formtarget: null,
      hidden: null,
      customId: objId,
      focus: null,
      vertical: false,
      tagStyle: 'ToolbarRow',
      tagEvent: 'ToolbarRow',
      tagGlobal: 'ToolbarRow',
      customName: "toolbarRow" + objId,
      existingClasses: [],
      sideBarToolData: {
        image: "view_day",
        label: "ToolbarRow",
      },
      validation: [],
      value: [],
      matFormFieldProperties: [],
      behavior: [],
      properties: [],
      accessibility: [
        {
          name: "ariaLabel",
          value: null,
          label: "Aria Label",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ariaLabel",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "ariaFrom",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: "",
          },
        },
        {
          name: "ariaLabelledby",
          value: null,
          label: "Aria Labelledby",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ariaLabelledby",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "ariaFrom",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: "",
          },
        },
      ],
    };
  }
  createOptGroupOROptionsStr(data, type) {
    let html = "";
    if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
      let optionss = data.properties.find(
        (prop) => prop.changeableKey === "options"
      ).variable.variableData.variableName;
      html = `<mat-toolbar-row
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), "ToolbarRow")}${data.id} ${data.classMatToolbarRow ? data.classMatToolbarRow : ""}"
        ${this.codeGeneratorUtilsService.addStyle(data, "ToolbarRow")}
        *ngFor="let item of ${optionss}"
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "disableripple")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledby')}
        ${this.eventsCodeGeneratorService.generateEventString(data, "", 'Toolbar')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, "", "")}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, "", "toolbarRow")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "checked")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "disabled")}
        ${this.codeGeneratorUtilsService.getStrValue(data, "selectedValueKey")}>
        {{${this.codeGeneratorUtilsService.getStrDisplay(data, "optionDisplayKey")}}}
        </mat-toolbar-row>`;
    }
    return html;
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "toolbarRow-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
