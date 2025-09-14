import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';

@Component({
  selector: 'app-spacing-section',
  templateUrl: './spacing-section.component.html',
  styleUrls: ['./spacing-section.component.scss']
})
export class SpacingSectionComponent implements OnInit {
  spacingPropsForm = new UntypedFormGroup({
    margin: new UntypedFormControl({}),
    padding: new UntypedFormControl({})
  })
  public section;
  public styleOutput;
  public selectedProp: any = {}
  panelForm = new UntypedFormGroup({
    property: new UntypedFormControl('')
  })
  public values = {};
  public simpleValues = {};
  public marginPropsValues = {};
  public paddingPropsValues = {};

  constructor(public service: ServiceService) { }

  ngOnInit(): void {
    this.panelForm.valueChanges.subscribe(val => {
      this.styleOutput.emit(this.flatjson(val));
    })
  }

  flatjson(obj: any) {
    let flatObject: any = {};
    for (var prop in obj) {

      var value = obj[prop];
      if (Array.isArray(value)) {
        for (var i = 0; i < value.length; i++) {
          for (var inProp in value[i]) {
            flatObject[inProp] = value[i][inProp];
          }
        }
      } else if (typeof value === "object") {
        flatObject = {
          ...flatObject,
          ...this.flatjson(value)
        };
      } else {
        flatObject[prop] = value;
      }
    }
    return flatObject;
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
    let properties = section['properties'];
    if (section.name == "Spacing") {
      if (properties.margin['values']) {
        this.spacingPropsForm.patchValue({
          margin: properties.margin['values']
        })
      }
      if (properties.padding['values']) {
        this.spacingPropsForm.patchValue({
          padding: properties.padding['values']
        })
      }
    }
  }
}
