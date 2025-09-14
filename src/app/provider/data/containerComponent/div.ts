import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { AttributeService } from "../attributes.service";
import { StyleService } from "../styles.service";
import { WidgetTag } from "../tag";
import { AngularMaterialData } from "../../angularMaterialData";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";

@Injectable({ providedIn: "root" })
export class DivWidget implements IWidget {

    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private injector: Injector,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private markupGeneratorUtil: MarkupGeneratorUtilService,
    ) { }

    getWidgetObj = (objId): FieldConfig => {
        let divObject: FieldConfig = { ...this.getObj(objId) };
        let tags = this.getTags();
        let options: { tagLabel: string, tagName: string }[] = [
            { tagLabel: "Div", tagName: "div" },
        ]
        divObject.properties = [
            ...divObject.properties,
            ...(this.attributeService.getGeneralPropertyChangerProps(["globalproperties", "events", "styles"], objId, "Div", options)),
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ];
        return divObject;
    }

    getPanels() {
        return [
            {
                name: 'General',
                propType: 'globalProp',
                value: [],
            },
            {
                name: 'Accessibility',
                propType: 'accessibility',
                value: [],
            },
        ]
    }

    getTags(): WidgetTag {
        return {
            div: {
                cssClassName: '.div-',
                type: 'simple',
                tagName: ''
            },
        }
    }

    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "view_column",
                label: "div",
            },
            formField: true,
            type: "div",
            id: objId
        }
    }

    getCode(field: any): string {
        const tags = this.getTags();
        const parentService = this.injector.get(AngularMaterialData);
        return `<div  
        class="${this.codeGeneratorUtilsService.getClassFromTag(tags, '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        >
        ${this.markupGeneratorUtil.getControlsStr(field.value, parentService)}
        </div>`;
    }

    getObj(objId): FieldConfig {
        return {
            id: objId,
            type: "div",
            name: "div",
            from: "",
            event: "",
            dir: null,
            lang: null,
            title: null,
            data: null,
            disabled: false,
            dirname: null,
            css: {
                div: {
                    1440: {
                        height: "100px",
                        width: "200px",
                        display: "block"
                    }
                }
            },
            draggable: false,
            tagStyle: 'Div',
            tagEvent: 'Div',
            tagGlobal: 'Div',
            customName: "div" + objId,
            customId: objId,
            sideBarToolData: {
                image: "view_column",
                label: "div",
            },
            properties: [],
            value: [],
            accessibility: [],
        };
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "div-"
        ]
        return classes.map(cls => { return cls + id });
    }
}