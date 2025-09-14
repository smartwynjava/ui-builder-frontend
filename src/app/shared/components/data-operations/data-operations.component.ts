import { Component, forwardRef, Input, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormGroup, UntypedFormControl } from '@angular/forms';

@Component({
  selector: 'app-data-operations',
  templateUrl: './data-operations.component.html',
  styleUrls: ['./data-operations.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DataOperationsComponent),
      multi: true
    }
  ]
})
export class DataOperationsComponent implements OnInit, ControlValueAccessor {
  @Input() prop;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  properties = [];
  backup: any = [];
  state: string = 'show';
  index: number;
  propForm = new UntypedFormGroup({
    type: new UntypedFormControl(''),
    xAxis: new UntypedFormControl(''),
    yAxis: new UntypedFormControl(''),
    zAxis: new UntypedFormControl('')
  }); 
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
  setDefaultValue(obj) {
  }

  ngOnInit(): void {
    console.log('input prop', this.prop);
  }
  changePosition() {
    this.onChange(this.prop);
  }
  hide(index) {
    console.log('hide');
    this.index = index;
    this.backupArray();
    console.log('backup array', this.backup);
  }
  show(index) {
    console.log('show');
    this.state = 'show';
    this.prop = JSON.parse(JSON.stringify(this.backup));
    this.onChange(this.prop);
  }
  backupArray() {
    //this.backup = [...this.properties];
    this.backup=JSON.parse(JSON.stringify(this.prop));
    this.prop[this.index].type = '';
    this.prop[this.index].axis.xAxis = '';
    this.prop[this.index].axis.yAxis = '';
    this.prop[this.index].axis.zAxis = '';
    this.onChange(this.prop);
  }
  delete(index) {
    this.state = 'hide';
    this.prop.splice(index, 1);
    this.onChange(this.properties);
  }
  changeState() {
    if (this.state == 'show')
    this.state = 'hide';
  else
    this.state = 'show';
  }
}
