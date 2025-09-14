import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ShadowProperty } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-coordinate-input',
  templateUrl: './coordinate-input.component.html',
  styleUrls: ['./coordinate-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CoordinateInputComponent),
      multi: true
    }
  ]
})
export class CoordinateInputComponent implements OnInit, ControlValueAccessor {
  onChange!: (result: any) => void;
  onTouched!: () => void;
  public coordinateForm = new UntypedFormGroup({
    xAxis: new UntypedFormControl(''),
    yAxis: new UntypedFormControl('')
  })
  constructor() { }
  writeValue(obj: any): void {
    if (obj) {
      this.setValue(obj)
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {

  }

  ngOnInit(): void {
    this.coordinateForm.valueChanges.subscribe(values => {
      if (values) {
        this.onChange(values);
      }
    })
  }
  setValue(obj) {
    this.coordinateForm.setValue({
      xAxis: obj.xAxis,
      yAxis: obj.yAxis,
    }, { emitEvent: false });
  }
}
