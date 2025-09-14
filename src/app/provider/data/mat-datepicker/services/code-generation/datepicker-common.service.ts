import { Injectable } from '@angular/core';
import { ChildCodeGeneratorUtilsService } from 'src/app/provider/code-generator/child-code-generator-utils.service';
import { CodeGeneratorUtilsService } from 'src/app/provider/code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from 'src/app/provider/code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from 'src/app/provider/code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from 'src/app/provider/code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from 'src/app/provider/code-generator/global-properties-code-generator.service';

@Injectable({
  providedIn: 'root'
})
export class DatepickerCommonService {

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private childCodeGeneratorUtilsService: ChildCodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService,
  ) { }
  addToggleStr(field: any, tagsList) {
    let str = '';
    if (field.iconPosition && field.iconPosition === "matSuffix") {
      str += `<mat-datepicker-toggle
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'DatepickerToggle')}${field.id} ${field.classDatepickerToggle ? field.classDatepickerToggle : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'DatepickerToggle')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'DatepickerToggle')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DatepickerToggle')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'DatepickerToggle')}
      matSuffix [for]="${field.for}"
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabledToggle')}>${this.addIconStr(field, tagsList)}
      </mat-datepicker-toggle>`;
    }
    else if (field.iconPosition && field.iconPosition === "matPrefix") {
      str += `<mat-datepicker-toggle matPrefix [for]="${field.for}"
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'DatepickerToggle')}${field.id} ${field.classDatepickerToggle ? field.classDatepickerToggle : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'DatepickerToggle')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'DatepickerToggle')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DatepickerToggle')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'DatepickerToggle')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabledToggle')}>${this.addIconStr(field, tagsList)}
      </mat-datepicker-toggle>`;
    }
    return str.trim();
  }
  addIconStr(field: any, tagsList) {
    let str = '';
    if (field.iconIconToggle || field.svgIconIconToggle || field.fontSetIconToggle || field.fontIconIconToggle) {
      str += `${this.formControlCodeGeneratorService.getIconCodeNested(field, '', '', 'IconToggle', ['matDatepickerToggleIcon'], 'IconToggle', tagsList)}`
    }
    return str.trim();
  }
  addcalendarHeaderStr(field: any) {
    let str = '';
    if (field.calendarHeaderComponent && field.calendarHeaderComponent !== null) {
      str += `[calendarHeaderComponent]="${field.calendarHeaderComponent}"`;
    }
    return str.trim();
  }
  getButtonNestedCode(field, tagClass, tag, extraDirectives, tagsList) {
    return `
    <button mat-button
        ${this.codeGeneratorUtilsService.addIdAttr(field)}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inputType' + tag, 'properties', 'type')}
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, tagClass)}${field.id} ${field['class' + tagClass] ? field['class' + tagClass] : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, tagClass)}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', tagClass)}
        ${this.addButtondirectiveNested(field, tag)}
        ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple' + tag, 'properties', 'disableripple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled' + tag, 'properties', 'disabled')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabel' + tag, 'properties', 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledby' + tag, 'properties', 'ariaLabelledby')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaDisabled' + tag, 'properties', 'ariaDisabled')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "matFormFieldColor" + tag, "properties", "color")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus' + tag, 'properties', 'autofocus')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'formaction' + tag, 'properties', 'formaction')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'formenctype' + tag, 'properties', 'formenctype')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'formmethod' + tag, 'properties', 'formmethod')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'formnovalidate' + tag, 'properties', 'formnovalidate')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'formtarget' + tag, 'properties', 'formtarget')}
        ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}>
        ${this.addIconButtonNested(field, tag)}
        ${this.addLabelButtonNested(field, tag)}
        </button>`.trim();
  }
  addButtondirectiveNested(field, tag) {
    let str = '';
    if (field['btnDirective' + tag]) {
      switch (field['btnDirective' + tag]) {
        case 'mat-button': str += 'mat-button';
          break;
        case 'mat-raised-button': str += 'mat-raised-button';
          break;
        case 'mat-flat-button': str += 'mat-flat-button';
          break;
        case 'mat-stroked-button': str += 'mat-stroked-button';
          break;
        case 'mat-icon-button': str += 'mat-icon-button';
          break;
        case 'mat-fab': str += 'mat-fab';
          break;
        case 'mat-mini-fab': str += 'mat-mini-fab';
          break;
      }
    }
    return str.trim();
  }
  addIconButtonNested(field: any, tag) {
    let str = "";
    if (field && field['icon' + tag]) {
      str += `<mat-icon>${this.codeGeneratorUtilsService.addBindedLabels(field, "icon" + tag, "properties")}</mat-icon>`;
    }
    return str.trim();
  }
  addLabelButtonNested(field, tag) {
    let str = '';
    if (field && field['label' + tag]) {
      str += ` ${this.codeGeneratorUtilsService.addBindedLabels(field, "label" + tag, "properties")}`;
    }
    return str.trim();
  }
}
