import { Injectable } from "@angular/core";
import { FieldConfig, FieldScopeVariable } from "src/app/angularMaterial/field.interface";
import { PROPERTY_TYPES } from "../materialDataObj";

@Injectable({
    providedIn: 'root'
})

export class ExpressionEvalService {

    constructor() {
    }

    evaluateOrNot(field: FieldConfig, key: string): boolean {
        for (let index = 0; index < PROPERTY_TYPES.length; index++) {
            const prop = PROPERTY_TYPES[index];
            if (field[prop] && field[prop]?.length > 0) {
                let property = field[prop].find(p => p.changeableKey === key);
                if (property?.variable?.variableType === "expression" && property?.variable?.variableData) {
                    return true;
                }
            }
        }
        return false;
    }

    evaluateExp(scopeVariables: FieldScopeVariable, field: FieldConfig, key: string): any {
        let expression = field[key];
        if (this.evaluateOrNot(field, key)) {
            if (this.containsScopeVar(expression, scopeVariables)) {
                const keys = Object.keys(scopeVariables);
                let str = "";
                for (let i = 0; i < keys.length; i++) {
                    str += `var ${keys[i]} = JSON.parse(${JSON.stringify(JSON.stringify(scopeVariables[keys[i]]))}); `;
                };
                let result;
                try {
                    result = Function(str.trim() + 'return ' + expression + ';')();
                }
                catch {
                    return expression;
                }
                return result;
            }
            else {
                let sResult;
                try {
                    sResult = eval(expression);
                }
                catch {
                    return expression;
                }
                return sResult;
            }
        }
        else {
            return expression;
        }
    }

    containsScopeVar(expression: any, scopeVariables: FieldScopeVariable): boolean {
        if (scopeVariables && Object.keys(scopeVariables).length > -1) {
            let keys = Object.keys(scopeVariables);
            for (let index = 0; index < keys.length; index++) {
                const key = keys[index];
                let regex = new RegExp("\\b(" + key + ")\\b", 'g');
                if (typeof (expression) == 'string' && expression.match(regex)?.length > 0) {
                    return true;
                }
            }
        }
        return false;
    }

}