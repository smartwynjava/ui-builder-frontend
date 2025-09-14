import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';

@Component({
  selector: 'app-general-section',
  templateUrl: './general-section.component.html',
  styleUrls: ['./general-section.component.scss']
})
export class GeneralSectionComponent implements OnInit {
  public classProp = new UntypedFormControl('');
  values: any;
  styleOutput: any;
  constructor() { }

  ngOnInit(): void {
    this.classProp.valueChanges.subscribe(value => {
      if (value) {
        this.changeVal(value, 'class');
      }
    })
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
  setField(section) {
    if (section.name == "General") {
      this.values = { ...section.values };
      this.setValues(this.values);
    }
  }
  setValues(values) {
    if (values['class']) {
      this.classProp.setValue(values['class']);
    }
  }
}
