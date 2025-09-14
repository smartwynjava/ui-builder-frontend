import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../code-generator/form-control-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../code-generator/global-properties-code-generator.service";
import { WidgetUtilsService } from "../widget-utils.service";
import {
  AttributeService,
  CommonAttributeName,
  defaultVariableData,
  GlobalAttributeName,
  PropertiesSubType,
} from "./attributes.service";
import { IWidget } from "./IWidget";
import { PropertiesService } from "./properties.service";
import { StyleService } from "./styles.service";
import { WidgetTag } from "./tag";
import { widgetBaseClass } from "./widgetBaseClass";

@Injectable({ providedIn: "root" })
export class BadgeWidget implements IWidget {
  exp: any = '';
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private widgetUtilsService: WidgetUtilsService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService
  ) { }
  getObj(objId) {
    return {
      id: objId,
      type: "badge",
      name: "badge",
      inputType: "badge",
      matStepperNext: false,
      matStepperPrevious: false,
      insideStep: false,
      matFormFieldColor: null,
      event: "",
      dir: null,
      tabindex: null,
      textAlign: null,
      lang: null,
      title: null,
      radius: "",
      radiusTopLeft: "",
      radiusTopRight: "",
      radiusBottomLeft: "",
      radiusBottomRight: "",
      border: "",
      borderStyle: "",
      borderColor: "",
      borderWidth: "",
      borderTop: "",
      borderTopStyle: "",
      borderTopColor: "",
      borderTopWidth: "",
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
      borderRightWidth: "",
      data: null,
      fxFlexOffset: null,
      fxFlexAlign: "auto",
      fxFlexOrder: null,
      fxFlex: undefined,
      formField: true,
      disableripple: false,
      disabled: false,
      dirname: null,
      autofocus: false,
      forForm: null,
      formaction: null,
      matBadgeSize: 'medium',
      matBadge: '1',
      matBadgeColor: 'primary',
      matBadgePosition: 'after',
      formenctype: null,
      formmethod: null,
      formtarget: null,
      label: "Text with a badge",
      matbadgehidden: false,
      matbadgedisabled:false,
      draggable: false,
      customName: "badge" + objId,
      icon: null,
      customId: objId,
      matbadgeoverlap: false,
      sideBarToolData: {
        image: "badge",
        label: "Badge",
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
          name: "matBadge",
          value: '1',
          label: "Content",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "matBadge",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matBadgeProp",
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
          name: "matBadgeColor",
          value: "primary",
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matBadgeColor",
          id: objId,
          from: "rightSideBar",
          options: ["primary", "accent", "warn"],
          propType: "matBadgeProp",
        },
        {
          name: "label",
          value: 'Text with a badge',
          label: "Description",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "label",
          id: objId,
          from: "rightSideBar",
          propType: "matBadgeProp",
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
          name: "matBadgeSize",
          value: "small",
          label: "Size",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matBadgeSize",
          id: objId,
          from: "rightSideBar",
          options: ["small", "medium", "large"],
          propType: "matBadgeProp",
        },
        {
          name: "matBadgePosition",
          value: "after",
          label: "Position",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matBadgePosition",
          id: objId,
          from: "rightSideBar",
          options: ["after", "before", 'below', 'above', 'above after', 'above before', 'below before', 'below after'],
          propType: "matBadgeProp",
        },
        {
          name: "matbadgeoverlap",
          type: "checkbox",
          label: "Overlap",
          value: false,
          changeableKey: "matbadgeoverlap",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matBadgeProp",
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
          name: "matbadgehidden",
          type: "checkbox",
          label: "Mat Badge Hidden",
          value: false,
          changeableKey: "matbadgehidden",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matBadgeProp",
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
  getWidgetObj = (objId) => {
    let badgeObj = { ...this.getObj(objId) };
    const tags = this.getTags();
    let tagValues = Object.values(tags);
    let aTags = { ...tags };
    badgeObj.properties = [
      ...badgeObj.properties,
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.attributeService.getBadgeProps(objId, tags) as []),
      //...(this.styleService.getInlineStyleProperty(objId, ".matBadge-", "", tagValues) as []),
    ];
    return badgeObj;
  };
  getPanels() {
    return [
      {
        name: "Mat Badge",
        propType: "matBadgeProp",
        value: [],
        tag: "Badge",
        hidden: false,
      },
      {
        name: "General",
        propType: "globalProp",
        value: [],
        hidden: false,
      },
      {
        name: "Behavior",
        propType: "behavior",
        value: [],
        hidden: false,
      },
      {
        name: "Accessibility",
        propType: "ariaFrom",
        value: [],
        hidden: false,
      },
    ];
  }
  getTags(): WidgetTag {
    return {
      matBadge: {
        cssClassName: ".matBadge-",
        type: "simple",
        tagName: "",
      },
    };
  }
  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "badge",
        label: "Badge",
      },
      formField: true,
      type: "badge",
      id: objId,
    };
  }
  getRenderingProps = () => {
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
      "dirname",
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
      "matBadgeSize",
      "matBadge",
      "color",
      "matBadgePosition",
      "matbadgeoverlap",
      "matbadgehidden"
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  };
  getCode(field, type, formGroup): string {
    return `
    <mat-badge
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matBadgeSize')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matBadgeColor')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matBadgePosition')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matbadgeoverlap')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matBadge')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabled')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matbadgehidden')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
    >
     ${this.addLabelButton(field)}
    </mat-badge>
   `;
  }

  addLabelButton(field) {
    let str = '';
    if(field && field.label){
     str+=` ${this.addBindedLabels(field,"label","properties")}`;
    }
    return str.trim();
  }

  addBindedLabels(element:any,property:string,proptype:string){
    let str = '';
    if (element && element[property]) {
      if(element[proptype] && element[proptype].find(prop => prop.name === property)){
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            str += '{{'+value+'}}';
          }
          else {
            str +=  '{{' +  this.parseVariableForBinding(prop.value) + '}}';
         }
        }
        else{
          element[property] ? str += element[property]:'';
        }
      }
    }
    return str.trim();
  }

  parseVariableForBinding(variable) {
    let startIndex = variable.indexOf("{{");
    let endIndex = variable.indexOf("}}", startIndex);
    return variable.slice(startIndex + 2, endIndex);
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "matBadge-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
