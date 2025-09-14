import { Component, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-list',
  template: `
    <mat-list role="list" [ngStyle]="{'background': field?.color}">
      <mat-list-item role="listitem" [ngStyle]="{'color': field?.fontColor, 'font-size.px': field?.fontSize, 'height.px': field?.height}">Item 1</mat-list-item>
      <mat-list-item role="listitem" [ngStyle]="{'color': field?.fontColor, 'font-size.px': field?.fontSize, 'height.px': field?.height}">Item 2</mat-list-item>
      <mat-list-item role="listitem" [ngStyle]="{'color': field?.fontColor, 'font-size.px': field?.fontSize, 'height.px': field?.height}">Item 3</mat-list-item>
    </mat-list>
  `,
  styles: []
})
export class ListComponent implements OnInit {

  field: FieldConfig

  constructor() { }

  ngOnInit() {
  }

}
