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
export class TextareaCodeGenerationService {

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private childCodeGeneratorUtilsService: ChildCodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService,
  ) { }
  getCode(field: any, type: any, formGroup: any, tagsList: any) {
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
          ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}>${this.childCodeGeneratorUtilsService.getLabelTagCode(field, tagsList)}
        <textarea
        matInput
          class="${this.codeGeneratorUtilsService.getClassFromTag(tagsList, '')}${field.id} ${field.class ? field.class : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, '')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'placeholder')}
          ${this.formControlCodeGeneratorService.addValidationAttribute(field)}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'step')}
          ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'minLength')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaDescribedby')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'maxLength')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'pattern')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autocomplete')}
          ${this.codeGeneratorUtilsService.addFormAttr(field)}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'readonly')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'size')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'cdkAutosizeMinRows')}
          ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'cdkAutosizeMaxRows')}
          cdkTextareaAutosize
          #autosize="cdkTextareaAutosize">
        </textarea>${this.formControlCodeGeneratorService.addMatHint(field, 'start')}${this.formControlCodeGeneratorService.addMatHint(field, 'end')}${this.formControlCodeGeneratorService.addAdvSuffix(field, tagsList)}${this.formControlCodeGeneratorService.addAdvPrefix(field, tagsList)}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>`;
  }
}
