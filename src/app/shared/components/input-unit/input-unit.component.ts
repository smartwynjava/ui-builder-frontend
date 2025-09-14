import { Component, forwardRef, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-input-unit',
  templateUrl: './input-unit.component.html',
  styleUrls: ['./input-unit.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputUnitComponent),
      multi: true
    }
  ]
})
export class InputUnitComponent implements OnInit, ControlValueAccessor {

  @Input() propertyName;
  @Input() unitsArray;
  @ViewChild(MatMenuTrigger) trigger: MatMenuTrigger;
  value: string;
  sizeValue: any;
  unit: string = 'px';

  onChange!: (result: any) => void;
  onTouched!: () => void;
  units = [];
  defaultUnit = this.units[0];

  constructor() { }

  writeValue(obj: any): void {
    this.setDefaultValues(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  ngOnInit(): void {
    this.units = this.unitsArray;
    if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
      this.unit = 'deg';
    }
  }
  setDefaultValues(val: string) {
    if (this.propertyName == 'scale') {
      this.sizeValue = val;
    }
    else {
      this.sizeValue = this.getRadius(val);
      this.unit = this.getUnit(val);
    }
  }
  getRadius(value) {
    if (value) {
      let expression = /\d+/g;
      let check: boolean;
      let res = value?.toString().match(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/) || [];
      return (res[0]);
    }
    else {
      return '';
    }
  }
  getUnit(value) {
    if (value) {
      if (value) {
        let expression = /\d+/g;
        let unit = value?.toString().replace(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/, '') || '';
        if (this.propertyName == 'size' || this.propertyName == 'transform' || this.propertyName == 'rotate' || this.propertyName == 'skew') {
          unit = unit.replace('-', '');
        }
        if (unit) {
          return (unit);
        }
      }
      else {
        return 'px'
      }
    }
    else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
      return "deg";
    }
    else {
      return 'px';
    }
  }
  setValue() {
    if (this.sizeValue) {
      
      this.unit = this.unit.replace('-', '');
      this.value = this.sizeValue + this.unit;
      this.onChange(this.value);
    }
    else {
      this.onChange('');
    }
  }
  setUnit(val: string) {
    //this.sizeValue = null;
    this.unit = val;
    this.setValue();
    this.trigger.closeMenu();
  }
}

