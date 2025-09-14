import { Component, EventEmitter, forwardRef, Input, OnInit, Output, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ServiceService } from 'src/app/provider/service.service';

@Component({
  selector: 'app-position-styles',
  templateUrl: './position-styles.component.html',
  styleUrls: ['./position-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PositionStylesComponent),
      multi: true
    }
  ]
})
export class PositionStylesComponent implements OnInit {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  selectedProp: any;
  onChange!: (result: any) => void;
  onTouch!: () => void;
  values = {};
  public simpleValues = {};
  panelForm = new UntypedFormGroup({
    property: new UntypedFormControl()
  })

  constructor(public service: ServiceService) { }
  writeValue(obj: any): void {
    if (obj) {
      this.values = obj;
      this.setSimpleValues(obj);
    }
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }
  ngOnInit(): void {
    this.panelForm.valueChanges.subscribe(val => {
      if (val) {
        this.setSimpleValues(val['property']);
        this.setValues(val['property']);
        this.onChange(this.values);
      }
    })
  }

  openMenu(property, icon?) {
    this.selectedProp = property;
    this.panelForm.patchValue({
      property: { name: property, svgIcon:icon, value: this.values[property] }
    })
    this.menuTrigger.openMenu();
  }

  setSimpleValues(obj) {
    let keys = Object.keys(obj);
    keys.forEach((key) => {
      this.simpleValues[key] = obj[key] == 'auto' ? "Auto" : obj[key];
    })
  }

  setValues(obj) {
    let keys = Object.keys(obj);
    keys.forEach((key) => {
      this.values[key] = obj[key];
    })
  }
}
