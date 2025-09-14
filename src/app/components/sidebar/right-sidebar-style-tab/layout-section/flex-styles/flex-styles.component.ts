import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-flex-styles',
  templateUrl: './flex-styles.component.html',
  styleUrls: ['./flex-styles.component.scss']
})
export class FlexStylesComponent implements OnInit {
  @Input() properties;
  @Output() styleOutput = new EventEmitter<any>();
  public directionReverse = false;
  public wrapReverse = false;
  public isLocked = false;
  public gapProp = new UntypedFormGroup({
    gridColumnGap: new UntypedFormControl(''),
    gridRowGap: new UntypedFormControl(''),
  });
  public previousRowGapValue = '';
  public flexWrap = 'nowrap';
  public values = {};
  public directionProp: ToggleProps =
    {
      label: "Direction",
      value: '',
      options: [
        { title: 'Horizontal', value: "row" },
        { title: 'Vertical', value: "column" }
      ],
    }
  public alignItemsProp = {
    label: "Align",
    options: [
      { svgIcon: 'alignStart', value: "start", tooltip: "Start" },
      { svgIcon: 'alignCenter', value: "center", tooltip: "Center" },
      { svgIcon: 'alignEnd', value: "end", tooltip: "End" },
      { svgIcon: 'alignStretch', value: "stretch", tooltip: "Stretch" },
      { svgIcon: 'alignBaseline', value: "baseline", tooltip: "Baseline" },
    ]

  }
  public alignContentProp = {
    label: "Align",
    options: [
      { svgIcon: 'alignStart', value: "start", tooltip: "Start" },
      { svgIcon: 'alignCenter', value: "center", tooltip: "Center" },
      { svgIcon: 'alignEnd', value: "end", tooltip: "End" },
      { svgIcon: 'alignStretch', value: "stretch", tooltip: "Stretch" },
      { svgIcon: 'alignBaseline', value: "baseline", tooltip: "Baseline" },
    ]

  }
  public justifyProp = {
    label: "Justify",
    options: [
      { svgIcon: 'justifyStart', value: "start", tooltip: "Start" },
      { svgIcon: 'justifyCenter', value: "center", tooltip: "Center" },
      { svgIcon: 'justifyEnd', value: "end", tooltip: "End" },
      { svgIcon: 'justifySpaceBetween', value: "space-between", tooltip: "space-between" },
      { svgIcon: 'justifySpaceAround', value: "space-around", tooltip: "space-around" },
    ]

  }
  public wrapProp = {
    label: "Children",
    value: '',
    options: [
      { title: 'Don\'t Wrap', value: "nowrap" },
      { title: 'Wrap', value: "wrap" },
    ]

  }
  constructor() { }
  ngOnInit(): void {
    this.gapProp.get('gridColumnGap').valueChanges.subscribe(value => {
      this.setGapProperty(value, 'column');
    })
    this.gapProp.get('gridRowGap').valueChanges.subscribe(value => {
      this.setGapProperty(value, 'row');
    })
    if (this.properties) {
      this.values = this.properties.values;
      this.setValues(this.values);
    }
  }
  setValues(values: {}) {
    this.gapProp.setValue({
      gridRowGap: values['gridRowGap'] ? values['gridRowGap'] : '',
      gridColumnGap: values['gridColumnGap'] ? values['gridColumnGap'] : ''
    }, { emitEvent: false });
    if (values['gridRowGap'] && values['gridRowGap'] == values['gridColumnGap']) {
      this.isLocked = true;
    }
    this.alignItemsProp['value'] = values['alignItems'];
    this.justifyProp['value'] = values['justifyContent'];
    this.alignContentProp['value'] = values['alignContent'];
    if (values['flexWrap']) {
      this.flexWrap = values['flexWrap'];
      if (values['flexWrap'].includes('reverse')) {
        this.wrapProp['value'] = values['flexWrap'].replace('-reverse', '');
        this.wrapReverse = true;
      }
      else {
        this.wrapProp['value'] = values['flexWrap'];
        this.wrapReverse = false;

      }
    }
    if (values['flexDirection']) {
      if (values['flexDirection'].includes('reverse')) {
        this.directionProp['value'] = values['flexDirection'].replace('-reverse', '');
        this.directionReverse = true;
      }
      else {
        this.directionProp['value'] = values['flexDirection'];
        this.directionReverse = false;

      }
    }

  }
  changePropType(property) {
    if (property == 'flexDirection') {
      this.directionReverse = !(this.directionReverse);
      this.updateProp(property, this.directionReverse)
    }
    else if (property == 'flexWrap') {
      this.wrapReverse = !(this.wrapReverse)
      this.updateProp(property, this.wrapReverse)
    }

  }
  updateProp(prop, key) {
    let obj = {};
    obj[prop] ='';
    if (key) {
      obj[prop] = this.values[prop] + "-reverse";
      this.changeVal(obj);
    }
    else if (!key) {
      let val = this.values[prop].replace("-reverse", "");
      obj[prop] =val;
      this.changeVal(obj);
    }

  }
  changeVal(values, property?) {
    if (property) {
      this.values[property] = values;
      if (['flexWrap'].includes(property)) {
        this[property] = values;
      } else if (['flexDirection'].includes(property)) {
        this.values['flexDirection'] = values;
        this.updateProp('flexDirection', this.directionReverse);
      }
    }
    else {
      this.values = {
        ...values
      }
    }
    this.styleOutput.emit(this.values);
  }

  toggleGapLock() {
    this.isLocked = !(this.isLocked);
    if (this.isLocked) {
      let values = this.gapProp.value;
      let column = values['gridColumnGap'];
      let row = values['gridRowGap'];
      if (column) {
        this.previousRowGapValue = row;
        this.gapProp.patchValue({
          gridRowGap: column,
        })
      } else if (row) {
        this.gapProp.patchValue({
          gridcolumnGap: row,
        })
      }
    } else if (!this.isLocked) {
      this.gapProp.patchValue({
        gridRowGap: this.previousRowGapValue,
      })
    }
    let formValues = this.gapProp.value;
    this.changeVal(formValues);
  }
  setGapProperty(values, type) {
    let formValues = this.gapProp.value;
    if (type == "column" && this.isLocked) {
      this.gapProp.patchValue({
        gridRowGap: values
      }, { emitEvent: false })
      
    } else if (type == "row" && this.isLocked) {
      this.gapProp.patchValue({
        gridColumnGap: values
      }, { emitEvent: false })
    }
    if (type == 'column') {
      formValues['gridColumnGap'] = values; 
    } else {
      formValues['gridRowGap'] = values; 
    }
    this.changeVal(formValues);
  }
}
