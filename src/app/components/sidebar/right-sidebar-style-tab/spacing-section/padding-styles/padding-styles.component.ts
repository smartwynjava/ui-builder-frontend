import { Component, EventEmitter, forwardRef, OnInit, Output, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ServiceService } from 'src/app/provider/service.service';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';

@Component({
  selector: 'app-padding-styles',
  templateUrl: './padding-styles.component.html',
  styleUrls: ['./padding-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PaddingStylesComponent),
      multi: true
    }
  ]
})
export class PaddingStylesComponent implements OnInit, ControlValueAccessor {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  selectedProp: any;
  @Output() styleOutput = new EventEmitter<any>();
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
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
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
