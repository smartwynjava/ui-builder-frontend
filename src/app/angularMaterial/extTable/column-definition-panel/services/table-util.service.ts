import { Injectable } from "@angular/core";
import { FieldConfig, TableTemplateRef, Viewport } from "src/app/angularMaterial/field.interface";
import { ServiceService } from "src/app/provider/service.service";
import { ObjectUtilService } from "src/app/provider/utils/object-util.service";
import { UpdateDraggedArrayService } from "src/app/provider/utils/update-dragged-arr.service";

@Injectable({
    providedIn: 'root'
})
export class TableUtilService {

    constructor(
        private service: ServiceService,
        private objectUtils: ObjectUtilService,
        private updateDraggedArrService: UpdateDraggedArrayService
    ) {
    }

    /**
     * 
     * @param columnDef column property from the properties array
     * @param colIndex index of column inside the columns array of columnDef property
     * @returns controls inside cellTemplateRef field of column property
     */
    getControlsForColumn(columnDef: any, colIndex: number, templateRef: TableTemplateRef): FieldConfig[] {
        if (columnDef?.columns[colIndex]?.extendedProps?.length > 0) {
            return columnDef?.columns[colIndex]?.extendedProps?.find(prop => prop.changeableKey === templateRef).controls;
        }
        return [];
    }

