import { Injectable } from "@angular/core";
import { TableUtilService } from "src/app/angularMaterial/extTable/column-definition-panel/services/table-util.service";
import { TableRendererUtilService } from "src/app/angularMaterial/extTable/table/custom-components/table-custom-components-renderer/table-renderer-util.service";
import { FieldConfig, Viewport } from "src/app/angularMaterial/field.interface"
import { PROPERTY_TYPES } from "../../materialDataObj";
import { ObjectUtilService } from "../../utils/object-util.service";
import { UpdateDraggedArrayService } from "../../utils/update-dragged-arr.service";

export interface ProcessControlsResult {
    updatedField: FieldConfig,
    updatedDraggedArr: FieldConfig[]
}

@Injectable({ providedIn: 'root' })
export class TableProcessorService {

    constructor(
        private objectUtil: ObjectUtilService,
        private tableUtil: TableUtilService,
        private tableRendererUtil: TableRendererUtilService,
    ) { }

    processControls(field: FieldConfig, draggArray: FieldConfig[], fieldContainerKey: string): ProcessControlsResult {
        if (field && field[fieldContainerKey]) {
            field[fieldContainerKey] = this.tableRendererUtil.getTableDataInControls(field[fieldContainerKey], field?.tableIdentifiers, field?.scopeVariables);
            draggArray = this.objectUtil.copyObject(this.tableUtil.changeValForControlsInsideTable(draggArray, null, field, true));
        }
        return {
            updatedField: field,
            updatedDraggedArr: draggArray
        }
    }

    addNewDataInContainers(draggedArray: FieldConfig[], field: FieldConfig): FieldConfig[] {
        return this.objectUtil.copyObject(this.tableUtil.changeValForControlsInsideTable(draggedArray, null, field, false, false, null, "", true))
    }

    updateField(draggedArr: FieldConfig[], event, field: FieldConfig): FieldConfig[] {
        return this.objectUtil.copyObject(this.tableUtil.changeValForControlsInsideTable(draggedArr, event, field, true))
    }

    changeVal(draggedArr: FieldConfig[], event, field: FieldConfig): FieldConfig[] {
        return this.objectUtil.copyObject(this.tableUtil.changeValForControlsInsideTable(draggedArr, event, field))
    }

    changeStyle(draggedArr: FieldConfig[], event, field: FieldConfig, properties: any, tag: any, breakpoint: Viewport): FieldConfig[] {
        return this.objectUtil.copyObject(this.tableUtil.changeValForControlsInsideTable(draggedArr, event, field, false, true, properties, tag, false, breakpoint))
    }

    checkParentIsTable(field: FieldConfig): boolean {
        return field?.tableIdentifiers && Object.keys(field.tableIdentifiers).length > 0;
    }

}
