import { Injectable, Injector } from "@angular/core";
import { FieldConfig, TableTemplateRef } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { ScriptGeneratorUtilService } from "../../code-generator/script-generator/script-generator-util.service";
import { TableMarkupGeneratorService } from "./table-markup-generator-service";
import { TableMarkupUtilService } from "./table-markup-util.service";
import { ScriptGeneratorService } from "../../code-generator/script-generator/script-generator.service";

@Injectable({ providedIn: 'root' })
export class TableScriptGeneratorService {

    constructor(
        private scriptGeneratorUtilService: ScriptGeneratorUtilService,
        private tableMarkupUtil: TableMarkupUtilService,
        private injector: Injector
    ) {
    }

    getViewChildStrForColumns(field: FieldConfig): { declarationStr: string, assignmentStr: string } {
        let viewChildStr: string = "";
        let viewChildAssignmentStr: string = "";
        if (field) {
            let colField = field.properties?.find(prop => prop.changeableKey === 'columns');
            let colName = field.columnDefName;
            if (colField?.columns?.length > 0) {
                colField?.columns?.forEach((column, index) => {
                    if (column?.extendedProps?.length > 0) {
                        let columnNameCell: string = this.getColumnName(column?.extendedProps, 'cellTemplateRef');
                        let columnNameHeader: string = this.getColumnName(column?.extendedProps, 'headerTemplateRef');
                        column.extendedProps.forEach(prop => {
                            if (prop.changeableKey == 'cellTemplateRef' && prop.value) {
                                viewChildStr += `@ViewChild('${columnNameCell}', {static:true}) ${columnNameCell}!: TemplateRef<any>; `;
                                viewChildAssignmentStr += `this.${colName}[${index}].cellTemplate = this.${columnNameCell};`;
                            }
                            else if (prop.changeableKey == 'headerTemplateRef' && prop.value) {
                                viewChildStr += `@ViewChild('${columnNameHeader}', {static:true}) ${columnNameHeader}!: TemplateRef<any>; `;
                                viewChildAssignmentStr += `this.${colName}[${index}].headerTemplate = this.${columnNameHeader};`;
                            }
                        });
                    }
                })
            }
        }
        return {
            declarationStr: viewChildStr,
            assignmentStr: viewChildAssignmentStr
        }
    }

    getColumnScript(field: FieldConfig): string {
        let scriptStr = "";
        if (field?.properties?.length > 0) {
            let colField = field.properties.find(prop => prop.changeableKey === 'columns');
            let colNameField = field.columnDefName;
            if (colField?.columns?.length > 0 && colNameField) {
                scriptStr += `${colNameField} = [
              ${this.getColumnDefObjects(colField.columns)}
            ]`
            }
        }
        return scriptStr;
    }

    getColumnDefObjects(columns: FieldConfig[]): string {
        let columnStr = '';
        columns?.forEach((column, index) => {
            if (column?.extendedProps?.length > 0) {
                let str = this.getColumnDefObject(JSON.parse(JSON.stringify(column.extendedProps)));
                if (str !== '') {
                    columnStr += str;
                    if (index + 1 < columns.length) {
                        columnStr += ',';
                    }
                }
            }
        })
        return columnStr;
    }

    getColumnDefObject(extendedProps: FieldConfig[]): string {
        let colStr = "";
        extendedProps?.forEach((prop, index) => {
            let columnNameCell: string = this.getColumnName(extendedProps, 'cellTemplateRef');
            let columnNameHeader: string = this.getColumnName(extendedProps, 'headerTemplateRef');
            if (prop.changeableKey === "cellTemplateRef" && prop.value) {
                colStr += `cellTemplate:this.${columnNameCell}`
            }
            if (prop.changeableKey === 'headerTemplateRef' && prop.value) {
                colStr += `headerTemplate:this.${columnNameHeader}`
            }
            if (!['cellTemplateRef', 'headerTemplateRef', 'cellTemplateRefName', 'headerTemplateRefName'].includes(prop.changeableKey)) {
                if (this.scriptGeneratorUtilService.checkIfVariableAttached(prop)) {
                    let variableValue = `this.${this.scriptGeneratorUtilService.expToHTML(prop.value)}`;
                    colStr += `${prop.label}:${this.scriptGeneratorUtilService.getValueBasedOnType(variableValue)}`;
                }
                else if(this.scriptGeneratorUtilService.checkIfExpressionAttached(prop)){
                    colStr += `${prop.label}:${prop.value}`;
                }
                else {
                    if (prop.functype && prop.value) {
                        //deal with functions over here
                        colStr += `${prop.label}:this.${prop.value}`
                    }
                    else if (prop.value) {
                        colStr += `${prop.label}:${this.scriptGeneratorUtilService.getValueBasedOnType(prop.value)}`;
                    }
                }
            }
            if (prop.value && index + 1 < extendedProps.length && !['cellTemplateRefName', 'headerTemplateRefName'].includes(prop.changeableKey)) {
                colStr += ',';
            }
        })
        return '{' + colStr + '}';
    }

