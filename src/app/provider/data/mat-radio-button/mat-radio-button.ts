import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { RadioButtonServiceService } from '../../code-generator/radio-button-service.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { AttributeService, defaultVariableData, GlobalAttributeName, PropertiesSubType, ValidatorName } from '../attributes.service';
import { IWidget } from '../IWidget';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { PropertiesService } from '../properties.service';

@Injectable({ providedIn: 'root' })
export class MatRadioBtnWidget implements IWidget {
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    private radioButtonService: RadioButtonServiceService,
    private propService: PropertiesService,
  ) {

  }
  getWidgetObj = (objId: any) => {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
    ]
    const defaultValues = [];
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    const radioBtnObj: any = {
      ...this.getMatRadioBtnObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = this.getTags();
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    let flexProps = [...this.styleService.getContainerProps(objId, ".radioButton-", "", "container")];
    radioBtnObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...radioBtnObj.properties,
      ...commonAttributesObjectArray,
      ...(flexProps || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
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
    radioBtnObj.properties.push(this.propService.getFormControlProperty(objId, radioBtnObj.type, 'matRadioGroupProp'));

    PROPERTY_TYPES.forEach(prop => {
      radioBtnObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.changeableKey === 'fxLayoutDir') {
          radioBtnObj['fxLayoutDir'] = "row"
        }
        else if (element.changeableKey === 'wrapping') {
          radioBtnObj['wrapping'] = "wrap"
          element.value = "wrap";
        }

      });
    });
    return radioBtnObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Radio Group',
        propType: 'matRadioGroupProp',
        value: []
      },
      {
        name: 'Mat Radio Button',
        propType: 'matRadioButtonProp',
        value: []
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Validations',
        propType: 'validation',
        value: [],
      },
      {
        name: 'Behavior',
        propType: 'behavior',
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
      radioGroup: {
        cssClassName: ".radiobutton-group-",
        type: "simple",
        tagName: "RadioGroup",
      },
      radioButton: {
        cssClassName: ".radiobutton-",
        type: "simple",
        tagName: "",
      },
    }
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "radio_button_checked",
        label: "Radio Button",
      },
      formField: true,
      type: "radioButton",
      id: objId
    }
  }

  public getMatRadioBtnObj(objId) {
    return {
      id: objId,
      name: "radioButton",
      label: "radioButton",
      type: "radioButton",
      labelPosition: "after",
      class: "",
      options: [],
      width: null,
      color: null,
      fontSize: null,
      onChange: null,
      formField: true,
      customName: "radioButton" + objId,
      customIdRadioGroup: objId,
      customId: objId,
      viewValue: null,
      backgroundcolor: null,
      matFormFieldColor: "primary",
      // disableOptionCentering: false,
      disableripple: false,
      tagStyle: "RadioGroup",
      tagEvent: "RadioButton",
      tagAccess: "RadioButton",
      formControl: "radioButton" + objId,
      generateFormControl: true,
      bindedFormControl: null,
      validation: [],
      sideBarToolData: {
        image: "radio_button_checked",
        label: "Radio Button",
      },
      properties: [
        {
          name: "options",
          value: "",
          label: "Options",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "options",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          list: 'list',
          formArray: false,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "optionDisplayKey",
          value: null,
          label: "Option Display Value",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optionDisplayKey",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "selectedValueKey",
          value: null,
          label: "Selected Value Key",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "selectedValueKey",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "checked",
          value: false,
          label: "Checked",
          type: "checkbox",
          linkVariable: true,
          changeableKey: "checked",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "matFormFieldColor",
          value: "primary",
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matFormFieldColor",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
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
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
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
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "requiredButton",
          type: "checkbox",
          label: "required",
          value: false,
          changeableKey: "requiredButton",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "disableripple",
          type: "checkbox",
          label: "Disable ripple",
          value: false,
          changeableKey: "disableripple",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matRadioButtonProp",
          variable: { ...defaultVariableData },
        },
        //button props end
        //group props start
        {
          name: "disabledGroup",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabledGroup",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matRadioGroupProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "matFormFieldColorGroup",
          value: "primary",
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matFormFieldColorGroup",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matRadioGroupProp",
          variable: { ...defaultVariableData },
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
          propType: "matRadioGroupProp",
          linkVariable: false,
        },
        {
          name: "labelPositionGroup",
          value: "after",
          label: "Label Position",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "labelPositionGroup",
          id: objId,
          from: "rightSideBar",
          options: ["before", "after"],
          propType: "matRadioGroupProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "disablerippleGroup",
          type: "checkbox",
          label: "Disable ripple",
          value: false,
          changeableKey: "disablerippleGroup",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matRadioGroupProp",
          variable: { ...defaultVariableData },
        },
        //group props ends
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "RadioGroup",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "RadioGroup", tagName: "mat-radio-group" }, { tagLabel: "RadioButton", tagName: "Mat-radio-button" },]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "RadioButton",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [
            { tagLabel: "RadioButton", tagName: "Mat-radio-button" },
            { tagLabel: "RadioGroup", tagName: "Mat-radio-group" }
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "RadioButton",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "globalChangerProp",
          options: [
            { tagLabel: "RadioButton", tagName: "Mat-radio-button" },
            { tagLabel: "RadioGroup", tagName: "Mat-radio-group" }
          ],
        },
        {
          name: "tagAccess",
          type: "select",
          label: "Accessibility props for tag",
          value: "RadioButton",
          changeableKey: "tagAccess",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "accessChangerProp",
          options: [
            { tagLabel: "RadioButton", tagName: "Mat-radio-button" },
            { tagLabel: "RadioGroup", tagName: "Mat-radio-group" }
          ],
        },
        {
          name: "changeRadioG",
          value: {
            name: null,
            arguments: {},
          },
          label: "On Change",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "changeRadioG",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "radioGroupEvent",
        },
        {
          name: "changeRadio",
          value: {
            name: null,
            arguments: {},
          },
          label: "On Change",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "changeRadio",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "radioEvent",
        },
      ],
      behavior: [],
      accessibility: [
        {
          name: "arialabel",
          value: null,
          label: "Aria Label",
          type: "input",
          inputType: "text",
          changeableKey: "arialabelRadioGroup",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioGroup",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
        {
          name: "ariaLabelRadio",
          value: null,
          label: "Aria Label",
          type: "input",
          inputType: "text",
          changeableKey: "ariaLabelRadioButton",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioButton",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
        {
          name: "arialabelledby",
          value: null,
          label: "Aria Labelledby",
          type: "input",
          inputType: "text",
          changeableKey: "arialabelledbyRadioGroup",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioGroup",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
        {
          name: "ariaLabelledbyRadioButton",
          value: null,
          label: "Aria Labelledby",
          type: "input",
          inputType: "text",
          changeableKey: "ariaLabelledbyRadioButton",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioButton",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
        {
          name: "ariadescribedby",
          value: null,
          label: "Aria Describedby",
          type: "input",
          inputType: "text",
          changeableKey: "ariadescribedbyRadioGroup",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioGroup",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
        {
          name: "ariaDescribedbyRadioButton",
          value: null,
          label: "Aria Describedby",
          type: "input",
          inputType: "text",
          changeableKey: "ariaDescribedbyRadioButton",
          addToValidators: false,
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "accessibility",
          globalType: "RadioButton",
          propSubType: PropertiesSubType.ACCESSIBILITY,
          variable: { ...defaultVariableData },
        },
      ],
    };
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
      "panelClass",
      "labelPosition",
      "ariaDescribedby",
      "styleRadioGroup",
      "classRadioGroup",
      "optionDisplayKey",
      "options",
      "placeholder",
      "value",
      "formControl",
      "iconPrefix",
      "iconSuffix",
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
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconPrefix'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }

  getCode(field: any, type: any, formGroup: any) {
    return `
    <mat-radio-group
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'RadioGroup')}${field.id} ${field.classRadioGroup ? field.classRadioGroup : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, 'RadioGroup')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'RadioGroup')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'RadioGroup')}
    ${this.eventsCodeGeneratorService.generateEventString(field, 'RadioGroup', '')}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
    ${this.formCodeGenerator.generateFormControlStr(field, type)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'arialabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'arialabelledby')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariadescribedby')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "matFormFieldColorGroup", "properties", "color")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "disabledGroup", "properties", "disabled")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "selected", "properties", "selected")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "labelPositionGroup", "properties", "labelPosition")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "disablerippleGroup", "properties", "disableRipple")}
    >
    <mat-radio-button class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? this.codeGeneratorUtilsService.getClassBindedWithItem(field.class) : ''}"
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledbyRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaDescribedbyRadio')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'RadioButton', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor', 'properties', 'color')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'labelPosition', 'properties', 'labelPosition')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'checked', 'properties', 'checked')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'requiredButton', 'properties', 'required')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disbleripple', 'properties', 'disableRipple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "selectedValueKey", "properties", "value")}
        ${this.radioButtonService.getOptionsStr(field, 'options')}
        >
        ${this.codeGeneratorUtilsService.getStrDisplay(field, 'optionDisplayKey') === '{{item}}' ? '{{item}}' : this.codeGeneratorUtilsService.getStrDisplay(field, 'optionDisplayKey')}
    </mat-radio-button>
  </mat-radio-group>
  `
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "radiobutton-group-",
      "radiobutton-"
    ]
    return classes.map(cls => { return cls + id });
  }
}
