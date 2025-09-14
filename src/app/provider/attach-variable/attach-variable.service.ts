import { Injectable } from "@angular/core";
import { UntypedFormGroup } from "@angular/forms";
import { FieldConfig, Viewport } from "src/app/angularMaterial/field.interface";
import { TableProcessorService } from "../data/extTable/table-processor.service";
import { HeadingEnum } from "../data/headings/headings";
import { PROPERTY_TYPES } from "../materialDataObj";
import { ServiceService } from "../service.service";
import { SharedVariableService } from "../shared-variable.service";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";

@Injectable({
    providedIn: 'root'
})
export class AttachVariableService {
    containerWidgets: string[] = ["card", "tab", "matList", "sideNav", "matExpansionPanel", "dialog", 'tree'];
    listTypes = ['object', 'list', 'both'];
    widgets = [...Object.values(HeadingEnum), 'agGrid', 'input', 'datePicker', 'menu', "table","fileUploader", 'div',
        'textArea', 'checkbox', 'toggle', 'button', 'dialog', 'buttonToggle', 'toolbar', 'toolbarRow',
        'select', 'chiplist', 'radioButton', 'autoComplete', "bottomSheet", 'tree', 'snackbar',
        'img', "step", "tabGroup", "tab", "matExpansionPanel",
        "stepper", "icon", "spinner", "divider", "form", "card", "sideNav", "matTable", "page",
        "flexLayout", "accordion", "sideNavContainer", "sideNavLeft", "sideNavRight", "cardContent", "dialog", "matDialogActions", "matDialogContent","matDialogTitle",
        "cardAction", "cardFooter", "cardHeader", "cardGroup","panelTitle","panelDescription", "panelContent", "panelActions", "table",
        "tabLabel", "tabContent", "slider", "progressBar", "tooltip", 'badge', 'matList', 'matActionList', 'matNavList', 'matSelectionList'];

    constructor(
        private service: ServiceService,
        private tableProcessor: TableProcessorService,
        public sharedVariable: SharedVariableService,
        private variableService: VariableService 
    ) {
    }

