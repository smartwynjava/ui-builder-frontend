import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { SelectionProps, ToggleProps } from 'src/app/angularMaterial/field.interface';
import { CssContentObj } from 'src/app/provider/cssContentObj';
import { LayoutStyleService } from 'src/app/provider/LayoutStyle.service';
import { ServiceService } from 'src/app/provider/service.service';
import { NumberUtilService } from 'src/app/provider/utils/number-util.service';
import { IColorStyleListItem } from '../typography-section/text-shadow-styles/IColorStyleListItem';
import { BackgroundStyles, BackgroundType, ImageBackground, LinearBackground, overlayBackground, RadicalBackground } from './models';

@Component({
  selector: 'app-background-section',
  templateUrl: './background-section.component.html',
  styleUrls: ['./background-section.component.scss']
})
export class BackgroundSectionComponent implements OnInit {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  public section;
  public styleOutput;
  public isExistingProp = false;
  public values: BackgroundStyles;
  public menuTopLeftPosition = { x: '0', y: '0' };
  public backgroundStyleListCtrl = new UntypedFormControl([]);
  public backgroundColor = new UntypedFormControl('black');
  public colorOverlay = new UntypedFormControl('#000000');
  public backgroundStyleArray: any[]=[];
  public bgType: string = 'image';
  public imageStyles;
  public linearStyles;
  public linearStylesCtrl= new UntypedFormControl({});
  public radicalStylesCtrl= new UntypedFormControl({});
  public radicalStyles;
  public overlayStyles;
  selectedStyleIndex;
  selectedStyles: (ImageBackground | LinearBackground | RadicalBackground | overlayBackground)[] = [];
  

  public backgroundClip: SelectionProps = {
    value: '',
    options: [
      { tooltip: `None won't clip the background, meaning any backgrounds added will extend all the way to element's boundary.`, value: 'border-box', displayValue: "none" },
      { tooltip: `Clip background to padding clips the background to the inside of the element's border, including any padding added to element.`, value: 'padding-box', displayValue: "Clip background to padding" },
      { tooltip: `Clip background to content clips the background to the edges of the content, excluding any padding added to the element.`, value: 'content-box', displayValue: "Clip background to content" },
      { tooltip: `Clip background to text will override the font color, filling text with background color, image, gradient, and overlay properties`, value: 'text', displayValue: "Clip background to text" },
    ]
  }
  backgroundTypeSelection: ToggleProps;
  constructor(
    public cssContent: CssContentObj,
    public service: ServiceService,
    public numberUtilService: NumberUtilService,
    private layoutStyleService: LayoutStyleService,
  ) { }

  ngOnInit(): void {
    this.setDefaultBackgroundType();
    this.backgroundStyleListCtrl.valueChanges.subscribe(value => {
      if (value) {
        this.setOrder(value);
      }
    })
    this.colorOverlay.valueChanges.subscribe(values => {
      this.overlayStyles.color = values;
    })
    this.linearStylesCtrl.valueChanges.subscribe(values => {
      if (values) {
        this.updateLinearStyles(values);
      }
    })
    this.radicalStylesCtrl.valueChanges.subscribe(values => {
      if (values) {
        this.updateRadicalStyles(values);
      }
    })
    this.backgroundColor.valueChanges.subscribe(value => {
      this.changeVal(value, 'backgroundColor');
    })
  }

  setDefaultBackgroundType(type?) {
    this.backgroundTypeSelection = {
      value: type ? type : 'image',
      options: [
        { icon: 'photo', value: 'image', tooltip: 'Image' },
        { icon: 'gradient', value: 'linear', tooltip: 'Linear gradient' },
        { icon: 'filter_b_and_w', value: 'radical', tooltip: 'Radial gradient' },
        { icon: 'layers', value: 'overlay', tooltip: 'Color overlay' },
      ]
    }
  }

