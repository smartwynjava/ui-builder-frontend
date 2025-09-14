import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, UntypedFormGroup, UntypedFormControl, ControlValueAccessor } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-axis-selector',
  templateUrl: './axis-selector.component.html',
  styleUrls: ['./axis-selector.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AxisSelectorComponent),
      multi: true
    }
  ]
})
export class AxisSelectorComponent implements OnInit, ControlValueAccessor {
  @Input() propertyName: string;
  axis: { [key: string]: UntypedFormGroup } = {};
  state: string = 'lock';
  public type: any = {
    label: "Type",
    value: 'move',
    options: [
      { title: 'Move', value: "move" },
      { title: 'Scale', value: "scale" },
      { title: 'Rotate', value: "rotate" },
      { title: 'Skew', value: "skew" },
    ]
  };
  subscriptions: Subscription[] = [];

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

  getAxisFormGroup(name, obj): UntypedFormGroup {
    return new UntypedFormGroup({
      xAxis: new UntypedFormControl(obj.xAxis ? obj.xAxis : ''),
      yAxis: new UntypedFormControl(obj.yAxis ? obj.yAxis : ''),
      zAxis: new UntypedFormControl(obj.zAxis ? obj.zAxis : ''),
    });
  }
  ngOnInit(): void {
  }
  setDefaultValue(obj) {

    this.transformCategoriesMap.forEach(tc => {
      this.axis[tc.name] = this.getAxisFormGroup(tc.name, obj);
      this.subscriptions.push(this.axis[tc.name].valueChanges.subscribe(res => {
        this.onChange({
          axis: res
        });
      }));
    })
  }
  transformCategoriesMap = [
    {
      name: "move",
      axis: ['xAxis', 'yAxis', 'zAxis'],
      units: [
        {
          unit: 'px',
          min: -300,
          max: 300,
          step: 1
        },
        {
          unit: '%',
          min: -200,
          max: 200,
          step: 1
        },
        {
          unit: 'em',
          min: -20,
          max: 20,
          step: 0.3
        },
        {
          unit: 'rem',
          min: -20,
          max: 20,
          step: 0.3
        },
        {
          unit: 'vw',
          min: -100,
          max: 100,
          step: 1
        },
        {
          unit: 'vh',
          min: -100,
          max: 100,
          step: 1
        }
      ],
      icons: {
        xAxis: 'moveX',
        yAxis: 'moveY',
        zAxis: 'moveZ'
      }
    },
    {
      name: "rotate",
      axis: ['xAxis', 'yAxis', 'zAxis'],
      units: [
        {
          unit: 'deg',
          min: -180,
          max: 180,
          step: 3
        },
        {
          unit: 'rad',
          min: -3.1,
          max: 3.1,
          step: 0.3
        },
        {
          unit: 'grad',
          min: -200,
          max: 200,
          step: 3
        },
        {
          unit: 'turn',
          min: -180,
          max: 180,
          step: 3
        }
      ],
      icons: {
        xAxis: 'rotateX',
        yAxis: 'rotateY',
        zAxis: 'rotateZ'
      }
    },
    {
      name: "skew",
      axis: ['xAxis', 'yAxis'],
      units: [
        {
          unit: 'deg',
          min: -80,
          max: 80,
          step: 1
        },
        {
          unit: 'rad',
          min: -80,
          max: 80,
          step: 0.3
        },
        {
          unit: 'grad',
          min: -80,
          max: 80,
          step: 1
        },
        {
          unit: 'turn',
          min: -80,
          max: 80,
          step: 1
        }
      ],
      icons: {
        xAxis: 'moveX',
        yAxis: 'moveY',
      }
    },
    {
      name: "scale",
      axis: ['xAxis', 'yAxis', 'zAxis'],
      units: [
        {
          unit: '',
          min: 0,
          max: 2,
          step: 0.2
        }
      ],
      icons: {
        xAxis: 'moveX',
        yAxis: 'moveY',
        zAxis: 'moveZ'
      }
    }
  ]
  onScaleChanges(values) {
    this.axis[this.propertyName].patchValue(values);
  }
  onDestroy() {
    this.subscriptions.forEach(sub => {
      if (sub.unsubscribe) {
        sub.unsubscribe();
      }
    })
  }
}