    attachVariableWithField(array: FieldConfig[], selectedField: any, currentSelectedNodeValue: any, data: any, variableForm: UntypedFormGroup, selectedVariable, pipesForm: UntypedFormGroup, pipes: any, currentElement) {
        let element;
        if (array && array.length > 0) {
            for (let i = 0; i < array.length; i++) {
                const element2 = array[i];
                if (['form', 'grid', 'gridTile', 'flexLayout', 'div', 'stepper', 'step', 'accordion', 'tabGroup', 'toolbar', 'toolbarRow', 'bottomSheet', "panelTitle", "panelDescription"].includes(element2.type)) {
                    if (element2.id !== selectedField.id){
                        element2.value = this.attachVariableWithField(element2.value, selectedField, currentSelectedNodeValue, data, variableForm, selectedVariable, pipesForm, pipes, currentElement)
                    }
                    element = { ...element2 };
                }
                if (this.containerWidgets.includes(element2.type)) {
                    element2.value.forEach(element1 => {
                        if (element2.id !== selectedField.id){
                            element1.value = this.attachVariableWithField(element1.value, selectedField, currentSelectedNodeValue, data, variableForm, selectedVariable, pipesForm, pipes, currentElement)
                        }
                      
                    });
                }
                if ((element2.id === selectedField.id) || (selectedField?.tableIdentifiers?.parentId === element2.id)) {
                    element = { ...element2 };
                    if (this.widgets.includes(selectedField.type)) {
                        if (
                            ['autoComplete', 'select', 'radioButton', 'chiplist', "buttonToggle", 'tree'].includes(selectedField.type) &&
                            data.property.changeableKey === "options"
                        ) {
                            if (currentSelectedNodeValue.valueType === "serviceVariable" || currentSelectedNodeValue.valueType === "restApi") {
                                selectedField['options'] = [];
                                selectedField['optionDisplayKey'] = null;
                                selectedField['selectedValueKey'] = null;
                                selectedField['value'] = null;
                                selectedField.properties.forEach(item => {
                                    if (item.changeableKey === 'options') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = variableForm.value.expressionValue;
                                        }
                                        else {
                                            item.value = currentSelectedNodeValue.name;
                                        }
                                    }
                                });
                            }
                            else {
                                if (variableForm.value.expressionOrVariable !== "expression") {
                                    selectedField['options'] = currentSelectedNodeValue.value;
                                    if (currentSelectedNodeValue.valueType === "list") {
                                        selectedField['optionDisplayKey'] = null;
                                        selectedField['selectedValueKey'] = null;
                                        selectedField['value'] = currentSelectedNodeValue.value[0] || currentSelectedNodeValue.value;
                                    }
                                }
                                else {
                                    selectedField['optionDisplayKey'] = '';
                                    selectedField['selectedValueKey'] = '';
                                    selectedField['value'] = '';
                                }
                                selectedField.properties.forEach(item => {
                                    if (item.changeableKey === 'options') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = variableForm.value.expressionValue;
                                        }
                                        else {
                                            item.value = currentSelectedNodeValue.name;
                                        }
                                    }
                                    if (item.changeableKey === 'optionDisplayKey') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = '';
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = null;
                                            }
                                            else if (keys){
                                                item.value = `item.${keys[0]}`;
                                            }
                                        }
                                    }
                                    if (item.changeableKey === 'value') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = '';
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = currentSelectedNodeValue.value[0] || currentSelectedNodeValue.value[0][keys[0]];
                                            }

                                        }
                                    }
                                    if (item.changeableKey === 'selectedValueKey') {
                                        if (variableForm.value.expressionOrVariable === "expression" && keys) {
                                            item.value = `item.${keys[0]}`;
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = null;
                                            }
                                            else if (keys)
                                                item.value = `item.${keys[0]}`;
                                        }
                                    }
                                });
                            }
                            // this.service.selectedField.next({ field: array[i] });
                        }
                        if (
                            ['chiplist'].includes(selectedField.type) &&
                            data.property.changeableKey === "allOptions"
                        ) {
                            if (variableForm.value.expressionOrVariable !== "expression") {
                                selectedField['allOptions'] = currentSelectedNodeValue.value;
                                var keys = Object.keys(currentSelectedNodeValue.value[0]);
                                selectedField['displayKeyO'] = keys[0];
                                selectedField['valueKeyO'] = keys[0];
                            }
                            else {
                                selectedField['displayKeyO'] = variableForm.value.expressionValue;
                                selectedField['valueKeyO'] = variableForm.value.expressionValue;
                            }
                            selectedField.properties.forEach(item => {
                                if (item.changeableKey === 'allOptions') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = variableForm.value.expressionValue;
                                    }
                                    else {
                                        item.value = currentSelectedNodeValue.name;
                                    }
                                }
                                if (item.changeableKey === 'displayKeyO') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = variableForm.value.expressionValue;
                                    }
                                    else {
                                        item.value = keys[0];
                                    }
                                }
                                if (item.changeableKey === 'valueKeyO') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = keys[0];
                                    }
                                    else {
                                        item.value = keys[0];
                                    }
                                }
                            });
                            // this.service.selectedField.next({ field: array[i] });
                        }
                        if (
                            ['buttonToggle'].includes(selectedField.type)
                        ) {
                            const filterValue = "keyType";
                            if (currentSelectedNodeValue.valueType !== "boolean" && currentSelectedNodeValue.valueType !== "string" && currentSelectedNodeValue.valueType !== "number") {
                                if (variableForm.value.expressionOrVariable !== "expression") {
                                    selectedField['options'] = currentSelectedNodeValue.value;
                                    if (currentSelectedNodeValue.valueType === "list") {
                                        selectedField['optionDisplayKey'] = null;
                                        selectedField['selectedValueKey'] = null;
                                        selectedField['value'] = currentSelectedNodeValue.value[0] || currentSelectedNodeValue.value;
                                        // this.selectedField.field.value = this.currentSelectedNodeValue.value || this.currentSelectedNodeValue.value[0];

                                    }
                                    else {
                                        var keys = Object.keys(currentSelectedNodeValue.value[0]);
                                        keys = keys.filter(p => !p.toLowerCase().includes(filterValue.toLowerCase()));
                                        selectedField['optionDisplayKey'] = `item.${keys[1]}`;
                                        selectedField['selectedValueKey'] = `item.${keys[1]}`;
                                        selectedField['value'] = currentSelectedNodeValue.value[0].dataValue || currentSelectedNodeValue.value[0][keys[1]];
                                    }
                                }
                                else {
                                    selectedField['optionDisplayKey'] = '';
                                    selectedField['selectedValueKey'] = '';
                                    selectedField['value'] = '';
                                }
                                selectedField.properties.forEach(item => {
                                    if (item.changeableKey === 'options') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = variableForm.value.expressionValue;
                                        }
                                        else {
                                            item.value = currentSelectedNodeValue.name;
                                        }
                                    }
                                    if (item.changeableKey === 'optionDisplayKey') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = '';
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = null;
                                            }
                                            else
                                                item.value = `item.${keys[1]}`;
                                        }
                                    }
                                    if (item.changeableKey === 'value') {
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            item.value = '';
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = currentSelectedNodeValue.value[0] || currentSelectedNodeValue.value[0][keys[1]];
                                            }
                                            else
                                                item.value = currentSelectedNodeValue.value[0].dataValue || currentSelectedNodeValue.value[0][keys[1]];

                                        }
                                    }
                                    if (item.changeableKey === 'selectedValueKey') {
                                        if (variableForm.value.expressionOrVariable === "expression" && keys) {
                                            item.value = `item.${keys[1]}`;
                                        }
                                        else {
                                            if (currentSelectedNodeValue.valueType === "list") {
                                                item.value = null;
                                            }
                                            else if (keys)
                                                item.value = `item.${keys[1]}`;
                                        }
                                    }
                                });
                            }
                        }
                        if (
                            ['chiplist'].includes(selectedField.type) &&
                            data.property.changeableKey === "filteredOptions"
                        ) {
                            if (variableForm.value.expressionOrVariable !== "expression") {
                                selectedField['options'] = currentSelectedNodeValue.value;
                                if (currentSelectedNodeValue.valueType === "list") {
                                    selectedField['optionDisplayKey'] = null;
                                    selectedField['selectedValueKey'] = null;
                                    selectedField['value'] = currentSelectedNodeValue.value[0];
                                }
                                
                            }
                            else {
                                selectedField['displayKeyF'] = variableForm.value.expressionValue;
                                selectedField['valueKeyF'] = variableForm.value.expressionValue;
                            }
                            selectedField.properties.forEach(item => {
                                if (item.changeableKey === 'filteredOptions') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = variableForm.value.expressionValue;
                                    }
                                    else {
                                        item.value = currentSelectedNodeValue.name;
                                    }
                                }
                                if (item.changeableKey === 'displayKeyF') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = variableForm.value.expressionValue;
                                    }
                                    else {
                                        item.value = keys[0];
                                    }
                                }
                                if (item.changeableKey === 'valueKeyF') {
                                    if (variableForm.value.expressionOrVariable === "expression") {
                                        item.value = keys[0];
                                    }
                                    else {
                                        item.value = keys[0];
                                    }
                                }
                            });
                            // this.service.selectedField.next({ field: array[i] });
                        }
                        if (
                            ['tree'].includes(selectedField.type)
                        ) {
                            const filterValue = "keyType";
                            if (currentSelectedNodeValue.valueType !== "boolean" && currentSelectedNodeValue.valueType !== "string" && currentSelectedNodeValue.valueType !== "number") {
                                if (variableForm.value.expressionOrVariable !== "expression") {
                                    selectedField['datasource'] = currentSelectedNodeValue.value;
                                    selectedField['options'] = currentSelectedNodeValue.value;
                                }
                            }
                        }
                        PROPERTY_TYPES.forEach(prop => {
                            if (selectedField[prop]) {
                                let propIndex = selectedField[prop].findIndex(p => p.changeableKey === data.property.changeableKey);
                                if (propIndex >= 0) {
                                    if (['dateValue', 'value'].includes(selectedField.properties[propIndex].changeableKey) && selectedField.type !== 'slider' && selectedField.type !== 'progressBar') {
                                        if (variableForm.value.expressionOrVariable === "variable") {
                                            selectedField['variable'] = {
                                                variableType: 'exVariable',
                                                variableData: selectedVariable,
                                                pipes: pipesForm.value.pipeORnot ? pipesForm.value.pipes : []
                                            };
                                        } else if (variableForm.value.expressionOrVariable === "expression") {
                                            selectedField['variable'] = {
                                                variableType: 'expression',
                                                variableData: variableForm.value.expressionValue
                                            };
                                        }
                                    }
                                    else {
                                        if (variableForm.value.option === 'exVariable') {
                                            selectedField[prop][propIndex]['variable'] = {
                                                variableType: 'exVariable',
                                                variableData: selectedVariable,
                                                pipes: pipesForm.value.pipeORnot ? pipesForm.value.pipes : []
                                            };
                                        }
                                        if (variableForm.value.expressionOrVariable === "expression") {
                                            selectedField[prop][propIndex]['variable'] = {
                                                variableType: 'expression',
                                                variableData: variableForm.value.expressionValue
                                            }
                                            if (data.property.bindedValueKey) {
                                                selectedField[data.property.bindedValueKey] = variableForm.value.expressionValue;
                                            }
                                            else {
                                                if (selectedField[data.property.changeableKey] !== "customName") {
                                                    selectedField[data.property.changeableKey] = variableForm.value.expressionValue;
                                                }
                                                if (data.property.changeableKey === "customName" || data.property.changeableKey === "optionDisplayKey" || data.property.changeableKey === "selectedValueKey") {
                                                    selectedField[data.property.changeableKey] = this.service.expToHTML(variableForm.value.expressionValue)
                                                }
                                            }
                                        }
                                    }
                                    if (currentSelectedNodeValue.valueType === "restApi" && currentSelectedNodeValue.value) {
                                        selectedField[data.property.changeableKey] = currentSelectedNodeValue.value ? currentSelectedNodeValue.value : '';
                                    }
                                    else if (currentSelectedNodeValue.valueType === "serviceVariable" || currentSelectedNodeValue.valueType === "restApi") {
                                        if (selectedField.type == "table" && data.property.changeableKey == "dataSource") {
                                            selectedField[data.property.changeableKey] = currentSelectedNodeValue?.value;
                                        } else {
                                            selectedField[data.property.changeableKey] = [];
                                        }
                                    }
                                    else if (variableForm.value.expressionOrVariable !== "expression") {
                                        if (data.property.bindedValueKey) {
                                            selectedField[data.property.bindedValueKey] = currentSelectedNodeValue.value ? currentSelectedNodeValue.value : '';
                                        }
                                        else {
                                            if (selectedField[prop][propIndex].type == 'imgSource') {
                                                selectedField[data.property.changeableKey] = {
                                                    type: "Url",
                                                    url: currentSelectedNodeValue.value ? currentSelectedNodeValue.value : ''
                                                }
                                            }
                                            else {
                                                selectedField[data.property.changeableKey] = currentSelectedNodeValue.value ? currentSelectedNodeValue.value : '';
                                            }
                                        }
                                    }
                                    if (pipesForm.value.pipeORnot && pipes && (pipes[0] !== undefined || pipes[0] !== null)) {
                                        let pipedStr = this.findValueProperty(variableForm, currentSelectedNodeValue, currentElement, selectedVariable, data)
                                        const pipes = pipesForm.value.pipes;
                                        pipes.forEach(pipe => {
                                            pipedStr += '|' + pipe.pipeName;
                                        });
                                        selectedField[prop][propIndex].value = pipedStr;
                                    }
                                    else {
                                        selectedField[prop][propIndex].value = this.findValueProperty(variableForm, currentSelectedNodeValue, currentElement, selectedVariable, data);
                                    }
                                    selectedField[prop][propIndex].readonly = true;
                                    let scriptBindablePropMap = {
                                        'formControl': 'generateFormControl',
                                        'formControlStart': 'generateFormControlStart',
                                        'formControlEnd': 'generateFormControlEnd'
                                    }
                                    if(Object.keys(scriptBindablePropMap).includes(selectedField[prop][propIndex].changeableKey)){
                                        selectedField[scriptBindablePropMap[selectedField[prop][propIndex].changeableKey]] = false;
                                    }
                                }
                            }
                        })

                    }
                }
                if (this.tableProcessor.checkParentIsTable(selectedField)) {
                    array = this.tableProcessor.updateField(array, null, selectedField);
                }
            }
        }
        if (selectedField.parentId >= 0 && selectedField.columnIndex >= 0 && element && element.type === "agGrid") {
            //widget is inside ag-grid, update coldef
            let colDefIndex = element.properties.findIndex(prop => prop.changeableKey == "columns");
            let colDefObj = element.properties[colDefIndex];
            colDefObj = this.service.updateColumnDefAndProps(colDefObj, selectedField);

            element.properties[colDefIndex] = colDefObj;
            let updatedColdef = this.service.constructColumnDefObject(colDefObj, true);
            element['colDefs'] = updatedColdef;
            let index = array.findIndex(arr => arr.id == element.id);
            array[index] = element;
            this.service.selectedField = element;
            this.service.selectedFieldSubject.next(null)
        }
        if (!selectedField.parentId && !selectedField.tableIdentifiers) {
            if (selectedField && element) {
                element = JSON.parse(JSON.stringify(selectedField));
                let index = array.findIndex(arr => arr.id == element.id);
                array[index] = element;
                this.service.selectedField = element;
                this.service.selectedFieldSubject.next(null)
            }
        }
        return array;
    }

    findValueProperty(variableForm: UntypedFormGroup, currentSelectedNodeValue, currentElement, selectedVariable, data) {
        if (variableForm.value.expressionOrVariable === "expression") {
            return variableForm.value.expressionValue;
        }
        else if (selectedVariable.variableType === "objectStructured" || selectedVariable.variableType === "objectJson") {
            if (selectedVariable.isList === "false" && currentSelectedNodeValue.valueType != "objectJson") {
                let index;
                index = currentElement.children.findIndex(element => element.value.dataValue === currentSelectedNodeValue.value);
                if (index < 0) {
                    index = currentElement.children.findIndex(element => element.value === currentSelectedNodeValue.value);
                }
                //object simple
                if (currentSelectedNodeValue.valueType == "object") {
                    return '{{' + selectedVariable.variableName + '}}';
                }
                else if (currentSelectedNodeValue.valueType == "objectJson") {
                    return '{{' + selectedVariable.variableName + '}}';
                }
                else {
                    if (currentSelectedNodeValue.name) {
                        return '{{' + selectedVariable.variableName + `['` + currentSelectedNodeValue.name + `']` + '}}';
                    }
                    else {
                        return '{{' + selectedVariable.variableName + '[' + index + ']' + '}}';
                    }
                }
            }
            else if (selectedVariable.isList === "true") {
                if (currentSelectedNodeValue.valueType == "object") {
                    let index;
                    index = currentElement.children.findIndex(element => element.value.dataValue === currentSelectedNodeValue.value);
                    if (index < 0) {
                        index = currentElement.children.findIndex(element => element.value === currentSelectedNodeValue.value);
                    }
                    return '{{' + selectedVariable.variableName + '[' + index + ']' + '}}';
                }
                if (currentSelectedNodeValue.valueType == "objectList") {
                    return '{{' + selectedVariable.variableName + '}}';
                }
                else if (currentSelectedNodeValue.valueType == "objectJsonList") {
                    return '{{' + selectedVariable.variableName + '}}';
                }
                else if (currentSelectedNodeValue.valueType == "string" && selectedVariable.variableType === "objectJson") {
                    let index = 0;
                    for (let i = 0; i < currentElement.children.length; i++) {
                        let element = currentElement.children[i];
                        if (element.children.find(child => child === currentSelectedNodeValue)) {
                            index = i;
                        }
                    }
                    return '{{' + selectedVariable.variableName + `[${index}]}}`;
                }
                else {
                    let index = 0;
                    for (let i = 0; i < currentElement.children.length; i++) {
                        let element = currentElement.children[i];
                        if (element.children.find(child => child === currentSelectedNodeValue)) {
                            index = i;
                        }
                    }
                    return '{{' + selectedVariable.variableName + `[${index}]['${currentSelectedNodeValue.name}']}}`;

                }
            }

        }
        else if (selectedVariable.isList === "true") {
            let index;
            index = currentElement?.children?.findIndex(element => element?.value?.dataValue === currentSelectedNodeValue.value);
            if (index < 0) {
                index = currentElement?.children?.findIndex(element => element.value === currentSelectedNodeValue.value);
            }
            let optionAttrs = ["options", "separatorKeyCodes", "allOptions", "filteredOptions", "columns", "dataSource", "columnArray", "columnArrayHeader", "columnArrayFooter", "fakeField", "pageSizeOptions", "input2Listofstring"];
            if (this.listTypes.includes(data.property.list)) {
                return '{{' + selectedVariable.variableName + '}}';
            }
            else {
                return '{{' + selectedVariable.variableName + '[' + index + ']' + '}}';
            }
        }
        return '{{' + selectedVariable.variableName + '}}';
    }
    isAdvanceProperty(field): boolean {
        if (this.sharedVariable.propertiesWithAdvancePanel.includes(field.changeableKey)) {
            return true;
        }
        return false;
    }
    getAdvanceProperty(field) {
        let newField = {
            ...field
        }
        newField['changeableKey'] = this.sharedVariable.respectiveAdvanceProperty[field.changeableKey];
        newField['name'] = this.sharedVariable.respectiveAdvanceProperty[field.changeableKey];
        return newField;
    }
}