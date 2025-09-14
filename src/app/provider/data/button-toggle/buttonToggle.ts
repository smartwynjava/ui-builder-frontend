import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import {
  AttributeService,
  CommonAttributeName,
  GlobalAttributeName,
  PropertiesSubType,
} from "../attributes.service";
import { IWidget } from "../IWidget";
import { StyleService } from "../styles.service";
import { WidgetTag } from "../tag";
import { widgetBaseClass } from "../widgetBaseClass";

@Injectable({ providedIn: "root" })
export class ButtonToggleWidget implements IWidget {
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
  ) { }

  getCode(field, type, formGroup): string {
    return `
       <mat-button-toggle-group
       class="${this.codeGeneratorUtilsService.getClassFromTag(
      this.getTags(),
      ""
    )}${field.id} ${field.class ? field.class : ""
      }"
      ${this.codeGeneratorUtilsService.addStyle(field, "")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(
        field,
        "",
        ""
      )} 
    ${this.eventsCodeGeneratorService.generateEventString(
        field,
        "",
        ""
      )}
       ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "dir"
      )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "value"
      )}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "autofocus"
      )}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "appearance"
      )}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "draggable"
      )}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "hidden"
      )}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "vertical"
      )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "multiple"
      )}
       ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}
       >
       ${this.createOptGroupOROptionsStr(field, "buttonToggle")}
       </mat-button-toggle-group>
        `;
  }

  createOptGroupOROptionsStr(data, type) {
    let html = "";
    if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
      let optionss = data.properties.find(
        (prop) => prop.changeableKey === "options"
      ).variable.variableData.variableName;
      html = `<mat-button-toggle
    class="${this.codeGeneratorUtilsService.getClassFromTag(
        this.getTags(),
        "MatButtonToggle"
      )}${data.id} ${data.classMatButtonToggle ? data.classMatButtonToggle : ""}"
    ${this.codeGeneratorUtilsService.addStyle(data, "MatButtonToggle")}
    *ngFor="let item of ${optionss}"
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        data,
        "disableripple"
      )}
    ${this.codeGeneratorUtilsService.getClassKeyProperty(data)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledby')}
    ${this.eventsCodeGeneratorService.generateEventString(data, "", "MatButtonToggle")} 
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(
        data,
        "",
        ""
      )}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(
        data,
        "",
        "MatButtonToggle"
      )} 
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        data,
        "checked"
      )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        data,
        "disabled"
      )}
    ${this.codeGeneratorUtilsService.getStrValue(
        data,
        "selectedValueKey"
      )} >${this.codeGeneratorUtilsService.getStrDisplay(
        data,
        "optionDisplayKey"
      )}</mat-button-toggle>`;
    }
    return html;
  }

  getWidgetObj = (objId) => {
    const buttonToggleObj = { ...this.getObj(objId) };
    const tags = this.getTags();
    const commonAttributes = [
      CommonAttributeName.OPTIONS,
      CommonAttributeName.OPTION_DISPLAY_KEY,
      CommonAttributeName.SELECTED_VALUE_KEY,
      CommonAttributeName.VALUE,
      // CommonAttributeName.CHECKED,
    ];
    const aTags = { ...tags };
    const globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    const globalAttributesObjectArray =
      this.attributeService.getGlobalAttributes(globalAttributes, objId);
    let commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    commonAttributesObjectArray.forEach(attribute=>{
      if (attribute.name == "selectedValueKey"){
        attribute.label='Checked Value Key'
      }
    })
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "formControl") {
        element.value = "buttonToggle" + objId;
      }
    }
    buttonToggleObj.properties = [
      ...commonAttributesObjectArray.filter(
        (attr) =>
          attr.propType !== PropertiesSubType.BAHAVIOR &&
          attr.propType !== PropertiesSubType.ACCESSIBILITY
      ),
      ...buttonToggleObj.properties,
      ...globalAttributesObjectArray,
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    return buttonToggleObj;
  };

  // tslint:disable-next-line:member-ordering
  getTags(): WidgetTag {
    return {
      matButtonToggleGroup: {
        cssClassName: ".buttonToggleGroup-",
        type: "simple",
        tagName: "",
      },
      matButtonToggle: {
        cssClassName: ".buttonToggle-",
        type: "simple",
        tagName: "MatButtonToggle",
      },
      options: {
        cssClassName: ".options-",
        type: "simple",
        tagName: "Options",
      },
    };
  }
  // tslint:disable-next-line:member-ordering
  getPanels() {
    return [
      {
        name: "Mat Button Toggle Group",
        propType: "selectedProp",
        value: [],
      },
      {
        name: "Mat Button Toggle",
        propType: "selectedProps",
        value: [],
      },
      {
        name: "General",
        propType: "globalProp",
        value: [],
      },
      {
        name: "Flex Child",
        propType: "flexChildProps",
        value: {
          flexChangerProp: [],
          containerfxFlexFillStyle: [],
          containerfxFlexStyle: [],
          containerfxFlexOrderStyle: [],
          containerfxFlexOffsetStyle: [],
          containerfxFlexAlignStyle: [],
        },
        flexPanel: true,
        propTypes: [
          "flexChangerProp",
          "containerfxFlexFillStyle",
          "containerfxFlexStyle",
          "containerfxFlexOrderStyle",
          "containerfxFlexOffsetStyle",
          "containerfxFlexAlignStyle",
        ],
        hidden: false,
      },
      {
        name: "Behavior",
        propType: "behavior",
        value: [],
      },
      {
        name: "Accessibility",
        propType: "ariaFrom",
        value: [],
      },
    ];
  }
  // returns changeableKeys of props that we need to render a working button thru apploadcomponent
  getRenderingProps = () => {
    return [
      "id",
      "type",
      "name",
      "inputType",
      "columnIndex",
      "checked",
      "disableripple",
      "draggable",
      "styleMatButtonToggle",
      "appearance",
      "accesskey",
      "hidden",
      "title",
      "translate",
      "disabled",
      "multiple",
      "autofocus",
      "tabindex",
      "dir",
      "lang",
      "forForm",
      "matStepperNext",
      "matGroupName",
      "buttonId",
      "options",
      "selectedValueKey",
      "optionTitleKey",
      "value",
      "matStepperPrevious",
      "formaction",
      "styleOptions",
      "formenctype",
      "formmethod",
      "formnovalidate",
      "formtarget",
      "customName",
      "vertical",
      "matFormFieldColor",
      "type",
      "name",
      "formField",
      "customId",
      "classOptions",
      "parentId",
      "columnIndex",
      "class",
      "ngIF",
      "optionDisable",
      //accesibility
      "ariaLabel",
      "disabledOptions",
      "ariaLabelledby",
      "classMatButtonToggle",
      "class",
      "style",

    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  };

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "view_column",
        label: "Button Toggle",
      },
      formField: true,
      type: "buttonToggle",
      id: objId,
    };
  }

  private getObj(objId) {
    return {
      id: objId,
      type: "buttonToggle",
      name: "buttonToggle",
      inputType: "buttonToggle",
      matStepperNext: false,
      matGroupName: "font style",
      matStepperPrevious: false,
      label: "",
      insideStep: false,
      class: "",
      buttonId: "",
      dir: null,
      tabindex: null,
      textAlign: null,
      lang: null,
      title: null,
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
      color: null,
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
      tagStyle: 'MatButtonToggle',
      tagEvent: 'MatButtonToggle',
      customName: "buttonToggle" + objId,
      ngIF: null,
      sideBarToolData: {
        image: "view_column",
        label: "Button Toggle",
      },
      validation: [],
      matFormFieldProperties: [],
      behavior: [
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
        {
          name: "multiple",
          type: "checkbox",
          label: "Multiple",
          value: false,
          changeableKey: "multiple",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProp",
        },
        {
          name: "appearance",
          value: "standard",
          label: "Appearance",
          type: "select",
          inputType: "text",
          changeableKey: "appearance",
          id: objId,
          from: "rightSideBar",
          options: ["legacy", "standard"],
          propType: "selectedProp",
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
          name: "vertical",
          type: "checkbox",
          label: "Vertical",
          value: false,
          changeableKey: "vertical",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProp",
        },
        {
          name: "disabledMatButtonToggle",
          type: "input",
          label: "Disabled",
          value: '',
          changeableKey: "disabledMatButtonToggle",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProps",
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
          name: "classKey",
          type: "input",
          label: "Class Key",
          value: '',
          changeableKey: "classKey",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProps",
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
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProp",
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
          name: "disableripple",
          type: "checkbox",
          label: "Disable Ripple",
          value: false,
          changeableKey: "disableripple",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProps",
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
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatButtonToggle",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            {
              tagLabel: "MatButtonToggleGroup",
              tagName: "mat-button-toggle-group",
            },
            { tagLabel: "MatButtonToggle", tagName: "mat-button-toggle" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatButtonToggle",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            {
              tagLabel: "MatButtonToggleGroup",
              tagName: "mat-button-toggle-group",
            },
            { tagLabel: "MatButtonToggle", tagName: "mat-button-toggle" },
          ],
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatButtonToggle",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            {
              tagLabel: "MatButtonToggleGroup",
              tagName: "mat-button-toggle-group",
            },
            { tagLabel: "MatButtonToggle", tagName: "mat-button-toggle" },
          ],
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

  getClasses(id: string): string[] {
    let classes: string[] = [
      "buttonToggleGroup-",
      "buttonToggle-",
      "options-"

    ]
    return classes.map(cls => { return cls + id });
  }
}
