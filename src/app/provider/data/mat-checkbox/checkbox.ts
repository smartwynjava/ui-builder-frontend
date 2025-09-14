import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { MarkupErrorGeneratorService } from '../../code-generator/markup-error-generator.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { WidgetUtilsService } from '../../widget-utils.service';
import { AttributeService, defaultVariableData, GlobalAttributeName, MatFormFieldAttributeName } from '../attributes.service';
import { IWidget } from '../IWidget';
import { PropertiesService } from '../properties.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
@Injectable({ providedIn: 'root' })
export class checkboxWidget implements IWidget {
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    private markupErrorGeneratorService: MarkupErrorGeneratorService,
    private propService: PropertiesService
  ) { }

  getWidgetObj = (objId: any, name?: any) => {
    let id = objId;
    let checkboxObj: any = { ...this.getCheckboxObj(objId) };
    let tags = this.getTags();
    const globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
    const globalAttributesArray = this.attributeService.getGlobalAttributes(globalAttributes, objId)
    const formAttributesArray = this.attributeService.getFormFieldAttributes(formAttributes, objId)

    checkboxObj.properties = [
      ...checkboxObj.properties,
      // ...(this.styleService. getTagFlexChild(objId, ".checkbox-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      ...formAttributesArray,
      ...globalAttributesArray,
    ];
    checkboxObj.properties.push(this.propService.getFormControlProperty(objId, checkboxObj.type, 'matCheckProp'));
    PROPERTY_TYPES.forEach(prop => {
      checkboxObj[prop]?.forEach(element => {
        if (element.changeableKey === 'templateRef') {
          element.propType = 'matCheckProp';
        }
        if (element.changeableKey === 'displaySpan') {
          element.value = "flex";
        }
      });
    });
    return checkboxObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Checkbox',
        propType: 'matCheckProp',
        value: []
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Behaviour',
        propType: 'behavior',
        value: [],
      },
      {
        name: 'Validations',
        propType: 'validation',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: "accessibility",
        value: [],
      },
    ]
  }
  getTags() {
    return {
      span: {
        cssClassName: ".checkbox-span-",
        type: "simple",
        tagName: "Span",
      },
      matCheckbox: {
        cssClassName: ".checkbox-",
        type: "simple",
        tagName: '',
      },
      error: {
        cssClassName: ".checkbox-error-",
        type: "simple",
        tagName: "Error",
      },
    }
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "check_box",
        label: "Check Box"
      },
      formField: true,
      type: "checkbox",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
    let classStr = `${this.codeGeneratorUtilsService.addStyle(field, 'Error')} class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Error')}${field.id} ${field.classError ? field.classError : ''}"`
    return `
      <span
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Span')}${field.id} ${field.classSpan ? field.classSpan : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Span')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Span')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Span')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Span')}
      >
        <mat-checkbox
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, '')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabled')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'checked')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'indeterminate')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'labelPosition')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
          ${this.formCodeGenerator.generateFormControlStr(field, type)}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "matFormFieldColor", "properties", "color")}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'readonly')}>${field.label ? field.label : ''}
        </mat-checkbox>${this.markupErrorGeneratorService.addErrorMarkup(field, type, formGroup, classStr)}
      </span>`;
  }

  private getCheckboxObj(objId) {
    return {
      name: "checkbox",
      type: "checkbox",
      label: "Checkbox",
      value: null,
      id: objId,
      fontSize: null,
      fontColor: null,
      checkboxColor: "primary",
      formControl: "checkbox" + objId,
      generateFormControl: true,
      bindedFormControl: null,
      display: null,
      cursor: null,
      class: null,
      fontStyle: null,
      textAlign: null,
      fontFamily: null,
      margin: null,
      align: null,
      fxFlexFill: false,
      fxFlex: undefined,
      fxFlexOrder: null,
      fxFlexOffet: null,
      fxFlexAlign: null,
      width: null,
      marginLeft: null,
      marginRight: null,
      marginTop: null,
      marginBottom: null,
      paddingLeft: null,
      paddingRight: null,
      paddingTop: null,
      paddingBottom: null,
      color: null,
      dataValue: null,
      dataAttr: null,
      readonly: false,
      onCheckboxChange: null,
      formField: true,
      customName: "checkbox" + objId,
      customId: objId,
      contenteditable: null,
      disabled: false,
      draggable: null,
      dir: "ltr",
      dirname: "",
      spellcheck: false,
      tabindex: null,
      checked: null,
      required: false,
      disableripple: null,
      indeterminate: null,
      labelPosition: "after",
      ngIF: null,
      tagEvent: "MatCheckbox",
      tagStyle: "Span",
      variable: {
        variableType: "",
        variableData: "",
        apiUrl: "",
        requestType: "",
        variableName: "",
        serviceName: "",
        methodName: "",
        parameter: ""
      },
      matFormFieldProperties: [],
      behavior: [
        {
          name: "contenteditable",
          type: "checkbox",
          label: "Content Editable",
          value: false,
          changeableKey: "contenteditable",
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
            parameter: ""
          }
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
            parameter: ""
          }
        },
        {
          name: "hidden",
          type: "checkbox",
          label: "Hidden",
          value: false,
          changeableKey: "hidden",
          from: "rightSideBar",
          linkVariable: false,
          id: objId,
          propType: "behavior",

        },
        {
          name: "translate",
          type: "checkbox",
          label: "Translate",
          value: false,
          linkVariable: false,
          changeableKey: "translate",
          from: "rightSideBar",
          id: objId,
          propType: "behavior",

        },


      ],
      validation: [
        {
          name: "required",
          type: "checkbox",
          label: "Required",
          value: false,
          changeableKey: "required",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "validation",
          addToValidators: true,
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "requiredMessage",
          value: null,
          label: "Required error Message",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "requiredMessage",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "validation",
          addToValidators: false,
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
      ],
      accessibility: [{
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
        propType: "accessibility",
        variable: {
          variableType: "",
          variableData: "",
          apiUrl: "",
          requestType: "",
          variableName: "",
          serviceName: "",
          methodName: "",
          parameter: ""
        }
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
        propType: "accessibility",
        variable: {
          variableType: "",
          variableData: "",
          apiUrl: "",
          requestType: "",
          variableName: "",
          serviceName: "",
          methodName: "",
          parameter: ""
        }
      }
      ],
      sideBarToolData: {
        image: "check_box",
        label: "Check Box"
      },
      properties: [
        {
          name: "label",
          value: "checkbox",
          label: "label",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "label",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matCheckProp",
        },
        {
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "checked",
          type: "checkbox",
          label: "Checked",
          value: false,
          changeableKey: "checked",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "value",
          type: "checkbox",
          label: "value",
          value: false,
          changeableKey: "value",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "disableripple",
          type: "checkbox",
          label: "Disable Ripple",
          value: false,
          changeableKey: "disableripple",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "indeterminate",
          type: "checkbox",
          label: "Indeterminate",
          value: false,
          changeableKey: "indeterminate",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "label",
          value: "Checkbox",
          label: "Label",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "label",
          id: objId,
          from: "rightSideBar",
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "labelPosition",
          value: "after",
          label: "Label Position",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "labelPosition",
          id: objId,
          from: "rightSideBar",
          options: ["before", "after"],
          propType: "matCheckProp",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "readonly",
          type: "checkbox",
          label: "Read-only",
          value: false,
          changeableKey: "readonly",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "attribute",
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: ""
          }
        },
        {
          name: "onIndeterminateChange",
          value: {
            name: null,
            arguments: {
            }
          },
          label: "indeterminateChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "onIndeterminateChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "checkBoxEvent"
        },
        {
          name: "change",
          value: {
            name: null,
            arguments: {
            }
          },
          label: "Change",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "change",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "checkBoxEvent",
        },

        {
          name: "matFormFieldColor",
          value: "primary",
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matFormFieldColor",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          options: [null, "primary", "accent", "warn"],
          propType: "matCheckProp"
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Span",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatCheckbox", tagName: "Mat-checkbox" },
          { tagLabel: "Span", tagName: "Span" },
          { tagLabel: "Error", tagName: "Mat-error" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatCheckbox",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "MatCheckbox", tagName: "Mat-checkbox" },
            { tagLabel: "Span", tagName: "Span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatCheckbox",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "MatCheckbox", tagName: "Mat-checkbox" },
            { tagLabel: "Span", tagName: "Span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ]
    }
  }
  public getRenderingProps() {
    return [
      //matformFieldAttributes
      "matFormFieldColor",
      "hintLabel",
      "appearance",
      "requireMarker",
      "styleMatHint",
      "floatLabel",
      "classMatHint",
      "styleMatFormField",
      "styleLabel",
      "classLabel",
      "hintMessage",
      "hintMessageAlignment",
      "styleSpanPrefix",
      "styleSpanSuffix",
      "styleIconPrefix",
      "styleIconSuffix",
      "classSpanPrefix",
      "classSpanSuffix",
      "classIconPrefix",
      "classIconSuffix",
      "prefixMessage",
      "suffixMessage",
      "suffixType",
      "prefixType",
      "label",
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
      //widget attributes
      "styleSpan",
      "classSpan",
      "checked",
      "indeterminate",
      "labelPosition",
      "checkboxColor",
      "label",
      "placeholder",
      "value",
      "formControl",
      "onIndeterminateChange",
      "change",
      //validation
      "styleError",
      "classError",
      "required",
      "requiredMesssage",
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
      "role",
      "ariaLabel",
      "ariaLabelledby",
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "checkbox-",
      "checkbox-span-",
      "checkbox-error-"
    ]
    return classes.map(cls => { return cls + id });
  }
}