  setOrder(values) {
    let arr = [];
    values.forEach(element => {
      this.selectedStyles.forEach(element2 => {
        if (element.id == element2.id) {
          arr.push(element2);
        }
      })
    });
    this.selectedStyles = arr;
    this.styleOutput.emit({ background: arr});
  }
  openMenuPanel(event, index?: number) {
    this.isExistingProp = false;
    if (index > -1) {
      this.selectedStyleIndex = event;
    }
    else {
      this.selectedStyleIndex = this.selectedStyles.length - 1;
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.setDefaultBackgroundType();
      this.createDefaultStyle();
      this.menuTrigger.openMenu();
    }
  }
  openExisitingProp(obj) {
    this.selectedStyleIndex = obj.index;
    if (obj.type == BackgroundType.Image) {
      this.imageStyles = this.selectedStyles[obj.index]
    }
    else if (obj.type == BackgroundType.LinearGradient) {
      this.linearStyles = this.selectedStyles[obj.index];
      this.linearStylesCtrl.setValue(this.selectedStyles[obj.index])
    }
    else if (obj.type == BackgroundType.RadicalGradient) {
      this.radicalStyles = this.selectedStyles[obj.index]
      this.radicalStylesCtrl.setValue(this.selectedStyles[obj.index])
    }
    else if (obj.type == BackgroundType.Overlay) {
      this.colorOverlay.setValue(this.selectedStyles[obj.index]['color']);
      this.overlayStyles = this.selectedStyles[obj.index];
    }
    this.isExistingProp = true;
    this.menuTopLeftPosition={x:obj.x,y:obj.y}
    this.setDefaultBackgroundType(obj.type)
    this.bgType = obj.type;
    this.menuTrigger.openMenu();
  }
  closeMenu() {
    if (this.bgType == BackgroundType.Image) {
      if (this.imageStyles['backgroundImage'])
        this.setBgStyles(this.imageStyles);
    }
    else if (this.bgType == BackgroundType.LinearGradient) {
      this.setBgStyles(this.linearStyles);
    }
    else if (this.bgType == BackgroundType.RadicalGradient) {
      this.setBgStyles(this.radicalStyles);
    }
    else if (this.bgType == BackgroundType.Overlay) {
      this.setBgStyles(this.overlayStyles);
    }
    this.imageStyles = {};
    this.linearStyles = {};
    this.radicalStyles = {};
    this.overlayStyles = {};
    this.bgType = BackgroundType.Image;
    this.colorOverlay.setValue('#000000',{emitEvent:false});
    this.isExistingProp = false;

  }
  deleteOrHideProp(data) {
    if (data.hide) {
      this.selectedStyles[data.index]['hidden'] = data.value;
    }
    else if (data.delete) {
      this.selectedStyles.splice(data.index, 1);
    }
    this.styleOutput.emit({ background: this.selectedStyles });
  }

