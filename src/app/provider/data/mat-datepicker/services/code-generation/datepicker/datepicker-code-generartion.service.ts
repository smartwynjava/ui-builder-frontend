import { Injectable } from '@angular/core';
import { ChildCodeGeneratorUtilsService } from 'src/app/provider/code-generator/child-code-generator-utils.service';
import { CodeGeneratorUtilsService } from 'src/app/provider/code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from 'src/app/provider/code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from 'src/app/provider/code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from 'src/app/provider/code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from 'src/app/provider/code-generator/global-properties-code-generator.service';
import { DatepickerCommonService } from '../datepicker-common.service';

@Injectable({
  providedIn: 'root'
})
export class DatepickerCodeGenerartionService {

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private childCodeGeneratorUtilsService: ChildCodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService,
    private dpCommonCodeGeneratorService: DatepickerCommonService,

  ) { }
  getDatePickerCode(field, type, formGroup, tagsList): string {
    return `
    <mat-form-field
    class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'MatFormField')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatFormField')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatFormField')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatFormField')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'floatLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hintLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'appearance')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}>
        ${this.childCodeGeneratorUtilsService.getLabelTagCode(field, tagsList)}
    <input matInput  [matDatepicker]="${field.for}"
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'Input')}${field.id} ${field.classInput ? field.classInput : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'Input')}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'datePickerInput', 'Input')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "disabled")}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Input')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Input')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "min")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "max")}
        ${this.addDateFilterAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'placeholder')}
        ${this.formControlCodeGeneratorService.addValidationAttribute(field)}
        ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autocomplete')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'readonly')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'size')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}>
        ${this.dpCommonCodeGeneratorService.addToggleStr(field,tagsList)}
    <mat-datepicker #${field.for}
        ${this.dpCommonCodeGeneratorService.addcalendarHeaderStr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "datePickerColor")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "panelClass")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "dateClass")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "calendarClass")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "opened")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "restoreFocus")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "startAt")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "startView")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "touchUi")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "xPosition")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "yPosition")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "disabledPicker")}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'datePicker', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        >${this.actionButtonSTR(field,tagsList)}
        </mat-datepicker>${this.formControlCodeGeneratorService.addMatHint(field,'start')}${this.formControlCodeGeneratorService.addMatHint(field,'end')}${this.formControlCodeGeneratorService.addAdvSuffix(field,tagsList)}${this.formControlCodeGeneratorService.addAdvPrefix(field,tagsList)}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>`
  }
  addDateFilterAttr(field: any) {
    let str = '';
    if (field && field.dateFilter) {
      str += `[matDatepickerFilter]="${field.dateFilter}"`;
    }
    return str.trim();
  }
  actionButtonSTR(field: any,tagsList) {
    let str = '';
    if (field.labelApply || field.labelCancel) {
      str += `<mat-datepicker-actions
      >${this.getCancelSTR(field,tagsList)}${this.getApplySTR(field,tagsList)}
      </mat-datepicker-actions>`
    }
    return str.trim();
  }
  getCancelSTR(field: any, tagsList) {
    let str = '';
    if (field.labelCancel) {
      str += `${this.dpCommonCodeGeneratorService.getButtonNestedCode(field, 'ButtonCancel', 'Cancel', ['matDatepickerCancel'],tagsList)}`;

    }
    return str.trim();
  }
  getApplySTR(field: any, tagsList) {
    let str = '';
    if (field.labelApply) {
      str += `${this.dpCommonCodeGeneratorService.getButtonNestedCode(field, 'ButtonApply', 'Apply', ['matDatepickerApply'], tagsList)}`;

    }
    return str.trim();
  }
}
