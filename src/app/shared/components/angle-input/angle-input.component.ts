import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';

@Component({
  selector: 'app-angle-input',
  templateUrl: './angle-input.component.html',
  styleUrls: ['./angle-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AngleInputComponent),
      multi: true
    }
  ]
})
export class AngleInputComponent implements OnInit, ControlValueAccessor {
  public angle = new UntypedFormControl('');
  onChange!: (result: any) => void;
  onTouch!: (result: any) => void;

  constructor(
    public service: ServiceService,
    public styleUtilService: StyleUtilService,
  ) { }
  writeValue(obj: any): void {
    if (obj) {
      this.angle.setValue(obj,{emitEvent:false});
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
  }

  ngOnInit(): void {
    this.angle.valueChanges.subscribe(value => {
      if (value) {
        this.onChange(value);
      }
    })
  }
  setAngle(op) {
    let oldVal = this.angle.value;
    if (!oldVal) {
      oldVal = '0deg'
    }
    let unit = this.styleUtilService.getUnit(oldVal);
    oldVal = this.styleUtilService.removeUnit(oldVal);
    let newVal ;
    if (op == 'add') {
      newVal = parseInt(oldVal) + 45;
    }
    else {
      newVal = parseInt(oldVal) - 45;
    }
    if (newVal <= 0) {
      newVal = newVal + 360;
    }
    if (newVal >= 360) {
      newVal = newVal - 360;
    }
    this.angle.patchValue(newVal + unit)
  }
}
