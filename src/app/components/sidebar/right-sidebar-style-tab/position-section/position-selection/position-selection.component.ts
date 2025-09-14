import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-position-selection',
  templateUrl: './position-selection.component.html',
  styleUrls: ['./position-selection.component.scss']
})
export class PositionSelectionComponent implements OnInit , OnChanges{
  @Input() property;
  @Output() styleOutput = new EventEmitter<any>();
  public iconList: { icon: string, tooltip: string, value: string }[] = [
    { icon: 'topLeft', tooltip: 'Top Left', value: 'topLeft' },
    { icon: 'topRight', tooltip: 'Top Right', value: 'topRight' },
    { icon: 'bottomLeft', tooltip: 'Bottom Left', value: 'bottomLeft' },
    { icon: 'bottomRight', tooltip: 'Bottom Right', value: 'bottomRight' },
    { icon: 'left', tooltip: 'Left', value: 'left' },
    { icon: 'right', tooltip: 'Right', value: 'right' },
    { icon: 'top', tooltip: 'Top', value: 'top' },
    { icon: 'bottom', tooltip: 'Bottom', value: 'bottom' },
    { icon: 'full', tooltip: 'Full', value: 'full' },
  ]
  public selectedValue = '';
  constructor() {
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (this.property) {
      this.selectedValue = this.property;
    }
  }
  
  ngOnInit(): void {
  }
  changeValue(value) {
    if (this.selectedValue != value) {
      this.selectedValue = value;
      this.styleOutput.emit(value);
    }
  }

}
