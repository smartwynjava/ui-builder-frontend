import { Component, forwardRef, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-settings-menu',
  templateUrl: './settings-menu.component.html',
  styleUrls: ['./settings-menu.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SettingsMenuComponent),
      multi: true
    }
  ]
})
export class SettingsMenuComponent implements OnInit, ControlValueAccessor {
  values = {};
  public backface: any = {
    label: "backface",
    value: 'visible',
    options: [
      { title: 'Visible', value: "visible" },
      { title: 'Hidden', value: "hidden" },
    ]
  };
  settings = new UntypedFormGroup({
    coordinate: new UntypedFormControl(''),
    backface: new UntypedFormControl(''),
    distance: new UntypedFormControl(''),
    childPerspective: new UntypedFormControl('')
  });
  onChange!: (result: any) => void;
  onTouched!: () => void;
  objectPositionValue = "";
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
    this.settings.valueChanges.subscribe(val => {
      this.onChange(this.settings.value);
    })
  }
  changeVal(values, property?) {
    if (property) {
      this.values[property] = values;
      this.settings.patchValue({
        backface: values
      });
      this.backface.value = values;
      this.onChange(this.backface.value);
    }
    else {
      this.values = {
        ...values
      }
    }
  }
  setDefaultValue(obj) {
    this.settings.patchValue({
      backface: this.backface.value
    },{emitEvent: false});
  }
}
