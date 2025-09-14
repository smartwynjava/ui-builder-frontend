import { Injectable } from "@angular/core";
import { ComponentData } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class SnackbarScriptParser {

    constructor() { }

    getNameFromFunctionBody(functionBody: string): string {
        const regExp = /this.snackbar.openFromComponent\((\w+)/;
        const match = functionBody.match(regExp);
        const name = match ? match[1] : '';
        return name ? name.charAt(0).toLowerCase() + name.substring(1) : '';
    }

    getSnackbarMessage(functionBody: string): { message: string, action: string } {
        const regex = /this\.snackbar\.open\(\s*"([^"]*)"\s*,\s*"([^"]*)"\s*(,\s*config\s*)?\);/;
        const matches = functionBody.match(regex);
        const message = matches[1];
        const action = matches[2];
        return {
            message: message,
            action: action
        }
    }
}
