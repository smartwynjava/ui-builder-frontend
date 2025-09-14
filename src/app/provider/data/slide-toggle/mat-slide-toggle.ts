import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { IWidget } from '../IWidget';
import { AttributeService, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, ValidatorName, defaultVariableData } from '../attributes.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';

@Injectable({ providedIn: 'root' })

export class MatSlideToggleWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];

    const globalAttributes = [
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
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = 'toggle' + objId;
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[CommonAttributeName.DISABLED] = false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";


    const toggleObj: any = {
      ...this.getMatSlideToggleObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = this.getTags();
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
    toggleObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...toggleObj.properties,
      ...formAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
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
    PROPERTY_TYPES.forEach(prop => {
      toggleObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
        if (element.changeableKey == 'formControl' || element.changeableKey == 'templateRef') {
          element.propType = 'matSlideToggleProps'
        }
        if (element.changeableKey === "displaySpan") {
          element.value = "flex";
        }
      });
    });
    return toggleObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Slide Toggle',
        propType: 'matSlideToggleProps',
        value: [],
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
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "toggle_on",
        label: "Toggle"
      },
      formField: true,
      type: "toggle",
      id: objId,
    };
  }
  getCode(field: any, type: any, formGroup: any) {
    return `
    <span
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Span')}${field.id} ${field.classSpan ? field.classSpan : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, 'Span')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Span')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Span')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Span')}
    >

      <mat-slide-toggle
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, '')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
      ${this.eventsCodeGeneratorService.generateEventString(field, 'toggle', '')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'fxLayoutGap')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabled')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'checked')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'labelPosition')}
        ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'checkboxColor')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
        ${this.codeGeneratorUtilsService.addFormAttr(field)}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
      >${field.label}</mat-slide-toggle>${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
    </span>`;
  }
  public getMatSlideToggleObj(objId) {
    return {
      name: "toggle",
      type: "toggle",
      label: "Slide me!",
      id: objId,
      checked: false,
      color: 'accent',
      fontColor: null,
      fontSize: null,
      lineHeight: null,
      height: null,
      matFormFieldColor: "accent",
      formField: true,
      tagStyle: "Span",
      class: "",
      tagEvent: "Toggle",
      tagGlobal: "Toggle",
      customName: "toggle" + objId,
      formControl: "toggle" + objId,
      generateFormControl: true,
      bindedFormControl: null,
      validation: [

      ],
      sideBarToolData: {
        image: "toggle_on",
        label: "Toggle"
      },
      properties: [
        {
          name: "formControl",
          value: "toggle" + objId,
          label: "formControl",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "formControl",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "attribute",
        },
        {
          name: "toggleChange",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "toggleChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "toggleChange",
          id: objId,
          haveArguments: false,
          from: "rightSideBar",
          options: [],
          propType: 'toggleEvent',
        },
        {
          name: "changeT",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "Change",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "changeT",
          id: objId,
          haveArguments: false,
          from: "rightSideBar",
          options: [],
          propType: 'toggleEvent',
        },
        {
          name: "label",
          value: "Slide me!",
          label: "Label",
          type: "input",
          inputType: "text",
          changeableKey: "label",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matSlideToggleProps",
          linkVariable: true,
          variable: { ...defaultVariableData }
        },
        {
          name: "matFormFieldColor",
          value: "accent",
          label: "slide color",
          type: "select",
          inputType: "text",
          changeableKey: "matFormFieldColor",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matSlideToggleProps",
          linkVariable: true,
          variable: { ...defaultVariableData }
        },
        {
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabled",
          from: "rightSideBar",
          id: objId,
          propType: "matSlideToggleProps",
          linkVariable: true,
          variable: { ...defaultVariableData }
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
          propType: "matSlideToggleProps",
          variable: { ...defaultVariableData }
        },

        {
          name: "checked",
          type: "checkbox",
          label: "Checked",
          value: false,
          changeableKey: "checked",
          from: "rightSideBar",
          id: objId,
          propType: "matSlideToggleProps",
          linkVariable: true,
          variable: { ...defaultVariableData }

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
          propType: "matSlideToggleProps",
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
          options: [{ tagLabel: "Toggle", tagName: "Mat-slide-toggle" }, { tagLabel: "Span", tagName: "Span" }, { tagLabel: "Error", tagName: "Mat-error" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Toggle",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [
            { tagLabel: "Toggle", tagName: "Mat-slide-toggle" },
            { tagLabel: "Span", tagName: "Span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "Toggle",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "globalChangerProp",
          options: [
            { tagLabel: "Toggle", tagName: "Mat-slide-toggle" },
            { tagLabel: "Span", tagName: "Span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ],
      accessibility: [],

    }
  }
  public getTags() {
    return {
      span: {
        cssClassName: ".toggle-span-",
        type: "simple",
        tagName: "Span",
      },
      matToggle: {
        cssClassName: ".toggle-",
        type: "simple",
        tagName: "",
      },
      error: {
        cssClassName: ".toggle-error-",
        type: "simple",
        tagName: "Error",
      }
    }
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
      //widget attributes
      "classSpan",
      "styleSpan",
      "checked",
      "labelPosition",
      "label",
      "placeholder",
      "value",
      "formControl",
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
      "toggle-span-",
      "toggle-",
      "toggle-error-"
    ]
    return classes.map(cls => { return cls + id });
  }
}

