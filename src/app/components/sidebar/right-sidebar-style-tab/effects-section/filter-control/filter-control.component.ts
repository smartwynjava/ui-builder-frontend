import { Component, forwardRef, OnInit, Input, SimpleChanges, ViewChild } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { SelectionProps } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';
import { IColorStyleListItem } from '../../typography-section/text-shadow-styles/IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

@Component({
  selector: 'app-filter-control',
  templateUrl: './filter-control.component.html',
  styleUrls: ['./filter-control.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FilterControlComponent),
      multi: true
    }
  ]

})
export class FilterControlComponent implements OnInit, ControlValueAccessor {
  onChange!: (result: any) => void;
  public type;
  public icon;
  public types = [
    {
      label: 'General',
      options: [
        {
          value: "blur"
        },
      ]
    },
    {
      label: 'Color Adjustment',
      options: [
        { value: "brightness" },
        { value: "contrast" },
        { value: "hue-rotate" },
        { value: "saturate" },
      ]
    },
    {
      label: 'Color Effects',
      options: [
        { value: "grayscale" },
        { value: "invert" },
        { value: "sepia" }
      ]
    },

  ];


  public menuTopLeftPosition = { x: '0', y: '0' };
  @Input() value;
  public values = {};
  selectedIndex;
  selectedProp = '';
  onTouched!: () => void;
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  public filterArray = [];
  public filterList = new UntypedFormControl([]);
  public filterForm = new UntypedFormGroup({
    type: new UntypedFormControl(),
    amount: new UntypedFormControl(),
    icon: new UntypedFormControl(),
  });
  public transitionProps = {
    type: '',
    amount: '',
  };
  constructor(
    public service: ServiceService,
    private styleUtilService: StyleUtilService,
    private idGenerator: idGeneratorService
  ) { }
  
  writeValue(obj: any): void {
    this.setDefaultValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ngOnInit(): void {
    this.filterForm.valueChanges.subscribe(values => {
      this.transitionProps = values;
    });
    this.filterList.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.filterArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.filterArray = arr;
    this.onChange(this.filterArray);
  }
  ngOnChanges(changes: SimpleChanges) {
    this.filterArray = this.value;
    this.setValues(this.value);
  }
  setValues(values) {
    let transList = [];
    if (values.length > 0) {
      values.forEach((item) => {
        transList.push({ id: values.id, svgIcon: item.icon, type: item.type, label: ':', value: `${item.amount}`, hidden: false });
      })
    }
    this.filterList.setValue(transList);
  }
  setDefaultValue(obj) {
    this.filterForm.patchValue({
      type: 'blur',
    }, { emitEvent: false });
    this.type = 'blur';
  }
  openMenuPanel(event, prop) {
    if (prop == 'existing') {
      let val = this.filterArray[event.index];
      this.filterForm.setValue({
        type: val.type ? val.type : '',
        amount: val.amount ? val.amount : '',
        icon: val.icon ? val.icon : ''
      })
      this.menuTopLeftPosition.x = event.x;
      this.menuTopLeftPosition.y = event.y;
      this.selectedIndex = event;
    }
    else {
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.filterForm.setValue({
        type: 'blur',
        amount: '',
        icon: 'filterBlur'
      })
    }
    this.selectedProp = prop;
    this.menuTrigger.openMenu();
  }
  closeMenu() {
    let val: any;
    val = this.filterForm.value;
    this.updatefilterList(val);
  }
  updatefilterList(values) {
    let list = [];
    list.push(values);
    let transList = this.getfilterList(list);
    if (this.selectedProp == 'existing') {
      this.filterArray[this.selectedIndex.index].type = values.type;
      this.filterArray[this.selectedIndex.index].amount = values.amount;
      transList = this.getfilterList(this.filterArray);
      this.filterList.setValue(transList);
    }
    else {
      values['id'] = this.idGenerator.generateNumericId();
      values['hidden'] = false;
      this.filterArray.unshift(values);
      let transList = this.getfilterList(this.filterArray);
      this.filterList.setValue(transList);
    }
    this.onChange(this.filterArray)
  }
  getfilterList(list: any[]): IColorStyleListItem[] {
    let transList: IColorStyleListItem[] = [];
    if (list.length > 0) {
      list.forEach((item) => {
        transList.push({ id: item.id, svgIcon: item.icon, type: item.type, label: ':', value: ` ${item.amount}`, hidden: item.hidden });
      })
    }
    return transList;
  }

  deleteOrHideProp(data) {
    if (data.hide) {
      this.filterArray[data.index]['hidden'] = data.value;
      this.onChange(this.filterArray);
    }
    else if (data.delete) {
      this.filterArray.splice(data.index, 1);
      this.onChange(this.filterArray);
    }
  }
  changeType(event) {
    
    this.type = event;
    this.selectIcon(event);
  }
  selectIcon(type) {
    if (type === 'blur') {
      this.icon = "filterBlur";
    }
    else if (type === "brightness") {
      this.icon="brightness"
    }
    else if (type === "contrast") {
      this.icon="contrast"
    }
    else if (type === "hue-rotate") {
      this.icon="hueRotate"
    }
    else if (type === "saturate") {
      this.icon="saturate"
    }
    else if (type === "grayscale") {
      this.icon="colorEffectIcon"
    }
    else if (type === "invert") {
      this.icon="colorEffectIcon"
    }
    else {
      this.icon="colorEffectIcon"
    }
    this.filterForm.patchValue({
      type: type,
      icon: this.icon
    });

  }
  setAngle(op) {
    var value = this.filterForm.get('amount').value;
    if (!value) {
      value = '0deg'
    }
    let unit = this.styleUtilService.getUnit(value);
    value = this.styleUtilService.removeUnit(value);
    let val = this.styleUtilService.removeUnit(value);
    if (op == 'add') {
      val = parseInt(value) + 45;
    }
    else {
      val = parseInt(value) - 45
    }
    if (val <= 0) {
      val = val + 360;
    }
    if (val >= 360) {
      val = val - 360;
    }
    this.filterForm.patchValue({
      amount: val + unit
    })
  }
}
