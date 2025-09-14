import { Component, Input, OnInit, forwardRef } from '@angular/core';
import { ControlValueAccessor, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSliderChange } from '@angular/material/slider';
@Component({
  selector: 'app-radius-styles',
  templateUrl: './radius-styles.component.html',
  styleUrls: ['./radius-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadiusStylesComponent),
      multi: true
    }
  ]
})
export class RadiusStylesComponent implements OnInit, ControlValueAccessor {

  count: number = 0;
  check: boolean;
  value: string;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  selectedStyle = 'allCorners';
  radius = {
    values: {
      radius: '',
      radiusTopLeft: '',
      radiusTopRight: '',
      radiusBottomLeft: '',
      radiusBottomRight: ''
    }
  };
  units = [
    { value: 'px', viewValue: 'PX' },
    { value: '%', viewValue: '%' },
    { value: 'EM', viewValue: 'EM' },
    { value: 'REM', viewValue: 'REM' },
    { value: 'CH', viewValue: 'CH' },
    { value: 'VW', viewValue: 'VW' },
    { value: 'VH', viewValue: 'VH' }
  ];
  radiusForm = new UntypedFormGroup({
    radius: new UntypedFormControl(''),
    radiusTopLeft: new UntypedFormControl(''),
    radiusTopRight: new UntypedFormControl(''),
    radiusBottomLeft: new UntypedFormControl(''),
    radiusBottomRight: new UntypedFormControl(''),
    slider: new UntypedFormControl(''),
  });

  constructor(private fb: UntypedFormBuilder) { }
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
    this.radiusForm.get("radiusTopLeft").valueChanges.subscribe(value => {
      this.radiusForm.get('radius').setValue("", { emitEvent: false });
      this.radiusForm.get('slider').setValue("", { emitEvent: false });
      this.onChange({ radiusTopLeft: value });
    });

    this.radiusForm.get("radiusTopRight").valueChanges.subscribe(value => {
      this.radiusForm.get('radius').setValue("", { emitEvent: false });
      this.radiusForm.get('slider').setValue("", { emitEvent: false });
      this.onChange({ "radiusTopRight": value });
    });
    this.radiusForm.get("radiusBottomRight").valueChanges.subscribe(value => {
      this.radiusForm.get('radius').setValue("", { emitEvent: false });
      this.radiusForm.get('slider').setValue("", { emitEvent: false });
      this.onChange({ "radiusBottomRight": value });
    });
    this.radiusForm.get("radiusBottomLeft").valueChanges.subscribe(value => {
      this.radiusForm.get('radius').setValue("", { emitEvent: false });
      this.radiusForm.get('slider').setValue("", { emitEvent: false });
      this.onChange({ 'radiusBottomLeft': value });
    });
    this.radiusForm.get("radius").valueChanges.subscribe(value => {

      this.radiusForm.get('radiusTopLeft').setValue(value, { emitEvent: false });
      this.radiusForm.get('radiusTopLeft').setValue(value, { emitEvent: false });
      this.radiusForm.get('radiusTopRight').setValue(value, { emitEvent: false });
      this.radiusForm.get('radiusBottomLeft').setValue(value, { emitEvent: false });
      this.radiusForm.get('radiusBottomRight').setValue(value, { emitEvent: false });
      if (value !== '') {
        var rad = this.getRadius(this.radiusForm.value.radius);
      }

      this.radiusForm.get('slider').setValue(rad, { emitEvent: false });
      this.onChange(this.radiusForm.value);
    });
  }
  setDefaultValue(obj) {
    let sliderValue
    if (obj.radius) {
      sliderValue = this.getRadius(obj.radius);
      this.radiusForm.patchValue({
        radius: obj.radius,
         radiusTopLeft: obj.radiusTopLeft,
         radiusTopRight: obj.radiusTopRight,
         radiusBottomLeft: obj.radiusBottomLeft,
         radiusBottomRight: obj.radiusBottomRight,
         slider: sliderValue ? sliderValue : ''
       }, { emitEvent: false });

    }
    else {
      this.radiusForm.patchValue({
        radius: '',
        radiusTopLeft: obj.radiusTopLeft,
        radiusTopRight: obj.radiusTopRight,
        radiusBottomLeft: obj.radiusBottomLeft,
        radiusBottomRight: obj.radiusBottomRight,
        slider: ''
      }, { emitEvent: false });

    }
  }

  getRadius(value) {
    let expression = /\d+/g;
    let res = value.match(expression);
    let radius = parseInt(res[0]);
    return (radius);
  }
  getUnit(value) {
    if (value) {
      let expression = /\d+/g;
      let unit = value.replace(expression, '');
      if (unit) {
        return (unit);
      }
      else {
        return "px";
      }
    }
    else {
      return "px";
    }
  }
  getClicked(event) {
    this.selectedStyle = event;
  }
  getSliderRadius(event: MatSliderChange) {
    let val;
    val = event.value + this.getUnit(this.radiusForm.controls['radius'].value);
    this.radiusForm.patchValue({
      radius: val,
      radiusTopLeft: val,
      radiusTopRight: val,
      radiusBottomLeft: val,
      radiusBottomRight: val
    }, { emitEvent: false });
    this.onChange(this.radiusForm.value);
  }
}

