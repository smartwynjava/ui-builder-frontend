import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { ToolbarRowWidget } from "../data/mat-toolbar/mat-toolbar-row";
import { PROPERTY_TYPES, WidgetService } from "../materialDataObj";
import { ServiceService } from "../service.service";
import { TabWidget } from "../data/mat-tabs/tab";
import { idGeneratorService } from "./id-generator.service";

@Injectable({
  providedIn: 'root'
})
export class UpdateDraggedArrayService {

  constructor(
    private service: ServiceService,
    private widgetService: WidgetService,
    private toolbarRowWidget: ToolbarRowWidget,
    private idGenerator: idGeneratorService
  ) { }

  checkIfConfigProp(field: FieldConfig) {
    return field?.propType === 'configProp';
  }

  //updating whole field/widget in draggedArr
  updateDraggedArray(draggedArr: FieldConfig[], field: FieldConfig): FieldConfig[] {
    for (let index = 0; index < draggedArr.length; index++) {
      const element2 = draggedArr[index];
      if (this.service.simpleContainerWidgets.includes(element2.type)) {
        draggedArr[index].value = this.updateDraggedArray(element2.value, field);
      }
      if (this.service.complexContainerWidgets.includes(element2.type)) {
        for (let i = 0; i < element2.value.length; i++) {
          const element1 = element2.value[i];
          draggedArr[index].value[i].value = this.updateDraggedArray(element1.value, field);
        }
      }
      if (element2 && field?.id === element2.id) {
        draggedArr[index] = JSON.parse(JSON.stringify(field));
      }


    };
    return draggedArr;
  }

  //update some specific property
  updateDraggedArrayThroughProperty(array: FieldConfig[], event: any, field: FieldConfig, fieldKeyTOUpdate: string): FieldConfig[] {
    for (let index = 0; index < array.length; index++) {
      const element2 = array[index];
      if (this.service.simpleContainerWidgets.includes(element2.type)) {
        array[index].value = this.updateDraggedArrayThroughProperty(element2.value, event, field, fieldKeyTOUpdate);
      }
      if (this.service.complexContainerWidgets.includes(element2.type)) {
        for (let j = 0; j < element2.value.length; j++) {
          const element1 = element2.value[j];
          array[index].value[j].value = this.updateDraggedArrayThroughProperty(element1.value, event, field, fieldKeyTOUpdate);
        }
      }
      if (element2.id === field?.id) {
        array[index][fieldKeyTOUpdate] = event;
        PROPERTY_TYPES.forEach(prop => {
          if (element2[prop]) {
            const propIndex = element2[prop].findIndex(
              x => x.changeableKey === field.changeableKey
            );
            if (propIndex >= 0) {
              array[index][prop][propIndex] = field;
            }
          }
        });
      }
    }
    return array;
  }

  addNewDataInDraggedArray(array: FieldConfig[], field: FieldConfig): FieldConfig[] {
    for (let index = 0; index < array.length; index++) {
      const element = array[index];
      if (this.service.simpleContainerWidgets.includes(element.type)) {
        array[index].value = this.addNewDataInDraggedArray(element.value, field);
      }
      if (this.service.complexContainerWidgets.includes(element.type)) {
        for (let j = 0; j < element.value.length; j++) {
          const element1 = element.value[j];
          array[index].value[j].value = this.addNewDataInDraggedArray(element1.value, field);
        }
      }
      if (element.id === field.id) {
        if (array[index].value) {
          array[index].value.push(this.getDataToAdd(array[index]));
        }
      }
    }
    return array;
  }

  getDataToAdd(element: FieldConfig) {
    let objId = this.idGenerator.generateNumericId();
    if (element.type === 'grid') {
      return {
        value: [], cols: 1, type: 'gridTile', rows: 1, colColor: 'lightblue', id: objId, properties: [
          {
            name: "cellCol",
            value: 1,
            label: "Column width",
            type: "input",
            inputType: "number",
            changeableKey: "cols",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          },
          {
            name: "cellRow",
            value: 1,
            label: "Rows",
            type: "input",
            inputType: "number",
            changeableKey: "rows",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            componentType: 'grid',
            propType: 'attribute'
          }
        ]
      };
    }
    else if (element.type === 'accordion') {
      return {
        type: 'expansionPanel',
        id: objId,
        name: 'expansionPanel',
        matPanelTitle: null,
        matPanelDescription: null,
        value: [],
        properties: [{
          name: "matPanelTitle",
          value: null,
          label: "Mat Panel Title",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matPanelTitle",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'attribute'
        },
        {
          name: "matPanelDescription",
          value: null,
          label: "Mat Panel Description",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matPanelDescription",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'attribute'
        }]
      };
    }
    else if (element.type === 'stepper') {
      let stepper = this.widgetService.widgetsDetails['step'](objId);
      return stepper;
    }
    else if (element.type === 'toolbar') {
      let toolbar = this.toolbarRowWidget.getWidgetObj(objId)
      return toolbar;
    }
    else if (element.type === 'tabGroup') {
      let tab = this.widgetService.widgetsDetails['tab'](objId + 2);
      if (element.tabOrNav == "tabNav") {
        tab['childType'] = "nav";
      }
      return tab;
    }
  }
}





