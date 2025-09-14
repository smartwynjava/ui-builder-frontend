import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-scale-axis-selector',
  templateUrl: './scale-axis-selector.component.html',
  styleUrls: ['./scale-axis-selector.component.scss'],
})
export class ScaleAxisSelectorComponent implements OnInit {
  @Input() propertyName: string;
  @Input() set values(val) {
    this.setDefaultValue(val);
  };
  @Output() change = new EventEmitter();
  axis = new UntypedFormGroup({
    xAxis: new UntypedFormControl(''),
    yAxis: new UntypedFormControl(''),
    zAxis: new UntypedFormControl(''),
  });
  state: string = 'lock';
  setDefaultValue(obj) {
    this.axis.patchValue({
      xAxis: obj.xAxis,
      yAxis: obj.yAxis,
      zAxis: obj.zAxis,
    }, { emitEvent: false });
  }
  changeState() {
    if (this.state == 'lock') {
      this.state = 'unlock';
    }
    else {
      this.state = 'lock';
    }
  }
  transformCategoriesMap = [
    {
      name: "scale",
      axis: ['xAxis', 'yAxis', 'zAxis'],
      units: [
        {
          unit: '',
          min: 0,
          max: 2,
          step: 0.2
        },
      ],
      icons: {
        xAxis: 'moveX',
        yAxis: 'moveY',
        zAxis: 'moveZ'
      }
    }
  ]
  ngOnInit(): void {
    this.axis.get("xAxis").valueChanges.subscribe(res => {
      if (this.state == 'lock') {
        this.axis.patchValue({
          yAxis: res
        }, { emitEvent: false });
      }
      else {
        this.axis.patchValue({
          xAxis: res
        }, { emitEvent: false });
      }
      this.emitChanges();
    });
    this.axis.get("yAxis").valueChanges.subscribe(res => {
      if (this.state == 'lock') {
        this.axis.patchValue({
          xAxis: res,
        }, { emitEvent: false });
      }
      else {
        this.axis.patchValue({
          yAxis: res
        }, { emitEvent: false });
      }
      this.emitChanges();
    });
    this.axis.get("zAxis").valueChanges.subscribe(res => {
      this.axis.patchValue({
        zAxis: res
      }, { emitEvent: false });
      this.emitChanges();
    });
  }
  emitChanges() {
    this.change.emit(this.axis.value);
  }
}
