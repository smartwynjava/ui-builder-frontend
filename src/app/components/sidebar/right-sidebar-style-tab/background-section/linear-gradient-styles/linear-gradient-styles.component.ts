import { Component, forwardRef, OnInit,} from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-linear-gradient-styles',
  templateUrl: './linear-gradient-styles.component.html',
  styleUrls: ['./linear-gradient-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => LinearGradientStylesComponent),
      multi: true
    }
  ]
})
export class LinearGradientStylesComponent implements OnInit, ControlValueAccessor {
  public properties;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  public colorArray = [];
  public repeatValue = false;;
  public angle = new UntypedFormControl('180deg');
  public colors = new UntypedFormControl([]);
    constructor() { }
  writeValue(obj: any): void {
    this.properties = obj;
    this.setValues();
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {

  }
  setValues() {
    let colorVal = this.properties.colors;
    let repeatVal = this.properties.repeat ? this.properties.repeat : false;
    this.angle.setValue(this.properties['angle'], { emitEvent: false });
    this.colors.setValue({ repeat: repeatVal, colors: colorVal }, { emitEvent: false });
    this.colorArray = colorVal;
    this.repeatValue = repeatVal;

  }
  changeVal(values) {
    let obj = {
      angle: this.angle.value,
      repeat: values.repeat,
      colors: values.colors
    }
    this.onChange(obj);
}
  ngOnInit(): void {
    this.colors.valueChanges.subscribe(value => {
      this.colorArray = value.colors;
      this.repeatValue = value.repeat;
      this.changeVal(value);
    })
    this.angle.valueChanges.subscribe(value => {
      let obj = {
        colors: this.colorArray,
        repeat: this.repeatValue
      }
      this.changeVal(obj);
    })
  }


}
