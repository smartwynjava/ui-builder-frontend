import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { defaultVariableData } from "../attributes.service";

@Injectable({ providedIn: 'root' })
export class BottomSheetConfigProps {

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
                name: "hasBackdrop",
                value: true,
                label: "hasBackdrop",
                type: "checkbox",
                changeableKey: "hasBackdrop",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "backdropClass",
                value: null,
                label: "backdropClass",
                type: "input",
                inputType: "text",
                changeableKey: "backdropClass",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "list",
                linkVariable: true,
                readonly: false,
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
                name: "disableClose",
                value: false,
                label: "disableClose",
                type: "checkbox",
                changeableKey: "disableClose",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "closeOnNavigation",
                value: false,
                label: "closeOnNavigation",
                type: "checkbox",
                changeableKey: "closeOnNavigation",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "restoreFocus",
                value: false,
                label: "restoreFocus",
                type: "checkbox",
                changeableKey: "restoreFocus",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "autoFocus",
                value: false,
                label: "autoFocus",
                type: "checkbox",
                changeableKey: "autoFocus",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "ariaLabel",
                value: null,
                label: "ariaLabel",
                type: "input",
                inputType: "text",
                changeableKey: "ariaLabel",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
            {
                name: "ariaModal",
                value: false,
                label: "ariaModal",
                type: "checkbox",
                changeableKey: "ariaModal",
                id: objId,
                from: "rightSideBar",
                propType: "configProp",
                list: "simple",
                linkVariable: true,
                readonly: false,
                variable: { ...defaultVariableData }
            },
        ]
    }
}