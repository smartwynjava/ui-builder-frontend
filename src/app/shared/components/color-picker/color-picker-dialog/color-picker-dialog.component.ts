import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-color-picker-dialog',
  templateUrl: './color-picker-dialog.component.html',
  styleUrls: ['./color-picker-dialog.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ColorPickerDialogComponent),
      multi: true
    }
  ]
})
export class ColorPickerDialogComponent implements OnInit, ControlValueAccessor {
  color: string;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  
  constructor() {
  
  }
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
    this.color = obj;
  }
  
  ngOnInit(): void {
  }

  onSave() {
    this.onChange(this.color)
  }

}


