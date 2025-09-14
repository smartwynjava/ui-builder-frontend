import { Injectable, Injector } from '@angular/core';
import { AngularMaterialData } from '../../angularMaterialData';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { WidgetUtilsService } from '../../widget-utils.service';
import { AttributeService, defaultVariableData, GlobalAttributeName, } from '../attributes.service';
import { IWidget } from '../IWidget';
import { PropertiesService } from '../properties.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { MatIconsWidget } from '../mat-icon';

@Injectable({ providedIn: 'root' })
export class ButtonWidget implements IWidget {
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    private widgetUtilsService: WidgetUtilsService,
    private propService: PropertiesService,
    private iconWidget: MatIconsWidget,
  ) { }

  getButtonObjNested(objId) {
    let buttonObj = { ...this.getButtonObj(objId) };
    let tags = this.getTags();
    buttonObj.properties = [
      ...buttonObj.properties,
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      // ...(this.styleService.getFlexLayoutStyles(objId, ".button-", "") as []),
      ...(this.styleService.getTagFlexChild(objId, ".button-", "", tags) as []),
    ];
    delete buttonObj['tagFlex'];
    let index = buttonObj.properties.findIndex(prop => prop.changeableKey === "tagFlex");
    buttonObj.properties.splice(index, 1);
    return buttonObj;
  }
  getWidgetObj = (objId) => {
    let buttonObj = { ...this.getButtonObj(objId) };
    const tags = this.getTags();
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
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    let postIconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let postIconProps = JSON.parse(JSON.stringify(postIconObj.properties));
    let postIconAccess = JSON.parse(JSON.stringify(postIconObj.accessibility));
    let postIconBehavior = JSON.parse(JSON.stringify(postIconObj.behavior));
    
    buttonObj.properties = [
      ...buttonObj.properties,
      ...this.propService.getNestedWidgetProps(iconProps, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(iconBehavior, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(postIconProps, objId, 'PostIconButton'),
      ...this.propService.getNestedWidgetProps(postIconBehavior, objId, 'PostIconButton'),
      ...this.propService.getNestedWidgetProps(postIconAccess, objId, 'PostIconButton'),
      ...globalAttributesObjectArray,
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.attributeService.getBadgeProps(objId, tags) as []),
      ...(this.attributeService.getTooltipProps(objId, tags) as []),
      ...(this.attributeService.getMenuProps(objId, tags) as []),
      ...(this.styleService.getTagFlexChild(objId, ".button-", "", aTags) as []),
    ];
    buttonObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconButton" || prop.changeableKey === "iconTypePostIconButton") {
        buttonObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconButton" || prop.changeableKey == "postIconPostIconButton") {
        prop.value = ''
      }

    });
    return buttonObj;
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "smart_button",
        label: "Button",
      },
      formField: true,
      type: "button",
      id: objId
    }
  }
  private getButtonObj(objId) {
    return {
      id: objId,
      type: "button",
      name: "button",
      inputType: "button",
      matStepperNext: false,
      matStepperPrevious: false,
      label: "Save",
      insideStep: false,
      matFormFieldColor: null,
      event: "",
      dir: null,
      tabindex: null,
      textAlign: null,
      lang: null,
      title: null,
      radius: '',
      radiusTopLeft: '',
      radiusTopRight: '',
      radiusBottomLeft: '',
      radiusBottomRight: '',
      border: '',
      borderStyle: '',
      borderColor: '',
      borderWidth: '',
      borderTop: '',
      borderTopStyle: '',
      borderTopColor: '',
      borderTopWidth: '',
      borderBottom: '',
      borderBottomStyle: '',
      borderBottomColor: '',
      borderBottomWidth: '',
      borderLeft: '',
      borderLeftStyle: '',
      borderLeftColor: '',
      borderLeftWidth: '',
      borderRight: '',
      borderRightStyle: '',
      borderRightColor: '',
      borderRightWidth: '',
      data: null,
      fxFlexOffset: null,
      fxFlexAlign: "auto",
      fxFlexOrder: null,
      fxFlex: undefined,
      formField: true,
      disableripple: false,
      disabled: false,
      autofocus: false,
      forForm: null,
      formaction: null,
      formenctype: null,
      formmethod: null,
      formtarget: null,
      hidden: null,
      draggable: false,
      customName: "button" + objId,
      icon: null,
      customId: objId,
      btnDirective: "mat-raised-button",
      tagStyle: 'Button',
      tagEvent: 'Button',
      matBadgeSize: 'medium',
      matBadge: null,
      matBadgeColor: 'primary',
      matBadgePosition: "after",
      matBadgeOverlap: false,
      matbadgehidden: false,
      matBadgeDisabled: false,
      matBadgeDescription: null,
      matTooltipDisabled: false,
      matTooltipHideDelay: 100,
      matTooltip: '',
      matMenu: '',
      matTooltipPosition: 'below',
      matTooltipPositionAtOrigin: false,
      matTooltipShowDelay: 100,
      matTooltipClass: '',
      matTooltipTouchGestures: 'auto',
      sideBarToolData: {
        image: "smart_button",
        label: "Button",
      },
      validation: [],
      matFormFieldProperties: [],
      behavior: [
        {
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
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
          name: "draggable",
          type: "checkbox",
          label: "Draggable",
          value: false,
          changeableKey: "draggable",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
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
          name: "autofocus",
          type: "checkbox",
          label: "Autofocus",
          value: false,
          changeableKey: "autofocus",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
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
          name: "hidden",
          type: "checkbox",
          label: "Hidden",
          value: false,
          changeableKey: "hidden",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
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
      properties: [
        // {
        //   name: "ngIF",
        //   value: null,
        //   label: "*ngIf",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: true,
        //   changeableKey: "ngIF",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: true,
        //   propType: "attribute",
        //   variable: { ...defaultVariableData },
        // },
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
        //   propType: "attribute",
        // },
        // {
        //   name: "customName",
        //   value: "button" + objId,
        //   label: "Name",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "customName",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        // },
        {
          name: "label",
          value: "Save",
          label: "Label",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "label",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matButtonProp",
        },
        {
          name: "btnDirective",
          value: "mat-raised-button",
          label: "directive",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "btnDirective",
          id: objId,
          from: "rightSideBar",
          options: [
            "mat-button",
            "mat-raised-button",
            "mat-flat-button",
            "mat-stroked-button",
            "mat-icon-button",
            "mat-fab",
            "mat-mini-fab",
          ],
          propType: "matButtonProp",
        },
        {
          name: "matStepperNext",
          value: false,
          label: "matStepperNext",
          type: "checkbox",
          special1: true,
          inputType: "text",
          insideStep: false,
          linkVariable: false,
          changeableKey: "matStepperNext",
          id: objId,
          from: "rightSideBar",
          propType: "matButtonProp",
        },
        {
          name: "matStepperPrevious",
          value: false,
          label: "matStepperPrevious",
          type: "checkbox",
          special2: true,
          insideStep: false,
          inputType: "text",
          linkVariable: false,
          changeableKey: "matStepperPrevious",
          id: objId,
          from: "rightSideBar",
          propType: "matButtonProp",
        },
        {
          name: "matDialogClose",
          value: false,
          label: "mat-dialog-close",
          type: "checkbox",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matDialogClose",
          id: objId,
          from: "rightSideBar",
          ngIF: false,
          propType: "matButtonProp",
        },
        {
          name: "formaction",
          value: null,
          label: "Form Action",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "formaction",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "attribute",
        },

        // {
        //   name: "dir",
        //   value: "ltr",
        //   label: "Direction",
        //   type: "select",
        //   inputType: "text",
        //   linkVariable: true,
        //   changeableKey: "dir",
        //   id: objId,
        //   from: "rightSideBar",
        //   options: ["ltr", "rtl", "auto"],
        //   propType: "attribute",
        // },
        // {
        //   name: "title",
        //   value: null,
        //   label: "Title",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "title",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        // },

        {
          name: "inputType",
          value: "button",
          label: "Type",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "inputType",
          id: objId,
          from: "rightSideBar",
          options: ["button", "submit", "reset"],
          propType: "attribute",
        },

        {
          name: "formmethod",
          value: null,
          label: "Form Method",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "formmethod",
          id: objId,
          from: "rightSideBar",
          options: ["get", "post"],
          propType: "attribute",
        },
        {
          name: "formtarget",
          value: null,
          label: "Formtarget",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "formtarget",
          id: objId,
          from: "rightSideBar",
          options: ["_blank", "_self", "_parent", "_top", "framename"],
          propType: "attribute",
        },
        // {
        //   name: "tabindex",
        //   value: null,
        //   label: "Tabindex",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "tabindex",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        // },
        // {
        //   name: "lang",
        //   value: null,
        //   label: "Lang",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "lang",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        // },
        // {
        //   name: "accesskey",
        //   value: "",
        //   label: "Access key",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "accesskey",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        //   // propSubType: PropertiesSubType.BAHAVIOR
        // },
        // {
        //   name: "forForm",
        //   value: null,
        //   label: "Form",
        //   type: "input",
        //   inputType: "text",
        //   linkVariable: false,
        //   changeableKey: "forForm",
        //   id: objId,
        //   from: "rightSideBar",
        //   readonly: false,
        //   propType: "attribute",
        // },
        {
          name: "formenctype",
          value: null,
          label: "Formenctype",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "formenctype",
          id: objId,
          from: "rightSideBar",
          options: [
            "application/x-www-form-urlencoded",
            "multipart/form-data",
            "text/plain",
          ],
          propType: "attribute",
        },
        {
          name: "disableripple",
          type: "checkbox",
          label: "Disable Ripple",
          value: false,
          changeableKey: "disableripple",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "matButtonProp",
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
          propType: "attribute",
          linkVariable: false,
        },


        // styles button start

        {
          name: "matFormFieldColor",
          value: null,
          label: "Background",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matFormFieldColor",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matButtonProp",
          cssClass: ".button-" + objId,
        },
        {
          id: objId,
          name: 'icon',
          label: 'Mat-Icon',
          changeableKey: 'iconButton',
          value: null,
          propType: 'matButtonProp',
          linkVariable: true,
          tag: "IconButton",
          type: 'input',
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        {
          id: objId,
          name: 'postIcon',
          label: 'Mat-Right-Icon',
          changeableKey: 'postIconButton',
          value: null,
          propType: 'matButtonProp',
          linkVariable: true,
          type: 'input',
          tag: "PostIconButton",
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Button",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Button", tagName: "Button" },
            { tagLabel: "IconButton", tagName: "Mat-icon" },
            { tagLabel: "PostIconButton", tagName: "Mat-right-icon" },]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Button",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Button", tagName: "Button" },
            { tagLabel: "IconButton", tagName: "Mat-icon" },
            { tagLabel: "PostIconButton", tagName: "Mat-right-icon" }
          ],
        },
        // {
        //   name: "tagGlobal",
        //   type: "select",
        //   label: "Global props for tag",
        //   value: "Button",
        //   changeableKey: "tagGlobal",
        //   linkVariable: false,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "globalChangerProp",
        //   selectedValueKey: 'item.tagLabel',
        //   optionDisplayKey:'item.tagName',
        //   options: [
        //     { tagLabel: "Button", tagName: "Button" },
        //     { tagLabel: "BtnIcon", tagName: "Mat-icon" },
        //   ],
        // },
        // {
        //   name: "tagFlex",
        //   type: "select",
        //   label: "Child Flex for tag",
        //   value: "Button",
        //   changeableKey: "tagFlex",
        //   linkVariable: false,
        //   from: "rightSideBar",
        //   id: objId,
        //   propType: "flexChangerProp",
        //   selectedValueKey: 'item.tagLabel',
        //   optionDisplayKey:'item.tagName',
        //   options: [
        //     { tagLabel: "Button", tagName: "Button" },
        //     { tagLabel: "BtnIcon", tagName: "Mat-icon" },
        //   ],
        // },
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
          propType: "accessBtn",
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
          propType: "accessBtn",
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
  getTags() {
    return {
      button: {
        cssClassName: ".button-",
        type: "simple",
        tagName: "",
      },
      iconButton: {
        cssClassName: ".button-btnIcon-",
        type: "simple",
        tagName: "IconButton",
      },
      postIconButton: {
        cssClassName: ".button-btnRightIcon-",
        type: "simple",
        tagName: "PostIconButton",
      },
    }
  }
  getPanels() {
    return [
      {
        name: 'Mat Button',
        propType: 'matButtonProp',
        value: [],
        tag: 'IconButton',
        // advanced: true,
        hidden: false,
      },
      {
        name: 'Mat Badge',
        propType: 'matBadgeProp',
        value: [],
        tag: 'Badge',
        hidden: false,
      },
      {
        name: 'Mat Tooltip',
        propType: 'matTooltipProp',
        value: [],
        tag: 'Tooltip',
        hidden: false,
      },
      {
        name: 'Mat Menu',
        propType: 'matMenuProp',
        value: [],
        tag: 'Menu',
        hidden: false,
      },
      {
        name: 'Others',
        propType: 'attribute',
        value: [],
        hidden: false,
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
        hidden: false,
      },
      {
        name: 'Behavior',
        propType: 'behavior',
        value: [],
        hidden: false,
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
        hidden: false,
      },
    ]
  }
  //returns changeableKeys of props that we need to render a working button thru apploadcomponent
  getRenderingProps() {
    return [
      "id",
      "type",
      "name",
      "formField",
      "customId",
      "inputType",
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
      "matStepperNext",
      "matStepperPrevious",
      "formaction",
      "formenctype",
      "formmethod",
      "formnovalidate",
      "formtarget",
      "customName",
      "matFormFieldColor",
      "fxLayout",
      "fxLayoutAlign",
      "ariaLabel",
      "ariaLabelledby",
      "styleBtnIcon",
      "classBtnIcon",
      "icon",
      "label",
      "insideStep",
      "icon",
      "iconButton",
      "postIcon",
      "postIconButton",
      "iconPostIconButton",
      "matBadgeSize",
      "matBadge",
      "matBadgeColor",
      "matBadgePosition",
      "matBadgeOverlap",
      "matbadgehidden",
      "matBadgeDisabled",
      "matBadgeDescription",
      "matTooltipDisabled",
      "matMenu",
      "matTooltipHideDelay",
      "matTooltip",
      "matTooltipPosition",
      "matTooltipPositionAtOrigin",
      "matTooltipShowDelay",
      "matTooltipClass",
      "matTooltipTouchGestures",
    ]
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconButton'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'PostIconButton'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  public getStyleSection() {
    return [].concat(this.styleService.getCommonStyleSections());
  }
  getCode(field, type, formGroup): string {
    return `
    <button
    type="${field.inputType}"
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
        ${this.codeGeneratorUtilsService.addButtondirective(field)}
        ${this.codeGeneratorUtilsService.addStepperDirectives(field)}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matDialogClose', 'properties', 'mat-dialog-close')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabled')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaDisabled')}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
        ${this.codeGeneratorUtilsService.addFormAttr(field)}
        ${this.codeGeneratorUtilsService.addFormActionAttr(field)}
        ${this.codeGeneratorUtilsService.addFormenctypeAttr(field)}
        ${this.codeGeneratorUtilsService.addFormmethodAttr(field)}
        ${this.codeGeneratorUtilsService.addFormnovalidate(field)}
        ${this.codeGeneratorUtilsService.addFormTargetAttr(field)}
        ${this.formCodeGenerator.generateFormControlStr(field, type)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.addMatBadgeAttr(field)}
        ${this.codeGeneratorUtilsService.addTooltipAttr(field)}
        ${this.codeGeneratorUtilsService.addMenuAttr(field)}
        >
        ${this.addIconButton(field)}
        ${this.codeGeneratorUtilsService.addLabelButton(field)}
        ${this.addRightIconButton(field)}
    </button>`;
  }
  addIconButton(field: any) {
    let str = '';
    if (field.iconIconButton || field.svgIconIconButton || field.fontSetIconButton || field.fontIconIconButton) {
      str += `${this.getIconCodeNested(field, '', '', 'IconButton', [], 'IconButton', 'button')}`
    }
    return str.trim();
  }
  addRightIconButton(field: any) {
    let str = '';
    if (field.postIconButton || field.svgIconPostIconButton || field.fontSetPostIconButton || field.fontIconPostIconButton) {
      str += `${this.getIconCodeNested(field, '', '', 'PostIconButton', [], 'PostIconButton', 'button')}`
    }
    return str.trim();
  }
  getIconCodeNested(field, type, formGroup, tag, extraDirectives, otherTag, widget) {
    let str = "";
    if (field && field['iconType' + tag] === 'fontLigature') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      >
      ${this.codeGeneratorUtilsService.addBindedLabels(field, "icon" + tag, "properties")}
      </mat-icon>`
    }
    else if (field && field['iconType' + tag] === 'fontGlyph') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontIcon" + tag, "properties", "fontIcon")}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      ></mat-icon>`
    }
    else if (field && field['iconType' + tag] === 'svgIcon') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "svgIcon" + tag, "properties", "svgIcon")}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      ></mat-icon>`
    }
    return str;
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "button-",
      "button-btnIcon-",
      "button-btnRightIcon-"
    ]
    return classes.map(cls => { return cls + id });
  }
}
