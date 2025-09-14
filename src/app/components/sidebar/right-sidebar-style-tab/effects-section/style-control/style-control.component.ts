import { Component, forwardRef, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-style-control',
  templateUrl: './style-control.component.html',
  styleUrls: ['./style-control.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => StyleControlComponent),
      multi: true
    }
  ]
})
export class StyleControlComponent implements OnInit, ControlValueAccessor {
  effects = new UntypedFormGroup({
    outline: new UntypedFormControl(''),
    width: new UntypedFormControl(''),
    offset: new UntypedFormControl(''),
    color: new UntypedFormControl('')
  });
  public effectsProp: any = {
    label: "Style",
    value: '',
    options: [
      { svgIcon: 'close', value: "clear", tooltip: "None" },
      { svgIcon: 'borderSolid', value: "solid", tooltip: "Solid" },
      { svgIcon: 'borderDashed', value: "dashed", tooltip: "Dashed" },
      { svgIcon: 'borderDotted', value: "dotted", tooltip: "Dotted" },
    ]
  };
  public values = {};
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
    this.effects.valueChanges.subscribe(val => {
      this.onChange(val);
    })
  }
  setDefaultValue(obj) {
    this.effects.setValue({
      outline: obj.outline,
      width: obj.width,
      offset: obj.offset,
      color: obj.color
    }, { emitEvent: false });
    this.effectsProp.value = obj.outline;
  }
  changeVal(values, property?) {
      this.values[property] = values;
       this.effects.patchValue({
         outline: values
       });
      this.effectsProp.value = values;
      this.onChange(this.effects.value);
  }
}
