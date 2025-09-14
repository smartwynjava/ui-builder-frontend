import { Injectable } from "@angular/core";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetTag } from "../tag";

@Injectable({ providedIn: 'root' })
export class DialogMarkupGenerator {

    constructor(
        private markupGeneratorUtil: MarkupGeneratorUtilService,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService
    ) { }

    getTitleCode(field: FieldConfig, parentService, tags: WidgetTag): string {
        if (field?.addTitle && field?.value?.length > 0 && field.value[0]?.value?.length > 0) {
            return `<div mat-dialog-title
            class="${this.codeGeneratorUtilsService.getClassFromTag(tags, 'Title')}${field.id} ${field.class ? field.class : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, 'Title')}
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Title')}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Title')}
            >${this.markupGeneratorUtil.getControlsStr(field.value[0].value, parentService)}</div>`
        }
        return '';
    }

    getContentCode(field: FieldConfig, parentService, tags: WidgetTag): string {
        let controlsStr = `${this.markupGeneratorUtil.getControlsStr(field.value[1].value, parentService)}`;
        let otherPropsStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(tags, 'Content')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'Title')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Content')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Content')}`
        if (field?.value?.length > 0 && field.value[1]?.value?.length > 0) {
            if (field?.addContent) {
                return `<mat-dialog-content
                ${otherPropsStr}
                >${controlsStr}</mat-dialog-content>`
            }
            else if (!field?.addContent) {
                return `<div ${otherPropsStr}>${controlsStr}</div>`
            }
        }
        return '';
    }

    getActionsCode(field: FieldConfig, parentService, tags: WidgetTag): string {
        if (field?.addActions && field?.value?.length > 0 && field.value[2]?.value?.length > 0) {
            return `<mat-dialog-actions ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'alignActions','properties','align')}
            class="${this.codeGeneratorUtilsService.getClassFromTag(tags, 'Actions')}${field.id} ${field.class ? field.class : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, 'Actions')}
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Actions')}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Actions')}
            >${this.markupGeneratorUtil.getControlsStr(field.value[2].value, parentService)}</mat-dialog-actions>`
        }
        return '';
    }
}