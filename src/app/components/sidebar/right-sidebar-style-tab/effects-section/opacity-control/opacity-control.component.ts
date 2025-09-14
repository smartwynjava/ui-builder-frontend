import { Component, forwardRef, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-opacity-control',
  templateUrl: './opacity-control.component.html',
  styleUrls: ['./opacity-control.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OpacityControlComponent),
      multi: true
    }
  ]
})
export class OpacityControlComponent implements OnInit, ControlValueAccessor {
  opacityForm = new UntypedFormGroup({
    opacity: new UntypedFormControl(''),
  });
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
    this.opacityForm.valueChanges.subscribe(selectedValue => {
      this.onChange(this.opacityForm.value.opacity);
    });
  }
  setDefaultValue(obj) {
    this.opacityForm.setValue({
      opacity: obj,
    }, { emitEvent: false });
  }
}
