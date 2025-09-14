import { Injectable } from "@angular/core";
import { ComponentToChange, FieldConfig, FieldScopeVariable, TableIdentifiers, TableTemplateRef } from "src/app/angularMaterial/field.interface";
import { NgxDndEvent } from "src/app/model/ngx-dnd.model";
import { PROPERTY_TYPES, WidgetService } from "src/app/provider/materialDataObj";
import { ServiceService } from "src/app/provider/service.service";
import { TableUtilService } from "../../../column-definition-panel/services/table-util.service";

export interface TableRendererOutput {
    columnName: string;
    controls: FieldConfig[];
    templateRef: TableTemplateRef;
    componentToChange: ComponentToChange;
}

@Injectable({
    providedIn: 'root'
})
export class TableRendererUtilService {

    constructor(
        private tableUtil: TableUtilService,
        private service: ServiceService
    ) {
    }

    getControlsFromTemplate(tableField: FieldConfig, column: any, componentToChange: ComponentToChange, templateRef: TableTemplateRef): FieldConfig[] {
        if (componentToChange === "column") {
            return this.getColControls(tableField, column, templateRef);
        }
        else if (componentToChange === "table") {
            return this.getControlsTable(tableField, templateRef)
        }
    }

    getControlsTable(tableField: FieldConfig, templateRef: TableTemplateRef): FieldConfig[] {
        let templateProp: FieldConfig = tableField?.properties?.find(prop => prop.changeableKey === templateRef);
        if (templateProp) {
            return templateProp.controls;
        }
    }

    getColControls(tableField: FieldConfig, colDef: any, templateRef: TableTemplateRef): FieldConfig[] {
        let colDefProp: FieldConfig = tableField?.properties?.find(prop => prop.changeableKey === "columns");
        if (colDefProp && colDef?.field) {
            let colIndex: number = this.tableUtil.getColumnIndex(colDefProp, "field", colDef.field);
            if (colIndex > -1) {
                return this.tableUtil.getControlsForColumn(colDefProp, colIndex, templateRef);
            }
        }
        return [];
    }

    appendRowIndexFormControl(controls: FieldConfig[], rowIndex: number): FieldConfig[] {
        let ctrls: FieldConfig[] = JSON.parse(JSON.stringify(controls));
        ctrls?.forEach(control => {
            if (control.formControl) {
                control.formControl = control.formControl + rowIndex;
                let fcIndex = control.properties?.findIndex(prop => prop.changeableKey === 'formControl');
                if (fcIndex >= 0) {
                    control.properties[fcIndex].value = control.formControl;
                }
            }
        });
        return ctrls;
    }

    getUpdatedTableDataControl(control: FieldConfig, tableData: TableIdentifiers, scopeVariables: FieldScopeVariable): FieldConfig {
        if (this.service.simpleContainerWidgets.includes(control.type)) {
            for (let index = 0; index < control.value?.length; index++) {
                const subControl = control.value[index];
                control.value[index] = this.getUpdatedTableDataControl(subControl, tableData, scopeVariables);
            }
        }
        if (this.service.complexContainerWidgets.includes(control.type)) {
            for (let index = 0; index < control.value?.length; index++) {
                const subControlParent = control.value[index];
                for (let sIndex = 0; sIndex < subControlParent.value?.length; sIndex++) {
                    const subControl = subControlParent.value[sIndex];
                    control.value[index].value[sIndex] = this.getUpdatedTableDataControl(subControl, tableData, scopeVariables);
                }
            }
        }
        control.tableIdentifiers = tableData;
        control.scopeVariables = scopeVariables;
        PROPERTY_TYPES.forEach((type: any) => {
            if (control[type] && control[type].length > 0) {
                control[type].forEach(c => {
                    if(['formControl','formControlStart','formControlEnd'].includes(c.changeableKey)){
                        c.linkVariable = true;
                    }
                    c.tableIdentifiers = tableData;
                    c.scopeVariables = scopeVariables;
                })
            }
        });
        return control;
    }


    getTableDataInControls(controlsArr: FieldConfig[], tableData: TableIdentifiers, scopeVariables: FieldScopeVariable): FieldConfig[] {
        controlsArr.forEach(control => {
            control = this.getUpdatedTableDataControl(control, tableData, scopeVariables)
        });
        return controlsArr;
    }

    constructTableIdentifierField(parentId: string | number, templateRef: TableTemplateRef, componentToChange: ComponentToChange, columnName: string): TableIdentifiers {
        let data: any = {};
        if (parentId) {
            data['parentId'] = parentId;
        }
        if (templateRef) {
            data['templateRef'] = templateRef;
        }
        if (componentToChange) {
            data['componentToChange'] = componentToChange;
        }
        if (columnName) {
            data['columnName'] = columnName;
        }
        return data;
    }
}