import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-size-section',
  templateUrl: './size-section.component.html',
  styleUrls: ['./size-section.component.scss']
})
export class SizeSectionComponent implements OnInit {
  public section;
  public styleOutput;
  public values = {};
  public properties = {};
  public heightProp = {};
  public widthProp = {};
  public objectProp = {};
  constructor() { }

  ngOnInit(): void {
  }
  changeVal(values) {
    this.styleOutput.emit(values);
  }
  setField(section) {
    if (section.name == "Size") {
      this.section = section;
      this.properties = this.section.properties;
      this.values = { ...section.values };
      this.setValues(this.section)
    }
  }
  setValues(section) {
    let sectionValues = section.values;
    let heightValues = section.properties['height'].values;
    let widthValues = section.properties['width'].values;
    if (sectionValues) {
      let keys = Object.keys(sectionValues);
      keys.forEach(key => {
        if (key == 'width') {
          this.widthProp['width'] = sectionValues[key] ? sectionValues[key] : '';
        }
        else if (key == 'height') {
          this.heightProp['height'] = sectionValues[key] ? sectionValues[key] : '';
        }
        else {
          this.objectProp[key] = sectionValues[key] ? sectionValues[key] : '';
        }
      });
    }
    if (heightValues) {
      let keys = Object.keys(heightValues);
      keys.forEach(key => {
        this.heightProp[key] = heightValues[key] ? heightValues[key] : ''
      })
    }
    if (widthValues) {
      let keys = Object.keys(widthValues);
      keys.forEach(key => {
        this.widthProp[key] = widthValues[key] ? widthValues[key] : ''
      })
    }
  }
}
