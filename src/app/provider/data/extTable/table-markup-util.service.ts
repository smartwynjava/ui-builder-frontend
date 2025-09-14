import { Injectable } from "@angular/core";
import { ComponentToChange, FieldConfig, TableTemplateRef } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";

@Injectable({ providedIn: 'root' })
export class TableMarkupUtilService {

    constructor(
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private markupGeneratorUtil: MarkupGeneratorUtilService
    ) { }

    getTemplates(templateName: string, controls: FieldConfig[], templateRef: TableTemplateRef, id: string | number, parentService): string {
        switch (templateRef) {
            case 'cellTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, `let-row="row" let-index="index" let-column="column"`);
            case 'headerTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, `let-column="data"`);
            case 'expansionTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, `let-row="row" let-index="index"`);
            case 'toolbarTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, "");
            case 'inlineEditingTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, `let-row="data.row" let-column="data.column" let-updateData="data.updateFunc"`);
            case 'cellEditingTemplateRef': return this.getTemplatesForTable(templateName, controls, parentService, `let-row="data.row" let-column="data.column" let-updateData="data.updateFunc"`);
        }
    }

    getTemplateName(field: FieldConfig, componentToChange: ComponentToChange, templateRef: TableTemplateRef, columnName?: string): string {
        if (componentToChange == 'column') {
            return this.getTemplateNameFromColumn(field, templateRef, columnName);
        }
    }

    getTemplateNameFromColumn(field: FieldConfig, tempRef: TableTemplateRef, columnName: string): string {
        if (field) {
            let colProp = field?.properties?.find(p => p.changeableKey === "columns");
            let colIndex = this.getColumnIndex(colProp, "field", columnName);
            if (colProp?.columns[colIndex]?.extendedProps?.length > 0) {
                return colProp?.columns[colIndex]?.extendedProps?.find(prop => prop.changeableKey === tempRef + 'Name')?.value;
            }
        }
    }

    getTemplatesForTable(templateName: string, controls: FieldConfig[], parentService: any, templateVariables: string): string {
        let tempStr: string = "";
        tempStr += `<ng-template #${templateName} ${templateVariables}>
        ${this.markupGeneratorUtil.getControlsStr(controls, parentService)}
        </ng-template>`;
        return tempStr.trim();
    }

    getControls(field: FieldConfig, componentToChange: ComponentToChange, templateRef: TableTemplateRef, columnName?: string): FieldConfig[] {
        if (componentToChange === 'column') {
            let colProp = field?.properties?.find(p => p.changeableKey === 'columns');
            let colIndex = this.getColumnIndex(colProp, "field", columnName);
            return this.getControlsForColumn(colProp, colIndex, templateRef);
        }
        else if (componentToChange === 'table') {
            return field?.properties?.find(p => p.changeableKey === templateRef)?.controls;

        }
    }
    checkVariableBinded(field: FieldConfig, changeableKey: string): boolean {
        let prop = field?.properties?.find(p => p.changeableKey === changeableKey);
        if (prop?.variable?.variableData && (prop.variable?.variableType === "exVariable" || prop.variable?.variableType === "expression")) {
            return true;
        }
    }
    getVariableBinded(field: FieldConfig, changeableKey: string): string {
        let prop = field?.properties?.find(p => p.changeableKey === changeableKey);
        if (prop?.variable?.variableData && prop.variable?.variableType === "exVariable") {
            return this.codeGeneratorUtilsService.parseVariableForBinding(prop.value);
        }
        else if (prop?.variable?.variableData && prop?.variable?.variableType === 'expression') {
            let value = prop.variable.variableData.trim();
            return this.codeGeneratorUtilsService.expToHTML(value);
        }
    }

    /**
     * 
     * @param columnDef column property from the properties array
     * @param colIndex index of column inside the columns array of columnDef property
     * @returns controls inside cellTemplateRef field of column property
     */
    getControlsForColumn(columnDef: any, colIndex: number, templateRef: TableTemplateRef): FieldConfig[] {
        if (columnDef?.columns[colIndex]?.extendedProps?.length > 0) {
            return columnDef?.columns[colIndex]?.extendedProps?.find(prop => prop.changeableKey === templateRef)?.controls;
        }
        return [];
    }

    /**
     * 
     * @param columnDef columndef property from the properties array
     * @param changeableKey field's changeableKey from extended props of columns array inside coldef
     * @param value value of the field to find.
     * @returns index of a column that contains given field
     */
    getColumnIndex(columnDef: any, changeableKey: string, value: string): number {
        let colIndex: number = -1;
        if (columnDef?.columns?.length > 0) {
            for (let index = 0; index < columnDef?.columns?.length; index++) {
                const col = columnDef?.columns[index];
                if (col?.extendedProps?.length > 0) {
                    if (col.extendedProps?.findIndex(extProp => extProp.changeableKey === changeableKey && extProp.value === value) > -1) {
                        return index;
                    }
                }
            }
        }
        return colIndex;
    }

}