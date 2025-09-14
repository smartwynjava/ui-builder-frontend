import { Component, OnInit } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { startWith } from 'rxjs/operators';
import { SelectionProps, ToggleProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-position-section',
  templateUrl: './position-section.component.html',
  styleUrls: ['./position-section.component.scss']
})
export class PositionSectionComponent implements OnInit {
  public section;
  public styleOutput;
  public values = {};
  public showProps = false;
  public selectedPosition = '';
  public zIndex = new UntypedFormControl('');
  public iconList: { icon: string, tooltip: string, value: string }[] = [
    { icon: 'home', tooltip: 'Top Left', value: 'topLeft' },
    { icon: 'home', tooltip: 'Top Right', value: 'topRight' },
    { icon: 'home', tooltip: 'Bottom Left', value: 'bottomLeft' },
    { icon: 'home', tooltip: 'Bottom Right', value: 'bottomRight' },
    { icon: 'home', tooltip: 'Left', value: 'left' },
    { icon: 'home', tooltip: 'Right', value: 'right' },
    { icon: 'home', tooltip: 'Top', value: 'top' },
    { icon: 'home', tooltip: 'Bottom', value: 'bottom' },
    { icon: 'home', tooltip: 'Full', value: 'full' },
  ]
  public positionStyleValues = {
    topLeft: { top: '0%', bottom: 'auto', left: '0%', right: 'auto' },
    topRight: { top: '0%', bottom: 'auto', left: 'auto', right: '0%' },
    bottomLeft: { top: 'auto', bottom: '0%', left: '0%', right: 'auto' },
    bottomRight: { top: 'auto', bottom: '0%', left: 'auto', right: '0%' },
    left: { top: '0%', bottom: '0%', left: '0%', right: 'auto' },
    right: { top: '0%', bottom: '0%', left: 'auto', right: '0%' },
    bottom: { top: 'auto', bottom: '0%', left: '0%', right: '0%' },
    top: { top: '0%', bottom: 'auto', left: '0%', right: '0%' },
    full: { top: '0%', bottom: '0%', left: '0%', right: '0%' }
  }
  public positionStyles = new UntypedFormControl({
    top: '',
    right: '',
    left: '',
    bottom: '',
  });
  public positionProp: SelectionProps = {
    value: '',
    options: [
      { value: '', tooltip: '', svgIcon: "" },
      { value: 'static', tooltip: 'Static is the default position and displays an element based on styles in the Layout section.', svgIcon: 'close' },
      { value: 'relative', tooltip: 'Relative is similar to Static (defaults to Layout section styles), but offers more positioning options.', svgIcon: 'positionRelative' },
      { value: 'absolute', tooltip: 'Absolute positions an element relative to its closest positioned parent, or defaults to the boday element.', svgIcon: 'positionAbsolute' },
      { value: 'fixed', tooltip: 'Fixed positions an element relative to the browser window, so it stays in place as the page is scrolled.', svgIcon: 'positionFixed' },
      { value: 'sticky', tooltip: 'Sticky fixes an element to the canvas only after a user scrolls past a specific location on page.', svgIcon: 'positionFixed' },
    ]
  }
  public floatProp: ToggleProps = {
    value: '',
    options: [
      { value: 'none', tooltip: 'Don\'t float.', svgIcon: 'close' },
      { value: 'left', tooltip: 'Left tells an element to position itself to the left of surrounding elements, if possible. Absolutely positioned elements will ignore this.', svgIcon: 'positionLeft' },
      { value: 'right', tooltip: 'Right tells an element to position itself to the right of surrounding elements, if possible. Absolutely positioned elements will ignore this.', svgIcon: 'positionRight' },
    ]
  }
  public clearProp: ToggleProps = {
    value: '',
    options: [
      { value: 'none', tooltip: 'None', svgIcon: 'close' },
      { value: 'left', tooltip: 'Left', svgIcon: 'clearLeft' },
      { value: 'right', tooltip: 'Right', svgIcon: 'clearRight' },
      { value: 'both', tooltip: 'Both', svgIcon: 'clearBoth' },
    ]
  }

  ngOnInit(): void {
    this.zIndex.valueChanges.subscribe((value) => {
      if (value) {
        this.changeVal(value, 'zIndex');
      }
    })
    this.positionStyles.valueChanges.subscribe((value) => {
      this.setPositionSelection(value);
      this.changeVal(value);
    })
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

  setValues(props) {
    this.positionProp.value = props['position'] ? props['position'] : '';
    this.floatProp.value = props['float'] ? props['float'] : '';
    this.clearProp.value = props['clear'] ? props['clear'] : '';
    let zIndex = props["zIndex"] ? props["zIndex"] : '';
    if (zIndex) {
      this.zIndex.setValue(zIndex);
    }
  }

  setField(section) {
    if (section.name == "Position") {
      this.section = section;
      this.values = section?.values;
      this.setValues(this.values);
      let positionValues = this.section.properties['position'].values;
      this.setPositionStyle(positionValues);

    }
  }

  setPositionStyle(values) {
    if (values) {
      let positionStyles = {
        top: '',
        right: '',
        left: '',
        bottom: '',
      };
      positionStyles['top'] = values['top'] ? values['top'] : '';
      positionStyles['bottom'] = values['bottom'] ? values['bottom'] : '';
      positionStyles['left'] = values['left'] ? values['left'] : '';
      positionStyles['right'] = values['right'] ? values['right'] : '';
      this.setPositionSelection(positionStyles);
      this.positionStyles.setValue(positionStyles);
    }
  }

  showOrHideProps() {
    this.showProps = !(this.showProps);
  }

  setPositionSelection(obj) {
    let keys = Object.keys(this.positionStyleValues);
    let foundKey;
    keys.forEach(key => {
      if (this.isEqual(this.positionStyleValues[key], obj)) {
        foundKey = key;
      }
    })
    this.selectedPosition = foundKey ? foundKey : 'none';

  }

  isEqual(obj1, obj2) {
    if (obj1.top == obj2.top && obj1.bottom == obj2.bottom && obj1.right == obj2.right && obj1.left == obj2.left) {
      return true;
    }
    else {
      return false;
    }
  }

  setPositionStyles(value: string) {
    switch (value) {
      case 'topLeft':
        this.setPositionStyle({ top: '0%', bottom: 'auto', left: '0%', right: 'auto' });
        break;
      case 'topRight':
        this.setPositionStyle({ top: '0%', bottom: 'auto', left: 'auto', right: '0%' });
        break;
      case 'bottomLeft':
        this.setPositionStyle({ top: 'auto', bottom: '0%', left: '0%', right: 'auto' });
        break;
      case 'bottomRight':
        this.setPositionStyle({ top: 'auto', bottom: '0%', left: 'auto', right: '0%' });
        break;
      case 'left':
        this.setPositionStyle({ top: '0%', bottom: '0%', left: '0%', right: 'auto' });
        break;
      case 'right':
        this.setPositionStyle({ top: '0%', bottom: '0%', left: 'auto', right: '0%' });
        break;
      case 'bottom':
        this.setPositionStyle({ top: 'auto', bottom: '0%', left: '0%', right: '0%' });
        break;
      case 'top':
        this.setPositionStyle({ top: '0%', bottom: 'auto', left: '0%', right: '0%' });
        break;
      case 'full':
        this.setPositionStyle({ top: '0%', bottom: '0%', left: '0%', right: '0%' });
        break;
      default:
        this.setPositionStyle({ top: '0%', bottom: '0%', left: '0%', right: '0%' });
        break;


    }
  }
}