    /**
     * 
     * @param columnDef table column object
     * @param colIndex index of column to update
     * @param controls list of widgets inside a column
     * @param forKey template reference to update
     * @returns updated column def with updated controls
     */
    setControlsForColumn(columnDef: any, colIndex: number, controls: FieldConfig[], forKey: string): FieldConfig {
        if (columnDef?.columns[colIndex]?.extendedProps?.length > 0) {
            if (columnDef.columns[colIndex].extendedProps.find(prop => prop.changeableKey === forKey)?.controls) {
                columnDef.columns[colIndex].extendedProps.find(prop => prop.changeableKey === forKey).controls = controls;
            }
        }
        return columnDef;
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

    /**
     * 
     * @param draggedArrObj table field from draggedArr
     * @param field field to delete from its controls
     * @returns updated table object
     */
    deleteControls(draggedArrObj: FieldConfig, field: FieldConfig): FieldConfig {
        if (field?.tableIdentifiers?.componentToChange === "column") {
            let columnDefIndex = draggedArrObj.properties?.findIndex(prop => prop.changeableKey === "columns");
            let controls = [];
            if (columnDefIndex >= 0) {
                let colObj = JSON.parse(JSON.stringify(draggedArrObj.properties[columnDefIndex]));
                let colIndex = this.getColumnIndex(colObj, "field", field?.tableIdentifiers?.columnName);
                controls = this.getControlsForColumn(colObj, colIndex, field?.tableIdentifiers?.templateRef);
                controls = this.objectUtils.copyObject(this.deleteControl(controls, field));
                colObj = this.setControlsForColumn(colObj, colIndex, controls, field?.tableIdentifiers?.templateRef);
                draggedArrObj.properties[columnDefIndex] = colObj;
            }
        }
        else if (field?.tableIdentifiers?.componentToChange === "table") {
            let propIndex = draggedArrObj?.properties?.find(prop => prop.changeableKey === field.tableIdentifiers.templateRef);
            if (propIndex > -1) {
                let property = draggedArrObj.properties[propIndex];
                let controls = [];
                if (property) {
                    controls = this.objectUtils.copyObject(property).controls;
                    controls = this.objectUtils.copyObject(this.deleteControl(controls, field));
                    draggedArrObj.properties[propIndex].controls = controls;
                }
            }
        }
        return draggedArrObj;
    }

    /**
     * 
     * @param controls draggedArr (array containing all the fields on the canvas)
     * @param field field to delete
     * @returns array without the the passed field.
     */
    deleteControl(controls: FieldConfig[], field: FieldConfig): FieldConfig[] {
        for (let ind = 0; ind < controls.length; ind++) {
            const element2 = controls[ind];
            if (this.service.simpleContainerWidgets.includes(element2.type)) {
                controls[ind].value = this.deleteControl(element2.value, field)
            }
            if (this.service.complexContainerWidgets.includes(element2.type)) {
                for (let index = 0; index < element2.value?.length; index++) {
                    const element1 = element2.value[index];
                    controls[ind].value[index] = this.deleteControl(element1.value, field);
                }
            }
            if (element2 && field?.id === element2.id) {
                controls.splice(ind, 1);
            }
        }
        return controls;
    }

    /**
     * @param draggedArr main dragged array that contains the table
     * @param event value of the field that changed
     * @param field field that changed
     * @param updateFieldOnly update the whole field instead of updating a property of a field.
     * @param changeStyle update the style properties of the field.
     * @param properties properties object that changed (contains styles that changed)
     * @param tag tag of the field whose style is changed
     * @returns draggedArr with updated controls inside its columns
     */
    changeValForControlsInsideTable(draggedArr: FieldConfig[], event, field: FieldConfig, updateFieldOnly?: boolean, changeStyle?: boolean, properties?: any, tag?: string, addNewField?: boolean,  breakpoint?: Viewport): FieldConfig[] {
        for (let index = 0; index < draggedArr.length; index++) {
            const element2 = draggedArr[index];
            if (this.service.simpleContainerWidgets.includes(element2.type)) {
                draggedArr[index].value = this.changeValForControlsInsideTable(element2.value, event, field, updateFieldOnly, changeStyle, properties, tag, addNewField, breakpoint);
            }
            if (this.service.complexContainerWidgets.includes(element2.type)) {
                for (let i = 0; i < element2.value.length; i++) {
                    const element1 = element2.value[i];
                    draggedArr[index].value[i].value = this.changeValForControlsInsideTable(element1.value, event, field, updateFieldOnly, changeStyle, properties, tag, addNewField, breakpoint);
                }
            }
            if (element2 && field?.tableIdentifiers?.parentId === element2.id) {
                if (field?.tableIdentifiers?.componentToChange === "column") {
                    let columnDefIndex = element2.properties?.findIndex(prop => prop.changeableKey === "columns");
                    if (columnDefIndex >= 0) {
                        let colObj = this.getControlsColumnProp(element2.properties[columnDefIndex], event, field, breakpoint, updateFieldOnly, changeStyle, properties, tag, addNewField);
                        draggedArr[index].properties[columnDefIndex] = colObj;
                    }
                }
                else if (field?.tableIdentifiers?.componentToChange === "table") {
                    let propIndex = element2.properties?.findIndex(prop => prop.changeableKey === field.tableIdentifiers?.templateRef);
                    let controls = [];
                    if (propIndex >= 0) {
                        controls = this.getControlsTableProp(element2.properties[propIndex], event, field, breakpoint, updateFieldOnly, changeStyle, properties, tag, addNewField);
                        draggedArr[index].properties[propIndex].controls = controls;
                    }
                }
            }
        }
        return draggedArr;
    }

    getControlsColumnProp(property: FieldConfig, event, field: FieldConfig, breakpoint: Viewport, updateFieldOnly?: boolean, changeStyle?: boolean, properties?: any, tag?: string, addNewField?: boolean): FieldConfig {
        let controls = []
        let colObj = JSON.parse(JSON.stringify(property));
        let colIndex = this.getColumnIndex(colObj, "field", field?.tableIdentifiers?.columnName);
        controls = this.getControlsForColumn(colObj, colIndex, field?.tableIdentifiers?.templateRef);
        if (updateFieldOnly) {
            controls = this.objectUtils.copyObject(this.updateDraggedArrService.updateDraggedArray(controls, field));
        }
        else if (changeStyle) {
            this.service.changeValFromStyleTab(controls, properties, tag, field.id, breakpoint);
        }
        else if (addNewField) {
            controls = this.objectUtils.copyObject(this.updateDraggedArrService.addNewDataInDraggedArray(controls, field));
        }
        else {
            this.service.changeValFromPropertyTab(controls, event, field);
        }
        colObj = this.setControlsForColumn(colObj, colIndex, controls, field?.tableIdentifiers?.templateRef);
        return colObj;
    }

    getControlsTableProp(property: FieldConfig, event, field: FieldConfig, breakpoint: Viewport, updateFieldOnly?: boolean, changeStyle?: boolean, properties?: any, tag?: string, addNewField?: boolean): FieldConfig[] {
        let controls = [];
        if (property) {
            controls = this.objectUtils.copyObject(property).controls;
            if (updateFieldOnly) {
                controls = this.objectUtils.copyObject(this.updateDraggedArrService.updateDraggedArray(controls, field));
            }
            else if (changeStyle) {
                this.service.changeValFromStyleTab(controls, properties, tag, field.id, breakpoint);
            }
            else if (addNewField) {
                controls = this.objectUtils.copyObject(this.updateDraggedArrService.addNewDataInDraggedArray(controls, field));
            }
            else {
                this.service.changeValFromPropertyTab(controls, event, field);
            }
        }
        return controls;
    }
}