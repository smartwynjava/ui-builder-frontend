import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-width-styles',
  templateUrl: './width-styles.component.html',
  styleUrls: ['./width-styles.component.scss']
})
export class WidthStylesComponent implements OnInit {
  @Input() properties;
  @Output() styleOutput = new EventEmitter<any>();
  public propertyForm = new UntypedFormGroup({
    width: new UntypedFormControl(),
    minWidth: new UntypedFormControl(),
    maxWidth: new UntypedFormControl(),
  })
  public propArray: { label: string; control: string }[] = [
    { label: "Width", control: 'width' },
    { label: "Min W", control: 'minWidth' },
    { label: "Max W", control: 'maxWidth' },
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
      width: properties['width'] ? properties['width'] : '',
      minWidth: properties['minWidth'] ? properties['minWidth'] : '',
      maxWidth: properties['maxWidth'] ? properties['maxWidth'] : '',
    })
  }
}
