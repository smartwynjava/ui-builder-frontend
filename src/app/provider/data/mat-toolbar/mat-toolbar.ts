import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { AttributeService, CommonAttributeName, GlobalAttributeName, PropertiesSubType } from '../attributes.service';
import { IWidget } from '../IWidget';
import { StyleService } from '../styles.service';
import { WidgetTag } from '../tag';
import { widgetBaseClass } from '../widgetBaseClass';
import { ToolbarRowWidget } from './mat-toolbar-row';

@Injectable({ providedIn: 'root' })
export class ToolbarWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    private toolbarRowWidget: ToolbarRowWidget
  ) { }
  getWidgetObj = (objId) => {
    let toolbarObj = { ...this.getObj(objId) };
    let tags = this.getTags();
    let commonAttributes = [
      CommonAttributeName.OPTIONS,
      CommonAttributeName.VALUE,
    ];
    let aTags = { ...tags };
    let globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    let globalAttributesObjectArray =
      this.attributeService.getGlobalAttributes(globalAttributes, objId);
    let commonAttributesObjectArray =
      this.attributeService.getCommonAttributes(commonAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      let element = globalAttributesObjectArray[index];
      if (element.name === "formControl") {
        element.value = "toolBar" + objId;
      }
    }
    toolbarObj.properties = [
      ...toolbarObj.properties,
      ...globalAttributesObjectArray,
      ...commonAttributesObjectArray.filter(
        (attr) =>
          attr.propType !== PropertiesSubType.ACCESSIBILITY
      ),
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    toolbarObj.value = [];
    toolbarObj.value.push(this.toolbarRowWidget.getWidgetObj(objId + 2));
    return toolbarObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Toolbar',
        propType: 'toolbarProp',
        value: [],
      },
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

      Toolbar: {
        cssClassName: ".toolbar-",
        type: "simple",
        tagName: "",
      },
    }
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "view_day",
        label: "Toolbar",
      },
      formField: true,
      type: "toolbar",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any): string {

    return `
          <mat-toolbar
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
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'selectedIndex')}
            ${this.formCodeGenerator.generateFormControlStr(field, type)}
            ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}>
            ${this.createOptGroupOROptionsStr(field, "toolbar")}
          </mat-toolbar>`;
  }
  getRenderingProps = () => {
    return [
      "id",
      "value",
      "type",
      "name",
      "matFormFieldColor",
      "inputType",
      "columnIndex",
      "checked",
      "svgIcon",
      "selectedIndex",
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
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }
  getObj(objId) {
    return {
      id: objId,
      type: "toolbar",
      name: "toolbar",
      class: "",
      icon: "menu",
      inputType: "toolbar",
      matStepperNext: false,
      matGroupName: "font style",
      matStepperPrevious: false,
      label: "",
      insideStep: false,
      dir: null,
      tabindex: null,
      textAlign: null,
      lang: null,
      title: "",
      color: "primary",
      matFormFieldColor: "primary",
      radius: "",
      rowButton: null,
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
      tagStyle: 'Toolbar',
      tagEvent: 'Toolbar',
      tagGlobal: 'Toolbar',
      existingClasses: [],
      customName: "toolbar" + objId,
      sideBarToolData: {
        image: "view_day",
        label: "Toolbar",
      },
      validation: [],
      value: [],
      matFormFieldProperties: [],
      behavior: [],
      properties: [
        {
          name: "matFormFieldColor",
          value: "primary",
          label: "Color",
          type: "select",
          inputType: "text",
          changeableKey: "matFormFieldColor",
          id: objId,
          linkVariable: true,
          from: "rightSideBar",
          options: ["primary", "accent", "warn"],
          propType: "toolbarProp",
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
          name: "toolbar",
          type: "button",
          class: "bg-color",
          id: objId,
          color: "primary",
          label: "Add a Row",
          from: "rightSideBar",
          propType: "toolbarProp",
        }
      ],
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
      html = `<mat-toolbar
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), "Toolbar")}${data.id} ${data.classMatToolbar ? data.classMatToolbar : ""}"
        ${this.codeGeneratorUtilsService.addStyle(data, "Toolbar")}
        *ngFor="let item of ${optionss}"
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "disableripple")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledby')}
        ${this.eventsCodeGeneratorService.generateEventString(data, "", 'Toolbar')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, "", "")}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, "", "toolbar")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "checked")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, "disabled")}
        ${this.codeGeneratorUtilsService.getStrValue(data, "selectedValueKey")} >
        {{${this.codeGeneratorUtilsService.getStrDisplay(data, "optionDisplayKey")}}}
        </mat-toolbar>`;
    }
    return html;
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "toolbar-",
    ]
    return classes.map(cls => { return cls + id });
  }

}
