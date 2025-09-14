import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { StyleUtilService } from 'src/app/provider/utils/style-util.service';

@Component({
  selector: 'app-flex-child-section',
  templateUrl: './flex-child-section.component.html',
  styleUrls: ['./flex-child-section.component.scss']
})
export class FlexChildSectionComponent implements OnInit {
  public values = {};
  public styleOutput;
  public showProps = false;
  public flexValue = '';
  public orderValue = '';
  public flexForm = new UntypedFormGroup({
    flexGrow: new UntypedFormControl(''),
    flexShrink: new UntypedFormControl(''),
    flexBasis: new UntypedFormControl(''),
  })
  public orderCtrl = new UntypedFormControl('');

  constructor(public service: ServiceService,
    private styleUtilService: StyleUtilService
  ) { }

  ngOnInit(): void {
    this.orderCtrl.valueChanges.subscribe(value => {
      if (value) {
        value = this.styleUtilService.removeUnit(value);
        value = JSON.stringify(value);
        this.changeVal(value, 'flexOrder');
      }
    })
    this.flexForm.valueChanges.subscribe(values => {
      if (values) {
        this.setFlexFormValues(values);
      }
    })
  }
  public flex: ToggleProps;
  public alignSelf: ToggleProps;
  public flexOrder: ToggleProps;
  setField(section) {
    if (section.type === 'flexChildStyles') {
      this.values = section?.values;
      this.setFlexProperty(section.properties.flex.values)
      this.setDefaultValues(section.values);
    }
  }
  setDefaultValues(values) {
    this.setDefaultFlexProperties(values);

  }
  changeVal(value, property?) {
    if (property) {
      if (property == 'flex') {
        this.flexValue = value;
        if (value == 'custom') {
          this.flexForm.setValue({
            flexGrow: '0',
            flexShrink: '1',
            flexBasis: 'auto',
          });
        }
      }
      else if (property == 'flexOrder') {
        this.orderValue = value;
      }
      this.values[property] = value;
    }
    else {
      this.values = {
        ...this.values,
        ...value
      }
    }
    this.styleOutput.emit(this.values);
  }
  setDefaultFlexProperties(value) {
    this.orderValue = value['flexOrder'] ? value['flexOrder'] : '';
    this.setFlexOrderProperty(value)
    this.flex = {
      label: 'Sizing',
      value: this.flexValue,
      options: [
        { svgIcon: 'flexShrink', value: '0 auto', tooltip: 'Shrink if needed' },
        { svgIcon: 'flexGrow', value: '1', tooltip: 'Grow if possible' },
        { svgIcon: 'noSrinkOrGrow', value: '0 0 auto', tooltip: 'Don\'t shrink or grow' },
        { svgIcon: 'moreOptions', value: 'custom', tooltip: 'Customize grow and shrink behavior' },
      ]
    }
    this.alignSelf = {
      label: 'Align',
      value: value['alignSelf'] ? value['alignSelf'] : '',
      options: [
        { icon: 'close', value: 'auto', tooltip: 'Auto' },
        { svgIcon: 'alignSelfLeft', value: 'flex-start', tooltip: 'Left' },
        { svgIcon: 'alignSelfCenter', value: 'center', tooltip: 'Center' },
        { svgIcon: 'alignSelfRight', value: 'flex-end', tooltip: 'Right' },
        { svgIcon: 'alignSelfStretch', value: 'stretch', tooltip: 'Stretch' },
        { svgIcon: 'alignSelfBaseline', value: 'baseline', tooltip: 'Baseline' },
      ]
    }
    this.flexOrder = {
      label: 'Order',
      value: value['flexOrder'] ? value['flexOrder'] : '',
      options: [
        { icon: 'close', value: 'auto', tooltip: 'Don\'t change' },
        { title: 'First', value: '1', tooltip: 'Make First' },
        { title: 'Last', value: '1', tooltip: 'Make last' },
        { svgIcon: 'moreOptions', value: 'custom', tooltip: 'Customize order' },
      ]
    }
  }
  setFlexProperty(values) {
    this.flexValue = this.values['flex'];
    if (this.values['flex'] == 'custom') {
      this.flexForm.setValue({
        flexGrow: values['flexGrow'] ? values['flexGrow'] : '0',
        flexShrink: values['flexShrink'] ? values['flexShrink'] : '1',
        flexBasis: values['flexBasis'] ? values['flexBasis'] : 'auto',
      }, { emitEvent: false })
    }
  }
  setFlexOrderProperty(values) {
    if (values['flexOrder']) {
      this.orderCtrl.setValue(values['flexOrder'], { emitEvent: false })
    }
    // if (values['flexOrder'] == '1' || values['flexOrder'] == 'auto') {
    //   this.orderValue = values['flexOrder'];
    // }
    // else {
    //   this.orderValue = 'custom';

    // }
  }
  showOrHideProps() {
    this.showProps = !(this.showProps);
  }
  setFlexFormValues(values) {
    let newObj = {}
    let keys = Object.keys(values);
    keys.forEach(key => {
      if (values[key]) {
        if (key != 'flexBasis') {
          let val = this.styleUtilService.removeUnit(values[key])
          newObj[key] = JSON.stringify(val);
        }
        else {
          newObj[key] = values[key];
        }
      }
      else {
        newObj[key] = '';
      }
    })
    this.changeVal(newObj);
  }

}
