import { Injectable, Injector } from "@angular/core";
import { FieldConfig, TableTemplateRef } from "src/app/angularMaterial/field.interface";
import { TableMarkupUtilService } from "./table-markup-util.service";
import { TwoWayBindingService } from "../../two-way-binding/two-way-binding.service";

@Injectable({ providedIn: 'root' })
export class TableCssUtilService {

    constructor(
        private tableMarkupUtil: TableMarkupUtilService,
        private inject: Injector
    ) { }

    getAllChildTemplateControls(tableField: FieldConfig): FieldConfig[] {
        let controls: FieldConfig[] = []
        controls = controls.concat(this.addCellTemplateRefControls(tableField));
        controls = controls.concat(this.addTableTemplatesControls(tableField, 'expansionTemplateRef'));
        controls = controls.concat(this.addTableTemplatesControls(tableField, 'toolbarTemplateRef'));
        controls = controls.concat(this.addTableTemplatesControls(tableField, 'inlineEditingTemplateRef'));
        controls = controls.concat(this.addTableTemplatesControls(tableField, 'cellEditingTemplateRef'));
        return controls;
    }

    addTableTemplatesControls(field: FieldConfig, changeableKey: TableTemplateRef): FieldConfig[] {
        let controls: FieldConfig[] = [];
        if (this.tableMarkupUtil.checkVariableBinded(field, changeableKey) || field[changeableKey]) {
            controls = this.tableMarkupUtil.getControls(field, 'table', changeableKey);
        }
        return controls;
    }


    addCellTemplateRefControls(field: FieldConfig): FieldConfig[] {
        let controls: FieldConfig[] = [];
        if (field?.columns?.length > -1) {
            for (let index = 0; index < field.columns.length; index++) {
                const column = field.columns[index];
                if (column?.cellTemplate === 'dndCellTemplate') {
                    controls = controls.concat(this.tableMarkupUtil.getControls(field, 'column', "cellTemplateRef", column.field));
                }
                if (column?.headerTemplate === 'dndHeaderTemplate') {
                    controls = controls.concat(this.tableMarkupUtil.getControls(field, 'column', "headerTemplateRef", column.field));
                }
            }
        }
        return controls;
    }

    /**
     * 
     * @param field table field
     * @param cssData css data
     */
    updateControlsTemplateCellHeader(field: FieldConfig, cssData: string, projectId) {
        if (field?.columns?.length > -1) {
            for (let index = 0; index < field.columns.length; index++) {
                const column = field.columns[index];
                if (column?.cellTemplate === 'dndCellTemplate') {
                    field = this.updateStylesForCellHeaderTemplate(field, cssData, "cellTemplateRef", projectId)
                }
                if (column?.headerTemplate === 'dndHeaderTemplate') {
                    field = this.updateStylesForCellHeaderTemplate(field, cssData, "headerTemplateRef", projectId)
                }
            }
        }
        return field;
    }

    async updateControlsTemplates(field: FieldConfig, cssData: string, projectId) {
        field = await this.updateStylesForTableTemplates(field, "cellEditingTemplateRef", cssData, projectId);
        field = await this.updateStylesForTableTemplates(field, "expansionTemplateRef", cssData, projectId);
        field = await this.updateStylesForTableTemplates(field, "inlineEditingTemplateRef", cssData, projectId);
        field = await this.updateStylesForTableTemplates(field, "toolbarTemplateRef", cssData, projectId);
        return field;
    }

    updateStylesForCellHeaderTemplate(tableField: FieldConfig, cssData: string, tempKey: string, projectId) {
        const cellPropIndex = tableField?.properties?.findIndex(prop => prop.changeableKey === 'columns');
        if (cellPropIndex > -1) {
            tableField?.properties[cellPropIndex]?.columns?.map(column => {
                column?.extendedProps?.map((async prop => {
                    if (prop.changeableKey === tempKey) {
                        prop.controls = await this.inject.get(TwoWayBindingService).saveCss(prop.controls, cssData, projectId);
                    }
                }))
            })
        }
        return tableField;
    }

    async updateStylesForTableTemplates(field: FieldConfig, changeableKey: TableTemplateRef, cssData: string, projectId): Promise<FieldConfig> {
        if (this.tableMarkupUtil.checkVariableBinded(field, changeableKey) || field[changeableKey]) {
            field.properties.find(p => p.changeableKey === changeableKey).controls = await this.inject.get(TwoWayBindingService).saveCss(field?.properties?.find(p => p.changeableKey === changeableKey)?.controls, cssData, projectId)
        };
        return field;
    }
}