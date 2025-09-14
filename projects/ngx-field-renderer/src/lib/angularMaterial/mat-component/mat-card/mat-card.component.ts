import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-mat-card',
  templateUrl: './mat-card.component.html',
  styles: ['.linkbtn{background: transparent;border: 0;}']
})
export class MatCardComponent implements OnInit {

  field: FieldConfig;
  group: UntypedFormGroup;
  draggedArray: FieldConfig[] = [];

  constructor(public service: ServiceService, private fb: UntypedFormBuilder) { }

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
    this.service.selectedField.next({ field });
    this.service.selectedTab.next('property');
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    this.group = this.createControl();
    if(dropResult.value.type=='button'){
       this.service.checkStep(this.draggedArray,false,dropResult)
       
     }
    this.service.draggedArray.next(this.draggedArray);
    this.selectControl(dropResult.value);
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
      if (mainArray[i].type === 'form' || mainArray[i].type === 'grid' || mainArray[i].type === 'gridTile' || mainArray[i].type === "card" || mainArray[i].type === "cardContent" ||  mainArray[i].type === "cardGroup" || mainArray[i].type === "cardAction" || mainArray[i].type==="cardHeader" || mainArray[i].type==="cardFooter") {
        this.spliceMethod(mainArray[i].value, field, controlField);
        mainArray[i].value = mainArray[i].value.filter((item) => {
          return item.id !== controlField.id;
        })
      }
    }
    return mainArray;
  }

}
