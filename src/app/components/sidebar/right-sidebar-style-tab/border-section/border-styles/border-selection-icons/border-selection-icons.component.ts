import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-border-selection-icons',
  templateUrl: './border-selection-icons.component.html',
  styleUrls: ['./border-selection-icons.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BorderSelectionIconsComponent),
      multi: true
    }
  ]
})
export class BorderSelectionIconsComponent implements OnInit, ControlValueAccessor {
  selectedIcon: string ;
  value: string;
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
  }

  getClicked(event) {
    this.selectedIcon = event;
    this.value = event;
    this.onChange(this.value);
  }
  setDefaultValue(obj) {
    this.selectedIcon = obj;
  }
}
