import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { AttributeService } from "../attributes.service";
import { StyleService } from "../styles.service";
import { WidgetTag } from "../tag";
import { widgetBaseClass } from "../widgetBaseClass";

@Injectable({ providedIn: "root" })
export class TooltipWidget {
  exp: any = '';
  constructor(
    public styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
  ) {}
  getObj(objId) {
    return {
      id: objId,
      type: "tooltip",
      name: "tooltip",
      inputType: "tooltip",
      label: "Action",
      autofocus: false,
      draggable: false,
      customName: "tooltip" + objId,
      customId: objId,
      matTooltipDisabled : false,
      matTooltipHideDelay : 100,
      matTooltip : '',
      matTooltipPosition : 'below',
      matTooltipPositionAtOrigin : false,
      matTooltipShowDelay : 100,
      matTooltipClass : '',
      matTooltipTouchGestures : 'auto',
      sideBarToolData: {
        image: "tooltip",
        label: "tooltip",
      },
      validation: [],
      matFormFieldProperties: [],
      properties: [
        {
          name: "label",
          type: "input",
          label: "Label",
          value: 'Action',
          changeableKey: "label",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: 'matTooltipProp',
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
          propType: "accessibility",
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
          propType: "accessibility",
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
    let tooltipObj = { ...this.getObj(objId) };
    const tags = this.getTags();
    let tagValues = Object.values(tags);
    let aTags = { ...tags };
    tooltipObj.properties = [
      ...tooltipObj.properties,
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.attributeService.getTooltipProps(objId, tags) as []),
    ];
    return tooltipObj;
  };
  getPanels() {
    return [
      {
        name: "Mat Tooltip",
        propType: "matTooltipProp",
        value: [],
        tag: "Tooltip",
        hidden: false,
      },
      {
        name: "General",
        propType: "globalProp",
        value: [],
        hidden: false,
      },
      {
        name: "Accessibility",
        propType: "accessibility",
        value: [],
        hidden: false,
      },
    ];
  }
  getTags(): WidgetTag {
    return {
      matTooltip: {
        cssClassName: ".matTooltip-",
        type: "simple",
        tagName: "",
      },
    };
  }
  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "smart_button",
        label: "Tooltip",
      },
      formField: true,
      type: "tooltip",
      id: objId,
    };
  }
  getRenderingProps = () => {
    return [
      "id",
      "type",
      "name",
      "customId",
      "inputType",
      "style",
      "class",
      "hidden",
      "translate",
      "disabled",
      "autofocus",
      "dir",
      "lang",
      "customName",
      "ariaLabel",
      "ariaLabelledby",
      "label",
      "matTooltipDisabled",
      "matTooltipHideDelay",
      "matTooltip",
      "matTooltipPosition",
      "matTooltipPositionAtOrigin",
      "matTooltipShowDelay",
      "matTooltipClass",
      "matTooltipTouchGestures"
    ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  };
  getCode(field, type, formGroup): string {
    return `
    <div>
    <button
    mat-raised-button
    class="${this.codeGeneratorUtilsService.getClassFromTag(
      this.getTags(),
      ""
    )}${field.id} ${field.class ? field.class : ""}"
    ${this.codeGeneratorUtilsService.addStyle(field, "")}
    ${this.eventsCodeGeneratorService.generateEventString(field, "", "")}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(
      field,
      "",
      ""
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipDisabled"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipHideDelay"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltip"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipPosition"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipPositionAtOrigin"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipShowDelay"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipClass"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "matTooltipTouchGestures"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "ariaLabel"
    )}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      field,
      "ariaLabelledby"
    )}
    >
    ${this.addLabelButton(field)}
    </button>
    </div>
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
      "matTooltip-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
