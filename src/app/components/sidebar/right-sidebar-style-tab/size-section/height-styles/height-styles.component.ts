import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-height-styles',
  templateUrl: './height-styles.component.html',
  styleUrls: ['./height-styles.component.scss']
})
export class HeightStylesComponent implements OnInit {
  @Input() properties;
  @Output() styleOutput = new EventEmitter<any>();
  public propertyForm = new UntypedFormGroup({
    height: new UntypedFormControl(),
    minHeight: new UntypedFormControl(),
    maxHeight: new UntypedFormControl(),
  })
  public propArray: { label: string; control: string }[] = [
    { label: "Height", control: 'height' },
    { label: "Min H", control: 'minHeight' },
    { label: "Max H", control: 'maxHeight' },
  ]

  constructor() {
  }

  ngOnInit(): void {
    if (this.properties) {
      this.setValues(this.properties);
    }
    this.propertyForm.valueChanges.subscribe((value) => {
      this.styleOutput.emit(value);
    })
  }
  setValues(properties) {
    this.propertyForm.setValue({
      height: properties['height'] ? properties['height'] : '',
      minHeight: properties['minHeight'] ? properties['minHeight'] : '',
      maxHeight: properties['maxHeight'] ? properties['maxHeight'] : '',
    })
  }
}
