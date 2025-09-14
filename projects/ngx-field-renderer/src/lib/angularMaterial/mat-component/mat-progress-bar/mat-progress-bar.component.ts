import { Component, OnInit } from '@angular/core';
import {ThemePalette} from '@angular/material/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
// import { ProgressBarMode } from '@angular/material/progress-bar';

@Component({
  selector: 'app-mat-progress-bar',
  template: `
    <mat-progress-bar
      class="example-margin"
      [color]="color"
      [mode]="mode"
      [value]="value"
      [attr.aria-label]="field?.ariaLabel"
      [attr.aria-labelledby]="field?.ariaLabelledby"
      [bufferValue]="bufferValue">
    </mat-progress-bar>
  `,
  styles: []
})
export class MatProgressBarComponent implements OnInit {

  color: ThemePalette = 'primary';
  mode: any = 'indeterminate';
  // type ProgressBarMode = 'determinate' | 'indeterminate' | 'buffer' | 'query';
  value = 50;
  bufferValue = 75;
  field: FieldConfig;
  
  constructor(public service:ServiceService) { }

  ngOnInit() {
  }

}
