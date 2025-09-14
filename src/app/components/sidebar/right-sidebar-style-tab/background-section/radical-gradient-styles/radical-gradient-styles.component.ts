import { Component, EventEmitter, OnInit, Output, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';
import { RadicalBackground } from '../models';

@Component({
  selector: 'app-radical-gradient-styles',
  templateUrl: './radical-gradient-styles.component.html',
  styleUrls: ['./radical-gradient-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadicalGradientStylesComponent),
      multi: true
    }
  ]
})
export class RadicalGradientStylesComponent implements OnInit, ControlValueAccessor {
  public properties: RadicalBackground;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  public size: ToggleProps = {
    value:  '',
    options: [
      { icon: 'home', value: 'closest-side', tooltip: 'Closest side extends the gradient from the defined position to the closest side.' },
      { icon: 'blur_linear', value: 'closest-corner', tooltip: 'Closest corner extends the gradient from the defined position to the closest corner.' },
      { icon: 'nearby_error', value: 'farthest-side', tooltip: 'Farthest side extends the gradient from the defined position to the farthest side.' },
      { icon: 'radar', value: 'farthest-corner', tooltip: 'Farthest corner extends the gradient from the defined position to the farthest corner.' },
    ]
  } ;
  public values = {};
  public backgroundPositionValue = '50% 50%';
  public colors = new UntypedFormControl();
  colorArray: any;
  repeatValue: any;
  positionValue: any;
  sizeValue: any;

  constructor() { }
  writeValue(obj: RadicalBackground): void {
    this.properties = obj;
    this.setValues(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
  }

  ngOnInit(): void {
    this.colors.valueChanges.subscribe(value => {
      this.colorArray = value.colors;
      this.repeatValue = value.repeat;
      this.changeVal();
    })
  }
  setValues(properties) {
    this.backgroundPositionValue = properties['backgroundPosition'] ? properties['backgroundPosition'] : '0% 0%';
    this.positionValue = properties['backgroundPosition'] ? properties['backgroundPosition'] : '0% 0%';
    this.sizeValue = properties['backgroundSize'] ? properties['backgroundSize'] : 'farthest-corner';
    if (properties['backgroundSize']) {
      this.setSizeProperty(properties['backgroundSize'])
    }
    let colors = {
      colors: properties['colors'],
      repeat:properties['repeat']
    }
    this.colorArray = properties['colors'] ? properties['colors'] :[];
    this.repeatValue = properties['repeat'] ? properties['repeat'] :false;
    this.colors.setValue(colors,{emitEvent:false});
  }
  setSizeProperty(value) {
    this.size = {
      value: value ? value : '',
      options: [
        { icon: 'home', value: 'closest-side', tooltip: 'Closest side extends the gradient from the defined position to the closest side.' },
        { icon: 'blur_linear', value: 'closest-corner', tooltip: 'Closest corner extends the gradient from the defined position to the closest corner.' },
        { icon: 'nearby_error', value: 'farthest-side', tooltip: 'Farthest side extends the gradient from the defined position to the farthest side.' },
        { icon: 'radar', value: 'farthest-corner', tooltip: 'Farthest corner extends the gradient from the defined position to the farthest corner.' },
      ]
    }
  }
  setPositionValue(value) {
    this.positionValue = value;
    this.changeVal();
  }
  setSizeValue(value) {
    if (value && value != this.properties['backgroundSize']) {
      this.sizeValue = value;
      this.changeVal();
    }
  }
  changeVal() {
    let obj = {
      backgroundPosition:this.positionValue,
      backgroundSize:this.sizeValue,
      colors:this.colorArray,
      repeat:this.repeatValue,
    }
    this.onChange(obj);
  }
}
