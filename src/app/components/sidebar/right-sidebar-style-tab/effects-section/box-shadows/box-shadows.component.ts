import { Component, EventEmitter, forwardRef, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ShadowProperty } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { IColorStyleListItem } from '../../typography-section/text-shadow-styles/IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

@Component({
  selector: 'app-box-shadows',
  templateUrl: './box-shadows.component.html',
  styleUrls: ['./box-shadows.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BoxShadowsComponent),
      multi: true
    }
  ]
})
export class BoxShadowsComponent implements OnInit, ControlValueAccessor {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  onChange!: (result: any) => void;
  onTouched!: () => void;
  @Input() value;
  public toggle: any = {
    label: "Type",
    value: 'Outer',
    options: [
      { title: 'Outside', value: "Outer" },
      { title: 'Inside', value: "Inner" },
    ]
  };
  public values: any = {};
  public menuTopLeftPosition = { x: '0', y: '0' };
  shadowProperties = new UntypedFormGroup({
    type: new UntypedFormControl(''),
    coordinates: new UntypedFormControl(''),
    blur: new UntypedFormControl(''),
    size: new UntypedFormControl(''),
    color: new UntypedFormControl('')
  });
  selectedProp = '';
  selectedIndex;
  public boxShadowProps: ShadowProperty = {
    coordinates: { xAxis: '', yAxis: '' },
    blur: '',
    color: ''
  };
  public boxShadowArray = [];
  public boxShadowList = new UntypedFormControl([]);
  constructor(public service: ServiceService,
    private idGenerator: idGeneratorService) { }
  writeValue(obj: any): void {
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  ngOnInit(): void {
    this.shadowProperties.valueChanges.subscribe(values => {
      this.boxShadowProps = values;
    })
    this.boxShadowList.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
  }
  ngOnChanges(changes: SimpleChanges) {
    this.boxShadowArray = this.value;
    this.setValues(this.value);
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.boxShadowArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.boxShadowArray = arr;
    this.onChange(this.boxShadowArray)
  }
  setValues(values) {
    let shadowList = [];
    if (values.length > 0) {
        shadowList = this.getShadowList(values);
    }
    this.boxShadowList.setValue(shadowList);
  }

  openMenuPanel(event, prop) {
    if (prop == 'existing') {
      let val = this.boxShadowArray[event.index]
      this.shadowProperties.setValue({
        type: val.type ? val.type : '',
        coordinates: val.coordinates,
        blur: val.blur ? val.blur : '',
        size: val.size ? val.size : '',
        color: val.color ? val.color : '',
      })
      this.selectedIndex = event;
      this.menuTopLeftPosition.x = event.x;
      this.menuTopLeftPosition.y = event.y;
    }
    else {
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.shadowProperties.setValue({
        type: 'Outer',
        coordinates: { xAxis: '1px', yAxis: '1px' },
        blur: '3px',
        size: '1px',
        color: 'black',
      })
    }
    this.selectedProp = prop;
    this.menuTrigger.openMenu();
  }
  closeMenu() {
    let val: any;
    val = this.shadowProperties.value;
    this.updateShadowList(val);
  }

  updateShadowList(values) {
    let list = [];
    list.push(values);
    let shadowList = this.getShadowList(list);
    if (this.selectedProp == 'existing') {
      this.boxShadowArray[this.selectedIndex.index].type = values.type;
      this.boxShadowArray[this.selectedIndex.index].coordinates = values.coordinates;
      this.boxShadowArray[this.selectedIndex.index].blur = values.blur;
      this.boxShadowArray[this.selectedIndex.index].size = values.size;
      this.boxShadowArray[this.selectedIndex.index].color = values.color;
      shadowList = this.getShadowList(this.boxShadowArray);
      this.boxShadowList.setValue(shadowList);
    }
    else {
      values['id'] = this.idGenerator.generateNumericId();
      values['hidden'] = false;
      this.boxShadowArray.unshift(values);
      let shadowList = this.getShadowList(this.boxShadowArray);
      this.boxShadowList.setValue(shadowList);
    }
    this.onChange(this.boxShadowArray);
  }

  getShadowList(list: any[]): IColorStyleListItem[] {

    let shadowList: IColorStyleListItem[] = [];

    if (list.length > 0) {
      list.forEach((item) => {
        let axis = item.coordinates;
        shadowList.push({ id: item.id, type: item.type, label: 'shadow:', value: `  ${axis.xAxis} ${axis.yAxis} ${item.blur}`, color: item.color, hidden: item.hidden });
      })
    }
    return shadowList;
  }

  deleteOrHideProp(data) {
    if (data.hide) {
      this.boxShadowArray[data.index]['hidden'] = data.value;
      this.onChange(this.boxShadowArray);
    }
    else if (data.delete) {
      this.boxShadowArray.splice(data.index, 1);
      this.onChange(this.boxShadowArray);
    }
  }
  changeType(values, property?) {
    if (property) {
      this.values[property] = values;
      this.shadowProperties.patchValue({
        type: values
      });
      this.toggle.value = values;
    }
    else {
      this.values = {
        ...values
      }
    }
  }
}
