import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { FieldConfig } from '../../field.interface';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { idGeneratorService } from 'src/app/provider/utils/id-generator.service';

@Component({
  selector: 'app-mat-expension-panel',
  templateUrl: './mat-expension-panel.component.html',
  styles: []
})
export class MatExpensionPanelComponent implements OnInit {

  panelOpenState = false;
  field: FieldConfig;
  group: UntypedFormGroup;
  draggedArray: FieldConfig[] = [];

  constructor(public service: ServiceService, private fb: UntypedFormBuilder, private idGenerator: idGeneratorService) { }

  ngOnInit() {
    this.service.currentDraggedArray.subscribe(success => {
      this.draggedArray = success;
    });
  }

  selectControl(field: FieldConfig) {
    if (this.service.mouseDownBubbled) {
      return;
    }
    this.service.mouseDownBubbled = true;
    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
    this.service.selectedTab.next('property');
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if(dropResult.value.type==="page"){
      dropResult.value.id = this.idGenerator.generateNumericId();
      dropResult.value.inputs?.forEach(element => {
        element.id=dropResult.value.id;
      });
      dropResult.value.outputs?.forEach(element => {
        element.id=dropResult.value.id;
      });
      dropResult.value.properties?.forEach(element => {
        if(element.changeableKey==="customId"){
          element.value = dropResult.value.id;
          dropResult.value.customId=dropResult.value.id;
        }
        if(element.cssClass){
          element=this.service.updateCssClass(element,dropResult.value.id);
        }
        element.id=dropResult.value.id;
      });
    }
    this.applyDragElement(this.draggedArray, dropResult);
    this.group = this.createControl();
    if(dropResult.value.type=='button'){
       this.service.checkStep(this.draggedArray,false,dropResult)
       
     }
    this.service.draggedArray.next(this.draggedArray);
    this.selectControl(dropResult.value);
  }
  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.isFormField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.draggedArray, group);
  }

  deleteGridControl(field: FieldConfig, controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(mainArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    for (let i = 0; i < mainArray.length; i++) {
      if (mainArray[i].type === 'form' || mainArray[i].type === 'grid' || mainArray[i].type === 'gridTile' || mainArray[i].type === "card" || mainArray[i].type === "cardContent" || mainArray[i].type === "cardAction" || mainArray[i].type === "accordion" || mainArray[i].type === "expansionPanel") {
        this.spliceMethod(mainArray[i].value, field, controlField);
        mainArray[i].value = mainArray[i].value.filter((item) => {
          return item.id !== controlField.id;
        })
      }
    }
    return mainArray;
  }

}
