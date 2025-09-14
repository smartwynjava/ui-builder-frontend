import { Component, forwardRef, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-coordinate-selector',
  templateUrl: './coordinate-selector.component.html',
  styleUrls: ['./coordinate-selector.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CoordinateSelectorComponent),
      multi: true
    }
  ]
})
export class CoordinateSelectorComponent implements OnInit, ControlValueAccessor {


  public propertyForm = new UntypedFormGroup({
    left: new UntypedFormControl(''),
    top: new UntypedFormControl(''),
  })
  public selectedCorner = 'center';


  onChange!: (result: any) => void;
  onTouched!: () => void;
  constructor() { }
  writeValue(obj: any): void {
    this.setDefaultValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ngOnInit(): void {
    this.propertyForm.valueChanges.subscribe(val => {
      this.onChange({ objectPosition: val['left'] + ' ' + val['top'] });
    })
  }
  setDefaultValue(obj) {
    let val = null
    if (obj) {
      val = obj.split(' ');
      this.propertyForm.setValue({
        left: val[0] ? val[0] : '',
        top: val[1] ? val[1] : ''
      })
    }
    this.setCorner(obj);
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
        this.setDefaultValue('0% 0%');
        break;
      case 'topRight':
        this.setDefaultValue('100% 0%');
        break;
      case 'top':
        this.setDefaultValue('50% 0%');
        break;
      case 'left':
        this.setDefaultValue('0% 50%');
        break;
      case 'center':
        this.setDefaultValue('50% 50%');
        break;
      case 'right':
        this.setDefaultValue('100% 50%');
        break;
      case 'bottomLeft':
        this.setDefaultValue('0% 100%');
        break;
      case 'bottom':
        this.setDefaultValue('50% 100%');
        break;
      case 'bottomRight':
        this.setDefaultValue('100% 100%');
        break;
    }
  }

}
