import { Component, EventEmitter, forwardRef, OnInit, Output, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { MatMenuTrigger } from '@angular/material/menu';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';
@Component({
  selector: 'app-margin-styles',
  templateUrl: './margin-styles.component.html',
  styleUrls: ['./margin-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MarginStylesComponent),
      multi: true
    }
  ]
})
export class MarginStylesComponent implements OnInit, ControlValueAccessor {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  @Output() styleOutput = new EventEmitter<any>();
  selectedProp: any;
  onChange!: (result: any) => void;
  onTouch!: () => void;
  values = {};
  public simpleValues = {};
  panelForm = new UntypedFormGroup({
    property: new UntypedFormControl()
  })

  constructor(
    public service: ServiceService,
    private styleUtilService: StyleUtilService
  ) { }
  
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
      this.setSimpleValues(val['property']);
      this.setValues(val['property']);
      this.styleOutput.emit(val['property']);
    })
  }
  openMenu(property) {
    this.selectedProp = property;
    this.panelForm.patchValue({
      property: { name: property, svgIcon: property, value: this.values[property] }
    })
    this.menuTrigger.openMenu();
  }
  setSimpleValues(obj) {
    let keys = Object.keys(obj);
    keys.forEach((key) => {
      this.simpleValues[key] = obj[key] == 'auto' ? "Auto" : this.styleUtilService.removeUnit(obj[key]);
    })
  }
  setValues(obj) {
    let keys = Object.keys(obj);
    keys.forEach((key) => {
      this.values[key] = obj[key];
    })
  }
}