    getColumnName(props: FieldConfig[], templateRef: TableTemplateRef): string {
        for (let index = 0; index < props.length; index++) {
            const prop = props[index];
            if (prop.changeableKey === templateRef + 'Name') {
                return prop.value;
            }

        }
        return '';
    }

    getDataSourceScript(field: FieldConfig): string {
        let str = "";
        if (field?.dataSource?.length > 0) {
            let dataSourceProperty = field?.properties?.find(prop => prop.changeableKey === "dataSource");
            if (this.scriptGeneratorUtilService.checkIfVariableAttached(dataSourceProperty) && dataSourceProperty?.variable?.variableData?.variableName) {
                str += `${dataSourceProperty.scriptVariable}: any = new MatTableDataSource(this.${dataSourceProperty.variable.variableData?.variableName})`;
            }
        }
        return str;
    }
    checkTableColumnsPresent(field: FieldConfig): boolean {
        let fieldToCheck = {
            "dataSource": field?.dataSource?.length > 0,
            "columns": field?.columns?.length > 0
        }
        let flag: boolean = false;
        if (field?.type === "table") {
            Object.keys(fieldToCheck).forEach(key => {
                if (fieldToCheck[key]) {
                    flag = true;
                }
            })
        }
        return flag;
    }

    checkTemplatesPresent(field: FieldConfig): boolean {
        if (field?.type == 'table') {
            if (this.checkColumnTemplatesPresent(field)) {
                return true;
            }
            let templates: string[] = ["cellEditingTemplateRef", "inlineEditingTemplateRef", "toolbarTemplateRef", "expansionTemplateRef"];
            for (let index = 0; index < templates.length; index++) {
                const temp = templates[index];
                if (field[temp]) {
                    return true;
                }
            }
        }
    }

    checkFormControlPresentInTemplates(field: FieldConfig): boolean {
        let controls = this.getControlsForAllTemplates(field);
        return this.injector.get(ScriptGeneratorService).containsAutoGeneratedScriptComponents(controls, 'nonEditable')
    }

    checkColumnTemplatesPresent(field: FieldConfig): boolean {
        if (field?.type == 'table') {
            for (let index = 0; index < field?.columns?.length; index++) {
                const column = field.columns[index];
                if (column.cellTemplate === 'dndCellTemplate' || column.headerTemplate === 'dndHeaderTemplate') {
                    return true;
                }
            }
        }
    }

    getControlsForAllTemplates(field: FieldConfig): FieldConfig[] {
        let allControls: FieldConfig[] = [];
        if (field) {
            for (let index = 0; index < field.columns?.length; index++) {
                const column = field.columns[index];
                if (column.cellTemplate === 'dndCellTemplate') {
                    const controls: FieldConfig[] = this.tableMarkupUtil.getControls(field, 'column', 'cellTemplateRef', column.field)
                    allControls = [...allControls, ...controls];
                }
                if (column.headerTemplate === 'dndHeaderTemplate') {
                    const controls: FieldConfig[] = this.tableMarkupUtil.getControls(field, 'column', 'headerTemplateRef', column.field)
                    allControls = [...allControls, ...controls];
                }
            }
            ['cellEditingTemplateRef', 'toolbarTemplateRef', 'expansionTemplateRef', 'inlineEditingTemplateRef'].forEach((template: TableTemplateRef) => {
                const controls: FieldConfig[] = this.tableMarkupUtil.getControls(field, 'table', template);
                if (field[template] && controls.length > 0) {
                    allControls = [...allControls, ...controls];
                }
            })
        }
        return allControls;
    }
}