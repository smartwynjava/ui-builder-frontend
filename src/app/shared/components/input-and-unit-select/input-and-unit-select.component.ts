import { Component, forwardRef, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-input-and-unit-select',
  templateUrl: './input-and-unit-select.component.html',
  styleUrls: ['./input-and-unit-select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputAndUnitSelectComponent),
      multi: true
    }
  ]
})
export class InputAndUnitSelectComponent implements OnInit, ControlValueAccessor {
  @Input() propertyName;
  @Input() unitsArray;
  @ViewChild(MatMenuTrigger) trigger: MatMenuTrigger;
  value: string;
  sizeValue: any;
  unit: string = 'px';

  onChange!: (result: any) => void;
  onTouched!: () => void;

  public excludedArray = ['flexOrder','class','flexGrow','flexShrink'] 
  units = [
    'px',
    '%',
    'em',
    'rem',
    'ch',
    'vw',
    'vh',
  ];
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
  ngOnChanges(changes: SimpleChanges) {
    if (['sepia','invert','grayscale','saturate','contrast','brightness'].includes(this.propertyName)) {
      this.units = ['%'];
      this.unit = '%';
    }
    else if (this.propertyName == 'blur') {
      this.units = ['px',
      '%',
      'em',
      'rem',
      'vw',
      'vh',]
      this.unit = 'px';
    }
  }
  ngOnInit(): void {
    if (["zIndex", "columnCount"].includes(this.propertyName)) {
      this.units = ["-", 'auto'];
      this.unit = '-';
    }
    else if (['sepia','invert','grayscale','saturate','contrast','brightness'].includes(this.propertyName)) {
      this.units = ['%'];
      this.unit = '%';
    }
    else if (this.propertyName == 'blur') {
      this.units = ['px',
      '%',
      'em',
      'rem',
      'vw',
        'vh',]
      this.unit = 'px';
      
    }
    else if (this.propertyName == 'transition') {
      this.units = ['ms'];
      this.unit = 'ms';
    }
    else if (this.propertyName == 'op') {
      this.units = ['%'];
      this.unit = '%';
    }
    else if (this.propertyName == 'distance') {
      this.units = ['px'];
      this.unit = 'px';
    }
    else if (this.propertyName == 'angle') {
      this.units = ['deg', 'rad', 'grad', 'turn'];
      this.unit = 'deg';
    }
    else if (this.propertyName == 'styles' || this.propertyName == 'size') {
      this.units = ['px',
        'em',
        'rem',
        'ch',
        'vw',
        'vh',]
    }
    else if (this.propertyName == 'transform') {
      this.units = ['px',
        '%',
        'em',
        'rem',
        'vw',
        'vh',]
    }
    else if (this.propertyName == 'rotate' || this.propertyName == 'skew') {
      this.units = ['deg',
        'rad',
        'grad',
        'turn',
      ];
      this.unit = 'deg';
    }
    else if (this.propertyName == 'settingDistance') {
      this.units = ['px',
        'em',
        'rem',
        'vw',
        'vh',
        'normal']
    }
  }
  setDefaultValues(val: string) {
    if (["zIndex", "columnCount"].includes(this.propertyName)) {
      this.sizeValue = val;
      this.unit = "-";
    }
    else if (val == "auto") {
      this.sizeValue = "Auto"
      this.unit = "-";
    }
    else if (this.propertyName == 'op') {
      this.sizeValue = this.getRadius(val);
      this.unit = "%";
    } 
    else if (this.propertyName == 'opacity') {
      this.sizeValue = this.getRadius(val);
      this.unit = "ms";
    }
    else if (this.propertyName == 'blur') {
      this.sizeValue = this.getRadius(val);
      this.unit = this.getUnit(val);
      
    }
    else if (['sepia','invert','grayscale','saturate','contrast','brightness'].includes(this.propertyName)) {
      this.sizeValue = this.getRadius(val);
      this.unit = '%';
    }
    else if (this.propertyName == 'angle') {
      this.sizeValue = this.getRadius(val);
      this.units = ['deg', 'rad', 'grad', 'turn'];
      this.unit = 'deg';
    }
    else if (this.propertyName == 'distance') {
      this.sizeValue = this.getRadius(val);
      this.unit = 'px';
    }
    else if (this.propertyName == 'scale') {
      this.sizeValue = val;
    }
    else if (this.propertyName == 'class') {
      this.sizeValue = val;
      this.unit = '';
    }
    else {
      this.sizeValue = this.getRadius(val);
      this.unit = this.getUnit(val);
    }
  }
  getRadius(value) {
    let unitsList = [
      'px', '%', 'em', 'rem', 'ch', 'vw', 'vh', 'deg', 'rad', 'grad', 'turn',
       'PX', 'EM', 'REM', 'CH', 'VH', 'VW','DEG','RAD','GRAD','TURN'
    ];
    if (value) {
      let unit = value.replace(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/, '');
      if (unitsList.includes(unit)) {
        let res = value.match(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/);
        return (res);
      }
      else {
        return value;
      }
    }
    else {
      return '';
    }
  }
  getUnit(value) {
    let unitsList = [
      'px', '%', 'em', 'rem', 'ch', 'vw', 'vh', 'deg', 'rad', 'grad', 'turn',
      'PX', 'EM', 'REM', 'CH', 'VH', 'VW', 'DEG', 'RAD', 'GRAD', 'TURN'
    ];
    if (value) {
      let res = value.match(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/);
      let isNum = /^\d+$/.test(res);
      if (isNum) {
        let unit = value.replace(/[+-]?[0-9]{1,9}(?:\.[0-9]{1,2})?/, '');
        if (this.propertyName == 'size' || this.propertyName == 'transform' || this.propertyName == 'rotate' || this.propertyName == 'skew') {
          unit = unit.replace('-', '');
        }
        if (unit && unitsList.includes(unit)) {
          return (unit);
        }
        else {
          return '-'
        }
      }
      else {
        this.unit = '-';
        return this.unit;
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
      if ((this.sizeValue == 'auto' || this.sizeValue == 'Auto') && ["zIndex", "columnCount"].includes(this.propertyName)) {
        this.onChange('auto')
      }
      else if (['sepia','invert','grayscale','saturate','contrast','brightness'].includes(this.propertyName)) {
        this.unit = "%";
        this.value = this.sizeValue + this.unit;
        this.onChange(this.value);
      }
        
      else if (this.sizeValue == 'auto' || this.sizeValue == 'Auto') {
        this.value = "auto"
        this.sizeValue = "Auto";
        this.unit = "-";
      }
      else if (this.propertyName == "settingDistance" && this.unit == '-') {
        this.unit = '-';
        this.sizeValue = 'normal';
        this.value = this.sizeValue + this.unit;
        this.onChange(this.value);
      }
      else {
        this.checkValueForUnit();
        if (this.unit == '-') {
          this.value = this.sizeValue;
        }
        else {
          this.value = this.sizeValue + this.unit;
        }
      }
      this.onChange(this.value);
    }
    else {
      this.onChange('');
    }
  }
  checkValueForUnit() {
    if (this.sizeValue) {
      let currUnit = this.unit;
      let value = this.sizeValue;
      let isNegative = value.charAt(0) == '-' ? true : false;
      if (isNegative) {
        value = value.substring(1);
      }
      let isNum = /^\d+$/.test(value);
      this.unit = (isNum) ? (currUnit == '-' ? 'px' : currUnit) : '-';
    }
}
  setUnit(val: string) {
    if (val == 'auto') {
      if (["zIndex", "columnCount"].includes(this.propertyName)) {
        this.sizeValue = 'Auto';
        this.unit = '-';
      }
      else {
        this.sizeValue = null;
        this.unit = val;
      }
    }
    if (val == 'normal') {
      this.unit = '-';
    }
    else {
      this.unit = val;
    }
    this.trigger.closeMenu();
    let res = this.sizeValue[0] + this.unit;
    this.onChange(res);
  }
}
