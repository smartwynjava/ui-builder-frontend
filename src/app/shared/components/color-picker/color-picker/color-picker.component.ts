import { Component, OnInit, forwardRef, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ColorPickerDialogComponent } from '../color-picker-dialog/color-picker-dialog.component';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ColorPickerComponent),
      multi: true
    }
  ]
})
export class ColorPickerComponent implements OnInit, ControlValueAccessor {
  colorPicker = new UntypedFormGroup({
    color: new UntypedFormControl(''),
  });
  @Input() propertyName = '';
  toggle: boolean;
  value: string;
  previousValue: string;
  onChange!: (result: any) => void;
  onTouched!: () => void;

  constructor(public dialog: MatDialog) { }
  writeValue(obj: any): void {
    this.setDefaultValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDefaultValue(obj) {
    this.colorPicker.setValue({
      color: obj
    },{emitEvent: false})
    this.value = obj;
    this.previousValue = this.value;
  }

  ngOnInit(): void { }

  closeMenu() {
    this.onChange(this.colorPicker.value.color);
    this.value = this.colorPicker.value.color;
  }

  changeVal(val) {
    this.value = val;
    if (this.value == undefined) {
      this.value = this.previousValue;
    }
    else {
      this.previousValue = this.value;
      this.onChange(this.value);
    }
  }
} 
