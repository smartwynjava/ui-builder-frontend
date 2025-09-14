import { Component, forwardRef, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-angle-selector',
  templateUrl: './angle-selector.component.html',
  styleUrls: ['./angle-selector.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AngleSelectorComponent),
      multi: true
    }
  ]
})
export class AngleSelectorComponent implements OnInit, ControlValueAccessor {
  onChange!: (result: any) => void;
  onTouched!: () => void;
  angleForm = new UntypedFormGroup({
    angle: new UntypedFormControl(''),
  });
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
    this.angleForm.valueChanges.subscribe(val => {
      this.checkValue();
    });
  }
  setDefaultValue(obj) {
    if (obj !== '') {
      this.angleForm.setValue({
        angle: obj
      }, { emitEvent: false });
    }
  }

  getValue(val) {
    if (val) {
      let expression = /\d+/g;
      let res = val.match(expression);
      return (res);
    }
    else {
      return ''
        ;
    }
  }
  leftClick() {
    let value = this.getValue(this.angleForm.value.angle);
    if ((value) > 0) {
      value = value - 45;
    }
    else {
      value = 315;
    }
    this.angleForm.patchValue({
      angle: value + 'deg'
    }, { emitEvent: false });
    this.onChange(this.angleForm.value.angle);
  }

  rightClick() {
    let sum: number;
    let value: number = this.getValue(this.angleForm.value.angle);
    if ((value) >= 315) {
      value = 0;
      sum = Number(value);
    }
    else if (value == 0) {
      value = 45;
      sum = Number(value);
    }
    else {
      sum = Number(value);
      sum = sum + 45;
    }
    this.angleForm.patchValue({
      angle: sum + 'deg'
    }, { emitEvent: false });
    this.onChange(this.angleForm.value.angle);
  }

  checkValue() {
    if (this.angleForm.value.angle !== '' || this.angleForm.value.angle !== undefined) {
      let value = this.getValue(this.angleForm.value.angle);

      if (value > 0 && value <= 45) {
        value = 45;
      }
      else if (value >= 46 && value <= 90) {
        value = 90;
      }
      else if (value >= 91 && value <= 135) {
        value = 135;
      }
      else if (value >= 136 && value <= 180) {
        value = 180;
      }
      else if (value >= 181 && value <= 225) {
        value = 225;
      }
      else if (value >= 226 && value <= 270) {
        value = 270;
      }
      else if (value >= 271 && value <= 315) {
        value = 315;
      }
      else if (value >= 316) {
        value = 0;
      }
      this.angleForm.patchValue({
        angle: value + 'deg'
      }, { emitEvent: false });
      this.onChange(this.angleForm.value.angle);

    }
  }
}
