import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { defaultVariableData } from "../attributes.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { StyleService } from "../styles.service";
import { PropertiesService } from "../properties.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
@Injectable({ providedIn: 'root' })
export class FormWidget implements IWidget {

  constructor(
    private styleService: StyleService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private injector: Injector,
    private markupGeneratorUtil: MarkupGeneratorUtilService,
  ) { }

  getWidgetObj = (objId: any) => {
    let formObj: FieldConfig = { ...this.getFormDataObject(objId) };
    let tags = this.getTags()
    formObj.properties = [
      ...formObj.properties,
      // ...(this.styleService.getFlexLayoutStylesSimple(objId, ".form-", "") as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    formObj.properties.push(this.propService.getFormControlProperty(objId, 'form', 'attributes'));
    return formObj;
  }

  getFormDataObject(objId: string) {
    return {
      type: "form",
      from: "",
      formField: true,
      sideBarToolData: {
        image: "article",
        label: "Form",
      },
      description: null,
      key: null,
      name: "form" + objId,
      outcomes: [],
      css: {
        form: {
          1440: {
            width: "300px",
            height: "300px"
          }
        }
      },
      id: objId,
      customId: objId,
      customName: "form" + objId,
      generateFormControl: true,
      formControl: "form" + objId,
      fxLayout: "row normal",
      fxLayoutDir: "row",
      fxLayoutAlign: "start start",
      fxLayoutAlignh: "start",
      fxLayoutAlignv: "start",
      fxFill: true,
      fxLayoutGap: null,
      fxFlex: undefined,
      fxFlexOffset: null,
      fxFlexAlign: null,
      fxFlexOrder: null,
      wrapping: "",
      value: [],
      properties: [
        {
          name: "ngIF",
          value: null,
          label: "*ngIf",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ngIF",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          propType: "globalProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "customId",
          value: objId,
          label: "Id",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "customId",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },

        {
          name: "customName",
          value: null,
          label: "Name",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "customName",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },
        {
          name: "title",
          type: "input",
          label: "Title",
          value: null,
          changeableKey: "title",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: 'globalProp',
          variable: { ...defaultVariableData }
        },
        {
          name: "key",
          value: null,
          label: "Key",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "key",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },
        {
          name: "description",
          value: null,
          label: "Description",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "description",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },

        {
          name: "accessKey",
          value: "",
          label: "Access key",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "accessKey",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'globalProp',
          // propSubType: PropertiesSubType.BAHAVIOR
        },
        {
          name: "dirname",
          value: null,
          label: "Dirname",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "dirname",
          id: objId,
          from: "rightSideBar",
          propType: 'globalProp',
          variable: { ...defaultVariableData }

        },
        {
          name: "forForm",
          value: null,
          label: "Form",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "forForm",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp"
        },
        {
          name: "dataAttr",
          value: null,
          label: "data-* attribute",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dataAttr",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },
        {
          name: "dataValue",
          value: null,
          label: "data-* Value",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dataValue",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
        },

        {
          name: "tabindex",
          value: false,
          label: "Tab Index",
          type: "input",
          inputType: 'number',
          linkVariable: true,
          changeableKey: "tabindex",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "lang",
          value: null,
          label: "lang",
          type: "input",
          linkVariable: false,
          changeableKey: "lang",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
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
          propType: "globalProp",
          linkVariable: false,
        },
        {
          name: "dir",
          value: "ltr",
          label: "Direction",
          type: "select",
          inputType: "text",
          linkVariable: true,
          changeableKey: "dir",
          id: objId,
          from: "rightSideBar",
          options: ["ltr", "rtl", "auto"],
          propType: "globalProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "translate",
          type: "checkbox",
          label: "Translate",
          value: false,
          linkVariable: false,
          changeableKey: "translate",
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: 'globalProp',
        },
        {
          name: "spellcheck",
          value: false,
          label: "Spell Check",
          type: "checkbox",
          linkVariable: true,
          changeableKey: "spellcheck",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "globalProp",
          variable: { ...defaultVariableData }
        },

        {
          name: "onSubmit",
          value: {
            name: null,
            arguments: {},
          },
          label: "On Submit",
          type: "events",
          inputType: "text",
          linkVariable: false,
          eventType: "",
          changeableKey: "onSubmit",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "formEvent",
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Form",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Form", tagName: "Form" }],
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Form",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          id: objId,
          propType: "eventChangerProp",
          options: [{ tagLabel: "Form", tagName: "Form" }],
        },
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

  public getPanels() {
    return [
      {
        name: 'Image',
        propType: 'img',
        value: []
      },
      {
        name: 'Behavior',
        propType: 'behavior',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]

  }

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "article",
        label: "Form",
      },
      formField: true,
      type: "form",
      id: objId
    }
  }

  getCode(field: any, type?: any, formGroup?: any) {
    const parentService = this.injector.get(AngularMaterialData);
    // `<form [formGroup]="${field.name || (field.type + field.id)}">${this.markupGenerator(field)}</form>`
    let strr = `
    <form
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
     ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
   ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.generateFormGroupStrForm(field, type)}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'description')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'key')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'customName', 'properties', 'name')}
    > ${this.markupGeneratorUtil.getControlsStr(field.value, parentService)}`;
    strr = strr + `</form>`;
    return strr
  }

  private generateFormGroupStrForm(field, type) {
    var str = '';
    if (field.customName && type === '') {
      str += `[formGroup]="${field.customName || (field.type + field.id)}"`;
    }
    if (field.customName && (type === 'form' || type === 'step')) {
      str += `formGroupName = "${field.customName || (field.type + field.id)}"`;

    }
    return str.trim();
  }

  public getTags() {
    return {
      form: {
        cssClassName: ".form-",
        type: "container",
        tagName: "",
      },
    };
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
      "formControlName"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }


  getClasses(id: string): string[] {
    let classes: string[] = [
      "form-"
    ]
    return classes.map(cls => { return cls + id });
  }
}
