import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-toggle-button-selection',
  templateUrl: './toggle-button-selection.component.html',
  styleUrls: ['./toggle-button-selection.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ToggleButtonSelectionComponent implements OnInit {
  $property: ToggleProps;
  
  @Input() set property(val: ToggleProps) {
    if (val) {
      this.$property = val;
    }
  }
  get property(): ToggleProps {
    return this.$property;
  }
  @Output() styleOutput = new EventEmitter<any>();
  constructor() { }

  ngOnInit(): void {
  }
  changeVal(event) {
    this.styleOutput.emit(event.value);
  }
}
