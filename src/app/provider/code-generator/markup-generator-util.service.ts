import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";



@Injectable({
    providedIn: 'root'
})
export class MarkupGeneratorUtilService {
    constructor() { }
    
    getControlsStr(controls: FieldConfig[], parentService): string {
        let controlsStr: string = "";
        for (let j = 0; j < controls?.length; j++) {
            const control = controls[j];
            if (control.nodeName == '#comment') {
                controlsStr += `\n<!--${control.nodeValue}-->`
            }
            controlsStr += parentService.getFieldCode(control, '', `${control?.customName || (control?.type + control?.id)}`)
        }
        return controlsStr;
    }
}

