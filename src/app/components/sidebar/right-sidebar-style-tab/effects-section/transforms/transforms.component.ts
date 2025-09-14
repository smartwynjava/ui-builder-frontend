import { Component, forwardRef, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { IColorStyleListItem } from '../../typography-section/text-shadow-styles/IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

@Component({
  selector: 'app-transforms',
  templateUrl: './transforms.component.html',
  styleUrls: ['./transforms.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TransformsComponent),
      multi: true
    }
  ]
})
export class TransformsComponent implements OnInit, ControlValueAccessor {
  @Input() value;
  check: boolean = false;
  type: string;
  @ViewChild(MatMenuTrigger) menu1: MatMenuTrigger;
  transform = new UntypedFormGroup({
    settings: new UntypedFormControl(''),
    properties: new UntypedFormControl(''),
  });
  values = new UntypedFormGroup({
    settings: new UntypedFormControl(''),
    properties: new UntypedFormControl(''),
  });
  transformProps = {
    type: '',
    axis: {
      xAxis: '',
      yAxis: '',
      zAxis: ''
    }
  }
  public transformArray = [];
  public menuTopLeftPosition = { x: '0', y: '0' };
  selectedIndex;
  selectedProp = '';
  public transformList = new UntypedFormControl([]);
  properties = [];
  backup: any = [];
  index: number;
  menu: boolean;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  resetValues;
  state: string = 'show';
  constructor(private idGenerator: idGeneratorService) { }
  writeValue(obj: any): void {
    this.resetValues = obj;
    this.setDefaultValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ngOnInit(): void {
    this.transform.get("settings").valueChanges.subscribe(val => {
      this.check = true;
      this.transform.patchValue({
        settings: val
      }, { emitEvent: false });
    });
    this.transform.get("properties").valueChanges.subscribe(val => {
      this.transformProps = val;
    })
    this.transformList.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.transformArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.transformArray = arr;
    this.transform.get("properties").patchValue(this.transformArray
      , { emitEvent: false });
    this.values.get('properties').patchValue(this.transform.value.properties);
    this.onChange(this.values.value);
  }
  setDefaultValue(obj) {
    this.selectedProp = '';
    this.transform.get("properties").patchValue(obj.properties
      , { emitEvent: false });
  }
  reset() {
    this.transform.get("properties").patchValue({
      type: 'move',
      svgIcon: 'moveIcon',
      axis: {
        xAxis: '0px',
        yAxis: '0px',
        zAxis: '0px',  
      }
      
    },{emitEvent: false})
  }
  closeMenu() {
    if (this.check || this.type ==='setting') {
      this.values.get('settings').patchValue(this.transform.value.settings);
      this.onChange(this.values.value);
      this.check = false;
    }
    else {
      let val: any;
      val = this.transform.value.properties;
      this.updateTransformList(val);
    }
      
  }
  ngOnChanges(changes: SimpleChanges) {
    this.transformArray = this.value;
    this.setValues(this.value);
  }
  setValues(values) {
    let list = [];
    values.forEach((item) => {
      list.push({ type: item.type, svgIcon:item.icon, label: ':', value: ` ${item.axis.xAxis},  ${item.axis.yAxis},   ${item.axis.zAxis}`, hidden: false });
    })
    this.transformList.setValue(list);
  }
  updateTransformList(values) {

    let tList = [];
    if (this.selectedProp == 'existing') {
      if (this.transformArray[this.selectedIndex.index].axis == undefined) {
        this.transformArray[this.selectedIndex.index].type = values.type;
        this.transformArray[this.selectedIndex.index].xAxis = values.axis.xAxis;
        this.transformArray[this.selectedIndex.index].yAxis = values.axis.yAxis;
        this.transformArray[this.selectedIndex.index].zAxis = values.axis.zAxis;
      }
      else {
        this.transformArray[this.selectedIndex.index].type = values.type;
        this.transformArray[this.selectedIndex.index].axis.xAxis = values.axis.xAxis;
        this.transformArray[this.selectedIndex.index].axis.yAxis = values.axis.yAxis;
        this.transformArray[this.selectedIndex.index].axis.zAxis = values.axis.zAxis;
      }
      tList = this.getTransformList(this.transformArray);
      this.transformList.setValue(tList);
    }
    else {
      values['id'] = this.idGenerator.generateNumericId();
      values['hidden'] = false;
      
      this.transformArray.unshift(values);
      let tList = this.getTransformList(this.transformArray);
      this.transformList.setValue((tList), { emitEvent: false });
    }
    this.transform.get("properties").patchValue(this.transformArray);
    this.values.get('properties').patchValue(this.transform.value.properties);
    this.onChange(this.values.value);
    this.selectedProp = '';
    this.reset();
  }
  getTransformList(list: any[]): IColorStyleListItem[] {
    let transformList: IColorStyleListItem[] = [];
    if (list) {
      list.forEach((item) => {
          transformList.push({ id: item.id, svgIcon:item.icon, type: item.type, label: ':', value: `  ${item.axis.xAxis},  ${item.axis.yAxis},  ${item.axis.zAxis}`, hidden: item.hidden });
      })
    }
    return transformList;
  }
  deleteOrHideProp(data) {
    if (data.hide) {
      this.transformArray[data.index]['hidden'] = data.value;
      this.transform.get("properties").patchValue(this.transformArray);
      this.values.get('properties').patchValue(this.transform.value.properties);
      this.onChange(this.values.value);
    }
    else if (data.delete) {
      this.transformArray.splice(data.index, 1);
      this.transform.get("properties").patchValue(this.transformArray);
      this.values.get('properties').patchValue(this.transform.value.properties);
      this.onChange(this.values.value);
    }
  }
  setType(name) {
    this.type = name;
  }
  openMenuPanel(event, prop) {
    if (prop == 'existing') {
      let val = this.transformArray[event.index]
      this.transform.get("properties").patchValue({
        type: val.type ? val.type : '',
        axis: {
          xAxis: val.axis.xAxis ? val.axis.xAxis : '',
          yAxis: val.axis.yAxis ? val.axis.yAxis : '',
          zAxis: val.axis.zAxis ? val.axis.zAxis : '',
        }
      })
      this.selectedIndex = event;
    }
    this.selectedProp = prop;
    this.menu1.openMenu();
  }
}
