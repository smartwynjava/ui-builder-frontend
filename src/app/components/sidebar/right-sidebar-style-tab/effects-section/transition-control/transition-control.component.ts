import { Component, forwardRef, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { SelectionProps } from 'src/app/angularMaterial/field.interface';
import { IColorStyleListItem } from '../../typography-section/text-shadow-styles/IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

@Component({
  selector: 'app-transition-control',
  templateUrl: './transition-control.component.html',
  styleUrls: ['./transition-control.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TransitionControlComponent),
      multi: true
    }
  ]
})
export class TransitionControlComponent implements OnInit, ControlValueAccessor {
  onChange!: (result: any) => void;
  public type: SelectionProps = {
    value: 'opacity',
    options: ["opacity", "margin", "padding", "border"]
  };
  public types = [
    {
      label: 'Common',
      options: [
        { value: "opacity" },
        { value: "margin" },
        { value: "padding" },
        { value: "border" },
        { value: "transform" },
        { value: "filter" },
        { value: "flex" },
      ]
    },
    {
      label: 'Background',
      options: [
        { value: "background color" },
        { value: "background position" },
        { value: "text shadow" },
        { value: "box shadow" },
      ]
    },
    {
      label: 'Size',
      options: [
        { value: "width" },
        { value: "height" },
        { value: "max height" },
        { value: "max width" },
        { value: "min height" },
        { value: "min width" },
      ]
    },
    {
      label: 'Borders',
      options: [
        { value: "border radius" },
        { value: "border color" },
        { value: "border width" },
      ]
    },
    {
      label: 'Typography',
      options: [
        { value: "font color" },
        { value: "font size" },
        { value: "line height" },
        { value: "letter spacing" },
        { value: "text indent" },
        { value: "word spacing" },
      ]
    },
    {
      label: 'Position',
      options: [
        { value: "top" },
        { value: "left" },
        { value: "bottom" },
        { value: "right" },
        { value: "z-index" },
      ]
    },
    {
      label: 'Margin',
      options: [
        { value: "margin bottom" },
        { value: "margin left" },
        { value: "margin right" },
        { value: "margin top" },
      ]
    },
    {
      label: 'Padding',
      options: [
        { value: "padding bottom" },
        { value: "padding left" },
        { value: "padding right" },
        { value: "padding top" },
      ]
    },
    {
      label: 'Flex',
      options: [
        { value: "flex grow" },
        { value: "flex shrink" },
        { value: "flex basis" },
      ]
    },
    {
      label: 'Advanced',
      options: [
        { value: "all properties" },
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
  public transitionArray = [];
  public transitionList = new UntypedFormControl([]);
  public transitionForm = new UntypedFormGroup({
    type: new UntypedFormControl(),
    duration: new UntypedFormControl(),
    icon: new UntypedFormControl(),
  });
  public transitionProps = {
    type: '',
    duration: '',
  };
  constructor(private idGenerator: idGeneratorService) { }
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
    this.transitionForm.valueChanges.subscribe(values => {
      this.transitionProps = values;
    });
    this.transitionList.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.transitionArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.transitionArray = arr;
    this.onChange(this.transitionArray);
  }
  ngOnChanges(changes: SimpleChanges) {
    this.transitionArray = this.value;
    this.setValues(this.value);
  }
  setValues(values) {
    let transList = [];
    if (values.length > 0) {
      values.forEach((item) => {
        transList.push({ id: values.id,svgIcon: item.icon, type: item.type, label: ':', value: `${item.duration}`, hidden: false });
      })
    }
    this.transitionList.setValue(transList);
  }
  setDefaultValue(obj) {

  }
  openMenuPanel(event, prop) {
    if (prop == 'existing') {
      let val = this.transitionArray[event.index];
      this.transitionForm.setValue({
        type: val.type ? val.type : '',
        duration: val.duration ? val.duration : '',
        icon: val.icon ? val.icon : ''
      })
      this.selectedIndex = event;
      this.menuTopLeftPosition={x:event.x,y:event.y}
    }
    else {
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.transitionForm.setValue({
        type: 'opacity',
        duration: '200ms',
        icon: 'transitionIcon'
      })
    }
    this.selectedProp = prop;
    this.menuTrigger.openMenu();
  }
  closeMenu() {
    let val: any;
    val = this.transitionForm.value;
    this.updateTransitionList(val);
  }
  updateTransitionList(values) {
    let list = [];
    list.push(values);
    let transList = this.getTransitionList(list);
    if (this.selectedProp == 'existing') {
      this.transitionArray[this.selectedIndex.index].type = values.type;
      this.transitionArray[this.selectedIndex.index].duration = values.duration;
      transList = this.getTransitionList(this.transitionArray);
      this.transitionList.setValue(transList);
    }
    else {
      values['id'] = this.idGenerator.generateNumericId();
      values['hidden'] = false;
      this.transitionArray.unshift(values);
      let transList = this.getTransitionList(this.transitionArray);
      this.transitionList.setValue(transList);
    }
    this.onChange(this.transitionArray)
  }
  getTransitionList(list: any[]): IColorStyleListItem[] {
    let transList: IColorStyleListItem[] = [];
    if (list.length > 0) {
      list.forEach((item) => {
        transList.push({ id: item.id, svgIcon: item.icon, type: item.type, label: ':', value: ` ${item.duration}`, hidden: item.hidden });
      })
    }
    return transList;
  }

  deleteOrHideProp(data) {
    if (data.hide) {
      this.transitionArray[data.index]['hidden'] = data.value;
      this.onChange(this.transitionArray);
    }
    else if (data.delete) {
      this.transitionArray.splice(data.index, 1);
      this.onChange(this.transitionArray);
    }
  }
  changeType(event) {
    this.transitionForm.patchValue({
      type: event,
      icon: 'transitionIcon'
    })
  }
}
