import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { defaultVariableData } from "../attributes.service";

@Injectable({ providedIn: 'root' })
export class SnackbarConfigProps {

    constructor() { }

    getConfigProps(objId: string): FieldConfig[] {
        return [
            {
                name: "data",
                value: null,
                label: "data",
                type: "input",
                inputType: "text",
                changeableKey: "data",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "object",
                linkVariable: true,
                readonly: true,
                variable: { ...defaultVariableData }
            },
            {
                name: "panelClass",
                value: null,
                label: "panelClass",
                type: "input",
                inputType: "text",
                changeableKey: "panelClass",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "list",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "announcementMessage",
                value: null,
                label: "announcementMessage",
                type: "input",
                inputType: "text",
                changeableKey: "announcementMessage",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "duration",
                value: null,
                label: "duration",
                type: "input",
                inputType: "number",
                changeableKey: "duration",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: 'horizontalPosition',
                value: 'start',
                label: 'horizontalPosition',
                type: 'select',
                options: ["start", "center", "end", "left", "right"],
                inputType: 'text',
                linkVariable: true,
                changeableKey: 'horizontalPosition',
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: 'configProp',
                list: "simple",
                variable: { ...defaultVariableData },
            },
            {
                name: 'verticalPosition',
                value: 'top',
                label: 'verticalPosition',
                type: 'select',
                options: ["top", "bottom"],
                inputType: 'text',
                linkVariable: true,
                changeableKey: 'verticalPosition',
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: 'configProp',
                list: "simple",
                variable: { ...defaultVariableData },
            },

        ]
    }
}