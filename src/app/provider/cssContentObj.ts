import { Injectable } from "@angular/core";
import { TagListItem } from "../angularMaterial/field.interface";
import { StyleService } from "./data/styles.service";
import { ComponentMapperService } from "./component-mapper";
import { LayoutStyleService } from "./LayoutStyle.service";
import { ImageWidget } from "./data/image/image";

@Injectable({
  providedIn: 'root'
})
export class CssContentObj {
  public tagMap = {};
  constructor(
    public styleService: StyleService,
    public imageWidget: ImageWidget,
    private componentMapperService: ComponentMapperService,
    private layoutStyleService: LayoutStyleService,
  ) {
    this.tagMap = this.componentMapperService.componentMapper;
  }
  public headingWidgetsList = ["h1","h2","h3","h4","h5","h6","span","p"]
  public containerWidgetsList = ["flexLayout", "tabGroup", "tab"];
  headingPxSuffix = ['height', 'width', 'fontSize', 'marginLeft','color',
  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'];

  generalCssProps =  ['height', 'width', 'fontSize', 'marginLeft', 'borderWidth',
  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
    'paddingRight', 'paddingBottom', 'minHeight', 'maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'];

  cssPropertiesArray = {
    button    : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius'],
    buttonToggle     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
    'paddingRight', 'paddingBottom', 'textAlign'],
    toolbar     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
      'paddingRight', 'paddingBottom', 'textAlign'],
      toolbarRow     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
      'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
      'paddingRight', 'paddingBottom', 'textAlign'],
    input     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    snackbar: ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                'paddingRight', 'paddingBottom', 'textAlign'],
    dialog     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    tree     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    bottomWidget : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    spinner: ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
              'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
              'paddingRight', 'paddingBottom', 'textAlign'],
    icon: ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
              'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
              'paddingRight', 'paddingBottom', 'textAlign'],
    autoComplete: ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    checkbox  : ['fontSize', 'fontColor', 'color'],
    select    : ['width', 'color', 'fontSize'],
    radioButton: ['width', 'color', 'fontSize','fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    toggle    : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign', 'lineHeight', 'height'],
    textArea  : ['fontSize', 'fontColor', 'color', 'width'],
    matTable  : ['headerRowColor', 'rowColor', 'headerFontColor', 'rowFontColor', 'paginationRowBgColor', 'headerFontSize', 'rowFontSize'],
    datePicker: [],
    grid      : [],
    span      : [],
    list      : [ 'height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    expensionPanel: [],
    tab       : [],
    stapper   : [],
    slider    : [],
    progressBar: [],
    h1     : this.headingPxSuffix,
    h2     : this.headingPxSuffix,
    h3     : this.headingPxSuffix,
    h4     : this.headingPxSuffix,
    h5     : this.headingPxSuffix,
    h6     : this.headingPxSuffix,
    p     : this.headingPxSuffix,
  };
  addPxSuffix = {
    button    : ['height', 'width', 'fontSize', ],
    buttonToggle    : ['height', 'width', 'fontSize', , 'marginLeft',
    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
    'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    toolbar    : ['height', 'width', 'fontSize', , 'marginLeft',
    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
    'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    input     : ['height', 'width', 'fontSize', , 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    snackbar     : ['height', 'width', 'fontSize', , 'marginLeft',
                    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                    'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    tree      : ['height', 'width', 'fontSize', , 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    autoComplete: ['height', 'width', 'fontSize', , 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'],
    spinner:    ['height', 'width', 'fontSize', 'fontColor', , 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    icon      : ['height','width','minHeight','maxHeight', 'minWidth','maxWidth','fontSize', 'marginLeft',
    'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
    'paddingRight', 'paddingBottom', 'padding', 'margin'],
    radioButton: ['fontSize', 'marginLeft','height','width','minHeight','maxHeight', 'minWidth','maxWidth',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'padding', 'margin'],
    chiplist: this.generalCssProps,
    img: this.generalCssProps,
    accordion: this.generalCssProps,
    matExpansionPanel: this.generalCssProps,
    stepper: this.generalCssProps,
    step: this.generalCssProps,
    flexLayout: this.generalCssProps,
    form: this.generalCssProps,
    page: this.generalCssProps,
    checkbox  : this.generalCssProps,
    select    : ['fontSize', 'width'],
    toggle    : ['fontSize', 'lineHeight', 'height','height', 'width', 'fontSize', 'fontColor', , 'color', 'marginLeft',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom', 'textAlign'],
    textArea  :  ['height', 'width', 'fontSize', , 'marginLeft','borderWidth',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'],
    matTable  : ['headerFontSize', 'rowFontSize'].concat([...this.generalCssProps] as []),
    divider  :  ['height', 'width', 'marginLeft','borderWidth',
                  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'],
    datePicker: this.generalCssProps,
    grid      : [],
    list    : [ 'height', 'width', 'fontSize', , 'marginLeft',
                'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
                'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin','borderWidth'],
    expensionPanel: [],
    tab       : [],
    stapper   : [],
    slider    : [],
    progressBar: [],
    card      : this.generalCssProps,
    sideNav      : this.generalCssProps,
    ngContainer: [],
    h1     : this.headingPxSuffix,
    h2     : this.headingPxSuffix,
    h3     : this.headingPxSuffix,
    h4     : this.headingPxSuffix,
    h5     : this.headingPxSuffix,
    h6     : this.headingPxSuffix,
    span     : this.headingPxSuffix,
    p     : this.headingPxSuffix,
  }
  finalCssString: any = '';

  getCssContent (data) {
    var mainCss = '';
    if (['grid', 'gridTile', 'cardContent', 'cardGroup', 'cardAction', 'cardFooter', 'cardHeader', 'panelHeader', "panelTitle", "panelDescription", 'panelContent', 'panelActions', 'sideNavLeft', 'sideNavRight', 'sideNavContainer', 'matDialogContent','matDialogActions','matDialogTitle'].includes(data.type)) {
      var gridCss = '';
      data.value.forEach(element => {
        gridCss = this.getCssContent(element);
      });

      return this.finalCssString + gridCss;
    } else {
      var maincssObj = {};
      if (data.type) {
        let tags = []
        if (this.headingWidgetsList.includes(data.type) || this.containerWidgetsList.includes(data.type)) {
          tags = Object.values(this.tagMap[data.type]?.getTags(data.type));
        }
        else if (data.type.includes('tabLabel')) {
          tags = [];
        }
        else if (data.type.includes('tabContent')) {
          tags = [];
        }
        else if (this.tagMap[data.type]){
          tags = Object.values(this.tagMap[data.type]?.getTags());
        }
        tags.forEach((tag: TagListItem) => {
          maincssObj[tag.cssClassName + data.id] = this.layoutStyleService.getLayoutStylesCss(data, tag.tagName);
          if (data.type == "spinner" && data['strokeColor']) {
            maincssObj[`.CustomStrokeColorClass-${data.id}.mat-progress-spinner circle, .CustomStrokeColorClass-${data.id}.mat-spinner circle`] = {stroke: `${data.strokeColor} !important`}
          }

        })
        var maincssObjKeys = Object.keys(maincssObj)
        for (let j = 0; j < maincssObjKeys.length; j++) {
          var elementKey = Object.keys(maincssObj[maincssObjKeys[j]]);
          if (!elementKey.length) {
            delete maincssObj[maincssObjKeys[j]];
          }
          if (maincssObjKeys[j] === "undefined") {
            delete maincssObj[maincssObjKeys[j]];
          }
        }
        var splitCssString = this.getCssStringFromObject(maincssObj);
      }
      if (splitCssString) {
        mainCss += splitCssString;
      }
      if (mainCss.indexOf("{}") >= 0 || mainCss.indexOf("{ }") >= 0) {
        mainCss = this.removeNullCssClasses(mainCss);
        let enterStr = mainCss.replace(/{/g, '{\n\t').replace(/}/g, '\t\n}\n').replace(/;/g, ';\n\t');
        this.finalCssString = this.finalCssString + '\n' + enterStr;

      }
      else {
        let enterStr = mainCss.replace(/{/g, '{\n\t').replace(/}/g, '\t\n}\n').replace(/;/g, ';\n\t');

        this.finalCssString = this.finalCssString + '\n' + enterStr;
      }
      if (this.finalCssString === 'undefined{}') {
        return '';
      }

      if (["card", "matExpansionPanel", "accordion","toolbar","toolbarRow", "stepper", "step", "flexLayout", "form", "sideNav", 'tabGroup', 'tab', 'tabLabel', 'tabContent','matList','div', 'dialog','bottomSheet', 'snackbar'].includes(data.type)) {
        let csss = '';
        data.value.forEach(element => {
          csss += this.getCssContent(element);
        });
        return this.finalCssString + csss;
      }
      else {
        return this.finalCssString;
      }
    }
  }

  getCssStringFromObject(obj) {
    let str = '';
    let classNames = Object.keys(obj);
    classNames.forEach((className: string) => {
      let cssClass = obj[className];
      let propNames = Object.keys(cssClass);
      str += className + '{\n';
      propNames.forEach(propName => {
        str += `${propName} : ${cssClass[propName].trim()};\n`
      })
      str += '}\n';
    })
    return str;
  }

  getFlexProperty(field, tagName) {
    let propStr = '';
    if (field['flex' + tagName] == 'custom') {
      propStr = `${field['flexGrow' + tagName]} ${field['flexShrink' + tagName]} ${field['flexBasis' + tagName]}`
    }
    else return field['flex' + tagName];
  }

  getCordinates(distance, angle) {
    let distanceVal: any = this.removeUnit(distance);
    let angleUnit = this.getUnit(angle);
    let angleValue: any = this.removeUnit(angle);
    if (angleUnit == 'deg') {
      let val = angleValue * (Math.PI / 180);
      angleValue = val;
    }
    var x = distanceVal * Math.sin(angleValue);
    var y = distanceVal * Math.cos(angleValue);
    return { x: Math.floor(x * 100) / 100, y: Math.floor(y * 100) / 100 }
  }

  removeUnit(value) {
    if (typeof value == 'string') {
      let expression = /\d+/g;
      let res = value.match(expression);
      if (!(res)) {
        return '';
      }
      let result = parseInt(res[0]);
      return (result);
    }
    else {
      return '';
    }
  }

  getUnit(value) {
    if (value) {
      if (value) {
        let expression = /\d+/g;
        let unit = value.replace(expression, '');
        if (unit) {
          if (unit) {
            return (unit);
          }
          else {
            return "px";
          }
        }
        else {
          return 'px'
        }
      }

      else {
        return "px";
      }
    }
    else {
      return 'px'
    }
  }

  removeNullCssClasses(mainCss: string): string {
    let splitted= mainCss.split('}.');
    if(mainCss==='undefined{}'){
      return '';
    }
    for(let i = 0;i<splitted.length-1;i++){
      splitted[i]=splitted[i]+'}';
    }
    for(let i = 1;i<splitted.length;i++){
      splitted[i]='.'+splitted[i];
    }
    let str:any[]=[],count=0;
    for(let i = 0;i<splitted.length;i++){
      if(splitted[i].indexOf('undefined')>=0){
        if(splitted[i].indexOf(';}')>0){
          splitted[i]=splitted[i].slice(0,splitted[i].indexOf(';}')+2);
        }
        else{
          splitted[i]=splitted[i].slice(0,splitted[i].indexOf('}')+2);
        }
      }
      if(splitted[i].indexOf('{}')>=0){
        splitted[i]='';
      }
      else{
        count++;
        str.push(splitted[i])
      }
    }
    // if(count==1){
    //   return '.'+str.join('.');
    // }
    // else
    // return str.join('.');
    return str.join('');
  }

  getCssKey(val) {
    var cssKeyObj = {
      color          : 'background',
      fontColor      : 'color',
      fontWeight     : 'font-weight',
      fontSize       : 'font-size',
      height         : 'height',
      width          : 'width',
      borderRadius   : 'border-radius',
      lineHeight     : 'line-height',
      headerRowColor : 'background',
      rowColor       : 'background',
      headerFontColor: 'color',
      rowFontColor   : 'color',
      paginationRowBgColor: 'background',
      headerFontSize : 'font-size',
      rowFontSize    : 'font-size',
      marginLeft     : 'margin-left',
      marginTop      : 'margin-top',
      marginRight    : 'margin-right',
      marginBottom   : 'margin-bottom',
      paddingLeft    : 'padding-left',
      paddingTop     : 'padding-top',
      paddingRight   : 'padding-right',
      paddingBottom  : 'padding-bottom',
      fontStyle      : 'font-style',
      textAlign      : 'text-align',
      maxWidth       : 'max-width',
      minWidth       : 'min-width',
      minHeight      : 'min-height',
      maxHeight      : 'max-height',
      background     : 'background',
      backgroundcolor: 'background-color',
      backgroundsize : 'background-size',
      backgroundimage: 'background-image',
      backgroundattachment:'background-attachment',
      backgroundrepeat: 'background-repeat',
      backgroundposition: 'background-position',
      display:'display',
      cursor:'cursor',
      margin:'margin',
      padding:'padding',
      fontFamily:'font-family',
      border: 'border',
      borderColor:'border-color',
      borderWidth:'border-width',
      borderStyle:'border-style',
      overflow:'overflow'
    }
    return cssKeyObj[val];
  }
  //margin,padding,
//marginHeader,margin,marginsubtitle,margintitle,display
  getCssValue(data, val, key) {
    if (val) {
      if (this.generalCssProps.filter(prop=>key.includes(prop)).length>0) {
        return val;
      } else {
        return val;
      }
    } else {
      return val;
    }
  }

}
