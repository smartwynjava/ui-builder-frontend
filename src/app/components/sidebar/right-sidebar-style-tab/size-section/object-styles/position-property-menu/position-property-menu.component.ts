import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-position-property-menu',
  templateUrl: './position-property-menu.component.html',
  styleUrls: ['./position-property-menu.component.scss']
})
export class PositionPropertyMenuComponent implements OnInit, OnChanges {
  @Input() value;
  @Output() styleOutput = new EventEmitter<any>();
  public propertyForm = new UntypedFormGroup({
    left: new UntypedFormControl(''),
    top: new UntypedFormControl(''),
  })
  public selectedCorner = 'center';

  constructor() { }

  ngOnInit(): void {
    this.propertyForm.valueChanges.subscribe(val => {
      this.styleOutput.emit(val['left'] + ' ' + val['top'])
    })
  }

  ngOnChanges(changes) {
    if (this.value) {
      this.setValues(this.value);
    }
  }
  setValues(value: string) {
    let val = null
    if (value) {
      val = value.split(' ');
      this.propertyForm.setValue({
        left: val[0] ? val[0] : '',
        top: val[1] ? val[1] : ''
      },{emitEvent:false})
    }
    this.setCorner(value);
  }
  updateValues(value: string) {
    let val = null
    if (value) {
      val = value.split(' ');
      this.propertyForm.setValue({
        left: val[0] ? val[0] : '',
        top: val[1] ? val[1] : ''
      },)
    }
    this.setCorner(value);
  }
  setCorner(value) {
    switch (value) {
      case '0% 0%':
        this.selectedCorner='topLeft';
        break;
      case '100% 0%':
        this.selectedCorner='topRight';
        break;
      case '50% 0%':
        this.selectedCorner='top';
        break;
      case '0% 50%':
        this.selectedCorner='left';
        break;
      case '50% 50%':
        this.selectedCorner='center';
        break;
      case '100% 50%':
        this.selectedCorner='right';
        break;
      case '0% 100%':
        this.selectedCorner='bottomLeft';
        break;
      case '50% 100%':
        this.selectedCorner='bottom'; 
        break;
      case '100% 100%':
        this.selectedCorner='bottomRight';
        break;
      default:
        this.selectedCorner = 'center';
    }
}

  changeCorner(corner) {
    this.selectedCorner = corner;
    switch (corner) {
      case 'topLeft':
        this.updateValues('0% 0%');
        break;
      case 'topRight':
        this.updateValues('100% 0%');
        break;
      case 'top':
        this.updateValues('50% 0%');
        break;
      case 'left':
        this.updateValues('0% 50%');
        break;
      case 'center':
        this.updateValues('50% 50%');
        break;
      case 'right':
        this.updateValues('100% 50%');
        break;
      case 'bottomLeft':
        this.updateValues('0% 100%');
        break;
      case 'bottom':
        this.updateValues('50% 100%');
        break;
      case 'bottomRight':
        this.updateValues('100% 100%');
        break;
      }
  }
}
