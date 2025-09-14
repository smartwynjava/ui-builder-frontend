import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, UntypedFormGroup, UntypedFormControl, SelectMultipleControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-slider-input',
  templateUrl: './slider-input.component.html',
  styleUrls: ['./slider-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SliderInputComponent),
      multi: true
    }
  ]
})
export class SliderInputComponent implements OnInit {
  @Input() propertyName;
  @Input() unitss;
  @Input() icons;
  units=[];
  sliderBackup: number = 0;
  inputForm = new UntypedFormGroup({
    value: new UntypedFormControl(''),
    slider: new UntypedFormControl('')
  });
  public unit = 'px';
  onChange!: (result: any) => void;
  onTouched!: () => void;
  sliderValue: number;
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
    this.inputForm.get("value").valueChanges.subscribe(selectedValue => {

      if (selectedValue !== '') {
        if (this.propertyName == 'settingDistance') {
          let check = this.getUnit(selectedValue);
          if (check == '-') {
            this.inputForm.patchValue({ slider: this.sliderBackup, });
          }
        }
        else if (this.propertyName == 'scale') {
          this.inputForm.patchValue({ slider: selectedValue, });
        }
        else {
          this.unit = this.getUnit(selectedValue);
          var rad = this.getValue(selectedValue);
          this.inputForm.patchValue({ slider: rad, });
        }
      }
      this.onChange(selectedValue);
    });
  }
  setUnit() {
    if (this.propertyName == 'blur') {
      this.units = ['px',
        '%',
        'em',
        'rem',
        'vw',
        'vh',
        ]
    }
    else if (this.propertyName == 'brightness') {
      this.units = ['%'
        ]
    }
  }
  setDefaultValue(obj) {
    if (obj == '0') {
      if (this.propertyName == 'move') {
        obj = '0px';
      }
      else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
        obj = '0deg';
      }
      else if (this.propertyName == 'transition') {
        obj = '200ms';
      }
      else if (this.propertyName == 'op') {
        obj = '100%';
      }

    }
    if (obj === '' && this.propertyName ==='op') {
      obj = '100%';
      var rad = this.getValue(obj);
      this.inputForm.patchValue({
        value: obj,
        slider: rad
      }, { emitEvent: false });
    }
    if (this.propertyName == 'scale') {
      this.inputForm.patchValue({
        value: obj,
        slider: obj
      }, { emitEvent: false });
    }
    else {
      var rad = this.getValue(obj);
      this.inputForm.patchValue({
        value: obj,
        slider: rad
      }, { emitEvent: false });
    }
  }
  getSliderRadius() {
    if (this.propertyName == 'scale') {
      this.inputForm.setValue({
        value: this.inputForm.controls['slider'].value,
        slider: this.inputForm.controls['slider'].value,
      });
    }
    else {
      let val;
      val = this.inputForm.controls['slider'].value + this.getUnit(this.inputForm.controls['value'].value);
      this.inputForm.setValue({
        value: val,
        slider: this.inputForm.controls['slider'].value,
      });
    }
  }
  getValue(value) {
    if (value) {
      let expression = /\d+.\d{2}/g;
      let res = value.match(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/);
      let radius = parseInt(res[0]);
      return (radius);
    }
  }
  getUnit(value) {
    if (this.propertyName !== 'scale') {
      if (value) {
        let expression = /\d+/g;
        let unit = value.replace(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/, '');
        if (this.propertyName == 'size') {
          unit = unit.replace('-', '');
        }
        if (this.propertyName == 'op') {
          unit = '%';
        }
        if (this.propertyName == 'transform' || this.propertyName == 'rotate' || this.propertyName == 'skew') {
          unit = unit.replace('-', '');
        }
        if (unit == 'normal') {
          unit = 'px';
        }
        if (unit !== 'normal') {
          return (unit);
        }
      }
      else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
        return "deg";
      }
      else if (['sepia', 'op','invert', 'grayscale', 'saturate', 'contrast', 'brightness'].includes(this.propertyName)) { 
        return '%';
      }
       
      else {
        return 'px';
      }
    }
    else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
      return "deg";
    }
    else if (['sepia', 'invert', 'grayscale', 'saturate', 'contrast', 'brightness'].includes(this.propertyName)) { 
      return '%';
    }
    else {
      return '';
    }
  }
}
