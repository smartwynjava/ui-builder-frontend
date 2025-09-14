import { SelectorListContext } from '@angular/compiler';
import { Component, forwardRef, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormControl, FormGroup } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-transforms-menu',
  templateUrl: './transforms-menu.component.html',
  styleUrls: ['./transforms-menu.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TransformsMenuComponent),
      multi: true
    }
  ]
})
export class TransformsMenuComponent implements OnInit, ControlValueAccessor {
  axis = new UntypedFormControl('');
  type: string;
  icon: string;
  typeToggleOptions: ToggleProps = {
    label: "Type",
    value: 'move',
    options: [
      { title: 'Move', value: "move" },
      { title: 'Scale', value: "scale" },
      { title: 'Rotate', value: "rotate" },
      { title: 'Skew', value: "skew" },
    ]
  };
  onChange!: (result: any) => void;
  onTouched!: () => void;
  constructor() { }
  writeValue(obj: any): void {
    if (obj.length && obj.length > 0) {
      this.setDefaultValue(obj[0]);
    }
    else {
      this.setDefaultValue(obj);
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  axisValue(val) {
    if (this.typeToggleOptions.value === 'move') {
      if (val.axis.xAxis === '') {
        val.axis.xAxis = '0px';
      }
      if (val.axis.yAxis === '') {
        val.axis.yAxis = '0px';
      }
      if (val.axis.zAxis === '') {
        val.axis.zAxis = '0px';
      }
    }
    if (this.typeToggleOptions.value === 'scale') {
      if (val.axis.xAxis === '') {
        val.axis.xAxis = '1';
      }
      if (val.axis.yAxis === '') {
        val.axis.yAxis = '1';
      }
      if (val.axis.zAxis === '') {
        val.axis.zAxis = '1';
      }
    }
    if (this.typeToggleOptions.value === 'rotate') {
      if (val.axis.xAxis === '') {
        val.axis.xAxis = '0deg';
      }
      if (val.axis.yAxis === '') {
        val.axis.yAxis = '0deg';
      }
      if (val.axis.zAxis === '') {
        val.axis.zAxis = '0deg';
      }
    }
    if (this.typeToggleOptions.value === 'skew') {
      if (val.axis.xAxis === '') {
        val.axis.xAxis = '0deg';
      }
      if (val.axis.yAxis === '') {
        val.axis.yAxis = '0deg';
      }
    }
    return val;
  }
  ngOnInit(): void {
    this.axis.valueChanges.subscribe(val => {
      this.selectIcon(this.typeToggleOptions.value);
      val = this.axisValue(val);
      this.onChange({
        ...val,
        icon: this.icon,
        type: this.typeToggleOptions.value
      });
    });
  }
  selectIcon(value) {
    if (value === 'move') {
      this.icon = 'moveIcon';
    }
    else if (value === 'scale') {
      this.icon = 'scaleIcon';
    }
    else if (value === 'rotate') {
      this.icon = 'rotateIcon';
    }
    else {
      this.icon = 'skewIcon';
    }
  }
  setValues(value) {
    this.typeToggleOptions.value = value;
    if (this.typeToggleOptions.value == 'move') {
      this.axis.patchValue({
        xAxis: '0px',
        yAxis: '0px',
        zAxis: '0px',
      }, { emitEvent: false })
    }

    else if (this.typeToggleOptions.value == 'scale') {
      this.axis.patchValue({
        xAxis: '1',
        yAxis: '1',
        zAxis: '1',
      }, { emitEvent: false })
    }
    else if (this.typeToggleOptions.value == 'rotate') {
      this.axis.patchValue({
        xAxis: '0deg',
        yAxis: '0deg',
        zAxis: '0deg',
      }, { emitEvent: false })
    }
    else if (this.typeToggleOptions.value == 'skew') {
      this.axis.patchValue({
        xAxis: '0deg',
        yAxis: '0deg',
        zAxis: '',
      }, { emitEvent: false })
    }
  }
  setDefaultValue(obj) {
    if (obj.type == undefined) {
      obj.type = 'move';
      this.setValues(obj.type);
    }
    else {
      this.type = obj.type;
      this.axis.patchValue({
        xAxis: obj.axis.xAxis,
        yAxis: obj.axis.yAxis,
        zAxis: obj.axis.zAxis,
      }, { emitEvent: false });
    }
    this.typeToggleOptions = {
      ...this.typeToggleOptions,
      value: obj.type
    }
  }
  changeVal(value) {
    this.typeToggleOptions.value = value;
    if (this.typeToggleOptions.value == 'move') {
      var angles = {
        axis: {
          xAxis: '0px',
          yAxis: '0px',
          zAxis: '0px',
        },
        svgIcon: 'moveIcon'
      }
    }
    else if (this.typeToggleOptions.value == 'scale') {
      var angles = {
        axis: {
          xAxis: '1',
          yAxis: '1',
          zAxis: '1',
        },
        svgIcon: 'scaleIcon'
      }
    }
    else if (this.typeToggleOptions.value == 'rotate') {
      var angles = {
        axis: {
          xAxis: '0deg',
          yAxis: '0deg',
          zAxis: '0deg',
        },
        svgIcon: 'rotateIcon'
      }
    }
    else if (this.typeToggleOptions.value == 'skew') {
      var angle = {
        axis: {
          xAxis: '0deg',
          yAxis: '0deg',
          zAxis: '',
        },
        svgIcon: 'skewIcon'
      }
    }

    if (this.typeToggleOptions.value !== 'skew') {
      this.icon = angles.svgIcon;
      this.axis.patchValue({
        xAxis: angles.axis.xAxis,
        yAxis: angles.axis.yAxis,
        zAxis: angles.axis.zAxis,
      }, { emitEvent: false });
      this.onChange({
        axis: angles.axis,
        icon: angles.svgIcon,
        type: this.typeToggleOptions.value
      })
    }
    if (this.typeToggleOptions.value == 'skew') {
      this.icon = angle.svgIcon;
      this.axis.patchValue({
        xAxis: angle.axis.xAxis,
        yAxis: angle.axis.yAxis,
        zAxis: angle.axis.zAxis,
      }, { emitEvent: false });
      this.onChange({
        axis: angle.axis,
        icon: angle.svgIcon,
        type: this.typeToggleOptions.value
      })
    }
  }
}
