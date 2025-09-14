import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { PROPERTY_TYPES } from "../materialDataObj";

@Injectable({
    providedIn: 'root'
})
export class ClearVariableBindingService {

    constructor() { }

    clearBinding(updateField: FieldConfig, fieldChanged: FieldConfig) {
        let scriptBindablePropMap = {
            'formControl': 'generateFormControl',
            'formControlStart': 'generateFormControlStart',
            'formControlEnd': 'generateFormControlEnd'
        }
        for (let index = 0; index < PROPERTY_TYPES.length; index++) {
            const prop = PROPERTY_TYPES[index];
            let pIndex = updateField[prop]?.findIndex(prop => prop.changeableKey === fieldChanged.changeableKey);
            if (pIndex > -1) {
                if (updateField[prop][pIndex]?.label === "Value" && updateField?.variable?.variableData) {
                    updateField.value = null;
                    updateField.variable.variableData = null
                }
                else if (updateField[prop][pIndex]?.variable?.variableData) {
                    if (updateField[prop][pIndex].changeableKey === "options" && updateField[prop][pIndex].list !== "simple") {
                        updateField[updateField[prop][pIndex].changeableKey] = [];
                        updateField[prop][pIndex].value = null;
                        updateField[prop][pIndex].variable.variableData = null
                        if (updateField['selectedValueKey']) {
                            updateField['selectedValueKey'] = null;
                            updateField.properties.find(p => p.name === 'selectedValueKey').value = null;
                            if (updateField.properties.find(p => p.name === 'selectedValueKey').variable.variableData) {
                                updateField.properties.find(p => p.name === 'selectedValueKey').variable.variableData = null
                            };
                        }
                        if (updateField['optionDisplayKey'] && updateField.properties.find(p => p.name === 'optionDisplayKey')) {
                            updateField['optionDisplayKey'] = null;
                            updateField.properties.find(p => p.name === 'optionDisplayKey').value = null;
                            if (updateField.properties.find(p => p.name === 'optionDisplayKey').variable.variableData) {
                                updateField.properties.find(p => p.name === 'optionDisplayKey').variable.variableData = null
                            };
                        }
                        if ((!Array.isArray(updateField['value']) && updateField['value']) || ((Array.isArray(updateField['value']) && updateField['value'].length > 0))) {
                            updateField['value'] = null;
                            updateField.properties.find(p => p.name === 'value').value = null;
                            if (updateField.properties.find(p => p.name === 'value').variable.variableData) {
                                updateField.properties.find(p => p.name === 'value').variable.variableData = null
                            };
                        }
                        updateField[prop][pIndex].readonly = true;
                    }
                    else if (updateField[prop][pIndex]?.list && updateField[prop][pIndex]?.list != 'simple') {
                        updateField[updateField[prop][pIndex].changeableKey] = [];
                        updateField[prop][pIndex].value = null;
                        updateField[prop][pIndex].variable.variableData = null;
                        updateField[prop][pIndex].readonly = true;
                    }
                    else if (Object.keys(scriptBindablePropMap).includes(updateField[prop][pIndex].changeableKey)) {
                        updateField[scriptBindablePropMap[updateField[prop][pIndex].changeableKey]] = true;
                    }
                    if (updateField[prop][pIndex].bindedValueKey) {
                        updateField[updateField[prop][pIndex].bindedValueKey] = null;
                        updateField[prop][pIndex].value = updateField[updateField[prop][pIndex].changeableKey];
                        updateField[prop][pIndex].variable.variableData = null;
                        updateField[prop][pIndex].readonly = false;
                    }
                    else {
                        updateField[updateField[prop][pIndex].changeableKey] = null;
                        updateField[prop][pIndex].value = null;
                        updateField[prop][pIndex].variable.variableData = null;
                        updateField[prop][pIndex].readonly = false;
                    }
                }
            }
        };
        return updateField;
    }
    getVariableBindVal(field) {
        if (field.variable) {
            if (field?.variable?.variableType === "expression") {
                return field.variable.variableData;
            }
            else {
                if (field.scriptBinded && field?.variable?.variableData?.variableName && field?.variable?.variableData?.variableName !== "") {
                    return field.scriptVariable;
                }
                return field.value;
            }
        }
        else return '';
    }
}