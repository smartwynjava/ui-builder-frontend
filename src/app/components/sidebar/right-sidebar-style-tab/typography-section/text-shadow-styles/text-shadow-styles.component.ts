import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ShadowProperty } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { IColorStyleListItem } from './IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";
@Component({
  selector: 'app-text-shadow-styles',
  templateUrl: './text-shadow-styles.component.html',
  styleUrls: ['./text-shadow-styles.component.scss']
})
export class TextShadowStylesComponent implements OnInit, OnChanges {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  @Input() value;
  @Output() styleOutput = new EventEmitter<any>();
  public values: any = {};
  public menuTopLeftPosition = { x: '0', y: '0' };
  public shadowFormGroup = new UntypedFormGroup({
    coordinates: new UntypedFormControl(),
    blur: new UntypedFormControl(),
    color: new UntypedFormControl(),
  });
  selectedProp = '';
  selectedIndex;
  public textShadowProps: ShadowProperty = {
    coordinates: { xAxis: '', yAxis: '' },
    blur: '',
    color: ''
  };
  public textShadowArray = [];
  public textShadowList = new UntypedFormControl([]);
  constructor(
    public service: ServiceService,
    private idGenerator: idGeneratorService
  ) { }

  ngOnInit(): void {
    this.shadowFormGroup.valueChanges.subscribe(values => {
      this.textShadowProps = values;
    })
    this.textShadowList.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
  }
  ngOnChanges(changes: SimpleChanges) {
    this.textShadowArray = this.value;
    this.setValues(this.value);
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.textShadowArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.textShadowArray = arr;
    this.styleOutput.emit(this.textShadowArray);
  }
  setValues(values) {
    let shadowList = [];
    if (values.length > 0) {
      shadowList = this.getShadowList(values);
    }
    this.textShadowList.setValue(shadowList);
  }
  changeVal(values) {
    this.styleOutput.emit(values);
  }
  openMenuPanel(event, prop) {
    if (prop == 'existing') {
      let val = this.textShadowArray[event.index];
      this.shadowFormGroup.setValue({
        coordinates: val.coordinates,
        blur: val.blur ? val.blur : '',
        color: val.color ? val.color : '',
      })
      this.selectedIndex = event.index;
      this.menuTopLeftPosition.x = event.x;
      this.menuTopLeftPosition.y = event.y;
    }
    else {
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.shadowFormGroup.setValue({
        coordinates: { xAxis: '1px', yAxis: '1px' },
        blur: '6px',
        color: 'black',
      })
    }
    this.selectedProp = prop;
    this.menuTrigger.openMenu();
  }
  closeMenu() {
    let val: any;
    val = this.shadowFormGroup.value;
    this.updateShadowList(val);
  }
  updateShadowList(values) {
    let shadowList = [];
    if (this.selectedProp == 'existing') {
      this.textShadowArray[this.selectedIndex].coordinates = values.coordinates;
      this.textShadowArray[this.selectedIndex].blur = values.blur;
      this.textShadowArray[this.selectedIndex].color = values.color;
      shadowList = this.getShadowList(this.textShadowArray);
      this.textShadowList.setValue(shadowList);
    }
    else {
      values['id'] = this.idGenerator.generateNumericId();
      values['hidden'] = false;
      let list = [];
      list.push(values);
      this.textShadowArray.unshift(values);
      let shadowList = this.getShadowList(this.textShadowArray);
      this.textShadowList.setValue(shadowList);
    }
    this.styleOutput.emit(this.textShadowArray);
  }
  getShadowList(list: any[]): IColorStyleListItem[] {

    let shadowList: IColorStyleListItem[] = [];
    if (list.length > 0) {
      list.forEach((item) => {
        let axis = item.coordinates;
        shadowList.push({ id: item.id, label: 'Text shadow:', value: ` ${axis.xAxis} ${axis.yAxis} ${item.blur}`, color: item.color, hidden: item.hidden });
      })
    }
    return shadowList;
  }
  deleteOrHideProp(data) {
    if (data.hide) {
      this.textShadowArray[data.index]['hidden'] = data.value;
      this.styleOutput.emit(this.textShadowArray);

    }
    else if (data.delete) {
      this.textShadowArray.splice(data.index, 1);
      this.styleOutput.emit(this.textShadowArray);
    }
  }
}
