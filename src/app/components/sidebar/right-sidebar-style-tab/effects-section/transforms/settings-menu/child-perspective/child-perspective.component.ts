import { Component, forwardRef, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-child-perspective',
  templateUrl: './child-perspective.component.html',
  styleUrls: ['./child-perspective.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ChildPerspectiveComponent),
      multi: true
    }
  ]
})
export class ChildPerspectiveComponent implements OnInit, ControlValueAccessor {
  cpForm = new UntypedFormGroup({
    cpCoordinate: new UntypedFormControl(''),
    cpDistance: new UntypedFormControl(''),
  });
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
    this.cpForm.valueChanges.subscribe(val => {
      this.onChange(this.cpForm.value);
    })
  }
  setDefaultValue(obj) {
  }
}
