import { Injectable } from "@angular/core";
import { ComponentData } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class BottomSheetScriptParser {

    constructor() { }

    getNameFromFunctionBody(functionBody: string): string {
        const regExp = /this.bottomSheet.open\((\w+)/;
        const match = functionBody.match(regExp);
        const name = match ? match[1] : '';
        return name ? name.charAt(0).toLowerCase() + name.substring(1) : '';
    }
}
