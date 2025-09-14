import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { AttributeService } from "../attributes.service";
import { StyleService } from "../styles.service";
import { ComponentData, FieldConfig } from "src/app/angularMaterial/field.interface";
import { WidgetTag } from "../tag";
import { AngularMaterialData } from "../../angularMaterialData";
import { SnackbarConfigProps } from "./snackbar-config-props";
import { SnackbarScriptParser } from "./snackbar-script-parser.service";
import { idGeneratorService } from "../../utils/id-generator.service";

@Injectable({ providedIn: "root" })
export class SnackbarWidget implements IWidget {
    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private injector: Injector,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private markupGeneratorUtil: MarkupGeneratorUtilService,
        private snackbarConfigProps: SnackbarConfigProps,
        private snackbarScriptParser: SnackbarScriptParser,
        private idGenerator: idGeneratorService
    ) {

    }

    getWidgetObj = (objId): FieldConfig => {
        let snackbarObj: FieldConfig = { ...this.getObj(objId) };
        let tags = this.getTags();
        let options: { tagLabel: string, tagName: string }[] = [
            { tagLabel: "Snackbar", tagName: "snackbar" }
        ]
        snackbarObj.properties = [
            ...snackbarObj.properties,
            ...(this.attributeService.getGeneralPropertyChangerProps(["globalproperties", "events", "styles"], objId, "Snackbar", options)),
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ];
        return snackbarObj;
    }

    getObj(objId): FieldConfig {
        return {
            id: objId,
            type: "snackbar",
            name: "snackbar",
            from: "",
            event: "",
            dir: null,
            lang: null,
            title: null,
            data: null,
            disabled: false,
            dirname: null,
            draggable: false,
            css: {
                snackbar: {
                    1440: {
                        height: "200px"
                    }
                }
            },
            tagStyle: 'Snackbar',
            tagEvent: 'Snackbar',
            tagGlobal: 'Snackbar',
            customName: "snackbar" + objId,
            customId: objId,
            sideBarToolData: {
                image: "credit_card",
                label: "Snackbar",
            },
            properties: [],
            value: [],
            accessibility: [],
        };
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
            snackbar: {
                cssClassName: '.snackbar-',
                type: 'container',
                tagName: ''
            }
        }
    }

    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "credit_card",
                label: "snackbar",
            },
            formField: false,
            type: "snackbar",
            id: objId
        }
    }

    getCode(field: any, type?: any, formGroup?: any): string {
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

    getScript(): string {
        let str: string = "";
        str = `@Inject(MAT_SNACK_BAR_DATA) public data: any`
        return str;
    }

    getConfigProperties(objId: any): FieldConfig[] {
        return this.snackbarConfigProps.getConfigProps(objId);
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "snackbar-",
        ]
        return classes.map(cls => { return cls + id });
    }
}