import { Injectable, Injector } from "@angular/core";
import { ComponentData, FieldConfig } from "src/app/angularMaterial/field.interface";
import { AttributeService } from "../attributes.service";
import { IWidget } from "../IWidget";
import { StyleService } from "../styles.service";
import { WidgetTag } from "../tag";
import { AngularMaterialData } from "../../angularMaterialData";
import { DialogMarkupGenerator } from "./dialog-markup-generator.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { DialogScriptParser } from "./dialog-script-parser.service";
import { DialogConfigProps } from "./dialog-config-props";
import { idGeneratorService } from "../../utils/id-generator.service";

@Injectable({ providedIn: "root" })
export class MatDialogWidget implements IWidget {

    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private injector: Injector,
        private dialogMarkupGenerator: DialogMarkupGenerator,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private dialogScriptParser: DialogScriptParser,
        private dialogConfigProps: DialogConfigProps,
        private idGenerator: idGeneratorService
    ) { }

    getWidgetObj = (objId): FieldConfig => {
        let dialogObj: FieldConfig = { ...this.getObj(objId) };
        let tags = this.getTags();
        let options: { tagLabel: string, tagName: string }[] = [
            { tagLabel: "Dialog", tagName: "mat-dialog" },
            { tagLabel: "Content", tagName: "mat-dialog-content" },
            { tagLabel: "Title", tagName: "mat-dialog-title" },
            { tagLabel: "Actions", tagName: "mat-dialog-actions" },
        ]
        dialogObj.properties = [
            ...dialogObj.properties,
            ...(this.attributeService.getGeneralPropertyChangerProps(["globalproperties", "events", "styles"], objId, "Dialog", options)),
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ];
        return dialogObj;
    }

    getChildWidgets = (objId: any, tag: "mat-dialog-title" | "mat-dialog-content" | "mat-dialog-actions"): FieldConfig => {
        let childWidgets: any = {
            "mat-dialog-title": {
                type: "matDialogTitle",
                id: objId,
                value: [],
                properties: [],
                sideBarToolData: {
                    image: "view_in_ar",
                    label: "MatDialogTitle",
                },
                subTag: true,
            },
            "mat-dialog-content": {
                type: "matDialogContent",
                id: objId,
                value: [],
                properties: [],
                sideBarToolData: {
                    image: "view_in_ar",
                    label: "MatDialogContent",
                },
                subTag: true,
            },
            "mat-dialog-actions": {
                type: "matDialogActions",
                id: objId,
                value: [],
                properties: [],
                sideBarToolData: {
                    image: "view_in_ar",
                    label: "MatDialogActions",
                },
                subTag: true,
            }
        };
        return childWidgets[tag]
    }

    getPanels() {
        return [
            {
                name: 'Mat Dialog',
                propType: 'dialogProps',
                value: [],
            },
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
            dialog: {
                cssClassName: '.dialog-',
                type: 'container',
                tagName: ''
            },
            content: {
                cssClassName: '.dialog-content-',
                type: 'container',
                tagName: 'Content'
            },
            actions: {
                cssClassName: '.dialog-actions-',
                type: 'container',
                tagName: 'Actions'
            },
            title: {
                cssClassName: '.dialog-title-',
                type: 'container',
                tagName: 'Title'
            },
        }
    }

    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "credit_card",
                label: "dialog",
            },
            formField: false,
            type: "dialog",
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
        ${this.dialogMarkupGenerator.getTitleCode(field, parentService, tags)}
        ${this.dialogMarkupGenerator.getContentCode(field, parentService, tags)}
        ${this.dialogMarkupGenerator.getActionsCode(field, parentService, tags)}
        </div>`;
    }

    getObj(objId): FieldConfig {
        return {
            id: objId,
            type: "dialog",
            name: "dialog",
            from: "",
            event: "",
            dir: null,
            lang: null,
            title: null,
            data: null,
            disabled: false,
            dirname: null,
            label: "Open",
            role: "dialog",
            draggable: false,
            dialogTitle: "",
            tagStyle: 'Dialog',
            tagEvent: 'Dialog',
            tagGlobal: 'Dialog',
            customName: "dialog" + objId,
            customId: objId,
            addTitle: true,
            addContent: true,
            addActions: true,
            css:{
                Actions:{
                    1440:{
                        height: "150px"
                    }
                },
                Title:{
                    1440:{
                        height: "150px"
                    }
                },
                Content:{
                    1440:{
                        height: "150px"
                    }
                },
            },
            alignActions: 'start',
            sideBarToolData: {
                image: "credit_card",
                label: "dialog",
            },
            properties: [
                {
                    name: "addTitle",
                    value: true,
                    label: "addTitle",
                    type: "checkbox",
                    changeableKey: "addTitle",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "dialogProps"
                },
                {
                    name: "addContent",
                    value: true,
                    label: "addContent",
                    type: "checkbox",
                    changeableKey: "addContent",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "dialogProps"
                },
                {
                    name: "addActions",
                    value: true,
                    label: "addActions",
                    type: "checkbox",
                    changeableKey: "addActions",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "dialogProps"
                },
                {
                    name: "alignActions",
                    value: 'start',
                    label: "align",
                    type: "select",
                    changeableKey: "alignActions",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    options: ['start', 'end', 'center'],
                    propType: "dialogProps"
                }
            ],
            value: [
                this.getChildWidgets(objId, 'mat-dialog-title'),
                this.getChildWidgets(objId, 'mat-dialog-content'),
                this.getChildWidgets(objId, 'mat-dialog-actions'),
            ],
            accessibility: [],
        };
    }

    getScript(componentName: string): string {
        let str: string = "";
        str = `public dialogRef: MatDialogRef<${componentName}>,
        @Inject(MAT_DIALOG_DATA) public data: any`
        return str;
    }

    getConfigProperties(objId: any): FieldConfig[] {
        return this.dialogConfigProps.getConfigProps(objId);
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "dialog-",
            "dialog-content-",
            "dialog-actions-",
            "dialog-title-",
        ]
        return classes.map(cls => { return cls + id });
    }
}