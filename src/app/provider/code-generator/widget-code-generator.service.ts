import { Injectable } from "@angular/core";
import { AngularMaterialData } from "src/app/provider/angularMaterialData";

@Injectable({ providedIn: "root" })
export class WidgetCodeGeneratorService {
    constructor(
        private codeService: AngularMaterialData
    ) { }
     markupGenerator(field, type?) {
         console.log('markupGenerator ===>>', field);
         if (field && field.value) {
             if (["flexLayout", "grid", "panelContent", "panelActions", "panelHeader", "card", "cardContent",
                 "cardAction", "cardFooter", "cardHeader", "cardGroup", "accordion", "toolbar", "toolbarRow", "matExpansionPanel",
                 "stepper", "step", , "sideNav", "sideNavContainer", "sideNavLeft", "sideNavRight", "tabGroup", "tab", "matList",
                 "tabContent", "tabLabel", "nav"].includes(field.type)) {
                 var str = '';
                 for (let i = 0; i < field.value.length; i++) {
                     console.log('markup genrator', field);

                    if (field.value[i].nodeName == '#comment') {

                        str += `\n<!--${field.value[i].nodeValue}-->`
                    }
                    else if (field.type == 'stepper' && type === "stepperFormControl") {
                        str += this.codeService.getFieldCode(field.value[i], 'form', `${field.formControl || (field.type + field.id)}`, type, field.formControl);
                    }
                    else if ((field.type == 'step' && field.stepControl && (type == 'form' || type == 'stepperFormControl')) || (field.type == "step" && field.formControl)) {
                        str += this.codeService.getFieldCode(field.value[i], 'form', `${field.formControl || (field.type + field.id)}`, type, field.formControl);
                    }
                    else if (field.type == 'step') {
                        str += this.codeService.getFieldCode(field.value[i], '', `${field.customName || (field.type + field.id)}`);
                    }
                    else if (field.type == 'tabGroup' || field.type == 'toolbar') {
                        str += this.codeService.getFieldCode(field.value[i], type, `${field.formControl || (field.type + field.id)}`);
                    }

                    else
                        str += this.codeService.getFieldCode(field.value[i], type, `${field.customName || (field.type + field.id)}`);

                }
                return str.trim();
            }
            else if (field.type === "form") {
                var str = '';
                for (let i = 0; i < field.value.length; i++) {
                    console.log('markup genrator', field);
                    if (field.value[i].nodeName == '#comment') {
                        str += `\n<!--${field.value[i].nodeValue}-->`
                    }
                    else {
                        str += this.codeService.getFieldCode(field.value[i], 'form', `${field.customName || (field.type + field.id)}`);
                        // if(str==="undefined"){
                        //   return '';
                        // }
                    }
                }
                return str.trim();
            }
        }
        else {
            return '';
        }
     }
}