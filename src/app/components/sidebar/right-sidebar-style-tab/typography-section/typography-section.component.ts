import { Component, OnInit, ViewChild} from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { SelectionProps, ToggleProps } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { FontMeta, ThemeService } from 'src/app/provider/theme.service';

@Component({
  selector: 'app-typography-section',
  templateUrl: './typography-section.component.html',
  styleUrls: ['./typography-section.component.scss']
})
export class TypographySectionComponent implements OnInit {
  @ViewChild(MatMenuTrigger) menuTrigger: MatMenuTrigger;
  public section;
  public styleOutput;
  public values = {};
  public textColumnProps = {};
  public googleFonts: FontMeta[] = [];
  public showProps: boolean = false;


  public fontFamily: SelectionProps = {
    label: 'fontFamily',
    value: '',
    options: []
  }
  public fontWeight: SelectionProps;
  public fontWeightValue = {
    '100': '100 - Thin',
    '200': '200 - Extra Light',
    '300': '300 - Light',
    '400': '400 - Normal',
    '500': '500 - Medium',
    '600': '600 - Semi Bold',
    '700': '700 - Bold',
    '800': '800 - Extra Bold',
    '900': '900 - Black',
  }

  public whiteSpace: SelectionProps = {
    label: 'whiteSpace',
    value: '',
    options: ['normal','no wrap','pre','pre wrap','pre line','break spaces']
  }
  public textAlign: ToggleProps = {
    label: "textAlign",
    value: '',
    options: [
      { icon: 'format_align_left', value: "left", tooltip: "Left" },
      { icon: 'format_align_right', value: "right", tooltip: "Right" },
      { icon: 'format_align_center', value: "center", tooltip: "Center" },
      { icon: 'format_align_justify', value: "justify", tooltip: "Justify" },
    ]

  }
  public fontStyle: ToggleProps = {
    label: "style",
    value: '',
    options: [
      { icon: 'format_align_left', value: "normal", tooltip: "Regular" },
      { icon: 'format_italic', value: "italic", tooltip: "Italic -note that if your typpefaces doesn't acually have italics, the browser will fake them. often in a rather gross way" },
    ]

  }
  public decoration: ToggleProps = {
    label: "textDecoration",
    value: '',
    options: [
      { svgIcon: 'close', value: "none", tooltip: "None" },
      { svgIcon: 'strikeThrough', value: "line-through", tooltip: "Strikethrough" },
      { svgIcon: 'underline', value: "underline", tooltip: "Underline" },
      { svgIcon: 'overline', value: "overline", tooltip: "Overline" },
    ]

  }
  public textTransform: ToggleProps = {
    label: "textTransform",
    value: '',
    options: [
      { svgIcon: 'close', value: "none", tooltip: "None" },
      { svgIcon: 'allCaps', value: "uppercase", tooltip: "ALL CAPS" },
      { svgIcon: 'capWord', value: "capitalize", tooltip: "Capitalize Every Word" },
      { svgIcon: 'lowercase', value: "lowercase", tooltip: "lowercase" },
    ]

  }
  public direction: ToggleProps = {
    label: "direction",
    value: '',
    options: [
      { icon: 'format_textdirection_l_to_r', value: "ltr", tooltip: "Left to right" },
      { icon: 'format_textdirection_r_to_l', value: "rtl", tooltip: "Right to left" },

    ]

  }
  public typoFormGroup = new UntypedFormGroup({
    fontSize: new UntypedFormControl(),
    lineHeight: new UntypedFormControl(),
    fontColor: new UntypedFormControl(),
    letterSpacing: new UntypedFormControl(),
    textIndent: new UntypedFormControl(),
    columnCount: new UntypedFormControl(),
  })
  public isMenuOpenedColumn = false;
  public isMenuOpenedShadow = false;
  public textShadow: [];
  public menuTopLeftPosition = { x: '0', y: '0' };


  constructor(
    private themeService: ThemeService,
    private service: ServiceService,
  ) { 
    this.themeService.getAllFonts().subscribe(font => {
      if (font.items.length > 0) {
        this.googleFonts = font.items;
        this.setFontOptions();
      }
    });
  }

