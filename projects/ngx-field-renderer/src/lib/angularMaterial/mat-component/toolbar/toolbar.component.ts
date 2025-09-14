import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { FieldConfig } from '../../../angularMaterial/field.interface';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';

@Component({
  selector: 'app-toolbar',
  template: `
    <mat-toolbar color="primary">
      <mat-toolbar-row>
        <span>
          <div ngxDroppable="builder-design" [model]="toolbarArr"
            (drop)="onToolBarDrop($event)" class="canvas-height" direction="mixed" class="dnd-container">
            <div *ngFor="let field of toolbarArr; let i = index" ngxDraggable [dropZones]="['builder-design']" [model]="field">
                    <div class="draggable-item" appLoadComponent
                      [field]="field"
                      [group]="group">
                      <span ngxDragHandle class="column-drag-handle" >&#x2630;</span>
                    </div>
            </div>
          </div>
        </span>
      </mat-toolbar-row>
    </mat-toolbar>
  `,
  styles: []
})
export class ToolbarComponent implements OnInit {

  group: UntypedFormGroup;
  toolbarArr: any = [];

  constructor(
    private fb: UntypedFormBuilder
  ) { }

  ngOnInit() {
  }

  async onToolBarDrop(dropResult: NgxDndEvent<FieldConfig>) {
    // this[collection] = applyDrag(this[collection], dropResult);
    this.group = await this.createControl();
  }

  createControl() {
    const group = this.fb.group({});
    this.toolbarArr.forEach(field => {
      if (field.type === "button") {
        return;
      }
      if (field.type === "grid") {
        field.value.forEach(cell => {
          cell.value.forEach(controlField => {
            const control = this.fb.control(controlField.value);
            group.addControl(controlField.name, control);
          });
        });
      } else {
        const control = this.fb.control(field.value);
        group.addControl(field.name, control);
      }
    });
    return group;
  }
}
