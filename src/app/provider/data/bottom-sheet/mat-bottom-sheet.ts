import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { ComponentData, FieldConfig } from "src/app/angularMaterial/field.interface";
import { AttributeService } from "../attributes.service";
import { StyleService } from "../styles.service";
import { WidgetTag } from "../tag";
import { AngularMaterialData } from "../../angularMaterialData";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { BottomSheetConfigProps } from "./bottom-sheet-config-props";
import { BottomSheetScriptParser } from "./bottom-sheet-script-parser.service";
import { idGeneratorService } from "../../utils/id-generator.service";
@Injectable({ providedIn: "root" })
export class MatBottomSheetWidget implements IWidget {

    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private injector: Injector,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private markupGeneratorUtil: MarkupGeneratorUtilService,
        private bottomSheetConfigProps: BottomSheetConfigProps,
        private bottomSheetScriptParser: BottomSheetScriptParser,
        private idGenerator: idGeneratorService
    ) {

    }

    getWidgetObj = (objId): FieldConfig => {
        let bottomSheetObj: FieldConfig = { ...this.getObj(objId) };
        let tags = this.getTags();
        let options: { tagLabel: string, tagName: string }[] = [
            { tagLabel: "BottomSheet", tagName: "bottomSheet" }
        ]
        bottomSheetObj.properties = [
            ...bottomSheetObj.properties,
            ...(this.attributeService.getGeneralPropertyChangerProps(["globalproperties", "events", "styles"], objId, "BottomSheet", options)),
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ];

        return bottomSheetObj;
    }

    getObj(objId): FieldConfig {
        return {
            id: objId,
            type: "bottomSheet",
            name: "bottomSheet",
            from: "",
            event: "",
            dir: null,
            lang: null,
            title: null,
            data: null,
            disabled: false,
            dirname: null,
            draggable: false,
            tagStyle: 'BottomSheet',
            tagEvent: 'BottomSheet',
            tagGlobal: 'BottomSheet',
            customName: "bottomSheet" + objId,
            customId: objId,
            css: {
                bottomSheet: {
                    1440: {
                        height: "400px"
                    }
                }
            },
            sideBarToolData: {
                image: "credit_card",
                label: "bottomSheet",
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
            bottomSheet: {
                cssClassName: '.bottomSheet-',
                type: 'container',
                tagName: ''
            }
        }
    }

    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "credit_card",
                label: "bottomSheet",
            },
            formField: false,
            type: "bottomSheet",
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

    getScript(componentName: string): string {
        let str: string = "";
        str = `public bottomSheetRef: MatBottomSheetRef<${componentName}>,
        @Inject(MAT_BOTTOM_SHEET_DATA) public data: any`
        return str;
    }

    getConfigProperties(objId: any): FieldConfig[] {
        return this.bottomSheetConfigProps.getConfigProps(objId);
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "bottomSheet-",
        ]
        return classes.map(cls => { return cls + id });
    }

}