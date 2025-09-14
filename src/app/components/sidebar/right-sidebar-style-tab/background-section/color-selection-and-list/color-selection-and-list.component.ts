import { Component, forwardRef, OnInit, ViewChild } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { IColorStyleListItem } from '../../typography-section/text-shadow-styles/IColorStyleListItem';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";

@Component({
  selector: 'app-color-selection-and-list',
  templateUrl: './color-selection-and-list.component.html',
  styleUrls: ['./color-selection-and-list.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ColorSelectionAndListComponent),
      multi: true
    }
  ]
})
export class ColorSelectionAndListComponent implements OnInit, ControlValueAccessor {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  colorDialog = new UntypedFormControl('');

  public menuTopLeftPosition = { x: '0', y: '0' };
  public colorListCtrl = new UntypedFormControl([]);
  public colorsArray = [];
  public currentSelectedColor = '';
  public currentSelectedIndex: number = -1;
  public colorCtrl = new UntypedFormControl('#000000');
  public repeatCtrl = new UntypedFormControl(false);
  onChange!: (result: any) => void;
  onTouched!: () => void;

  constructor(private idGenerator: idGeneratorService) { }
   
  writeValue(obj: any): void {
    this.setValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
  }

  ngOnInit(): void {
    this.colorListCtrl.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
    this.colorCtrl.valueChanges.subscribe(value => {
      if (value) {
        this.setColorValue(value);
      }
    })
    this.repeatCtrl.valueChanges.subscribe(value => {
      this.changeVal(this.colorsArray);
    })
    this.colorDialog.valueChanges.subscribe(color => {
      if (color)
        this.currentSelectedColor = color;
    })
  }
  reverseValues() {
    this.colorsArray = this.colorsArray.reverse();
    this.updateDisplayArray(this.colorsArray);
  }
  setValue(obj) {
    if (obj) {
      this.colorsArray = obj['colors'];
      this.setDisplayArray(obj['colors']);
      this.repeatCtrl.setValue(obj['repeat'],{emitEvent:false})
    }
  }

  setColorValue(value) {
    let data = { id: this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 999), color: value };
    this.colorsArray.push(data);
    this.updateDisplayArray(this.colorsArray);
  }
  
  updateDisplayArray(arr:any[]) {
    let displayArray = [];
    arr.forEach(value => {
      displayArray.push(this.getDisplayStyleListItem(value));
    })
    this.colorListCtrl.setValue(displayArray,{emitEvent:false});
    this.changeVal(arr);
  }
  setDisplayArray(arr:any[]) {
    let displayArray = [];
    arr.forEach(value => {
      displayArray.push(this.getDisplayStyleListItem(value));
    })
    this.colorListCtrl.setValue(displayArray,{emitEvent:false});
  }
  changeVal(colorsArray: any[]) {
    let values = this.repeatCtrl.value;
    let obj = {
      repeat: values ? values : false,
      colors:colorsArray
    }
    this.onChange(obj);
  }
  getDisplayStyleListItem(values): IColorStyleListItem {
    return {
      id: values.id,
      label: values.color,
      color: values.color
    }
  }
  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.colorsArray.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.colorsArray = arr;
    this.changeVal(this.colorsArray);
  }
  deleteOrHideProp(data) {
    if (data.hide) {
      this.colorsArray[data.index]['hidden'] = data.value;
    }
    else if (data.delete) {
      this.colorsArray.splice(data.index, 1);
    }
    this.changeVal(this.colorsArray);
  }
  editColor(data) {
    this.currentSelectedIndex = data.index;
    let color = this.colorsArray[data.index].color;
    this.colorDialog.setValue(color, { emitEvent: false });
    this.menuTopLeftPosition = {
      x: data.x,
      y: data.y
    }
    this.menuTrigger.openMenu()

  }
  onMenuClose() {
    if (this.currentSelectedIndex > -1) {
      this.colorsArray[this.currentSelectedIndex].color = this.currentSelectedColor;
      this.updateDisplayArray(this.colorsArray);
    }
  }
}
