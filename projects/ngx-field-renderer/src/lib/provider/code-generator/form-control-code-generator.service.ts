import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "./code-generator-utils.service";
import { EventsCodeGeneratorService } from "./events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "./flex-properties-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "./global-properties-code-generator.service";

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
  ) { }

  addErrorMarkup(field, type, formGroup) {
    let str = '';
    if (field.validation) {
      let classStr = `${this.codeGeneratorUtilsService.addStyle(field, 'Error')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'Error')}${field.id} ${field.classError ? field.classError : ''}"`
      for (let i = 0; i < field.validation.length; i++) {
        if (this.errors.includes(field.validation[i].name)) {
          if (field.validation[i].value) {
            if (field.validation[i + 1].variable && field.validation[i + 1].variable.variableData) {
              if (field.validation[i + 1].variable.variableType === "expression") {
                if (field[field.validation[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.validation[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.codeGeneratorUtilsService.expToHTML(field[field.validation[i + 1].changeableKey]);
                  if (type === "form" && formGroup) {
                    str += `<mat-error ${classStr}  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}     
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }
                  else {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')}
                     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }

                }
                else {
                  if (type === "form" && formGroup) {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }
                  else {
                    str += `<mat-error ${classStr} 
                    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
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
                  *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
                else {
                  str += `<mat-error  ${classStr} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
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
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
                else {
                  str += `<mat-error ${classStr} 
                  ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Error')} 
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Error')} 
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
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

  addAdvSuffix(field) {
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
        str += `${this.getIconCodeNested(field, '', '', 'IconSuffix', ['matSuffix'], 'IconSuffix', 'input')}`
      }
    }
    return str.trim();
  }

  addAdvPrefix(field) {
    let str = '';
    let classStrIcon = `${this.codeGeneratorUtilsService.addStyle(field, 'IconPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'IconPrefix')}${field.id} ${field.classIconPrefix ? field.classIconPrefix : ''}"`
    let classStrSpan = `${this.codeGeneratorUtilsService.addStyle(field, 'SpanPrefix')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.tags, 'SpanPrefix')}${field.id} ${field.classSpanPrefix ? field.classSpanPrefix : ''}"`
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
        str += `${this.getIconCodeNested(field, '', '', 'IconPrefix', ['matPrefix'], 'IconPrefix', 'input')}`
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

  addMatHint(field) {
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
  getIconCodeNested(field, type, formGroup, tag, extraDirectives, otherTag, widget) {
    let str = "";
    if (field && field['iconType' + tag] === 'fontLigature') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(widget, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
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
      class="${this.codeGeneratorUtilsService.getClassFromTag(widget, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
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
      class="${this.codeGeneratorUtilsService.getClassFromTag(widget, otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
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
}