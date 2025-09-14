import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { SelectionProps, ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-object-styles',
  templateUrl: './object-styles.component.html',
  styleUrls: ['./object-styles.component.scss']
})
export class ObjectStylesComponent implements OnInit {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  @Input() properties;
  @Output() styleOutput = new EventEmitter<any>();
  public values = {};
  public overflowProp: ToggleProps = {
    value: '',
    options: [
      { svgIcon: 'show', value: "visible", tooltip: "Visible shows content that overflows its container." },
      { svgIcon: 'displayHide', value: "hidden", tooltip: "Hidden hides overflowing content with adding a scrollbar." },
      { svgIcon: 'scroll', value: "scroll", tooltip: "Scroll always shows a scrollbar for overflowing content." },
      { icon: null, title: "AUTO", value: "auto", tooltip: "Auto only displays a scrollbar when content overflows." },
    ]

  }
  public objectPositionValue = "";
  public objectFitProp: SelectionProps = {
    value:'',
    options: ["", "fill", "contain", "cover", "none", "scale down"]
  };
  public isMenuOpened = false;

  constructor() { }

  ngOnInit(): void {
    if (this.properties)
      this.setValues(this.properties);
  }
  changeVal(values, property?) {
    if (property) {
      this.values[property] = values;
    }
    else {
      this.values = {
        ...values
      }
    }
    this.styleOutput.emit(this.values);
  }
  setValues(props) {
    this.overflowProp.value = props['overflow'] ? props['overflow'] : '';
    this.objectFitProp.value = props['objectFit'] ? props['objectFit'] : '';
    this.objectPositionValue = props['objectPosition'] ? props['objectPosition'] : '';
  }
  openPositionPropPanel() {
    this.isMenuOpened = true;
    this.menuTrigger.openMenu();
  }
  menuClose() {
    this.isMenuOpened = false;
  }
}
