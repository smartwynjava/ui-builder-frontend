import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "./code-generator-utils.service";
import { EventsCodeGeneratorService } from "./events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "./flex-properties-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "./global-properties-code-generator.service";
import { NestedComponentCodeGeneratorUtilsService } from "./nested-component-code-generator-utils.service";

@Injectable({
  providedIn: 'root'
})
export class FormControlCodeGeneratorService {

  errors: any = ['required', 'minLength', 'maxLength', 'pattern'];
  validations = ['max', 'min'];

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    public nestedComponents: NestedComponentCodeGeneratorUtilsService
  ) { }

  getFormControl(field: FieldConfig) {
    let formControlProp = field?.properties?.find(p => p.changeableKey === 'formControl');
    return field[formControlProp?.bindedValueKey]  || field.formControl || field.type + field.id;
  }
  addErrorMarkup(field, type, formGroup) {
    let str = '';
    if (field.validation) {
      let classStr = `${this.codeGeneratorUtilsService.addStyle(field, 'Error')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'Error')}${field.id} ${field.classError ? field.classError : ''}"`
      for (let i = 0; i < field.validation.length; i++) {
        if (this.errors.includes(field.validation[i].name)) {
          if (field.validation[i].value) {
            let validationCheck :string = `*ngIf="${formGroup}.controls.${this.getFormControl(field)}.hasError('${field.validation[i].name.toLowerCase()}')"`;
            let validationCheckFC :string = `*ngIf="${this.getFormControl(field)}.hasError('${field.validation[i].name.toLowerCase()}')"`;
            if (field.validation[i + 1].variable && field.validation[i + 1].variable.variableData) {
              if (field.validation[i + 1].variable.variableType === "expression") {
                if (field[field.validation[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.validation[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.codeGeneratorUtilsService.expToHTML(field[field.validation[i + 1].changeableKey]);
                  if (type === "form" && formGroup) {
                    str += `<mat-error ${classStr}  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}     
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    ${validationCheck}>
                    ${ans}
                    </mat-error>`;
                  }
                  else {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')}
                     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheckFC}>
                    ${ans}
                    </mat-error>`;
                  }

                }
                else {
                  if (type === "form" && formGroup) {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheck}>
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }
                  else {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheckFC}>
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }

                }

              }
              else {
                if (type === "form" && formGroup) {
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')}  
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')}  
                  ${validationCheck}>
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
                else {
                  str += `<mat-error  ${classStr} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheckFC}>
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
              }


              i++;
            }
            else {
              if (field.validation[i].value && field.validation[i + 1].value) {
                if (type === "form" && formGroup) {
                  str += `<mat-error ${classStr} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheck}>
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
                else {
                  str += `<mat-error ${classStr} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} ${validationCheckFC}>
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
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

  addAdvSuffix(field, tags) {
    let str = '';
    let classStrSpan = `${this.codeGeneratorUtilsService.addStyle(field, 'SpanSuffix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'SpanSuffix')}${field.id} ${field.classSpanSuffix ? field.classSpanSuffix : ''}"`
    if (field.suffixType === 'span') {
      if (field && field.suffixMessage && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData) {
        if (field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableType === "expression") {
          if (field.suffixType === 'span') {
            str += `<span matSuffix ${classStrSpan}    
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')} 
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')} 
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</span>`
          }
        }
        else {
          if (field.suffixType === 'span') {
            str += `<span matSuffix ${classStrSpan}     
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')} 
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')} 
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData.variableName} }}</span>`
          }
        }
      }
      else if (field.suffixMessage) {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}   
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')}
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>${field.suffixMessage}</span>`;
        }
      }
    }
    else if (field.suffixType == 'mat-icon') {
      if (field.iconIconSuffix || field.svgIconIconSuffix || field.fontSetIconSuffix || field.fontIconIconSuffix) {
        str += `${this.nestedComponents.getIconCode(field, '', '', 'IconSuffix', ['matSuffix'], 'IconSuffix', tags)}`
      }
    }
    return str.trim();
  }

  addAdvPrefix(field, tags) {
    let str = '';
    let classStrIcon = `${this.codeGeneratorUtilsService.addStyle(field, 'IconPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(tags, 'IconPrefix')}${field.id} ${field.classIconPrefix ? field.classIconPrefix : ''}"`
    let classStrSpan = `${this.codeGeneratorUtilsService.addStyle(field, 'SpanPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(tags, 'SpanPrefix')}${field.id} ${field.classSpanPrefix ? field.classSpanPrefix : ''}"`
    if (field.prefixType == 'span') {
      if (field && field.prefixMessage && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData) {
        if (field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableType === "expression") {
          str += `<span matPrefix  ${classStrSpan}    
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanPrefix')}
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanPrefix')}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</span>`
        }
      }
      else if (field.prefixMessage) {
        if (field.prefixType === 'span') {
          str += `<span matPrefix  ${classStrSpan}    
         ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanPrefix')} 
         ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanPrefix')} 
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanPrefix')}>${field.prefixMessage}</span>`;
        } else {
          str += `<mat-icon matPrefix  ${classStrIcon}     
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconPrefix')} 
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconPrefix')} 
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconPrefix')}>${field.prefixMessage}</mat-icon>`;
        }
      }
    }
    else if (field.prefixType == 'mat-icon') {
      if (field.iconIconPrefix || field.svgIconIconPrefix || field.fontSetIconPrefix || field.fontIconIconPrefix) {
        str += `${this.nestedComponents.getIconCode(field, '', '', 'IconPrefix', ['matPrefix'], 'IconPrefix', tags)}`
      }
    }
    return str.trim();

  }

  addSuffix(field) {
    let str = '';
    let classStrIcon = `${this.codeGeneratorUtilsService.addStyle(field, 'IconSuffix')} class=" ${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'IconSuffix')}${field.id} ${field.classIconSuffix ? field.classIconSuffix : ''}"`
    let classStrSpan = `${this.codeGeneratorUtilsService.addStyle(field, 'SpanSuffix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'SpanSuffix')}${field.id} ${field.classSpanSuffix ? field.classSpanSuffix : ''}"`

    if (field && field.suffixMessage && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableType === "expression") {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}    
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')} 
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')} 
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</span>`
        }
        else {
          str += `<mat-icon matSuffix ${classStrIcon}     
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconSuffix')} 
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconSuffix')} 
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</mat-icon>`;
        }
      }
      else {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}     
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')} 
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')} 
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>{{ ${field['suffixMessage']} }}</span>`
        }
        else {
          str += `<mat-icon matSuffix ${classStrIcon}      
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconSuffix')}  
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconSuffix')}  
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconSuffix')}>{{ ${field['suffixMessage']} }}</mat-icon>`;
        }
      }
    }
    else if (field.suffixMessage) {
      if (field.suffixType === 'span') {
        str += `<span matSuffix ${classStrSpan}   
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanSuffix')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanSuffix')}
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanSuffix')}>${field.suffixMessage}</span>`;
      } else {
        str += `<mat-icon matSuffix ${classStrIcon}    
         ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconSuffix')}
         ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconSuffix')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconSuffix')}>${field.suffixMessage}</mat-icon>`;
      }
    }
    return str.trim();
  }

  addPrefix(field) {
    let str = '';
    let classStrIcon = `${this.codeGeneratorUtilsService.addStyle(field, 'IconPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'IconPrefix')}${field.id} ${field.classIconPrefix ? field.classIconPrefix : ''}"`
    let classStrSpan = `${this.codeGeneratorUtilsService.addStyle(field, 'SpanPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'SpanPrefix')}${field.id} ${field.classSpanPrefix ? field.classSpanPrefix : ''}"`
    if (field && field.prefixMessage && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableType === "expression") {
        if (field.prefixType === 'span') {
          str += `<span matPrefix  ${classStrSpan}    
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanPrefix')}
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanPrefix')}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</span>`
        }
        else {
          str += `<mat-icon matPrefix ${classStrIcon}  
             ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconPrefix')} 
             ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconPrefix')} 
             ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</mat-icon>`;
        }
      }
      else {
        if (field.prefixType === 'span') {
          str += `<span matPrefix  ${classStrSpan}    
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanPrefix')} 
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanPrefix')} 
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanPrefix')}>{{ ${field['prefixMessage']} }}</span>`
        }
        else {
          str += `<mat-icon matPrefix  ${classStrIcon} 
              ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconPrefix')} 
              ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconPrefix')} 
              ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconPrefix')}>{{ ${field['prefixMessage']} }}</mat-icon>`;
        }
      }
    }
    else if (field.prefixMessage) {
      if (field.prefixType === 'span') {
        str += `<span matPrefix  ${classStrSpan}    
         ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SpanPrefix')} 
         ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SpanPrefix')} 
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SpanPrefix')}>${field.prefixMessage}</span>`;
      } else {
        str += `<mat-icon matPrefix  ${classStrIcon}     
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'IconPrefix')} 
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'IconPrefix')} 
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'IconPrefix')}>${field.prefixMessage}</mat-icon>`;
      }
    }
    return str.trim();

  }

  addMatHint(field, align) {
    let str = '';
    let propName = align == 'start' ? 'leftHintMessage' : 'rightHintMessage';
    let classKey = align == 'start' ? 'Left' : 'Right';
    if (field) {
      let variable = field.matFormFieldProperties?.find(prop => prop.name === propName)?.variable
      let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'MatHint' + classKey)}${field.id} ${field['classMatHint' + classKey] ? field['classMatHint' + classKey] : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'MatHint' + classKey)}    `;
      if (field[propName] && variable && variable.variableData) {
        if (variable.variableType === "expression") {
          if (variable.variableData.indexOf('{{') >= 0 && variable.variableData.indexOf('}}') >= 0) {
            let ans = this.codeGeneratorUtilsService.expToHTML(variable.variableData.trim());
            str += `<mat-hint ${classStr} align="${align}"
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint' + classKey)} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint' + classKey)} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint' + classKey)}>{{${ans}}}</mat-hint>`

          }
          else
            str += `<mat-hint ${classStr} align="${align}"
                 ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint' + classKey)} 
                 ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint' + classKey)} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint' + classKey)}>{{${variable.variableData}}}</mat-hint>`
        }
        else str += `<mat-hint ${classStr} align="${align}"
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint' + classKey)}
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint' + classKey)}
             ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint' + classKey)}>${field?.matFormFieldProperties?.find(prop => prop.changeableKey === propName)?.value}</mat-hint>`
      }
      else if (field[propName]) {
        str += `<mat-hint ${classStr} align="${align}"
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint' + classKey)}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint' + classKey)}
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint' + classKey)}> ${field[propName]}</mat-hint>`;
      }
    }
    return str.trim();
  }
  addMatHintOld(field) {
    let str = '';
    let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'MatHint')}${field.id} ${field.classMatHint ? field.classMatHint : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'MatHint')}    `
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

  addLabel(field) {
    let str = "";
    if (field && field.customLabel) {
      str += `<mat-label ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >
      ${this.addBindedLabels(field, 'customLabel', 'matFormFieldProperties')}
      </mat-label>`
    }
    else if (field && field.label) {
      str += `<mat-label ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >
      ${this.addBindedLabels(field, 'label', 'matFormFieldProperties')}
      </mat-label>`
    }
    return str.trim();
  }

  addBindedLabels(element: any, property: string, proptype: string) {
    let str = '';
    if (element && element[property]) {
      if (element[proptype] && element[proptype].find(prop => prop.name === property)) {
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            let value = prop.variable.variableData.trim();
            str += '{{' + value + '}}';
          }
          else {
            str += '{{' + this.codeGeneratorUtilsService.parseVariableForBinding(prop.value) + '}}';
          }
        }
        else {
          element[property] ? str += element[property] : '';
        }
      }
    }
    return str.trim();
  }

  addValidationAttribute(field) {
    let str = '';
    if (field.inputType === 'number' || field.inputType === 'date') {
      for (let i = 0; i < field.validation.length; i++) {
        if (this.validations.includes(field.validation[i].changeableKey)) {
          str += field.validation[i].changeableKey + '="' + field[field.validation[i].changeableKey] + '"'
        }
      }
    }
    return str.trim();
  }

  // TODO: move this function into separate file
  getIconCodeNested(field, type, formGroup, tag, extraDirectives, otherTag, tags) {
    let str = "";
    if (field && field['iconType' + tag] === 'fontLigature') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(tags, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.globalPropertiesCodeGeneratorService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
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
       >
      ${this.codeGeneratorUtilsService.addBindedLabels(field, "icon" + tag, "properties")}
      </mat-icon>`
    }
    else if (field && field['iconType' + tag] === 'fontGlyph') {
      str += `<mat-icon 
      class="${this.codeGeneratorUtilsService.getClassFromTag(tags, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontIcon" + tag, "properties", "fontIcon")}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.globalPropertiesCodeGeneratorService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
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
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.globalPropertiesCodeGeneratorService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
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
  
  generateFormControlStr(field, type, tag?:string) {
    var str = '';
    let formControlProp = field?.properties?.find(p => {
      if(tag){
        return p.changeableKey === "formControl" + tag
      }
      return p.changeableKey == 'formControl'
    }
    );

    let formIdentifyingKey = "";
    if(tag){
      formIdentifyingKey = "formControl" + tag;
    }
    else{
      formIdentifyingKey = "formControl"
    }
    if (field && field[formIdentifyingKey] && type === '') {
      if (formControlProp.bindedValueKey && field[formControlProp.bindedValueKey]) {
        str += `[formControl]= "${field[formControlProp.bindedValueKey]}"`;
      }
      else {
        str += `[formControl]= "${field[formIdentifyingKey] || (field.type + field.id)}"`;
      }
    }
    if (field && field[formIdentifyingKey] && (type === 'form' || type === 'step')) {
      if (formControlProp.bindedValueKey && field[formControlProp.bindedValueKey]) {
        str += `formControlName = "${field[formControlProp.bindedValueKey]}"`;
      }
      else {
        str += `formControlName = "${field[formIdentifyingKey] || (field.type + field.id)}"`;
      }

    }
    return str.trim();
  }
  generateFormGroupStr(field, type) {
    var str = '';
    if (field.formControl && type === '') {
      str += `[formGroup]= "${field.formControl || (field.type + field.id)}"`;
    }
    if (field.formControl && (type === 'form' || type === 'step')) {
      str += `formGroupName = "${field.formControl || (field.type + field.id)}"`;

    }
    return str.trim();
  }
}