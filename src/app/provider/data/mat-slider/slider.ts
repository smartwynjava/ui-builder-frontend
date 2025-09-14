import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { AttributeService, defaultVariableData } from '../attributes.service';
import { IWidget } from '../IWidget';
import { StyleService } from '../styles.service';

@Injectable({
    providedIn: 'root'
})
export class SliderWidget implements IWidget {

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
            customId: objId,
            name: "slider",
            type: "slider",
            color: "primary",
            disabled: false,
            invert: false,
            min: null,
            max: null,
            step: null,
            thumbLabel: null,
            tickInterval: null,
            value: 0,
            valueText: null,
            vertical: null,
            displayWith: Function,
            dir: null,
            dirname: null,
            formField: true,
            tagEvent: "MatSlider",
            properties: [
                {
                    name: "color",
                    value: "primary",
                    label: "Color",
                    type: "select",
                    options: ["primary", "accent", "warn"],
                    linkVariable: true,
                    changeableKey: "color",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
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
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "min",
                    value: 0,
                    label: "Min",
                    type: "input",
                    inputType: "number",
                    linkVariable: true,
                    changeableKey: "min",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "max",
                    value: 100,
                    label: "Max",
                    type: "input",
                    inputType: "number",
                    linkVariable: true,
                    changeableKey: "max",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "step",
                    value: 1,
                    label: "Step",
                    type: "input",
                    inputType: "number",
                    linkVariable: true,
                    changeableKey: "step",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "tickInterval",
                    value: '',
                    label: "Tick Interval('auto' | number)",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "tickInterval",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "valueText",
                    value: '',
                    label: "Value Text",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "valueText",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "thumbLabel",
                    label: "Show Thumb Label",
                    type: "checkbox",
                    value: false,
                    linkVariable: true,
                    changeableKey: "thumbLabel",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "vertical",
                    label: "Vertical",
                    type: "checkbox",
                    value: false,
                    linkVariable: true,
                    changeableKey: "vertical",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "disabled",
                    label: "Disabled",
                    type: "checkbox",
                    value: false,
                    linkVariable: true,
                    changeableKey: "disabled",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "invert",
                    label: "Invert",
                    type: "checkbox",
                    value: false,
                    linkVariable: true,
                    changeableKey: "invert",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matSliderProp",
                    variable: { ...defaultVariableData },
                },
                // These events covered in common Form Events which we are showing for all components
                // {
                //   name: "change",
                //   value: {
                //     name: null,
                //     arguments: {},
                //   },
                //   label: "Change",
                //   type: "events",
                //   inputType: "text",
                //   linkVariable: false,
                //   changeableKey: "change",
                //   id: objId,
                //   from: "rightSideBar",
                //   options: [],
                //   propType: "sliderEvent",
                // },
                // {
                //   name: "input",
                //   value: {
                //     name: null,
                //     arguments: {},
                //   },
                //   label: "Input",
                //   type: "events",
                //   inputType: "text",
                //   linkVariable: false,
                //   changeableKey: "input",
                //   id: objId,
                //   from: "rightSideBar",
                //   options: [],
                //   propType: "sliderEvent",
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
                    propType: "ariaFrom",
                    variable: { ...defaultVariableData },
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
                    variable: { ...defaultVariableData },
                },
            ],
        }
    }

    getWidgetObj = (objId) => {
        let sliderObj = { ...this.getObj(objId) };
        let tags = this.getTags();
        sliderObj.properties = [
            ...sliderObj.properties,
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ]
        return sliderObj;
    }

    getPanels() {
        return [
            {
                name: 'Mat Slider',
                propType: 'matSliderProp',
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
            matSlider: {
                cssClassName: ".matSlider-",
                type: "simple",
                tagName: "",
            },
        }
    }
    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "tune",
                label: "Slider",
            },
            formField: true,
            type: "slider",
            id: objId
        }
    }
    getCode(field: any, type: any, formGroup: any) {
        return `
      <mat-slider
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}

        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', 'properties', 'color')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'value', 'properties', 'value')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'invert', 'properties', 'invert')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'min', 'properties', 'min')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'max', 'properties', 'max')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'step', 'properties', 'step')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'thumbLabel', 'properties', 'thumbLabel')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tickInterval', 'properties', 'tickInterval')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'valueText', 'properties', 'valueText')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'vertical', 'properties', 'vertical')}

        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'dir')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'dirname')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}

        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      >
      </mat-slider>
    `;
    }
    
    getClasses(id: string): string[] {
        let classes: string[] = [
            "matSlider-"
        ]
        return classes.map(cls => { return cls + id });
    }
}