  changeVal(values, property?) {
    if (property == 'backgroundClip') {
      this.values['fillColor'] = values == 'text' ? 'transparent' : '';
    }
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

  setField(section) {
    if (section.name == "Backgrounds") {
      this.section = section;
      this.values = section?.values;
      this.setValues(this.values);

    }
  }
  setValues(props) {
    this.backgroundColor.setValue(props['backgroundColor'] ? props['backgroundColor'] : '');
    this.backgroundClip.value = props['backgroundClip'] ? props['backgroundClip'] : '';
    this.setBackgroundValues();
  }
  setBgType(type) {
    this.bgType = type;
  }
  
  updateImageStyles(values: ImageBackground) {
    this.imageStyles = {
      ...this.imageStyles,
      ...values
    }
  }
  updateLinearStyles(values: LinearBackground) {
    this.linearStyles = {
      ...this.linearStyles,
      ...values
    }
  }
  updateRadicalStyles(values: RadicalBackground) {
    this.radicalStyles = {
      ...this.radicalStyles,
      ...values
    }
  }
  setBgStyles(styles) {
    if (this.isExistingProp) {
      this.selectedStyles.splice(this.selectedStyleIndex, 1, styles);
      let newDisplayStyleList = []
      this.selectedStyles.forEach(style => {
        newDisplayStyleList.push(this.getDisplayStyleListItem(style));
      })
      this.backgroundStyleListCtrl.setValue(newDisplayStyleList,{emitEvent:false});
    }
    else {
      this.selectedStyles.unshift(styles);
      const newDisplayStyleListItem = this.getDisplayStyleListItem(styles);
      const newDisplayStyleList = [newDisplayStyleListItem,...this.backgroundStyleListCtrl.value];
      this.backgroundStyleListCtrl.setValue(newDisplayStyleList,{emitEvent:false});
    }
    this.styleOutput.emit({
      background: this.selectedStyles
    });
  }
  setLinearStyles() {
    this.selectedStyles.push(this.linearStyles);
    const newDisplayStyleListItem = this.getDisplayStyleListItem(this.linearStyles);
    const newDisplayStyleList = [...this.backgroundStyleListCtrl.value, newDisplayStyleListItem];
    this.backgroundStyleListCtrl.setValue(newDisplayStyleList);
    this.styleOutput.emit({
      background: this.selectedStyles
    });
  }
  setRadicalStyles() {
    this.selectedStyles.push(this.radicalStyles);
    const newDisplayStyleListItem = this.getDisplayStyleListItem(this.radicalStyles);
    const newDisplayStyleList = [...this.backgroundStyleListCtrl.value, newDisplayStyleListItem];
    this.backgroundStyleListCtrl.setValue(newDisplayStyleList);
    this.styleOutput.emit({
      background: this.selectedStyles
    });
  }
  setOverlayStyles() {
    if (this.isExistingProp) {
      this.selectedStyles.splice(this.selectedStyleIndex, 1, this.overlayStyles);
      
    } else {
      this.selectedStyles.push(this.overlayStyles);
      
    }
    let overlayColor = this.colorOverlay.value;
    const newDisplayStyleListItem = this.getDisplayListItemOverlay(this.overlayStyles);
    const newDisplayStyleList = [...this.backgroundStyleListCtrl.value, newDisplayStyleListItem];
    this.backgroundStyleListCtrl.setValue(newDisplayStyleList);
    this.styleOutput.emit({
      background: this.selectedStyles
    });
  }
  getDisplayListItemOverlay(field) {
    {
      return {
        id: field.id,
        type:field.type,
        label: field.color,
        color: field.color,
        hidden: field.hidden
      }
    }

  }

  getDisplayStyleListItem(values): IColorStyleListItem {
    const label = this.getLabel(values);
    let obj = {
      type:values.type,
      id: values.id,
      hidden: values.hidden,
      label: label,
      bgStyle: this.getBgStyleForDragList(values),
      image: `${values.backgroundImage}`
    }
    if (values.type == BackgroundType.Overlay) {
      delete obj['bgStyle'];
      obj['color'] = values.color
    }
    return obj;
  }
  getColorStr(arr: any[]) {
    let newArr = [];
    if (arr != undefined) {
      arr.forEach(element => {
        newArr.push(element.color)
      });
      return newArr.join(' ,');
    }
    else return '';
  }
  getLabel(value) {
    if (value.type == BackgroundType.Image) {
      let val = value.backgroundImage;
      if (val) {
        val = val.split('/').pop();
      }
      return val ? val : 'Untitled'
    }
    else if (value.type == BackgroundType.LinearGradient) {
      return 'Linear gradient'
    }
    else if (value.type == BackgroundType.RadicalGradient) {
      return 'Radial gradient'
    }
    else if (value.type == BackgroundType.Overlay) {
      return value.color
    }
  }
  createDefaultStyle() {
    const newImageStyle = new ImageBackground('/assets/images/background-image.jpg', 'auto auto', '0% 0%', 'repeat', 'scroll', BackgroundType.Image);
    const newLinearStyle = new LinearBackground('180deg', false, [{ color: 'black', id: this.numberUtilService.getRandomNumber() }, { color: 'white', id: this.numberUtilService.getRandomNumber() }], BackgroundType.LinearGradient);
    const newRadicalStyle = new RadicalBackground('50% 50%', 'farthest-corner', [{ color: 'black', id: this.numberUtilService.getRandomNumber() }, { color: 'white', id: this.numberUtilService.getRandomNumber() }], false, BackgroundType.RadicalGradient);
    const newOverlayStyle = new overlayBackground('black', BackgroundType.Overlay);
    this.imageStyles = newImageStyle;
    this.linearStyles = newLinearStyle;
    this.radicalStyles = newRadicalStyle;
    this.overlayStyles = newOverlayStyle;
    this.linearStylesCtrl.setValue(this.linearStyles,{emitEvent:false});
    this.radicalStylesCtrl.setValue(this.radicalStyles, { emitEvent: false });
  }
  getBgStyleForDragList(value) {
    if (['linear','radical'].includes(value.type)) {
      let arr = [value];
      let val = this.layoutStyleService.getBackgroundStyleObj(arr);
      return val['background-image'];
      
    }
    else return '';
  }
  setBackgroundValues() {
    if (this.values?.background) {
      this.selectedStyles = this.values?.background;
      const backgroundStyleList = [];
      this.selectedStyles.forEach(style => {
        backgroundStyleList.push(this.getDisplayStyleListItem(style));
      })
      this.backgroundStyleListCtrl.setValue(backgroundStyleList);  
    }
  }
}
