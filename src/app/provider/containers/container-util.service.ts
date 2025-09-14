import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { NgxDndEvent } from "src/app/model/ngx-dnd.model";
import { WidgetService } from "../materialDataObj";
import { ServiceService } from "../service.service";
import { ObjectUtilService } from "../utils/object-util.service";
import { idGeneratorService } from "../utils/id-generator.service";

@Injectable({
    providedIn: 'root'
})
export class ContainerUtilService {

    widgets: string[] = ['input', 'toolbar', 'matList', 'button', 'autoComplete', 'select',
        'table', 'tree', 'bottomSheet', 'menu', 'badge', 'tooltip', 'buttonToggle', 'slider',
        'progressBar', 'dialog', 'snackbar', 'checkbox', 'chiplist', 'radioButton', 'datePicker',
        'textArea', 'divider', 'toggle', 'card', 'matExpansionPanel', 'accordion', 'div',
        'fileUploader', 'spinner','form'];

    constructor(
        private service: ServiceService,
        private widgetService: WidgetService,
        private objectUtils: ObjectUtilService,
        private idGenerator: idGeneratorService
    ) { }

    getDroppedWidgets(value: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>, field: FieldConfig) {
        let droppedObj: FieldConfig = this.getDroppedObject(dropResult);
        let droppedResultId = dropResult?.value?.id;
        if (field && field.parentId >= 0 && field.columnnIndex >= 0) {
            droppedObj.parentId = field.parentId;
            droppedObj.columnIndex = field.columnIndex;
            droppedObj = this.service.setInsideTheControl(droppedObj);
        }
        let controls = this.objectUtils.copyObject(this.getWidgetsOnDrop(value, dropResult, droppedResultId));
        return {
            value: controls,
            currentObj: droppedObj
        }
    }

    getWidgetsOnDrop(field: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>, dropResultID: string | number): FieldConfig[] {
        let droppedObj: FieldConfig = this.getDroppedObject(dropResult);
        if (this.widgets.includes(droppedObj?.type)) {
            field?.splice(
                field?.findIndex(e => e.id === dropResultID),
                1,
                droppedObj
            );
        };
        return field;
    }

    getDroppedObject(result: NgxDndEvent<FieldConfig>): FieldConfig {
        let dropResult: NgxDndEvent<FieldConfig> = JSON.parse(JSON.stringify(result));
        if (dropResult.value.type === "page") {
            dropResult.value.id = this.idGenerator.generateNumericId();
            dropResult.value.inputs?.forEach(element => {
                element.id = dropResult.value.id;
            });
            dropResult.value.outputs?.forEach(element => {
                element.id = dropResult.value.id;
            });
            dropResult.value.properties?.forEach(element => {
                if (element.changeableKey === "customId") {
                    element.value = dropResult.value.id;
                    dropResult.value.customId = dropResult.value.id;
                }
                if (element.cssClass) {
                    element = this.service.updateCssClass(element, dropResult.value.id);
                }
                element.id = dropResult.value.id;
            });
        }
        if (this.widgets.includes(dropResult.value.type) && (!dropResult.value.properties || dropResult.value.properties?.length <= 0)) {
            const newObj = this.widgetService.getWidgetWithDefaultConfig(dropResult.value.type);
            dropResult.value = newObj;
        }
        if (dropResult.value.type === 'select') {
            dropResult.value.bindKey = [];
        }
        if (dropResult.value.type === 'radioButton') {
            dropResult.value.bindKey = [];
        }
        return dropResult.value;
    }
}
