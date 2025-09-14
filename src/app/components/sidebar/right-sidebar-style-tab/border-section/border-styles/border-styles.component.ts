import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, UntypedFormControl, UntypedFormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SetValueModel } from 'ag-grid-enterprise/dist/lib/setFilter/setValueModel';

@Component({
  selector: 'app-border-styles',
  templateUrl: './border-styles.component.html',
  styleUrls: ['./border-styles.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BorderStylesComponent),
      multi: true
    }
  ]
})
export class BorderStylesComponent implements OnInit, ControlValueAccessor {

  onChange!: (result: any) => void;
  onTouched!: () => void;

  borderForm = new UntypedFormGroup({
    selectedBorder: new UntypedFormControl(''),
    center: new UntypedFormControl(),
    bottom: new UntypedFormControl(),
    left: new UntypedFormControl(),
    right: new UntypedFormControl(),
    top: new UntypedFormControl()
  });

  borderFormDuplicate = new UntypedFormGroup({
    selectedBorder: new UntypedFormControl(''),
    center: new UntypedFormGroup({
      borderStyle: new UntypedFormControl(''),
      borderWidth: new UntypedFormControl(''),
      borderColor: new UntypedFormControl(''),
    }),
    bottom: new UntypedFormGroup({
      borderBottomStyle: new UntypedFormControl(''),
      borderBottomWidth: new UntypedFormControl(''),
      borderBottomColor: new UntypedFormControl(''),
    }),
    left: new UntypedFormGroup({
      borderLeftStyle: new UntypedFormControl(''),
      borderLeftWidth: new UntypedFormControl(''),
      borderLeftColor: new UntypedFormControl(''),
    }),
    right: new UntypedFormGroup({
      borderRightStyle: new UntypedFormControl(''),
      borderRightWidth: new UntypedFormControl(''),
      borderRightColor: new UntypedFormControl(''),
    }),
    top: new UntypedFormGroup({
      borderTopStyle: new UntypedFormControl(''),
      borderTopWidth: new UntypedFormControl(''),
      borderTopColor: new UntypedFormControl(''),
    })
  });

  color: string;
  objNew: any;

  constructor() { }
  writeValue(obj: any): void {
    if (obj) {
      this.setDefaultValue(obj);
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ngOnInit(): void {
    this.borderForm.get('center').valueChanges.subscribe(val => {
      this.sendOutput(val);
    });
    this.borderForm.get('bottom').valueChanges.subscribe(val => {
      this.sendOutput(val);
    });
    this.borderForm.get('top').valueChanges.subscribe(val => {
      this.sendOutput(val);
    });
    this.borderForm.get('left').valueChanges.subscribe(val => {
      this.sendOutput(val);
    });
    this.borderForm.get('right').valueChanges.subscribe(val => {
      this.sendOutput(val);
    });
  }
  changeValue(event) {

    this.objNew = this.borderForm;
    if (this.borderForm.value.selectedBorder == 'center') {
      this.objNew.value.bottom.color = this.objNew.value.center.color;
      this.objNew.value.bottom.width = this.objNew.value.center.width;
      this.objNew.value.bottom.style = this.objNew.value.center.style;

      this.objNew.value.top.color = this.objNew.value.center.color;
      this.objNew.value.top.width = this.objNew.value.center.width;
      this.objNew.value.top.style = this.objNew.value.center.style;

      this.objNew.value.left.color = this.objNew.value.center.color;
      this.objNew.value.left.width = this.objNew.value.center.width;
      this.objNew.value.left.style = this.objNew.value.center.style;

      this.objNew.value.right.color = this.objNew.value.center.color;
      this.objNew.value.right.width = this.objNew.value.center.width;
      this.objNew.value.right.style = this.objNew.value.center.style;
    }
    this.sendOutput(event);
  }
  sendOutput(val) {
    this.borderFormDuplicate.patchValue({
      selectedBorder: this.borderForm.value.selectedBorder,
    });
    if (this.borderForm.value.selectedBorder == 'center') {
      this.borderFormDuplicate.get("center").setValue({
        borderStyle: val.style,
        borderWidth: val.width,
        borderColor: val.color,
      });
      this.borderFormDuplicate.get("top").setValue({
        borderTopStyle: val.style,
        borderTopWidth: val.width,
        borderTopColor: val.color,
      });
      this.borderFormDuplicate.get("bottom").setValue({
        borderBottomStyle: val.style,
        borderBottomWidth: val.width,
        borderBottomColor: val.color,
      });
      this.borderFormDuplicate.get("left").setValue({
        borderLeftStyle: val.style,
        borderLeftWidth: val.width,
        borderLeftColor: val.color,
      });
      this.borderFormDuplicate.get("right").setValue({
        borderRightStyle: val.style,
        borderRightWidth: val.width,
        borderRightColor: val.color,
      });
      let formValue = this.borderFormDuplicate.value;
      this.updateValues(formValue)
    }
    else {
      this.borderFormDuplicate.get("center").setValue({
        borderStyle: '',
        borderWidth: '',
        borderColor: '',
      }, { emitEvent: false })
    }
    if (this.borderForm.value.selectedBorder == 'top') {
      this.borderFormDuplicate.get("top").setValue({
        borderTopStyle: val.style,
        borderTopWidth: val.width,
        borderTopColor: val.color,
      });
    }
    if (this.borderForm.value.selectedBorder == 'bottom') {
      this.borderFormDuplicate.get("bottom").setValue({
        borderBottomStyle: val.style,
        borderBottomWidth: val.width,
        borderBottomColor: val.color,
      });
    }
    if (this.borderForm.value.selectedBorder == 'left') {
      this.borderFormDuplicate.get("left").setValue({
        borderLeftStyle: val.style,
        borderLeftWidth: val.width,
        borderLeftColor: val.color,
      });
    }
    if (this.borderForm.value.selectedBorder == 'right') {
      this.borderFormDuplicate.get("right").setValue({
        borderRightStyle: val.style,
        borderRightWidth: val.width,
        borderRightColor: val.color,
      });
    }
    
    this.onChange(this.borderFormDuplicate.value);
  }
  setDefaultValue(obj: any) {
    this.objNew = this.setNames(obj);
    this.borderForm.setValue((this.objNew), { emitEvent: false });
    this.borderFormDuplicate.setValue(obj, { emitEvent: false });
  }
  updateValues(obj) {
    let formValue = this.setNames(obj);
    this.borderForm.patchValue(formValue, { emitEvent: false })
  }

  setNames(obj) {
    let keys = Object.keys(obj);
    var newObj = {};
    keys.forEach(key => {
      if (key !== "selectedBorder") {
        newObj[key] = {};
        let obj2 = obj[key];
        let keys1 = Object.keys(obj2);
        keys1.forEach(key1 => {
          let newKey = key1.includes('Style') ? 'style' : (key1.includes('Width')) ? 'width' : (key1.includes('Color')) ? 'color' : ''
          if (newKey) {
            newObj[key][newKey] = obj2[key1];
          }
        })
      }
      else if (key == "selectedBorder") {
        newObj['selectedBorder'] = obj['selectedBorder'];
      }
    })
    return newObj;
  }
}