  ngOnInit(): void {
    this.typoFormGroup.valueChanges.subscribe(values => {
      this.changeVal(values);
    })

  }
  changeVal(values, property?) {
    if (property == 'fontFamily') {
      this.setFontWeight(values)
    }
    else if (property == 'fontWeight') {
      let sptOption = values.split(' ');
      values = sptOption[0];
    }
    else if (property == 'whiteSpace') {
      values = values.replace(' ','-');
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

  async setFontWeight(value, fontWeight?) {
    let prop = {
      label: 'fontWeight',
      value: fontWeight ? this.fontWeightValue[fontWeight] : '',
      options: [
        { value: '100 - Thin', disabled: true },
        { value: '200 - Extra Light', disabled: true },
        { value: '300 - Light', disabled: true },
        { value: '400 - Normal', disabled: true },
        { value: '500 - Medium', disabled: true },
        { value: '600 - Semi Bold', disabled: true },
        { value: '700 - Bold', disabled: true },
        { value: '800 - Extra Bold', disabled: true },
        { value: '900 - Black', disabled: true },
      ]
    }
   await this.themeService.getAllFonts().subscribe(font => {
     if (font.items.length > 0) {
       this.googleFonts = font.items;
     }
    let variants = [];
    this.googleFonts?.forEach(font => {
      if (font.family == value) {
        variants = font.variants;
      }
    });
    if (variants.length > 0) {
      variants.forEach(weight => {
        let val = (weight == 'regular' || weight == 'italic') ? '400' : weight;
        if (weight.includes('italic')) {
          val = val.replace('italic');
        }
        prop.options.forEach(opt => {
          let sptOption = opt.value.split(' ');
          let value = sptOption[0];
          if (val == value) {
            opt.disabled = false;
          }
        })
      });
    }
    this.fontWeight = prop;
  });
  }

  setValues(props) {
    this.fontFamily.value = props['fontFamily'] ? props['fontFamily'] : '';
    if (props['fontFamily']) {
      this.setFontWeight(props['fontFamily'], props['fontWeight']);
    }
    this.whiteSpace.value = props['whiteSpace'] ? props['whiteSpace'].replace('-', ' ') : '';
    this.textAlign.value = props['textAlign'] ? props['textAlign'] : '';
    this.fontStyle.value = props['fontStyle'] ? props['fontStyle'] : '';
    this.decoration.value = props['textDecoration'] ? props['textDecoration'] : '';
    this.textTransform.value = props['textTransform'] ? props['textTransform'] : '';
    this.direction.value = props['direction'] ? props['direction'] : '';
    this.textShadow = props['textShadow'] ? props['textShadow'] : [];
    this.textColumnProps = {
      ...this.section.properties.columnCount.values
    }
    this.typoFormGroup.setValue({
      fontSize: props['fontSize'] ? props['fontSize'] : '',
      lineHeight: props['lineHeight'] ? props['lineHeight'] : '',
      fontColor: props['fontColor'] ? props['fontColor'] : '',
      letterSpacing: props['letterSpacing'] ? props['letterSpacing'] : '',
      textIndent: props['textIndent'] ? props['textIndent'] : '',
      columnCount: props['columnCount'] ? props['columnCount'] : '',
    })
  }

  setFontOptions() {
    let options = [];
    this.googleFonts.forEach(font => {
      options.push(font.family);
    })
    this.fontFamily.options = options;
  }

  setField(section) {
    if (section.name == "Typography") {
      this.section = section;
      this.values = section?.values;
      this.setValues(this.values);
    }
  }

  showOrHideProps() {
    this.showProps = !(this.showProps);
  }

  closeMenu() {
    this.isMenuOpenedColumn = false;
  }
  openMenuPanel(event, prop) {
    this.menuTopLeftPosition.x = event.clientX + 'px';
    this.menuTopLeftPosition.y = event.clientY + 'px';
    this.menuTrigger.openMenu();
  }
  setTextColumnProps() {
    let textColumnProps = {
      columnGap: this.textColumnProps['columnGap'] ? this.textColumnProps['columnGap'] : '',
      columnRuleStyle: this.textColumnProps['columnRuleStyle'] ? this.textColumnProps['columnRuleStyle'] : '',
      columnRuleWidth: this.textColumnProps['columnRuleWidth'] ? this.textColumnProps['columnRuleWidth'] : '',
      columnRuleColor: this.textColumnProps['columnRuleColor'] ? this.textColumnProps['columnRuleColor'] : '',
      columnSpan: this.textColumnProps['columnSpan'] ? this.textColumnProps['columnSpan'] : '',
    }
    this.textColumnProps = textColumnProps;
  }
}
