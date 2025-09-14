import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../code-generator/events-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../code-generator/global-properties-code-generator.service';
import { AttributeService, defaultVariableData } from './attributes.service';
import { IWidget } from './IWidget';
import { StyleService } from './styles.service';

@Injectable({
  providedIn: 'root'
})
export class ProgressBarWidget implements IWidget {

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private attributeService: AttributeService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private styleService: StyleService
  ) { }

  private getObj(objId) {
    return {
      id: objId,
      customId:objId,
      name: "progressBar",
      type: "progressBar",
      mode: "indeterminate",
      matFormFieldColor:"primary",
      value: 0,
      color: "primary",
      bufferValue: 0,
      dir: null,
      dirname: null,
      formField: true,
      tagEvent: "MatProgressBar",
      animationEnd: null,
      css:{
        "progressBar":{
          "1440":{
            width: "200px"
          }
        }
      },
      properties: [
        {
          name: "mode",
          value: "indeterminate",
          label: "Mode",
          type: "select",
          options: ["indeterminate", "determinate", "buffer", "query"],
          linkVariable: true,
          changeableKey: "mode",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matProgressBarProp",
          variable: {...defaultVariableData},
        },
        {
          name: "value",
          value: 0,
          label: "Value",
          type: "input",
          inputType: "number",
          linkVariable: true,
          changeableKey: "value",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matProgressBarProp",
          variable: {...defaultVariableData},
        },
        {
          name: "bufferValue",
          value: 0,
          label: "Buffer Value",
          type: "input",
          inputType: "number",
          linkVariable: true,
          changeableKey: "bufferValue",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matProgressBarProp",
          variable: {...defaultVariableData},
        },
        {
          name: "color",
          value: "primary",
          label: "Color",
          type: "select",
          options: ["default","primary", "accent", "warn"],
          linkVariable: true,
          changeableKey: "color",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matProgressBarProp",
          variable: {...defaultVariableData},
        },
        {
          name: "animationEnd",
          value: {
            name: null,
            arguments: {},
          },
          label: "Animation End",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "animationEnd",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "progressBarEvent",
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
          variable: {...defaultVariableData},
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
          variable: {...defaultVariableData},
        },
      ],
    }
  }

  getWidgetObj = (objId) => {
    let progressBarObj = { ...this.getObj(objId) };
    let tags = this.getTags();
    progressBarObj.properties = [
      ...progressBarObj.properties,
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ]
    return progressBarObj;
  }

  getPanels() {
    return [
      {
        name: 'Mat Progress Bar',
        propType: 'matProgressBarProp',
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
  getTags() {
    return {
      matProgressBar: {
        cssClassName: ".matProgressBar-",
        type: "simple",
        tagName: "",
      },
    }
  }
  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "show_chart",
        label: "Progress Bar",
      },
      formField: true,
      type: "progressBar",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
    return `
      <mat-progress-bar
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}

        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'mode', 'properties', 'mode')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', 'properties', 'color')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'value', 'properties', 'value')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'bufferValue', 'properties', 'bufferValue')}

        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'dir')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'dirname')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}

        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      >
      </mat-progress-bar>
    `;
  }
  getClasses(id: string): string[] {
    let classes: string[] = [
      "matProgressBar-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
