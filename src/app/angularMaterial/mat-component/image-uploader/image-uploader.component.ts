import { Component, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-image-uploader',
  template: `
    <!-- <mat-form-field [formGroup]="group"> -->
      <input type="file" [multiple]="field.multiple">
      <!-- [formControlName]="field.name" -->
    <!-- </mat-form-field> -->
    <!-- <choose-file layout="row" flex="25">
      <input id="fileInput" type="file" class="ng-hide">
      <md-input-container flex class="md-block">
        <input type="text" ng-model="fileName" disabled>
        <div class="hint">Select your file</div>
      </md-input-container>
      <div>
        <md-button id="uploadButton" class="md-fab md-mini">
          <md-icon class="material-icons">attach_file</md-icon>
        </md-button>
      </div>
    </choose-file> -->
    <!-- '.hint {position: absolute;left: 5px;right: auto;bottom: 0px;font-size: 14px;line-height: 14px;transition: all 0.3s cubic-bezier(0.55, 0, 0.55, 0.2);color: grey;}' -->
  `,
  styles: []
})
export class ImageUploaderComponent implements OnInit {

  field: FieldConfig;
  group: UntypedFormGroup;

  constructor() { }

  ngOnInit() {
  }

}
