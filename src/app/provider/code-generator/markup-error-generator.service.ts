import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from './code-generator-utils.service';
import { EventsCodeGeneratorService } from './events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from './flex-properties-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from './global-properties-code-generator.service';

@Injectable({
  providedIn: 'root'
})
export class MarkupErrorGeneratorService {

  constructor(
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService
  ) { }
  errorArray: any = ['required', 'minLength', 'maxLength', 'pattern'];
  addErrorMarkup(field,type,formGroup, classStr?) {
    let str = '';
    if (field.validation) {
      //let classStr=`${this.codeGeneratorUtilsService.addStyle(field,'Error')} class="${this.codeGeneratorUtilsService.getClassFromTag(field.type,'Error')}${field.id} ${field.classError ? field.classError : ''}"`
      for (let i = 0; i < field.validation.length; i++) {
        if (this.errorArray.includes(field.validation[i].name)) {
          if (field.validation[i].value) {
            if (field.validation[i + 1].variable && field.validation[i + 1].variable.variableData) {
              if (field.validation[i + 1].variable.variableType === "expression") {
                if (field[field.validation[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.validation[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.codeGeneratorUtilsService.expToHTML(field[field.validation[i + 1].changeableKey]);
                  if(type==="form" && formGroup){
                    str += `<mat-error ${classStr}  ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                    *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }
                  else{
                    str += `<mat-error ${classStr}
                    ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }

                }
                else{
                  if(type==="form" && formGroup){
                    str += `<mat-error ${classStr}
                    ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }
                  else{
                    str += `<mat-error ${classStr}
                    ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }

                }

              }
              else {
                if(type==="form" && formGroup){
                  str += `<mat-error ${classStr} ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')}
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                  *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
                else{
                  str += `<mat-error  ${classStr}
                  ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
              }


              i++;
            }
            else {
              if (field.validation[i].value && field.validation[i + 1].value) {
                if(type==="form" && formGroup){
                  str += `<mat-error ${classStr}
                  ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
                else{
                  str += `<mat-error ${classStr}
                  ${this.eventsCodeGeneratorService.generateEventString(field,'','Error')}
                  ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field,'','Error')}
                  ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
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
}
