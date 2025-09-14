import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-border-section',
  templateUrl: './border-section.component.html',
  styleUrls: ['./border-section.component.scss']
})
export class BorderSectionComponent implements OnInit {
  public styleOutput;
  public section;
  @Input() public properties;
  public values;
  public border;
  public borderRadiusProperties = {
    borderStyle: '',
    borderColor: '',
    borderWidth: '',
    borderTopStyle: '',
    borderTopColor: '',
    borderTopWidth: '',
    borderBottomStyle: '',
    borderBottomColor: '',
    borderBottomWidth: '',
    borderLeftStyle: '',
    borderLeftColor: '',
    borderLeftWidth: '',
    borderRightStyle: '',
    borderRightColor: '',
    borderRightWidth: '',
  }
  public radiusProperties = {
    radius: '',
    radiusTopLeft: '',
    radiusTopRight: '',
    radiusBottomLeft: '',
    radiusBottomRight: '',
  }
  borderRadius = new UntypedFormGroup({
    radius: new UntypedFormControl(),
    border: new UntypedFormControl(),
  })

  constructor() { }

  ngOnInit(): void {
    this.borderRadius.controls['border'].valueChanges.subscribe(values => {
      if (values) {
        this.borderUpdate(values);
      }
    });
    this.borderRadius.controls['radius'].valueChanges.subscribe(values => {
      this.updateRadiusProps(values);
    })
  }

  setField(section) {
    this.section = section;
    this.values = { ...section.values };
    this.setValues(this.section);
  }
  setValues(section) {
    this.values = section.values; 
    let radiusValues = section.properties.radius.values;
    let borderValues = section.properties.border;
    this.setRadiusProps(radiusValues)
    this.setBorderProps(borderValues);
  }
  
  borderUpdate(values) {
    this.borderRadiusProperties.borderColor = values.center.borderColor;
    this.borderRadiusProperties.borderWidth = values.center.borderWidth;
    this.borderRadiusProperties.borderStyle = values.center.borderStyle;

    this.borderRadiusProperties.borderTopColor = values.top.borderTopColor;
    this.borderRadiusProperties.borderTopWidth = values.top.borderTopWidth;
    this.borderRadiusProperties.borderTopStyle = values.top.borderTopStyle;

    this.borderRadiusProperties.borderBottomColor = values.bottom.borderBottomColor;
    this.borderRadiusProperties.borderBottomWidth = values.bottom.borderBottomWidth;
    this.borderRadiusProperties.borderBottomStyle = values.bottom.borderBottomStyle;

    this.borderRadiusProperties.borderLeftColor = values.left.borderLeftColor;
    this.borderRadiusProperties.borderLeftWidth = values.left.borderLeftWidth;
    this.borderRadiusProperties.borderLeftStyle = values.left.borderLeftStyle;

    this.borderRadiusProperties.borderRightColor = values.right.borderRightColor;
    this.borderRadiusProperties.borderRightWidth = values.right.borderRightWidth;
    this.borderRadiusProperties.borderRightStyle = values.right.borderRightStyle;

    this.styleOutput.emit(this.borderRadiusProperties);
  }
  setRadiusProps(values) {
    this.borderRadius.patchValue({
      radius: {
        radius: this.values['radius'] ? this.values['radius'] :'',
        radiusBottomLeft: values['radiusBottomLeft'] ? values['radiusBottomLeft']:'',
        radiusBottomRight: values['radiusBottomRight'] ? values['radiusBottomRight']:'',
        radiusTopLeft: values['radiusTopLeft'] ? values['radiusTopLeft']:'',
        radiusTopRight: values['radiusTopRight'] ? values['radiusTopRight'] : '',
        slider: this.values['radius'] ? this.values['radius'] : '',
      },
    },{emitEvent:false});
  }
  setBorderProps(values) {
    let center = values?.values || {};
    let top = values.properties.borderTop.values || {};
    let right = values.properties.borderRight.values || {};
    let bottom = values.properties.borderBottom.values || {};
    let left = values.properties.borderLeft.values || {};
    this.borderRadius.patchValue({
      border: {
        selectedBorder: 'center',
        center: {
          borderStyle: center.borderStyle ? center.borderStyle :'',
          borderWidth: center.borderWidth ? center.borderWidth : "",
          borderColor: center.borderColor ? center.borderColor :'black',
        },
        bottom: {
          borderBottomStyle: bottom.borderBottomStyle ? bottom.borderBottomStyle :'',
          borderBottomWidth: bottom.borderBottomWidth ? bottom.borderBottomWidth :'',
          borderBottomColor: bottom.borderBottomColor ? bottom.borderBottomColor :'black',
        },
        left: {
          borderLeftStyle: left.borderLeftStyle ? left.borderLeftStyle : '',
          borderLeftWidth: left.borderLeftWidth ? left.borderLeftWidth : '',
          borderLeftColor: left.borderLeftColor ? left.borderLeftColor : 'black',
        },
        right: {
          borderRightStyle: right.borderRightStyle ? right.borderRightStyle : '',
          borderRightWidth: right.borderRightWidth ? right.borderRightWidth : '',
          borderRightColor: right.borderRightColor ? right.borderRightColor : 'black',
        },
        top: {
          borderTopStyle: top.borderTopStyle ? top.borderTopStyle : '',
          borderTopWidth: top.borderTopWidth ? top.borderTopWidth : '',
          borderTopColor: top.borderTopColor ? top.borderTopColor : 'black',
        }
      }
    },{emitEvent:false});
  }
  updateRadiusProps(values) {
    this.radiusProperties = {
      ...this.radiusProperties,
      ...values
    }
    this.styleOutput.emit(this.radiusProperties);
  }
}



