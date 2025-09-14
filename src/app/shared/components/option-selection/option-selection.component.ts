import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { SelectionProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-option-selection',
  templateUrl: './option-selection.component.html',
  styleUrls: ['./option-selection.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class OptionSelectionComponent implements OnInit, OnChanges {
  @Input() property;
  @Input() check: any;
  @Input() selected: any;
  @Output() styleOutput = new EventEmitter<any>();
  public icon = ''
  public value = '';
  opt = [];
  constructor() { }
  ngOnChanges(changes: SimpleChanges) {
    if (this.property) {
      this.value = this.property.value;
      let options = this.property.options;
      if (this.property.options) {
        options.forEach(element => {
          if (element.value == this.value) {
            this.icon = element.icon;
          }
        });
      }
    }
  }
  findIcon() {
    if (this.property) {
      for (let i = 0; i < this.property.length; i++){
        for (let j = 0; j < this.property[i].options.length; j++){
          if (this.property[i].options[j].value === this.selected)
          {
           this.icon= this.property[i].options[j].icon;
          }
        }
      }
    }
  }
  ngOnInit(): void {
    this.value = this.selected;
    this.findIcon();
  }
  changeVal(value: string) {
    if (value) {
      this.value = value;
      this.styleOutput.emit(value);
    }
  }
  setTriggerData(value, icon) {
    this.icon = icon;
    this.value = value;
  }
}
