import { Component, EventEmitter, forwardRef, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SelectionProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-blending-style',
  templateUrl: './blending-style.component.html',
  styleUrls: ['./blending-style.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BlendingStyleComponent),
      multi: true
    }
  ]
})
export class BlendingStyleComponent implements OnInit, ControlValueAccessor {
  onChange!: (result: any) => void;
  onTouched!: () => void;
  result: string;
  public values = {};
  intialValue: string;
  public objectBlendingProp: SelectionProps = {
    value: '',
    options: ["normal", "plus lighter", "plus darker", "darken", "multiply", "color burn", "lighten", "screen", "color dodge", "overlay", "soft light", "hard light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
  };
  actualValues = {
    "normal": "normal",
    "plus lighter": "plus-lighter",
    "plus darker": "plus-darker",
    "darken": "darken",
    "multiply": "multiply",
    "color burn": "color-burn",
    "lighten": "lighten",
    "screen": "screen",
    "color dodge": "color-dodge",
    "overlay": "overlay",
    "soft light": "soft-light",
    "hard light": "hard-light",
    "difference": "difference",
    "exclusion": "exclusion",
    "hue": "hue",
    "saturation": "saturation",
    "color": "color",
    "luminosity": "luminosity"
  }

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
  setDefaultValue(obj) {
    if (obj.includes("-")) {
      obj = obj.replace("-", " ");
    }
    this.objectBlendingProp.value = obj;
  }
  changeValue(event) {
    if (this.actualValues.hasOwnProperty(event)) {
      let value = this.actualValues[event];
      this.onChange(value);
    }
  }

}
