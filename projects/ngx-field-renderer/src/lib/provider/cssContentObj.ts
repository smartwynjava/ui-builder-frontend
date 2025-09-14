import { Injectable } from "@angular/core";
@Injectable()
export class CssContentObj {

  headingPxSuffix = ['height', 'width', 'fontSize', 'marginLeft','color',
  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'];

  generalCssProps =  ['height', 'width', 'fontSize', 'marginLeft', 'borderWidth',
  'marginTop', 'marginRight', 'marginBottom', 'paddingLeft', 'paddingTop',
  'paddingRight', 'paddingBottom','minHeight','maxHeight', 'minWidth', 'maxWidth', 'padding', 'margin'];

  cssPropertiesArray = {
    button    : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius'],
    input     : ['height', 'width', 'fontSize', 'fontColor', 'borderRadius', 'color', 'marginLeft',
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
    list      : ['color', 'fontColor', 'fontSize', 'height'],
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
    input     : ['height', 'width', 'fontSize', , 'marginLeft',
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
    list      : ['fontSize', 'height'],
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
    // console.log('data ===>>>', data);
    if(['grid','gridTile','cardContent','cardGroup','cardAction','cardFooter','cardHeader','panelHeader','panelContent','panelActions', 'step','sideNavLeft','sideNavRight','sideNavContainer'].includes(data.type)){
      var gridCss = '';
      data.value.forEach(element => {
        gridCss = this.getCssContent(element);
      });
     
      return this.finalCssString+gridCss;
    } else {
      var maincssObj = {};
      var mainCssString = '';
      if (data.properties) {
        for (let j = 0; j < data.properties.length; j++) {
          if (data.properties[j].name!=='class' && (data.properties[j].propType === 'textStyle' || data.properties[j].propType === 'backStyle' ||  data.properties[j].propType === 'flexStyle'|| data.properties[j].propType === 'generalStyle' || data.properties[j].propType === 'sizeStyle' ||  data.properties[j].propType === 'borderStyle' ||  data.properties[j].propType === 'marginStyle' ||  data.properties[j].propType === 'paddingStyle' ||  data.properties[j].propType === 'borderStyle')) {
            maincssObj[data.properties[j].cssClass] = {}
          }
        }
        for (let j = 0; j < data.properties.length; j++) {
          if (data.properties[j].name!=='class' && (data.properties[j].propType === 'textStyle' || data.properties[j].propType === 'backStyle' ||  data.properties[j].propType === 'flexStyle'|| data.properties[j].propType === 'generalStyle' || data.properties[j].propType === 'sizeStyle' ||  data.properties[j].propType === 'borderStyle' ||  data.properties[j].propType === 'marginStyle' ||  data.properties[j].propType === 'paddingStyle' ||  data.properties[j].propType === 'borderStyle')) {
            // if(data.type=='card'){
              var cssKey = data.properties[j].name,
              cssValue = this.getCssValue(data, data.properties[j].value, data.properties[j].changeableKey);
            // }
            // else{
            //   var cssKey = this.getCssKey(data.properties[j].changeableKey),
            //   cssValue = this.getCssValue(data, data.properties[j].value, data.properties[j].changeableKey);
            // }          
            // console.log('cssKey, cssValue ===>>>', cssKey, cssValue);
            if (cssValue !== 'nullpx' && cssValue !== null && cssValue !== "" && cssKey) {
              maincssObj[data.properties[j].cssClass][cssKey] = cssValue;
            }
          }
        }
        var maincssObjKeys = Object.keys(maincssObj)
        for(let j = 0; j < maincssObjKeys.length; j++) {
          var elementKey = Object.keys(maincssObj[maincssObjKeys[j]]);
          if (!elementKey.length) {
             delete maincssObj[maincssObjKeys[j]];
             break;
          }
          if(maincssObjKeys[j]==="undefined"){
            delete maincssObj[maincssObjKeys[j]];
             break;
          }
        }
        mainCssString = JSON.stringify(maincssObj).replace(/"}/gi, ';}').replace(/,/gi, ';').replace(/"/gi, '').replace(/(?:[(])+\\/gi, `(\\"`).replace(/(?:[\\])+\)/gi, `\\")`);
        var splitCssString = mainCssString.split(';.').join().replace(/,/gi, '.').replace(/:{/gi, "{");
      }
      if(splitCssString)
      {
      mainCss += splitCssString.substring(1, splitCssString.length - 1);
      }
      if(mainCss.indexOf("{}") >= 0 || mainCss.indexOf("{ }") >= 0){
        mainCss=this.removeNullCssClasses(mainCss);
        let enterStr=mainCss.replace(/{/g,'{\n\t').replace(/}/g,'\t\n}\n').replace(/;/g,';\n\t');
        this.finalCssString = this.finalCssString+'\n'+enterStr;

      }
      else{
        let enterStr=mainCss.replace(/{/g,'{\n\t').replace(/}/g,'\t\n}\n').replace(/;/g,';\n\t');

      this.finalCssString = this.finalCssString+'\n'+enterStr;
      }
      if(this.finalCssString==='undefined{}'){
        return '';
      }

      if(["card","matExpansionPanel","accordion","stepper","flexLayout","form","sideNav",'tabGroup','tab','tabLabel','tabContent'].includes(data.type)){
        let csss='';
        data.value.forEach(element => {
          csss += this.getCssContent(element);
        });
        return this.finalCssString+csss;
      }
      else
      {     
        return this.finalCssString;
      } 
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
        return (val + 'px');
      } else {
        return val;
      }
    } else {
      return val;
    }
  }

}
