import { Injectable } from "@angular/core";
import { ComponentData } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class DialogScriptParser {

    constructor() { }

    getNameFromFunctionBody(functionBody: string): string {
        const regExp = /this.dialog.open\((\w+)/;
        const match = functionBody.match(regExp);
        const dialogName = match ? match[1] : '';
        return dialogName ? dialogName.charAt(0).toLowerCase() + dialogName.substring(1) : '';
    }
}
