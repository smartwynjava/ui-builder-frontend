import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-text-column-styles',
  templateUrl: './text-column-styles.component.html',
  styleUrls: ['./text-column-styles.component.scss']
})
export class TextColumnStylesComponent implements OnInit , OnChanges{
  @Input() properties;
  @Output() styleOutput = new EventEmitter<any>();
  
  public values: any={};
  public columnRuleStyle: ToggleProps = {
    label: "columnRuleStyle",
    value: '',
    options: [
      { svgIcon: 'close', value: "none", tooltip: "None" },
      { svgIcon: 'dividerSolid', value: "solid", tooltip: "Solid" },
      { svgIcon: 'dividerDashed', value: "dashed", tooltip: "Dashed" },
      { svgIcon: 'dividerDotted', value: "dotted", tooltip: "Dotted" },
    ]

  }
  public columnSpan: ToggleProps = {
    label: "columnSpan",
    value: '',
    options: [
      { title: "Don't", icon: '', value: "none", tooltip: "" },
      {title:'Do' ,icon: '', value: "all", tooltip: "Only workes when its have multi-column parent." },
    ]

  }
  public columnFormGroup = new UntypedFormGroup({
    columnGap: new UntypedFormControl(),
    columnRuleWidth: new UntypedFormControl(),
    columnRuleColor: new UntypedFormControl(),
  })
  constructor() { }

  ngOnInit(): void {
    this.columnFormGroup.valueChanges.subscribe(values => {
      this.changeValue(values);
    })
  }
  ngOnChanges(changes: SimpleChanges) {
    if (this.properties) {
      this.setValues() 
    }
  }
   changeValue(values){
  this.styleOutput.emit(values);
   }
  setValues() {
    this.columnFormGroup.setValue({
      columnGap: this.properties['columnGap'] ? this.properties['columnGap']:'',
      columnRuleWidth: this.properties['columnRuleWidth'] ? this.properties['columnRuleWidth']:'',
      columnRuleColor: this.properties['columnRuleColor'] ? this.properties['columnRuleColor']:'',
    })
    this.columnRuleStyle.value = this.properties['columnRuleStyle'] ? this.properties['columnRuleStyle'] : ''
    this.columnSpan.value = this.properties['columnSpan'] ? this.properties['columnSpan'] : ''
  }
  changeVal(values, property?) {
    if (property) {
      this.values[property] = values;
    }
    else {
      this.values = {
        ...this.values,
        ...values
      }
    }
    this.styleOutput.emit(this.values);
  }
}
