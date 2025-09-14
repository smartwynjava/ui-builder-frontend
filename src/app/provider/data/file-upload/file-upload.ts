import { Injectable } from "@angular/core";
import { IWidget } from "../IWidget";
import { AttributeService, FileUploaderAttributeName, GlobalAttributeName } from "../attributes.service";
import { StyleService } from "../styles.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";

@Injectable({ providedIn: "root" })
export class FileUploadWidget implements IWidget {

    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
    ) { }

    getWidgetObj = (objId: any) => {
        let properties = this.getFileUploaderProperties(objId);
        let WidgetObject = {
            id: objId,
            name: "fileUploader" + objId,
            from: "",
            type: "fileUploader",
            properties: properties
        }
        return WidgetObject;
    }
    getFileUploaderProperties(objId) {
        const fileUploaderAtrributes = [
            FileUploaderAttributeName.VALUE,
            FileUploaderAttributeName.ACCEPT,
            FileUploaderAttributeName.CAPTURE,
            FileUploaderAttributeName.PROGRESS_BAR_VALUE,
            FileUploaderAttributeName.MULTIPLE
        ];
        const globalAttributes = [
            GlobalAttributeName.NG_IF,
            GlobalAttributeName.CUSTOM_ID,
            GlobalAttributeName.CUSTOM_LABEL,
            GlobalAttributeName.TITLE,
            GlobalAttributeName.DIR,
            GlobalAttributeName.ACCESS_KEY,
            GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
            GlobalAttributeName.TABINDEX,
            GlobalAttributeName.DIRNAME,
            GlobalAttributeName.FORM, GlobalAttributeName.LANG,
            GlobalAttributeName.HIDDEN,
            GlobalAttributeName.SPELLCHECK,
            GlobalAttributeName.TRANSLATE,
            GlobalAttributeName.DRAGGABLE,

        ];
        const defaultValues = [];
        defaultValues[GlobalAttributeName.CUSTOM_NAME] = "fileUploader" + objId;
        defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
        const globalAttributesObjectArray = this.attributeService.getGlobalAttrTags(objId,'');
        const fileUploaderAttributesObjectArray = this.attributeService.getFileUploaderAttributes(fileUploaderAtrributes, objId);
        let commonEventsArray = this.styleService.getTagEvents(objId, this.getTags()) as [];
        let fileUploaderEventsArray = this.getFileUploaderEvents(objId);


        let properties = [...fileUploaderAttributesObjectArray, ...globalAttributesObjectArray, ...fileUploaderEventsArray, ...commonEventsArray];
        return properties;
    }
    getPanels() {
        return [
            {
                name: 'File Uploader',
                propType: 'fileUploader',
                value: []
            },
            {
                name: 'General',
                propType: 'attribute',
                value: [],
            }
        ]

    }
    getTags() {
        return {
            fileUploader: {
                cssClassName: ".fileUploaderInput-",
                type: "simple",
                tagName: "",
            }
        }
    }
    getWidgetForSideBar(objId?: any) {
        return {
            sideBarToolData: {
                image: "upload",
                label: "File Uploader",
            },
            formField: true,
            type: "fileUploader",
            id: objId
        }
    }
    getCode(field: any, type?: any, formGroup?: any) {
        return `
        <app-file-uploader-component
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'accept', 'properties', 'accept')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'multiple', 'properties', 'multiple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'capture', 'properties', 'capture')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'progressBarValue', 'properties', 'progressBarValue')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        >
        </app-file-uploader-component>
        `
    }
    getFileUploaderEvents(objId) {
        return [
            {
                name: "fileOutput",
                value: { name: null, arguments: {} },
                label: "File Output",
                type: "events",
                inputType: "text",
                linkVariable: false,
                changeableKey: "fileOutput",
                id: objId,
                from: "rightSideBar",
                options: [],
                eventType: '',
                propType: 'fileUploaderEvent'
            },
            // {
            //     name: "onchange",
            //     value: { name: null, arguments: {} },
            //     label: "onchange",
            //     type: "events",
            //     inputType: "text",
            //     linkVariable: false,
            //     changeableKey: "onchange",
            //     id: objId,
            //     from: "rightSideBar",
            //     options: [],
            //     eventType: '',
            //     propType: 'fileUploaderEvent'
            // },
        ]
    }
}