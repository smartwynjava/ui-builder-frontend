import { Component, EventEmitter, forwardRef, Input, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-drag-list-style',
  templateUrl: './drag-list-style.component.html',
  styleUrls: ['./drag-list-style.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DragListStyleComponent),
      multi: true
    }
  ]
})
export class DragListStyleComponent implements OnInit, ControlValueAccessor {
  @Input() propertyName:string;
  @Output() openMenu = new EventEmitter<any>();
  @Output() stateChange = new EventEmitter<any>();
  properties = [];
  backup: any = [];
  backup2: any = [];
  excludedTypes: string[] = ['image','linear','radical','overlay'];
  color: string;
  isHiddden: boolean = false;
  onChange!: (result: any) => void;
  onTouched!: () => void;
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

  ngOnInit(): void {
  }
  
  deleteProp(index) {
    this.properties.splice(index, 1);
    this.stateChange.emit({ delete: true, index: index });
  }
  toggleState(index) {
    this.properties[index].hidden = !(this.properties[index].hidden)
    this.stateChange.emit({ hide: true, index: index, value: this.properties[index].hidden })
  }

  onClick(clickEvent,property, index) {
    this.setDefaultValue(property);
    this.openMenu.emit({ type: property.type, index: index, x: clickEvent.clientX + 'px', y: clickEvent.clientY + 'px' });
  }

  setDefaultValue(obj) {
    if (obj.length) {
      this.properties = obj;
    }
  }
  changePosition() {
   this.onChange(this.properties);
  }

}
