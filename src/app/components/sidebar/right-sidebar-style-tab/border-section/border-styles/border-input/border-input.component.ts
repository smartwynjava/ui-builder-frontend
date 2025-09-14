import { Component, OnInit, forwardRef } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';
@Component({
  selector: 'app-border-input',
  templateUrl: './border-input.component.html',
  styleUrls: ['./border-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BorderInputComponent),
      multi: true
    }
  ]
})
export class BorderInputComponent implements OnInit, ControlValueAccessor {

  public properties = {};
  public styleOutput;
  public values = {};

  border = new UntypedFormGroup({
    style: new UntypedFormControl(''),
    width: new UntypedFormControl(''),
    color: new UntypedFormControl(''),
  })

  public borderProp: ToggleProps = {
    label: "Style",
    value: '',
    options: [
      { svgIcon: 'close', value: "none", tooltip: "None" },
      { svgIcon: 'borderSolid', value: "solid", tooltip: "Solid" },
      { svgIcon: 'borderDashed', value: "dashed", tooltip: "Dashed" },
      { svgIcon: 'borderDotted', value: "dotted", tooltip: "Dotted" },
    ]
  }

  onChange!: (result: any) => void;
  onTouched!: () => void;

  constructor() { }
  writeValue(obj: any): void {
    if (obj) {
      this.setDefaultValue(obj);
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ngOnInit(): void {
    this.border.valueChanges.subscribe(values => {
      this.onChange(values);
    });
  }
  setDefaultValue(obj: any) {
    this.border.setValue({
      style: obj['style'],
      width: obj['width'],
      color: obj['color']
    }, { emitEvent: false });
    this.setBorderStyleProp(obj['style']);
  }
  setBorderStyleProp(value) {
    this.borderProp = {
      label: "Style",
      value: value ? value : '',
      options: [
        { svgIcon: 'close', value: "none", tooltip: "None" },
        { svgIcon: 'borderSolid', value: "solid", tooltip: "Solid" },
        { svgIcon: 'borderDashed', value: "dashed", tooltip: "Dashed" },
        { svgIcon: 'borderDotted', value: "dotted", tooltip: "Dotted" },
      ]
    }
  }
  changeVal(value) {
    if (value) {
      this.border.patchValue({
        style: value,
      }, { emitEvent: false });
      this.onChange(this.border.value);
    }
  }

}
