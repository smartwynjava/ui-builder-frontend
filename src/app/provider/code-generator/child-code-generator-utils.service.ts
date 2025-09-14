import { Injectable } from "@angular/core";
import { EventsCodeGeneratorService } from "./events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "./global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "./flex-properties-code-generator.service";
import { CodeGeneratorUtilsService } from "./code-generator-utils.service";


@Injectable({
  providedIn: 'root'
})
export class ChildCodeGeneratorUtilsService {
  constructor(
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService
  ) { }

  createOptGroupOROptionsStr(data, type, tagList) {
    let html = "";
    if (data.matOptGroup && data.matOptGroup.length > 0) {
      let index = data.properties.findIndex(prop => prop.changeableKey === 'matOptGroup')
      // let index2 = data.properties.findIndex(prop => prop.changeableKey === 'optGroupLabel')
      // let index3 = data.properties.findIndex(prop => prop.changeableKey === 'optGroupDisable')

      html = `<mat-optgroup
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'OptGroup')}${data.id} ${data.classOptGroup ? data.classOptGroup : ''}"
      ${this.codeGeneratorUtilsService.addStyle(data, 'OptGroup')}
      ${this.eventsCodeGeneratorService.generateEventString(data, '', 'OptGroup')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'OptGroup')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'OptGroup')}
      *ngFor="let group of ${data.properties[index].variable.variableData.variableName}"
        ${data.optGroupLabel ? (`[label]="${data.optGroupLabel}"`) : ''}
        ${data.optGroupDisable ? `[disabled]="${data.optGroupDisable}"` : ''}>
      ${this.getGroupOptions(data, type, tagList)}
      </mat-optgroup>`    }
    if (!data.matOptGroup) {
      let variableData = data.properties.find(prop => prop.changeableKey === 'options')?.variable?.variableData;
      if (type === 'select' && data.name !== 'radioButton' &&
        (variableData?.targetAction === "serviceVariable" || variableData?.targetAction === "restApi")) {
        html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')}
        *ngFor="let item of ${variableData.variableName}"
        ${this.codeGeneratorUtilsService.getStrProp(data, 'customIdOptions', 'id')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'disabledOptions', 'disabled')}
        >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
      }
      if (type === 'radio' && data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "restApi")) {
        let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
        html = `<mat-radio-button
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelRadio')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
      ${this.eventsCodeGeneratorService.generateEventString(data, '', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', '')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', '')}
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, '')}${data.id} ${data.class ? data.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(data, '')}
      ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.eventsCodeGeneratorService.generateEventString(data, 'RadioButton', '')} >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-radio-button>`;
      }
      else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
        let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
        if (type == 'select') {
          html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        *ngFor="let item of ${optionss}"
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'customIdOptions', 'id')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'disabledOptions', 'disabled')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
        }
        else if (type == 'radio') {
          html = `<mat-radio-button
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', '')}
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, '')}${data.id} ${data.class ? data.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, '')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.eventsCodeGeneratorService.generateEventString(data, 'RadioButton', '')} >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-radio-button>`;
        }
      }
    }
    return html;
  }
  getGroupOptions(data, type, tagList) {
    let html = '';
    if (type === 'select' && data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "restApi")) {
      let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      let opt = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
      html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')}  *ngFor="let item of group[${optionss ? optionss : "'" + opt + "'"}]">${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
    }
    else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
      let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      let opt = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
      if (type == 'select') {
        html = `<mat-option
          class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
          ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
          ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
          ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of group[${optionss ? optionss : "'" + opt + "'"}]">${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
      }

    }
    return html;
  }
  addMatHint(field, tagList) {
    let str = '';
    let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'MatHint')}${field.id} ${field.classMatHint ? field.classMatHint : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'MatHint')}    `
    if (field && field.hintMessage && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableType === "expression") {
        if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('{{') >= 0
          && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.codeGeneratorUtilsService.expToHTML(field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.trim());
          str += `<mat-hint ${classStr}
              ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
              ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
              ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${ans}}}</mat-hint>`

        }
        else
          str += `<mat-hint ${classStr}
             ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
             ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
              ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData}}}</mat-hint>`
      }
      else str += `<mat-hint ${classStr}
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${field['hintMessage']}}}</mat-label>`

    }
    else if (field.hintMessage) {
      str += `<mat-hint ${classStr}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}> ${field.hintMessage}</mat-hint>`;
    }
    return str.trim();
  }
  getLabelTagCode(field, tagList: {}) {
    let str = '';
    if (field.label) {
      str += `<mat-label
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >${this.codeGeneratorUtilsService.addBindedLabels(field, "label", "matFormFieldProperties")}</mat-label>`;
    }
    return str.trim();
  }
}