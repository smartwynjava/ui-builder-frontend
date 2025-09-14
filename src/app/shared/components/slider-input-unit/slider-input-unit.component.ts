import { Component, forwardRef, Input, OnInit, SimpleChanges } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-slider-input-unit',
  templateUrl: './slider-input-unit.component.html',
  styleUrls: ['./slider-input-unit.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SliderInputUnitComponent),
      multi: true
    }
  ]
})
export class SliderInputUnitComponent implements OnInit, ControlValueAccessor {
  @Input() propertyName;
  @Input() allUnits;
  @Input() icons;
  unitKeys = [];
  checkUnit;
  units = [];
  copyObject = "";
  pName = "";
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
    this.copyObject = obj;
    this.setDefaultValue(this.copyObject);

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
          //rad = this.sliderBackup;
          this.inputForm.patchValue({ slider: rad, });
        }
      }
      this.checkUnit = this.getUnit(selectedValue);
      this.onChange(selectedValue);
    });
  }
  getUnitKeys() {
    for (let i = 0; i < this.allUnits.length; i++) {
      this.unitKeys[i] = this.allUnits[i].unit;
    }
  }
  setDefaultValue(obj) {
    this.getUnitKeys();
    if (obj == '0' || obj == '') {
      if (this.propertyName == 'transition') {
        obj = '200ms';
      }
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
    this.checkUnit = this.getUnit(obj);
  }
  getSliderValue() {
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
      let res = value?.toString().match(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/) || [];
      let radius = parseInt(res[0]);
      return (radius);
    }
  }
  getUnit(value) {
    if (this.propertyName !== 'scale') {
      if (value) {
        let expression = /\d+/g;
        let unit = value?.toString().replace(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/, '') || '';
        if (this.propertyName == 'size') {
          unit = unit.replace('-', '');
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
      else {
        return 'px';
      }
    }
    else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
      return "deg";
    }

    else {
      return '';
    }
  }
}
