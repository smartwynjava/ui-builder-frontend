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
export class RangePickerCodeGenerationService {

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private childCodeGeneratorUtilsService: ChildCodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService,
    private dpCommonCodeGeneratorService: DatepickerCommonService,
  ) { }
  getRangePickerCode(field, type, formGroup, tagsList): string {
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
      <mat-date-range-input
      matInput  [rangePicker]="${field.for}"
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "min")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "max")}
        ${this.addComparisonSTR(field, "comparisonEnd")}
        ${this.addComparisonSTR(field, "comparisonStart")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, "separator")}
        ${this.addDateFilterAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabled')}
        ${this.formControlCodeGeneratorService.addValidationAttribute(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autocomplete')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'dirname')}
        ${this.codeGeneratorUtilsService.addFormAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'readonly')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'size')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        >
        <input matStartDate
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'InputStart')}${field.id} ${field.classInputStart ? field.classInputStart : ''}"
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'InputStart')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'InputStart')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'InputStart')}
        ${this.codeGeneratorUtilsService.addStyle(field, 'InputStart')}
        ${this.formControlCodeGeneratorService.generateFormControlStr(field, type, 'Start')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'errorStateMatcherStart')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabledStart')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'placeholderStart')}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'startDate', '')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'requiredStart')}
          >
        <input matEndDate
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'InputEnd')}${field.id} ${field.classInputEnd ? field.classInputEnd : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'InputEnd')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'InputEnd')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'InputEnd')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'InputEnd')}
        ${this.formControlCodeGeneratorService.generateFormControlStr(field, type, 'End')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disabledEnd')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'placeholderEnd')}
          ${this.eventsCodeGeneratorService.generateEventString(field, 'endDate', '')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'requiredEnd')}
         >
        </mat-date-range-input>${this.addErrorMarkupStart(field, tagsList)}${this.addErrorMarkupEnd(field, tagsList)}${this.dpCommonCodeGeneratorService.addToggleStr(field,tagsList)}
        <mat-date-range-picker #${field.for}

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
        ${this.eventsCodeGeneratorService.generateEventString(field, 'dateRangePicker', 'DateRangePicker')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DateRangePicker')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'DateRangePicker')}
        >${this.actionButtonRangeSTR(field,tagsList)}
        </mat-date-range-picker>${this.formControlCodeGeneratorService.addMatHint(field,'start')}${this.formControlCodeGeneratorService.addMatHint(field,'end')}${this.formControlCodeGeneratorService.addAdvSuffix(field,tagsList)}${this.formControlCodeGeneratorService.addAdvPrefix(field,tagsList)} ${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>`
  }
  generateFormControlStart(field, type) {
    var str = '';
    if (field.formControlStart && type === '') {
      str += `[formControl] = "${field.formControlStart || ('start' + field.type + field.id)}"`;
    }
    else if (field.formControlStart && type === 'form') {
      str += `formControlName = "${field.formControlStart || ('start' + field.type + field.id)}"`;
    }
    return str.trim();
  }
  generateFormControlEnd(field, type) {
    var str = '';
    if (field.formControlEnd && type === '') {
      str += `[formControl] = "${field.formControlEnd || ('end' + field.type + field.id)}"`;
    }
    else if (field.formControlEnd && type === 'form') {
      str += `formControlName = "${field.formControlEnd || ('end' + field.type + field.id)}"`;
    }
    return str.trim();
  }
  addComparisonSTR(field: any, type: string) {
    let str = "";
    if (field && field.comparisonStart && type === "comparisonStart") {
      if (field.properties.find(prop => prop.name === "comparisonStart").variable && field.properties.find(prop => prop.name === "comparisonStart").variable.variableData) {
        if (field.properties.find(prop => prop.name === "comparisonStart").variable.variableType === "expression") {
          if (field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.indexOf('{{') >= 0
            && field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.indexOf('}}') >= 0) {
            let ans = this.codeGeneratorUtilsService.expToHTML(field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.trim());
            // str += `{{${ans}}}`
            str += `[comparisonStart]="${ans}"`;


          }
          else
            str += `[comparisonStart]="${field.properties.find(prop => prop.name === "comparisonStart").variable.variableData}"`;
        }
        else str += `[comparisonStart]="${field['comparisonStart']}"`;
      }
      else {
        str += `[comparisonStart]="comparisonStart${field.id}"`;
      }
    }
    if (field && field.comparisonEnd && type === "comparisonEnd") {
      if (field.properties.find(prop => prop.name === "comparisonEnd").variable && field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData) {
        if (field.properties.find(prop => prop.name === "comparisonEnd").variable.variableType === "expression") {
          if (field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.indexOf('{{') >= 0
            && field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.indexOf('}}') >= 0) {
            let ans = this.codeGeneratorUtilsService.expToHTML(field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.trim());
            // str += `{{${ans}}}`
            str += `[comparisonEnd]="${ans}"`;
          }
          else
            str += `[comparisonEnd]="${field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData}"`;
        }
        else str += `[comparisonEnd]="${field['comparisonEnd']}"`;
      }
      else {
        str += `[comparisonEnd]="comparisonEnd${field.id}"`;
      }
    }
    return str.trim();
  }
  addDateFilterAttr(field: any) {
    let str = '';
    if (field && field.dateFilter) {
      str += `[matDatepickerFilter]="${field.dateFilter}"`;
    }
    return str.trim();
  }
  addErrorMarkupStart(field, tagsList) {
    let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'Error')}${field.id} ${field.classError ? field.classError : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'Error')}`
    let str = '';
    if (field.properties) {
      for (let i = 0; i < field.properties.length; i++) {
        if (field.properties[i].name === "requiredStart" && field.requiredStart) {
          if (field.properties[i].value) {
            if (field.properties[i + 1].variable && field.properties[i + 1].variable.variableData) {
              if (field.properties[i + 1].variable.variableType === "expression") {
                if (field[field.properties[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.properties[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.codeGeneratorUtilsService.expToHTML(field[field.properties[i + 1].changeableKey]);
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
                ${ans}
                </mat-error>`;
                }
                else
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}   *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
              {{${field[field.properties[i + 1].changeableKey]}}}
              </mat-error>`;
              }
              else str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
             {{${field[field.properties[i + 1].changeableKey]}}}
           </mat-error>`;


              i++;
            }
            else {
              if (field.properties[i].value && field.properties[i + 1].value) {
                str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
                ${field.properties[i + 1].value}
                </mat-error>`;
                i++;
              }
            }
          }
        }
      }
    }
    // console.log('str ==>>', str);

    return str.trim();
  }
  addErrorMarkupEnd(field, tagsList) {
    let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, 'Error')}${field.id} ${field.classError ? field.classError : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'Error')}`;
    let str = '';
    if (field.properties) {
      for (let i = 0; i < field.properties.length; i++) {
        if (field.properties[i].name === "requiredEnd" && field.requiredEnd) {
          if (field.properties[i].value) {
            if (field.properties[i + 1].variable && field.properties[i + 1].variable.variableData) {
              if (field.properties[i + 1].variable.variableType === "expression") {
                if (field[field.properties[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.properties[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.codeGeneratorUtilsService.expToHTML(field[field.properties[i + 1].changeableKey]);
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
                ${ans}
                </mat-error>`;
                }
                else
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
              {{${field[field.properties[i + 1].changeableKey]}}}
              </mat-error>`;
              }
              else str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
             {{${field[field.properties[i + 1].changeableKey]}}}
           </mat-error>`;


              i++;
            }
            else {
              if (field.properties[i].value && field.properties[i + 1].value) {
                str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
                ${field.properties[i + 1].value}
                </mat-error>`;
                i++;
              }
            }
          }
        }
      }
    }
    return str.trim();
  }
  actionButtonRangeSTR(field: any,tagsList) {
    let str = '';
    if (field.labelAction || field.labelCancel) {
      str += `<mat-date-range-picker-actions
      >${this.getCancelRangeSTR(field, tagsList)}${this.getApplyRangeSTR(field,tagsList)}
      </mat-date-range-picker-actions>`
    }
    return str.trim();
  }
  getCancelRangeSTR(field: any,tagsList) {
    let str = '';
    if (field.labelCancel) {
      str += `${this.dpCommonCodeGeneratorService.getButtonNestedCode(field, 'ButtonCancel', 'Cancel', ['matDateRangePickerCancel'],tagsList)}`;

    }
    return str.trim();
  }
  getApplyRangeSTR(field: any,tagsList) {
    let str = '';
    if (field.labelApply) {
      str += `${this.dpCommonCodeGeneratorService.getButtonNestedCode(field, 'ButtonApply', 'Apply', ['matDateRangePickerApply'],tagsList)}`;
    }
    return str.trim();
  }
}
