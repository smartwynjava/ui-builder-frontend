import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';
import { ImageBackground } from '../models';

@Component({
  selector: 'app-image-styles',
  templateUrl: './image-styles.component.html',
  styleUrls: ['./image-styles.component.scss']
})
export class ImageStylesComponent implements OnInit {

  $properties: ImageBackground;

  @Input() set properties(val: ImageBackground) {
    if (val) {
      this.$properties = val;
      if (val) {
        this.setValues(val);
      }
    }
  }
  get properties(): ImageBackground {
    return this.$properties;
  }
  
  @Output() styleOutput = new EventEmitter<any>();
  public bgSizeDisable = false;
  public values = {};
  public backgroundImage = '';
  public backgroundPositionValue = '';
  public bgSizeForm = new UntypedFormGroup({
    bgWidth: new UntypedFormControl(''),
    bgHeight: new UntypedFormControl('')
  })
  public backgroundSize: ToggleProps = {
    value: 'custom',
    options: [
      { title: 'custom', value:'custom'},
      { title: 'cover', value:'cover'},
      { title: 'contain', value:'contain'},
    ]
  };
  public backgroundRepeat: ToggleProps = {
    value: '',
    options: [
      { svgIcon: 'bgCenter', value:'repeat',tooltip:'Horizontally and vertically'},
      { svgIcon: 'bgHorizontal', value:'repeat-x',tooltip:'Horizontally'},
      { svgIcon: 'bgVertical', value:'repeat-y',tooltip:'Vertically'},
      { svgIcon: 'close', value:'no-repeat',tooltip:`Don't tile`},
    ]
  };
  
  public backgroundAttachment: ToggleProps = {
    value: 'scroll',
    options: [
      { title: 'Not fixed', value:'scroll'},
      { title: 'Fixed', value:'fixed'},
    ]
  };
  constructor() { }
  ngOnInit(): void {
    this.bgSizeForm.valueChanges.subscribe(values => {
      let val = values['bgWidth']+' '+values['bgHeight'];
      this.changeVal(val, 'backgroundSize');
    })
  }
  setValues(values: {}) {
    this.backgroundImage = values['backgroundImage'] ? values['backgroundImage'] : '';
    this.backgroundPositionValue = values['backgroundPosition'] ? values['backgroundPosition'] : '';
    this.backgroundRepeat.value = values['backgroundRepeat'] ? values['backgroundRepeat'] : '';
    this.backgroundAttachment.value = values['backgroundAttachment'] ? values['backgroundAttachment'] : '';
    if (values['backgroundSize']) {
      this.setBackgroundSize(values['backgroundSize'])
    }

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
  setBgImageSizeProp(value) {
    if (value == "custom") {
      this.changeVal('auto auto', 'backgroundSize');
    }
    else {
      this.changeVal(value,'backgroundSize');  
    }
    this.bgSizeForm.setValue({
      bgWidth:'auto',
      bgHeight:'auto',
    },{emitEvent:false})
  }
  setBackgroundSize(value) {
    if (['cover', 'contain'].includes(value)) {
      this.backgroundSize.value = value;
    }
    else {
      this.backgroundSize.value = 'custom';
      let val = value.split(' ');
      this.bgSizeForm.setValue({
        bgWidth: val[0] ? val[0] : '',
        bgHeight: val[1] ? val[1] : ''
      },{emitEvent:false})
    }
  }
}
