import { Component, OnInit } from '@angular/core';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-layout-section',
  templateUrl: './layout-section.component.html',
  styleUrls: ['./layout-section.component.scss']
})
export class LayoutSectionComponent implements OnInit {
  public section;
  public styleOutput;
  public values = {};
  public properties = {};
  public display;
  public displayProp: ToggleProps;

  constructor() { }

  ngOnInit(): void {
  }
  changeVal(values, property?) {
    if (property) {
      this.values[property] = values;
      if (property == 'display') {
        this[property] = values;
      }
    }
    else {
      this.values = {
        ...values
      }
    }
    this.styleOutput.emit(this.values);
  }
  setField(section) {
    if (section.name == "Layout") {
      this.section = section;
      this.properties = this.section.properties;
      this.values = { ...section.values };
      this.setValues(this.values);
    }
  }
  setValues(values) {
    if (values['display']) {
      this.display = values['display'];
    }
    this.setDisplayProp(values['display']);
  }
  setDisplayProp(val) {
   this.displayProp= {
      label: "Display",
     value: val ? val:'',
          options: [
            { svgIcon: 'displayBlock', value: "block", tooltip: "Block elements start on new line and take up the full available width." },
            { svgIcon: 'displayFlex', value: "flex", tooltip: "Flex lays out its child elements on horizontal or vertical axis." },
            { svgIcon: 'displayGrid', value: "grid", tooltip: "Grid lets to place items within rows and columns." },
            { svgIcon: 'displayInline', value: "inline-block", tooltip: "Inline-block behaves like inline but accecpt and width and height properties." },
            { svgIcon: 'displayText', value: "inline", tooltip: "Inline is default for text content. The text's font size and line heigth determine its size." },
            { svgIcon: 'displayHide', value: "none", tooltip: "None hides elements" },
          ]
    }
  }
}
