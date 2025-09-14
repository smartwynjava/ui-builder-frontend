import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';

@Component({
  selector: 'app-menu-panel',
  templateUrl: './menu-panel.component.html',
  styleUrls: ['./menu-panel.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MenuPanelComponent),
      multi: true
    }
  ]
})
export class MenuPanelComponent implements OnInit, ControlValueAccessor {
  public simpleValues = {};
  public sliderValue: any;
  public selectedProp = 'margin';
  public svgIcon;
  public propertyForm = new UntypedFormGroup({
    property: new UntypedFormControl(),
    slider: new UntypedFormControl()
  });
  onChange!: (result: any) => void;
  onTouch!: (result: any) => void;
  public values = {};
  public matMenuValues1 = ['0', '10', '20', '40'];
  public matMenuValues2 = ['60', '100', '140', '200'];
  constructor(
    public service: ServiceService,
    public styleUtilService: StyleUtilService,
  ) { }
  writeValue(obj: any): void {
    if (obj) {
      this.setInitialValue(obj);
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  ngOnInit(): void {
    this.propertyForm.valueChanges.subscribe(val => {
      let obj = {};
      obj[this.selectedProp] = val['property'];
      this.sliderValue=this.styleUtilService.removeUnit(val['property'])
      this.onChange(obj);
    })
  }

  getUnit(value) {
    if (value) {
      let expression = /\d+/g;
      let unit = value.replace(expression, '');
      return (unit);
    }
    else {
      return '';
    }
  }

  setPropValue(value) {
    if (value == 'auto') {
      this.propertyForm.patchValue({
        property: value,
        slider: '0'
      });
    }
    else {
      let formVal = this.propertyForm.controls['property'].value;
      let unit 
      if (formVal == "auto") {
        unit = 'px'
      }
      else {
        unit = formVal ? this.getUnit(formVal) : "px";
        unit= unit.replace('-','')
      }
      let val = value + unit;
      this.propertyForm.patchValue({
        property: val,
        // slider: value
      });
    }
  }

  setInitialValue(obj) {
    this.selectedProp = obj.name;
    this.svgIcon = obj.svgIcon;
    let val1 = obj.value ? obj.value : "";
    let unit = this.getUnit(obj.value);
    let val2 = obj.value ? (obj.value).replace(unit, '') : "";
    this.propertyForm.patchValue({
      property: val1,
      slider: val2
    })
  }

}
