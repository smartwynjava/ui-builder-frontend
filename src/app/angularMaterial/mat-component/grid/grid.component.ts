import { Component, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';

@Component({
  selector: 'app-grid',
  template: `
    <mat-grid-list [cols]="field.column" rowHeight="{{field.rowHeight}}px">
      <mat-grid-tile
          *ngFor="let tile of field.value;let ind = index"
          [colspan]="tile.cols"
          [rowspan]="tile.rows" [ngStyle]="{'border': from === 'preview' ? '' : '1px dotted'}">
        <div ngxDroppable="builder-design" [model]="field.value" (drop)="onDrop($event)"
          direction="mixed" class="dnd-container w-100" (click)="selectControl(tile)">

          <div *ngFor="let controlField of tile.value; let i = index" ngxDraggable
          [dropZones]="['builder-design']" [model]="controlField"
          (click)="selectControl(controlField)" [class.field-selected]="controlField.isNodeSelected"
          class="dnd-item"
          [ngStyle]="getFieldStyle(controlField)">


          <div
              class="rectangle"
              mwlResizable
              [enableGhostResize]="true"
              (resizeEnd)="onResizeEnd($event, controlField)"
              >
              <!-- [resizeEdges]="{ top: true, left: true, right: true, bottom: true }" -->

              <div
              class="resize-handle-top"
              mwlResizeHandle
              [resizeEdges]="{ top: true }"
            ></div>
            <div
              class="resize-handle-left"
              mwlResizeHandle
              [resizeEdges]="{ left: true }"
            ></div>
            <div
              class="resize-handle-right"
              mwlResizeHandle
              [resizeEdges]="{ right: true }"
            ></div>
            <div
              class="resize-handle-bottom"
              mwlResizeHandle
              [resizeEdges]="{ bottom: true }"
            ></div>

          <div class="draggable-item" appLoadComponent
              [from]="from"
              [field]="controlField"
              [group]="group">
              <span ngxDragHandle class="column-drag-handle" *ngIf="from !== 'preview'">&#x2630;</span>
            </div>
            <div class="edit" *ngIf="from !== 'preview'">
              <a href="javascript:;" (click)="deleteGridControl(tile, controlField)">
                <i class="fa fa-trash fa-lg"></i>
              </a>
            </div>
</div>
          </div>
        </div>
      </mat-grid-tile>
    </mat-grid-list>
  `
})

export class GridComponent implements OnInit {

  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: FieldConfig;

  constructor(public service: ServiceService, private fb: UntypedFormBuilder) { }

  ngOnInit() {
    this.service.currentDraggedArray.subscribe(success => {
      this.draggedArray = success;
    });
  }

  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }

  selectControl(field: FieldConfig) {
    if(this.from!=='preview'){
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.selectedField = field;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
      this.service.selectedTab.next('property');
    }
  }

  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    this.applyDragElement(this.draggedArray, dropResult);
    this.group = this.createControl();
    if(dropResult.value.type=='button'){
       this.service.checkStep(this.draggedArray,false,dropResult)
       
     }
    this.service.draggedArray.next(this.draggedArray);
  }

  private applyDragElement(gridDraggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    gridDraggedArray.forEach(element => {
      if (element.type === "form" || element.type === "grid" || element.type === "gridTile") {
        this.applyDragElement(element.value, dropResult);
        element.value.forEach(item => {
          if (this.selectedField) {
            dropResult.value.grid = true;
            if (dropResult.value.type === 'grid') {
              dropResult.value.gridOverGrid = true;
            }
            dropResult.value.properties.forEach(prop => {
              prop['grid'] = true;
            });
          }
        });
      }
    });
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.draggedArray, group);
  }

  deleteGridControl(tile: FieldConfig, controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, tile, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(mainArray: FieldConfig[], field: FieldConfig, tile: FieldConfig, controlField: FieldConfig) {
    for (let i = 0; i < mainArray.length; i++) {
      if (mainArray[i].type === 'form' || mainArray[i].type === 'grid' || mainArray[i].type === 'gridTile') {
        this.spliceMethod(mainArray[i].value, field, tile, controlField);
      }
      if (mainArray[i].id === field.id) {
        for(let j = 0; j < mainArray[i].value.length; j++) {
          if (mainArray[i].value[j].id === tile.id) {
            mainArray[i].value[j].value = mainArray[i].value[j].value.filter((item) => {
              return item.id !== controlField.id;
            })
          }
        }
      }
    }
    return mainArray;
  }

  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id) {
        console.log('resize field', field);
        console.log('resize event', event);
        console.log('element', element);
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
        }
        this.service.draggedArray.next(this.draggedArray);
      } else if (Array.isArray(element.value)) {
        // console.log('element data array');
        this.resizeItem(event, field, element.value);
      }
    });
  }

  onResizeEnd(event: ResizeEvent, field) {
    this.resizeItem(event, field, this.draggedArray);
  }


}
