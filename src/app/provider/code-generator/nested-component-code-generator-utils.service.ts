import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from './code-generator-utils.service';
import { EventsCodeGeneratorService } from './events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from './flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from './form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from './global-properties-code-generator.service';

@Injectable({
    providedIn: 'root'
})
export class NestedComponentCodeGeneratorUtilsService {

    constructor(
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    ) { }

    getIconCode(field, type, formGroup, tag, extraDirectives, otherTag, tags) {
        let str = "";
        if (field && field['iconType' + tag] === 'fontLigature') {
            str += `<mat-icon
            class="${this.codeGeneratorUtilsService.getClassFromTag(tags, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', otherTag)}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
            ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
            ${this.codeGeneratorUtilsService.addIdAttr(field)}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
            ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
            ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
            ${this.codeGeneratorUtilsService.addMatBadgeAttr(field)}
       >
      ${this.codeGeneratorUtilsService.addBindedLabels(field, "icon" + tag, "properties")}
      </mat-icon>`
        }
        else if (field && field['iconType' + tag] === 'fontGlyph') {
            str += `<mat-icon 
      class="${this.codeGeneratorUtilsService.getClassFromTag(tags, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontIcon" + tag, "properties", "fontIcon")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', otherTag)}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
       ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
       ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
       ></mat-icon>`
        }
        else if (field && field['iconType' + tag] === 'svgIcon') {
            str += `<mat-icon 
      class="${this.codeGeneratorUtilsService.getClassFromTag(tags, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "svgIcon" + tag, "properties", "svgIcon")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', otherTag)}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
       ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
       ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
       ></mat-icon>`
        }
        return str;
    }
}