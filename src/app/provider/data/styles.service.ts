import { Injectable } from '@angular/core';
import { simpleWidgets, formFieldWidgets, spanWidgets } from './widgets';
declare var Sass: any;

@Injectable({
  providedIn: "root"
})
export class StyleService {

  simpleWidgets = simpleWidgets;
  formFieldWidgets = formFieldWidgets;
  spanWidgets = spanWidgets;

  appendMargin(field) {
    this.appendStyles(`
      .cc${field.id} {
        margin: ${this.determineWidgetBasedProperty(field,'margin')};
        margin-top: ${this.determineWidgetBasedProperty(field,'marginTop')};
        margin-right: ${this.determineWidgetBasedProperty(field,'marginRight')};
        margin-bottom: ${this.determineWidgetBasedProperty(field,'marginBottom')};
        margin-left: ${this.determineWidgetBasedProperty(field,'marginLeft')};
      }
    `, field.id);
  }

  appendStyles(stylesStr: string, id) {  
    const styles = document.getElementById(id);
    if(styles){
      styles.parentNode.removeChild(styles); // remove these styles
    }
    const head = document.head || document.getElementsByTagName('head')[0];
    const style = document.createElement('style');
    style.setAttribute("id", id);
    head.appendChild(style);
    style.appendChild(document.createTextNode(stylesStr));
  }

  determineWidgetBasedProperty(field,property){
    if(this.simpleWidgets.includes(field.type) || field.type==='spinner' || field.type==='radioButton'){
      if(property==='margin' && !field[property]){
        return '  ';  
      }
      return field[property];
    }
    if(this.formFieldWidgets.includes(field.type)){
      if(property==='margin'+'MatFormField' && !field[property+'MatFormField']){
        return '  ';  
      }
      return field[property+'MatFormField']!==''?field[property+'MatFormField']:undefined;
    }
    if(this.spanWidgets.includes(field.type)){
      if(property==='margin'+'Span' && !field[property+'Span']){
        return '  ';  
      }
      return field[property+'Span']!==''?field[property+'Span']:undefined;
    }
    if(field.type==="chiplist" && field.objectType && field.objectType==="simple"){
      if(property==='margin' && !field[property]){
        return '  ';  
      }
      return field[property];
    }
    if(field.type==="chiplist" && field.objectType && ['input','autocomplete'].includes(field.objectType)){
      if(property==='margin'+'MatFormField' && !field[property+'MatFormField']){
        return '  ';  
      }
      return field[property+'MatFormField']!==''?field[property+'MatFormField']:undefined;
    }
    if(field.type==="tabGroup" && field.tabOrNav && field.tabOrNav==='tabNav'){
      if(property==='margin'+'TabNav' && !field[property+'TabNav']){
        return '  ';  
      }
      return field[property+'TabNav']!==''?field[property+'TabNav']:undefined;
    }
    if(field.type==="tabGroup" && field.tabOrNav && field.tabOrNav!=='tabNav'){
      if(property==='margin' && !field[property]){
        return '  ';  
      }
      return field[property];
    }
    if(field.type==="sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer==='sideNav'){
      if(property==='margin' && !field[property]){
        return '  ';  
      }
      return field[property];
    }
    if(field.type==="sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer==='drawer'){
      if(property==='margin'+'Drawer' && !field[property+'Drawer']){
        return '  ';  
      }
      return field[property+'Drawer']!==''?field[property+'Drawer']:undefined;
    }
  }

  appendStylesInDocument(stylesStr: string) {
    const styles = document.getElementById("pageCustomStyles");
    if (styles) {
      // style found
      styles.parentNode.removeChild(styles); // remove these styles
      const head = document.head || document.getElementsByTagName('head')[0];
      const style = document.createElement('style');
      style.setAttribute("id", "pageCustomStyles");
      head.appendChild(style);
      Sass.compile(`.tab-content{${stylesStr}}`, res => {
        if (res) {
          style.appendChild(document.createTextNode(`
            ${res.text}
          `));
        }
      });

    } else {
      const head = document.head || document.getElementsByTagName('head')[0];
      const style = document.createElement('style');
      head.appendChild(style);
      style.setAttribute("id", "pageCustomStyles");
      Sass.compile(`.tab-content{${stylesStr}}`, res => {
        if (res) {
          style.appendChild(document.createTextNode(`
            ${res.text}
          `));
        }
      });
    }
  }
  getTagStyles(objId,prefix,sclass,tagObj){
    let data=[];
    if(tagObj){
      let tags:any = Object.values(tagObj);
      tags.forEach(tag=>{
        if(tag.type==='container'){
          data = data.concat([...this.getStylesTagsContainer(objId,tag.cssClassName,sclass,tag.tagName) as []]);
        }
        else if(tag.type==='simple'){
          data = data.concat([...this.getStylesTagsSimple(objId,tag.cssClassName,sclass,tag.tagName) as []])
        }
      })
    }
    return data;
  }
  getTagEvents(objId,tagObj){
    let data=[];
    if(tagObj){
      let tags:any = Object.values(tagObj);
      tags.forEach(tag=>{
        data = data.concat([...this.getCommonInputEvents(objId,tag.tagName) as []]);
      })
    }
    return data;
  }
  getTagFlexChild(objId,objType,cssClass,tagObj){
    let data=[];
    if(tagObj){
      let tags:any = Object.values(tagObj);
      tags.forEach(tag=>{
        data = data.concat([...this.getFlexLayoutStyles(objId,objType,cssClass,tag.tagName) as []]);
      })
    }
    return data;
  }
  getCardTagsStyles(objId,prefix,sclass){
    let data=[];
    data
    .concat([...this.getStylesTagsContainer(objId,'.card-header-',sclass,'Header') as []])
    .concat([...this.getStylesTagsContainer(objId,'.card-footer-',sclass,'Footer') as []])
    .concat([...this.getStylesTagsContainer(objId,'.card-content-',sclass,'Content') as []])
    .concat([...this.getStylesTagsContainer(objId,'.card-action-',sclass,'Action') as []])
    .concat([...this.getStylesTagsContainer(objId,'.card-group-',sclass,'Group') as []])
    .concat([...this.getStylesTagsSimple(objId,'.card-title-',sclass,'Title') as []])
    .concat([...this.getStylesTagsSimple(objId,'.card-subTitle-',sclass,'SubTitle') as []])
    .concat([...this.getStylesTagsSimple(objId,'.card-groupImag',sclass,'GroupImage') as []])
    .concat([...this.getStylesTagsSimple(objId,'.card-image-',sclass,'Image') as []])
    .concat([...this.getStylesTagsSimple(objId,'.card-avatar-',sclass,'Avatar') as []]);
    return data;

  }
  getStylesTagsContainer(objId,prefix,sclass,tagName){
    let genstyles= this.getGeneralStyleTag(objId, prefix, sclass,tagName).filter(style=>style.changeableKey!=="display"+tagName);
    let textstyles =  this.getTextStyleTag(objId, prefix, sclass, tagName).filter(style=>style.changeableKey!=="textAlign"+tagName);
    let sizestyles =  this.getSizeStyleTag(objId, prefix, sclass, tagName);
    return []
    .concat([...this.getBorderStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getMarginStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getPaddingStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getBackgroundStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getPositionStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...genstyles as []])
    .concat([...textstyles as []])
    .concat([...sizestyles as []])     
    
  }
  getStylesTagsSimple(objId,prefix,sclass,tagName){
    let genstyles= this.getGeneralStyleTag(objId, prefix, sclass,tagName);
    let textstyles =  this.getTextStyleTag(objId, prefix, sclass, tagName);
    let sizestyles =  this.getSizeStyleTag(objId, prefix, sclass, tagName).filter(style=>style.changeableKey!=="overflow"+tagName);
    // let flexStyles = this.getFlexLayoutStyles(objId, prefix, sclass);
    return []
    .concat([...this.getBorderStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getMarginStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getPaddingStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getBackgroundStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...this.getPositionStyleTag(objId, prefix, sclass, tagName) as []])
    .concat([...genstyles as []])
    .concat([...textstyles as []])
    .concat([...sizestyles as []])     
    // .concat([...flexStyles as []])     
  }
  getStyles(objId: any, prefix: string, sclass: string,tagName) {
    let genstyles= this.getGeneralStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="overflow");
    return []
      .concat([...this.getFlexLayoutStyles(objId, prefix, sclass,tagName) as []])
      .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
      .concat([...this.getTextStyles(objId, prefix, sclass) as []])
      .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
      .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
      .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
      .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
      // .concat([...this.getGeneralStyles(objId, prefix, sclass) as []])
      .concat([...genstyles as []])

  }

  getStylesToggle(objId: number, prefix: string, sclass: string){
    return []
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
    .concat([...this.getTextStyles(objId, prefix, sclass) as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
    .concat([...this.getGeneralStyles(objId, prefix, sclass) as []])
  }
  getStylesCheckbox(objId: number, prefix: string, sclass: string){
    let genstyles= this.getGeneralStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="overflow");
    return []
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
    .concat([...this.getTextStyles(objId, prefix, sclass) as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
    .concat([...genstyles as []])

  }

  getFlexWidgetStyles(objId: number, prefix: string, sclass: string){
    let genstyles= this.getGeneralStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="display");
    let textstyles =  this.getTextStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="textAlign")
    let sizestyles =  this.getSizeStyles(objId, prefix, sclass);
    if(prefix===".form-"){
      let marginStyles =  this.getMarginStyles(objId, prefix, sclass);
      marginStyles.find(prop=>prop.name==="margin").value='10';
      let paddingStyles =  this.getPaddingStyles(objId, prefix, sclass);
      paddingStyles.find(prop=>prop.name==="padding").value='10';
      return []
      .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
      .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
      .concat([...genstyles as []])
      .concat([...marginStyles as []])
      .concat([...paddingStyles as []])
      .concat([...textstyles as []])
      .concat([...sizestyles as []])     
    }
    else if(prefix=='.card-'){
      sizestyles.find(prop=>prop.name==="width").value='500';
      return []
      .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
      .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
      .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
      .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
      .concat([...genstyles as []])
      .concat([...textstyles as []])
      .concat([...sizestyles as []])     
    }
    else if(prefix=='.sideNav-'){
      let marginStyles =  this.getMarginStyles(objId, prefix, sclass);
      marginStyles.find(prop=>prop.name==="margin").value='10';
       return []
      .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
      .concat([...marginStyles as []])
      .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
      .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
      .concat([...genstyles as []])
      .concat([...textstyles as []])
      .concat([...sizestyles as []])     
    }
    else{
      return []
      .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
      .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
      .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
      .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
      .concat([...genstyles as []])
      .concat([...textstyles as []])
      .concat([...sizestyles as []])     
    }

  }
  // getFlexWidgetStyles1(objId: number, prefix: string, sclass: string){
  //   let genstyles= this.getGeneralStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="display");
  //   let textstyles =  this.getTextStyles(objId, prefix, sclass).filter(style=>style.changeableKey!=="textAlign")
  //   let sizestyles =  this.getSizeStyles(objId, prefix, sclass);

  //   return []
  //   .concat([...this.getBorderStyles(objId, prefix, sclass) as []])
  //   .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
  //   .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
  //   .concat([...this.getBackgroundStyles(objId, prefix, sclass) as []])
  //   .concat([...genstyles as []])
  //   .concat([...textstyles as []])
  //   .concat([...sizestyles as []])

  // }

  getHeadingStyles(objId: number, prefix: string, sclass: string){
    return [
      {
        name: "style",
        value: null,
        label: "Style",
        type: "input",
        inputType: "text",
        hidden:true,
        linkVariable: false,
        changeableKey: "style",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: "style"
      },
    ]
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []])
    .concat([...this.getTextStyles(objId, prefix, sclass) as []]);

  }

  getDividerStyles(objId: number, prefix: string, sclass: string){
    let sizeStyles =  this.getSizeStyles(objId, prefix, sclass);
    sizeStyles.find(prop=>prop.name==="width").value='200';
    sizeStyles.find(prop=>prop.name==="height").value='25';
    return [
      {
        name: "style",
        value: null,
        label: "Style",
        type: "input",
        inputType: "text",
        hidden:true,
        linkVariable: false,
        changeableKey: "style",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: "style"
      },
    ]
    
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...sizeStyles as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []]);

  }

  getProgressSpinnerStyles(objId: number, prefix: string, sclass: string){
    return [
      {
        name: "style",
        value: null,
        label: "Style",
        type: "input",
        inputType: "text",
        hidden:true,
        linkVariable: false,
        changeableKey: "style",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: "style"
      },
    ]
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []]);

  }
  getIconStyles(objId: number, prefix: string, sclass: string){
    return [
      {
        name: "style",
        value: null,
        label: "Style",
        type: "input",
        inputType: "text",
        hidden:true,
        linkVariable: false,
        changeableKey: "style",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: "style"
      },
    ]
    .concat([...this.getFlexLayoutStyles(objId, prefix, sclass) as []])
    .concat([...this.getSizeStyles(objId, prefix, sclass) as []])
    .concat([...this.getMarginStyles(objId, prefix, sclass) as []])
    .concat([...this.getPaddingStyles(objId, prefix, sclass) as []]);

  }

  getCommonInputEvents(objId,tagName?) {
    const data = [
      {
        name: "onKeyDown",
        value:{name:null,arguments:{}},
        label: "On key down" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onKeyDown"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'keyboardEvent'
      },
      {
        name: "onKeyUp",
        value:{name:null,arguments:{}},
        label: "On key up" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onKeyUp"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'keyboardEvent'
      },
      {
        name: "onKeyPress",
        value:{name:null,arguments:{}},
        label: "On key press" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onKeyPress"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'keyboardEvent'
      },
      {
        name: "onClick",
        value:{name:null,arguments:{}},
        label: "On click" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onClick"+  tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onDbClick",
        value:{name:null,arguments:{}},
        label: "On dbclick" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDbClick"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseDown",
        value:{name:null,arguments:{}},
        label: "On mouse down",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseDown"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseMove",
        value:{name:null,arguments:{}},
        label: "On mouse move",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseMove"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseOut",
        value:{name:null,arguments:{}},
        label: "On mouse out" ,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseOut"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseOver",
        value:{name:null,arguments:{}},
        label: "On mouse over",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseOver"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseUp",
        value:{name:null,arguments:{}},
        label: "On mouse up",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseUp"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onMouseWheel",
        value:{name:null,arguments:{}},
        label: "On mouse wheel",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onMouseWheel"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'mouseEvent'
      },
      {
        name: "onBlur",
        value:{name:null,arguments:{}},
        label: "On blur",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onBlur"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'formEvent'
      },
      {
        name: "onInputChange",
        value:{name:null,arguments:{}},
        label: "On change",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onInputChange"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'formEvent'
      },
      {
        name: "onFocus",
        value:{name:null,arguments:{}},
        label: "On focus",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onFocus"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'formEvent'
      },
      {
        name: "onInput",
        value:{name:null,arguments:{}},
        label: "On Input",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onInput"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'formEvent'
      },
      {
        name: "onCopy",
        value:{name:null,arguments:{}},
        label: "On Copy",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onCopy"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'clipboardEvent'
      },
      {
        name: "onCut",
        value:{name:null,arguments:{}},
        label: "On Cut",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onCut"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'clipboardEvent'
      },
      {
        name: "onPaste",
        value:{name:null,arguments:{}},
        label: "On Paste",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onPaste"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: 'clipboardEvent'
      },
      {
        name: "oncontextmenu",
        value:{name:null,arguments:{}},
        label: "On Context Menu",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "oncontextmenu"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "formEvent"
      },
      {
        name: "oninvalid",
        value:{name:null,arguments:{}},
        label: "On Invalid",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "oninvalid"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "formEvent"
      },
      {
        name: "onDrag",
        value:{name:null,arguments:{}},
        label: "On Drag",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDrag"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragEnd",
        value:{name:null,arguments:{}},
        label: "On Drag End",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragEnd"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragEnter",
        value:{name:null,arguments:{}},
        label: "On Drag Enter",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragEnter"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragLeave",
        value:{name:null,arguments:{}},
        label: "On Drag Leave",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragLeave"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragOver",
        value:{name:null,arguments:{}},
        label: "On Drag Over",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragOver"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragStart",
        value:{name:null,arguments:{}},
        label: "On Drag Start",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragStart"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onDragDrop",
        value:{name:null,arguments:{}},
        label: "On Drag Drop",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onDragDrop"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      },
      {
        name: "onScroll",
        value:{name:null,arguments:{}},
        label: "OnScroll",
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: "onScroll"+ tagName,
        id: objId,
        from: "rightSideBar",
        options: [],
        eventType:tagName,
        propType: "dragEvent"
      }
    ]
    if(tagName == 'MatMenu'){
    data.push(  {
      name: "closed",
      value:{name:null,arguments:{}},
      label: "closed",
      type: "events",
      inputType: "text",
      linkVariable: false,
      changeableKey: "closed"+ tagName,
      id: objId,
      from: "rightSideBar",
      options: [],
      eventType:tagName,
      propType: "formEvent"
    })
  }
    return data;
  }
  getFxFlexFillStyles(objId, objType, styleClass,style) {
    const data = [
      {
        name: "fxFlexFill",
        value: false,
        label: "fxFlexFill",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFill",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillXs",
        value: false,
        label: "fxFlexFill.xs",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillXs",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillSm",
        value: false,
        label: "fxFlexFill.sm",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillMd",
        value: false,
        label: "fxFlexFill.md",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillLg",
        value: false,
        label: "fxFlexFill.lg",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillXl",
        value: false,
        label: "fxFlexFill.xl",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillXl",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillLtSm",
        value: false,
        label: "fxFlexFill.lt-sm",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillLtSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillLtMd",
        value: false,
        label: "fxFlexFill.lt-md",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillLtMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillLtLg",
        value: false,
        label: "fxFlexFill.lt-lg",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillLtLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillLtXl",
        value: false,
        label: "fxFlexFill.lt-xl",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillLtXl",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillGtXs",
        value: false,
        label: "fxFlexFill.gt-xs",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillGtXs",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillGtSm",
        value: false,
        label: "fxFlexFill.gt-sm",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillGtSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillGtMd",
        value: false,
        label: "fxFlexFill.gt-md",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillGtMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexFillGtLg",
        value: false,
        label: "fxFlexFill.gt-lg",
        type: "checkbox",
        linkVariable: false,
        changeableKey: "fxFlexFillGtLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: style,
        cssClass: objType + objId + styleClass
      }
    ];
    return data;
  }
  getFxFlexStyles(objId, objType, styleClass) {
    const data=[
      {
        name: "fxFlex",
        value: null,
        label: "fxFlex",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlex",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexXs",
        value: null,
        label: "fxFlex.xs",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexXs",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexSm",
        value: null,
        label: "fxFlex.sm",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexMd",
        value: null,
        label: "fxFlex.md",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexLg",
        value: null,
        label: "fxFlex.lg",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexXl",
        value: null,
        label: "fxFlex.xl",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexXl",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexLtSm",
        value: null,
        label: "fxFlex.lt-sm",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexLtSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexLtMd",
        value: null,
        label: "fxFlex.lt-md",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexLtMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexLtLg",
        value: null,
        label: "fxFlex.lt-lg",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexLtLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexLtXl",
        value: null,
        label: "fxFlex.lt-xl",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexLtXl",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexGtXs",
        value: null,
        label: "fxFlex.gt-xs",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexGtXs",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexGtSm",
        value: null,
        label: "fxFlex.gt-sm",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexGtSm",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexGtMd",
        value: null,
        label: "fxFlex.gt-md",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexGtMd",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "fxFlexGtLg",
        value: null,
        label: "fxFlex.gt-lg",
        type: "input",
        inputType: "text",
        changeableKey: "fxFlexGtLg",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'fxFlexStyle',
        cssClass: objType + objId + styleClass
      },

    ];
    return data;
  }
  responiveSuffixesLabels=['xs','sm','md','lg','xl','lt-sm','lt-md','lt-lg','lt-xl','gt-xs','gt-sm','gt-md','gt-lg'];
  responiveSuffixesName=['Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  getResponisveFlexPropsCheck(flexPropName:string,styleName:string,cssClass:string,objId,tagName?){
    let props=[
      {
        label:flexPropName + tagName,
        name: flexPropName,
        value: false,
        type: "checkbox",
        inputType: "text",
        changeableKey: flexPropName + tagName,
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        flexType:tagName,
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      props.push({
        label:flexPropName+'.'+element.toLowerCase()+tagName,
        name: flexPropName+this.responiveSuffixesName[i],
        value: false,
        type: "checkbox",
        inputType: "text",
        changeableKey: flexPropName+this.responiveSuffixesName[i]+tagName,
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        flexType:tagName,
        
      })
      
    }
    return props;
  }
  getResponisveFlexPropsSelectName(flexPropName:string, name:string, label:string , styleName:string,cssClass:string,objId, options,defaultValue,flexType?){
    let propName;
    // let arr=["fxLayoutDir","wrapping","fxLayoutAlignh","fxLayoutAlignv"];
    // let arr2=["fxLayout Direction","fxLayout Wrapping","fxLayoutAlign-Layout Dir","fxLayoutAlign-Perp. Dir"];
    // arr.forEach((element,i) => {
    //   if(element==flexPropName){
    //     propName=arr2[i]
    //   }
    // });
    if(flexPropName.includes('fxLayoutAlignh')){
      propName = flexPropName.replace('fxLayoutAlignh','fxLayoutAlign-horizontal');
    }
    if(flexPropName.includes('fxLayoutAlignv')){
      propName = flexPropName.replace('fxLayoutAlignv','fxLayoutAlign-vertical');
    }
    let props=[
      {
        label:propName,
        name: name,
        value: defaultValue,
        type: "select",
        inputType: "text",
        changeableKey: flexPropName,
        id: objId,
        from: "rightSideBar",
        classLabel:'',
        linkVariable:false,
        readonly: false,
        propType: styleName,
        options: options,
        cssClass: cssClass,
        flexType:(flexType && flexType!=='')?flexType:'',
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      defaultValue=null;
      props.push({
        label:element.toLowerCase()+'-'+propName,
        name: name+this.responiveSuffixesName[i],
        value: defaultValue,
        type: "select",
        inputType: "text",
        options:options,
        linkVariable:false,
        changeableKey: flexPropName+this.responiveSuffixesName[i],
        id: objId,
        classLabel:"custom-fx-style",
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        flexType:(flexType && flexType!=='')?flexType:'',
      })
      
    }
    return props;
  }
  getResponisveFlexPropsInput(flexPropName:string,styleName:string,cssClass:string,objId,tagName?){
    let props=[
      {
        label:flexPropName + tagName,
        name: flexPropName,
        value: null,
        type: "input",
        inputType: "text",
        changeableKey: flexPropName + tagName,
        id: objId,
        classLabel:"",
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        flexType:tagName
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      props.push({
        label:flexPropName+'.'+element.toLowerCase()+tagName,
        name: flexPropName+this.responiveSuffixesName[i],
        value: null,
        type: "input",
        inputType: "text",
        classLabel:"custom-fx-style",
        changeableKey: flexPropName+this.responiveSuffixesName[i]+tagName,
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        flexType:tagName,
        
      })
      
    }
    return props;
  }
  getResponisveFlexPropsCheckSimple(flexPropName:string,styleName:string,cssClass:string,objId){
    let props=[
      {
        label:flexPropName,
        name: flexPropName,
        value: false,
        type: "checkbox",
        inputType: "text",
        changeableKey: flexPropName,
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      props.push({
        label:flexPropName+'.'+element.toLowerCase(),
        name: flexPropName+this.responiveSuffixesName[i],
        value: false,
        type: "checkbox",
        inputType: "text",
        changeableKey: flexPropName+this.responiveSuffixesName[i],
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        cssClass: cssClass,
        
      })
      
    }
    return props;
  }
  getResponisveFlexPropsInputSimple(flexPropName:string,styleName:string,cssClass:string,objId,flexType?){
    let props=[
        {
          label:flexPropName,
          name: flexPropName,
          value: null,
          type: "input",
          inputType: "text",
          changeableKey: flexPropName,
          id: objId,
          flexType:(flexType && flexType!=='')?flexType:'',
          classLabel:"",
          from: "rightSideBar",
          readonly: false,
          propType: styleName,
          cssClass: cssClass,
        }
      ];
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
        props.push({
          label:flexPropName+'.'+element.toLowerCase(),
          name: flexPropName+this.responiveSuffixesName[i],
          value: null,
          type: "input",
          inputType: "text",
          classLabel:"custom-fx-style",
          changeableKey: flexPropName+this.responiveSuffixesName[i],
          id: objId,
          flexType:(flexType && flexType!=='')?flexType:'',
          from: "rightSideBar",
          readonly: false,
          propType: styleName,
          cssClass: cssClass,
        })
      
    }
    return props;
  }
  getResponisveFlexPropsSelectSimple(flexPropName:string,styleName:string,cssClass:string, objId, options,defaultValue,flexType?){
    let propName;
    let arr=["fxLayoutDir","wrapping","fxLayoutAlignh","fxLayoutAlignv",'fxFlexAlign'];
    let arr2=["fxLayout Direction","fxLayout Wrapping","fxLayoutAlign-Layout Dir","fxLayoutAlign-Perp Dir",'fxFlexAlign'];
    arr.forEach((element,i) => {
      if(element==flexPropName){
        propName=arr2[i]
      }
    });

    let props=[
      {
        label:flexPropName,
        name: flexPropName,
        value: defaultValue,
        type: "select",
        inputType: "text",
        changeableKey: flexPropName,
        id: objId,
        classLabel:"",
        from: "rightSideBar",
        readonly: false,
        linkVariable:false,
        propType: styleName,
        options: options,
        cssClass: cssClass,
        flexType:(flexType && flexType!=='')?flexType:'',
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      defaultValue=null;
      props.push({
        label:flexPropName+'.'+element.toLowerCase(),
        name: flexPropName+this.responiveSuffixesName[i],
        value: defaultValue,
        type: "select",
        classLabel:"custom-fx-style",
        inputType: "text",
        changeableKey: flexPropName+this.responiveSuffixesName[i],
        id: objId,
        linkVariable:false,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        options: options,
        cssClass: cssClass,
        flexType:(flexType && flexType!=='')?flexType:'',
      })
      
    }
    return props;
  }
  getResponisveFlexPropsSelect(flexPropName:string,styleName:string,cssClass:string, objId, options,defaultValue,tagName?){
    let propName;
    let arr=["fxLayoutDir","wrapping","fxLayoutAlignh","fxLayoutAlignv",'fxFlexAlign'];
    let arr2=["fxLayout Direction","fxLayout Wrapping","fxLayoutAlign-Layout Dir","fxLayoutAlign-Perp Dir",'fxFlexAlign'];
    arr.forEach((element,i) => {
      if(element==flexPropName){
        propName=arr2[i]
      }
    });

    let props=[
      {
        label:propName+tagName,
        name: flexPropName,
        value: defaultValue,
        type: "select",
        inputType: "text",
        changeableKey: flexPropName+tagName,
        id: objId,
        classLabel:"",
        from: "rightSideBar",
        readonly: false,
        linkVariable:false,
        propType: styleName,
        options: options,
        cssClass: cssClass,
        flexType:tagName
      }
    ];
 
    for (let i = 0; i < this.responiveSuffixesLabels.length; i++) {
      const element = this.responiveSuffixesLabels[i];
      defaultValue=null;
      props.push({
        label:propName+'.'+element.toLowerCase()+tagName,
        name: flexPropName+this.responiveSuffixesName[i],
        value: defaultValue,
        type: "select",
        classLabel:"custom-fx-style",
        inputType: "text",
        changeableKey: flexPropName+this.responiveSuffixesName[i]+tagName,
        id: objId,
        linkVariable:false,
        from: "rightSideBar",
        readonly: false,
        propType: styleName,
        options: options,
        cssClass: cssClass,
        flexType:tagName
        
      })
      
    }
    return props;
  }
  getFlexLayoutTagStyles(objId, objType, styleClass,tagName) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsCheck("fxFlexFill"+tagName,'containerfxFlexFillStyle',objType + objId + styleClass,objId ) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlex"+tagName,"containerfxFlexStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlexOrder"+tagName,"containerfxFlexOrderStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlexOffset"+tagName,"containerfxFlexOffsetStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsSelect("fxFlexAlign"+tagName,"containerfxFlexAlignStyle",objType + objId + styleClass,objId,["auto", "baseline", "start", "center", "end", "stretch"],"auto") as []])
      
                // .concat([...this.getFxFlexStyles(objId,objType, styleClass) as []])
  }
  getFlexLayoutStyles(objId, objType, styleClass, tagName?) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsCheck("fxFlexFill",'containerfxFlexFillStyle',objType + objId + styleClass,objId,tagName ) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlex","containerfxFlexStyle",objType + objId + styleClass,objId,tagName) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlexOrder","containerfxFlexOrderStyle",objType + objId + styleClass,objId,tagName) as []])
                .concat([...this.getResponisveFlexPropsInput("fxFlexOffset","containerfxFlexOffsetStyle",objType + objId + styleClass,objId,tagName) as []])
                .concat([...this.getResponisveFlexPropsSelect("fxFlexAlign","containerfxFlexAlignStyle",objType + objId + styleClass,objId,["auto", "baseline", "start", "center", "end", "stretch"],"auto",tagName) as []])
      
                // .concat([...this.getFxFlexStyles(objId,objType, styleClass) as []])
  }
  getFlexLayoutStylesSimple(objId, objType, styleClass) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsCheckSimple("fxFlexFill",'containerfxFlexFillStyle',objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsInputSimple("fxFlex","containerfxFlexStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsInputSimple("fxFlexOrder","containerfxFlexOrderStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsInputSimple("fxFlexOffset","containerfxFlexOffsetStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxFlexAlign","containerfxFlexAlignStyle",objType + objId + styleClass,objId,["auto", "baseline", "start", "center", "end", "stretch"],"auto") as []])
      
                // .concat([...this.getFxFlexStyles(objId,objType, styleClass) as []])
  }
  getFlexContainerProps(objId, objType, styleClass,proptype) {
    const data = [];
    return  data.concat([...this.getResponisveFlexPropsInputSimple("fxLayoutGap",proptype+"fxLayoutGapStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxLayoutDir",proptype+"fxLayoutDirStyle",objType + objId + styleClass,objId,["row","column","row-reverse","column-reverse"],'row') as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("wrapping",proptype+"fxLayoutWrapStyle",objType + objId + styleClass,objId,["wrap", "normal","inline"], "wrap") as []])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignh","fxLayoutAlign-horizontal","fxLayoutAlignh",proptype+"fxLayoutAlignHStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "space-around", "space-between", "space-evenly"],'start')])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignv","fxLayoutAlign-vertical","fxLayoutAlignv",proptype+"fxLayoutAlignVStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "stretch"],"start")])
  }
  getContainerProps(objId, objType, styleClass,proptype) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsInputSimple("fxLayoutGap",proptype+"fxLayoutGapStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxLayoutDir",proptype+"fxLayoutDirStyle",objType + objId + styleClass,objId,["row","column","row-reverse","column-reverse"],'row') as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("wrapping",proptype+"fxLayoutWrapStyle",objType + objId + styleClass,objId,["wrap", "normal","inline"],null) as []])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignh","fxLayoutAlign-horizontal","fxLayoutAlignh",proptype+"fxLayoutAlignHStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "space-around", "space-between", "space-evenly"],'start')])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignv","fxLayoutAlign-vertical","fxLayoutAlignv",proptype+"fxLayoutAlignVStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "stretch"],'start')])
  }
  getCardContainerProps(objId, objType, styleClass,proptype,type) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsInputSimple("fxLayoutGap"+proptype,type+"fxLayoutGapStyle",objType + objId + styleClass,objId) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxLayoutDir"+proptype,type+"fxLayoutDirStyle",objType + objId + styleClass,objId,["row","column","row-reverse","column-reverse"],'row') as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("wrapping"+proptype,type+"fxLayoutWrapStyle",objType + objId + styleClass,objId,["wrap", "normal","inline"],null) as []])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignh"+proptype,"fxLayoutAlign-horizontal"+proptype,"fxLayoutAlignh"+proptype,type+"fxLayoutAlignHStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "space-around", "space-between", "space-evenly"],'start')])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignv"+proptype,"fxLayoutAlign-vertical"+proptype,"fxLayoutAlignv"+proptype,type+"fxLayoutAlignVStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "stretch"],'start')])
  }
  getCardOnlyContainerProps(objId, objType, styleClass,proptype,type) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsInputSimple("fxLayoutGap"+proptype,type+"fxLayoutGapStyle",objType + objId + styleClass,objId,proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxLayoutDir"+proptype,type+"fxLayoutDirStyle",objType + objId + styleClass,objId,["row","column","row-reverse","column-reverse"],'row',proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("wrapping"+proptype,type+"fxLayoutWrapStyle",objType + objId + styleClass,objId,["wrap", "normal","inline"],null,proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignh"+proptype,"fxLayoutAlign-horizontal"+proptype,"fxLayoutAlignh"+proptype,type+"fxLayoutAlignHStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "space-around", "space-between", "space-evenly"],'start',proptype)])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignv"+proptype,"fxLayoutAlign-vertical"+proptype,"fxLayoutAlignv"+proptype,type+"fxLayoutAlignVStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "stretch"],'start',proptype)])
  }
  getListContainerProps(objId, objType, styleClass,proptype,type) {
    const data = [];
    return data.concat([...this.getResponisveFlexPropsInputSimple("fxLayoutGap"+proptype,"fxLayoutGapStyle",objType + objId + styleClass,objId,proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("fxLayoutDir"+proptype,"fxLayoutDirStyle",objType + objId + styleClass,objId,["row","column","row-reverse","column-reverse"],'row',proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectSimple("wrapping"+proptype,"fxLayoutWrapStyle",objType + objId + styleClass,objId,["wrap", "normal","inline"],null,proptype) as []])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignh"+proptype,"fxLayoutAlign-horizontal"+proptype,"fxLayoutAlignh"+proptype,"fxLayoutAlignHStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "space-around", "space-between", "space-evenly"],'start',proptype)])
                .concat([...this.getResponisveFlexPropsSelectName("fxLayoutAlignv"+proptype,"fxLayoutAlign-vertical"+proptype,"fxLayoutAlignv"+proptype,"fxLayoutAlignVStyle",objType + objId + styleClass,objId,["none", "start", "center", "end", "stretch"],'start',proptype)])
  }
  getFlexSideNav(objId,objType,styleClass){
    const data = [];
    return data.concat([...this.getResponisveFlexPropsInput("fxFlexLeft",'sideNavLeft',objType + objId + styleClass,objId ) as []])
              .concat([...this.getResponisveFlexPropsInput("fxFlexRight",'sideNavRight',objType + objId + styleClass,objId ) as []])
  }
  getAndRenameFlexSideNav(objId,objType,styleClass){
    let data = [];
    data=data.concat([...this.getFlexSideNav(objId,objType,styleClass)]);
    data.forEach(prop=>{
      if(prop.label.includes('Left')){
        prop.label = prop.label.replace('Left','');
      }
      else if(prop.label.includes('Right')){
        prop.label = prop.label.replace('Right','');
      }
      
    });
    return data;
  }
  getSideNavProps(objId,objType,styleClass){
    const data = [];
    return data.concat(this.getCardContainerProps(objId,objType,styleClass,'','sideNavcontainer'))
    .concat(this.getCardContainerProps(objId,objType,styleClass,'Content','content'))
  }
  getCardFlexProps(objId, objType, styleClass){
    const data = [];
    return data.concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'','card'))
    .concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'Header','header'))
    .concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'Action','action'))
    .concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'Content','content'))
    .concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'Footer','footer'))
    .concat(this.getCardOnlyContainerProps(objId,objType,styleClass,'Group','group'))
    // let containers=['Card','Header','Content','Action','Footer'];
    // for (let index = 0; index < containers.length; index++) {
    // }
    // return data;
  }
  

  

  

  

  
  //given a tag name find all general props
  getGeneralStyleTag(objId, objType, styleClass,tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId,objType,styleClass,'style','style'+tagName,'style','style'+tagName,false,'text',tagName,true))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'generalStyle','display','Display','display'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'generalStyle','cursor','Cursor','cursor'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'generalStyle','class','class','class'+tagName,true,'text',tagName))
    
    return [...data];
  }
  getInlineStyleProperty(objId: any, objType: string, styleClass: string, tags: any[]) {
    let data = [];
    tags.forEach(tag => {
      data.push(this.getPropStyleInput(objId,objType,styleClass,'style','style'+tag.tagName,'style','style'+tag.tagName,false,'text',tag.tagName,true))
    });
    return [...data];
  }
  getBackgroundStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId,objType,styleClass,'backStyle','background','background','background'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'backStyle','background-color','Background Color','backgroundColor'+tagName,true,'color',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'backStyle','background-image','Background Image','backgroundImage'+tagName,true,'text',tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'backStyle','background-repeat','Background Repeat','backgroundRepeat'+tagName,true,['repeat', 'repeat-x', 'repeat-y', 'no-repeat', 'initial', 'inherit'],tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'backStyle','background-attachment','Background Attachment','backgroundAttachment'+tagName,true,['scroll', 'fixed', 'local', 'initial', 'inherit'],tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'backStyle','background-position','Background Position','backgroundPosition'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'backStyle','background-size','Background Size','backgroundSize'+tagName,true,'text',tagName))
   
    return [...data];
  }
  getMarginStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'marginStyle', 'margin', 'margin', 'margin' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'marginStyle', 'margin-left', 'margin-left', 'marginLeft' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'marginStyle', 'margin-right', 'margin-right', 'marginRight' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'marginStyle', 'margin-top', 'margin-top', 'marginTop' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'marginStyle', 'margin-bottom', 'margin-bottom', 'marginBottom' + tagName, true, 'text', tagName))
    return [...data];
  }
  getPaddingStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'paddingStyle', 'padding', 'padding', 'padding' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'paddingStyle', 'padding-left', 'padding-left', 'paddingLeft' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'paddingStyle', 'padding-right', 'padding-right', 'paddingRight' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'paddingStyle', 'padding-top', 'padding-top', 'paddingTop' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'paddingStyle', 'padding-bottom', 'padding-bottom', 'paddingBottom' + tagName, true, 'text', tagName))
    return [...data];
  }
  getPositionStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'positionStyle','position','Position','position'+tagName,true,['static', 'absolute', 'fixed','relative','sticky','initial','inherit'],tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'positionStyle','float','Float','float'+tagName,true,['none', 'left', 'right','inline-start','inline-end'],tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'positionStyle','clear','Clear','clear'+tagName,true,['none', 'left', 'right','both','inline-start','inline-end'],tagName))
    return [...data];
  }
  getBorderStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border','border','border'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-width','Border Width','borderWidth'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-color','Border Color','borderColor'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-radius','Border Radius','borderRadius'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-style','Border Style','borderStyle'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-top','Border Top','borderTop'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-bottom','Border Bottom','borderBottom'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-left','Border Left','borderLeft'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'borderStyle','border-right','Border Right','borderRight'+tagName,true,'text',tagName))
    
    return [...data];
  }
  getTextStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'textStyle', 'font-size', 'font-size', 'fontSize' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'textStyle','font-style','font-style','fontStyle'+tagName,true,['inherit', 'initial', 'italic', 'normal', 'oblique', 'revert', 'unset'],tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'textStyle','font-family','font family','fontFamily'+tagName,true,'text',tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'textStyle','color','font Color','fontColor'+tagName,true,'color',tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'textStyle','text-align','align','textAlign'+tagName,true,['left', 'center', 'right'],tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'textStyle','font-weight','Font Weight','fontWeight'+tagName,true,['normal', 'bold', 'bolder','lighter','100','200','300','400','500','600','700','800','900'],tagName))
    data.push(this.getPropStyleInput(objId,objType,styleClass,'textStyle','line-height','Line Height','lineHeight'+tagName,true,'text',tagName))
    
    return [...data];
  }
  getSizeStyleTag(objId, objType, styleClass, tagName){
    let data=[];
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'width', 'width', 'width' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'min-width', 'Min Width', 'minWidth' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'max-width', 'Max Width', 'maxWidth' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'height', 'height', 'height' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'min-height', 'Min Height', 'minHeight' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleInput(objId, objType, styleClass, 'sizeStyle', 'max-height', 'Max Height', 'maxHeight' + tagName, true, 'text', tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'sizeStyle','overflow','overflow','overflow'+tagName,true,["visible","hidden","scroll","auto","initial","inherit"],tagName))
    data.push(this.getPropStyleSelect(objId,objType,styleClass,'sizeStyle','object-fit','Fit','objectFit'+tagName,true,['fill', 'contain', 'cover','scale-down','none',],tagName))
    return [...data];
  }
  getPropStyleInput(objId, objType, styleClass,propType,name, label,changeableKey,addCss,inputType,tagName,hidden?) {
    let data = {
        name:name,
        value:null,
        label:label,
        type:"input",
        inputType:inputType,
        hidden:hidden?hidden:false,
        linkVariable:false,
        changeableKey:changeableKey,
        id:objId,
        from:"rightSideBar",
        readonly:false,
        propType:propType,
        cssType:tagName,
        cssClass: addCss?objType + objId + styleClass:undefined
      }
    return {...data};
  }
  getPropStyleSelect(objId, objType, styleClass,propType, name, label, changeableKey, addCss,options,tagName) {
    let data = 
      {
        name:name,
        value:null,
        label:label,
        type:"select",
        linkVariable:false,
        changeableKey:changeableKey,
        id:objId,
        from:"rightSideBar",
        readonly:false,
        propType:propType,
        options:options,
        cssType:tagName,
        cssClass: addCss?objType + objId + styleClass:undefined
      }
    return {...data};
  }
  
  getSizeStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "width",
        value: null,
        label: "width",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "width",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "min-width",
        value: null,
        label: "Min Width",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "minWidth",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "max-width",
        value: null,
        label: "Max Width",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "maxWidth",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "height",
        value: null,
        label: "height",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "height",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "min-height",
        value: null,
        label: "Min height",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "minHeight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "max-height",
        value: null,
        label: "Max Height",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "maxHeight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'sizeStyle',
        cssClass: objType + objId + styleClass
      }

    ]
    return data;
  }
  getTextStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "font-size",
        value: null,
        label: "font-size",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "fontSize",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "font-style",
        value: null,
        label: "Font Style",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "fontStyle",
        id: objId,
        from: "rightSideBar",
        options: ['inherit', 'initial', 'italic', 'normal', 'oblique', 'revert', 'unset'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "font-family",
        value: null,
        label: "Font Family",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "fontFamily",
        id: objId,
        from: "rightSideBar",
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "font-color",
        value: null,
        label: "Font color",
        type: "input",
        inputType: "color",
        linkVariable: false,
        changeableKey: "fontColor",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "text-align",
        value: null,
        label: "Align",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "textAlign",
        id: objId,
        from: "rightSideBar",
        options: ['left', 'center', 'right'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      }
    ]
    return data;
  }
  getBorderStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "border",
        value: null,
        label: "Border",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "border",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'borderStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "border-width",
        value: null,
        label: "Border Width",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "borderWidth",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'borderStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "border-color",
        value: null,
        label: "Border Colour",
        type: "input",
        inputType: "color",
        linkVariable: false,
        changeableKey: "borderColor",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'borderStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "border-radius",
        value: null,
        label: "Border Radius",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "borderRadius",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'borderStyle',
        cssClass: objType + objId + styleClass
      },

    ]
    return data;
  }
  getGeneralStyles(objId, objType, styleClass) {
    let classValue= objType.replace(`.`,'')+objId;
    const data = [
      {
        name: "style",
        value: null,
        label: "Style",
        type: "input",
        inputType: "text",
        hidden:true,
        linkVariable: false,
        changeableKey: "style",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: "style"
      },
      {
        name: "display",
        value: null,
        label: "Display",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "display",
        id: objId,
        from: "rightSideBar",
        propType: 'generalStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "cursor",
        value: null,
        label: "Cursor",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "cursor",
        id: objId,
        from: "rightSideBar",
        propType: 'generalStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "overflow",
        type: "select",
        label: "overflow",
        value: null,
        changeableKey: "overflow",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "generalStyle",
        cssClass: objType + objId + styleClass,
        options:["visible","hidden","scroll","auto","initial","inherit"]
      },
      {
        name: "class",
        type: "input",
        inputType:"text",
        label: "class",
        value: null,
        changeableKey: "class",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "generalStyle",
      }
    ]
    return data;
  }
  getMarginStyles(objId, objType, styleClass) {
    const data = [

      {
        name: "margin",
        value: null,
        label: "Margin",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "margin",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'marginStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-left",
        value: null,
        label: "Margin-left",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginLeft",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'marginStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-top",
        value: null,
        label: "Margin-top",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginTop",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'marginStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-right",
        value: null,
        label: "Margin-right",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginRight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'marginStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-bottom",
        value: null,
        label: "Margin-bottom",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginBottom",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'marginStyle',
        cssClass: objType + objId + styleClass
      }
    ]
    return data;
  }
  getBackgroundStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "background",
        value: null,
        label: "Background",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "background",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-color",
        value: null,
        label: "Background Color",
        type: "input",
        inputType: "color",
        linkVariable: false,
        changeableKey: "backgroundColor",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-image",
        value: null,
        label: "Background Image",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "backgroundImage",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-repeat",
        value: null,
        label: "Background Repeat",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "backgroundRepeat",
        id: objId,
        from: "rightSideBar",
        options: ['repeat', 'repeat-x', 'repeat-y', 'no-repeat', 'initial', 'inherit'],
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-attachment",
        value: null,
        label: "Background Attachment",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "backgroundAttachment",
        id: objId,
        from: "rightSideBar",
        options: ['scroll', 'fixed', 'local', 'initial', 'inherit'],
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-position",
        value: null,
        label: "Background Position",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "backgroundPosition",
        id: objId,
        from: "rightSideBar",
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "background-size",
        value: null,
        label: "Background Size",
        type: "input",
        inputType: "text",
        linkVariable: false,
        changeableKey: "backgroundSize",
        id: objId,
        from: "rightSideBar",
        propType: 'backStyle',
        cssClass: objType + objId + styleClass
      },
    ]
    return data;
  }
  getPaddingStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "padding",
        value: null,
        label: "padding",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "padding",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'paddingStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-left",
        value: null,
        label: "padding-left",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingLeft",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'paddingStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-top",
        value: null,
        label: "padding-top",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingTop",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'paddingStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-right",
        value: null,
        label: "padding-right",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingRight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'paddingStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-bottom",
        value: null,
        label: "padding-bottom",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingBottom",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'paddingStyle',
        cssClass: objType + objId + styleClass
      }
    ]
    return data;
  }
  getCommonStyles(objId, objType, styleClass) {
    const data = [
      {
        name: "font-size",
        value: null,
        label: "font-size",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "fontSize",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "font-style",
        value: null,
        label: "Font Style",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "fontStyle",
        id: objId,
        from: "rightSideBar",
        options: ['inherit', 'initial', 'italic', 'normal', 'oblique', 'revert', 'unset'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "font-color",
        value: null,
        label: "Font color",
        type: "input",
        inputType: "color",
        linkVariable: false,
        changeableKey: "fontColor",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "text-align",
        value: null,
        label: "Align",
        type: "select",
        inputType: "text",
        linkVariable: false,
        changeableKey: "textAlign",
        id: objId,
        from: "rightSideBar",
        options: ['left', 'center', 'right'],
        propType: 'textStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "color",
        value: null,
        label: "Background",
        type: "input",
        inputType: "color",
        linkVariable: false,
        changeableKey: "color",
        id: objId,
        from: "rightSideBar",
        // options: ['#cecece', '#000', '#fff', '#454545'],
        propType: 'backgroundStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "width",
        value: null,
        label: "width",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "width",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'style',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-left",
        value: null,
        label: "Margin-left",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginLeft",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-top",
        value: null,
        label: "Margin-top",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginTop",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-right",
        value: null,
        label: "Margin-right",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginRight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "margin-bottom",
        value: null,
        label: "Margin-bottom",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "marginBottom",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-left",
        value: null,
        label: "padding-left",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingLeft",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-top",
        value: null,
        label: "padding-top",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingTop",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-right",
        value: null,
        label: "padding-right",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingRight",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      },
      {
        name: "padding-bottom",
        value: null,
        label: "padding-bottom",
        type: "input",
        inputType: "number",
        linkVariable: false,
        changeableKey: "paddingBottom",
        id: objId,
        from: "rightSideBar",
        readonly: false,
        propType: 'displayStyle',
        cssClass: objType + objId + styleClass
      }

    ]
    return data;
  }
  public getCommonStyleSections() {
    let sections =
      [
        {
          name: "General",
          type: "generalStyles",
          properties: {
            class: true
          }
        },
        {
          name: "Flex Child",
          type: "flexChildStyles",
          properties: {
            flex: {
              properties: {
                flexGrow: true,
                flexShrink: true,
                flexBasis: true,
              }
            },
            alignSelf: true,
            flexOrder: true,
          }
        },
        {
          name: "Layout",
          type: "layoutStyles",
          properties: {
            display: true,
            flexDirection: true,
            alignItems: true,
            justifyContent: true,
            gridColumnGap: true,
            gridRowGap: true,
            flexWrap: true,
            alignContent: true,
            gridAutoFlow: true,
          }
        },
        {
          name: "Spacing",
          type: "spacingStyles",
          properties: {
            margin: {
              properties: {
                marginTop: true,
                marginBottom: true,
                marginRight: true,
                marginLeft: true,
              }
            },
            padding: {
              properties: {
                paddingTop: true,
                paddingBottom: true,
                paddingRight: true,
                paddingLeft: true,
              }
            }
          }
        },
        {
          name: "Size",
          type: "sizeStyles",
          properties: {
            width: {
              properties: {
                minWidth: true,
                maxWidth: true,
              }
            },
            height: {
              properties: {
                minHeight: true,
                maxHeight: true,
              }
              
            },            
            overflow: true,
            objectFit: true,
            objectPosition: true
          }
        },
        {
          name: "Position",
          type: "positionStyles",
          properties: {
            position: {
              properties: {
                top: true,
                bottom: true,
                left: true,
                right: true,
              }
            },
            
            zIndex: true,
            float: true,
            clear: true,
          }
        },
        {
          name: "Typography",
          type: "typographyStyles",
          properties: {
            fontFamily: true,
            fontWeight: true,
            fontColor: true,
            fontSize: true,
            lineHeight: true,
            textAlign: true,
            fontStyle: true,
            textDecoration: true,
            letterSpacing: true,
            textIndent: true,
            columnCount: {
              properties: {
                columnGap: true,
                columnRuleStyle:true,
                columnRuleWidth:true,
                columnRuleColor:true,
                columnSpan:true,
              }
            },
            whiteSpace: true,
            textTransform:true,
            direction:true,
            textShadow: true,
          }
        },
        {
          name: "Borders",
          type: "borderStyles",
          properties: {
            radius: {
              properties: {
                radiusTopLeft: true,
                radiusTopRight: true,
                radiusBottomLeft: true,
                radiusBottomRight: true,

              },
            },
            border: {
              properties: {
                borderStyle: true,
                borderColor: true,
                borderWidth: true,
                borderTop: {
                  properties: {
                    borderTopStyle: true,
                    borderTopColor: true,
                    borderTopWidth: true,
                  }
                },
                borderBottom: {
                  properties: {
                    borderBottomStyle: true,
                    borderBottomColor: true,
                    borderBottomWidth: true,
                  }
                },
                borderRight: {
                  properties: {
                    borderRightStyle: true,
                    borderRightColor: true,
                    borderRightWidth: true,
                  }
                },
                borderLeft: {
                  properties: {
                    borderLeftStyle: true,
                    borderLeftColor: true,
                    borderLeftWidth: true,
                  }
                },
              }
            }
            
          }
        },
        {
          name: "Backgrounds",
          type: "backgroundStyles",
          properties: {
            backgroundColor: true,
            backgroundClip: true,
            background: {
              properties: {
                backgroundImage: true,
                backgroundSize: true,
                backgroundPosition: true,
                backgroundRepeat: true,
                backgroundAttachment: true,
              }
            }
          }
        },
        {
          name: "Effects",
          type: "effectsStyles",
          properties: {
            blending: true,
            opacity: true,
            outline: {
              properties: {
                outlineStyle: true,
                outlineWidth: true,
                outlineOffset: true,
                outlineColor: true
              }
            },
            boxShadow: true,
            transform: true,
            transition: true,
            filter: true,
            backdropFilter: true,
            cursor:true,
          }
        },

      ]
    return sections;
  }
  applyFontFamily(value) {
    const excludedFonts = ['Buda', 'Coda Caption', 'Molle', 'Sunflower', 'UnifrakturCook'];
    if (!(excludedFonts.includes(value))) {
      let linkNode = document.createElement('link');
      linkNode.rel = 'stylesheet';
      linkNode.href = `https://fonts.googleapis.com/css2?family=${value}&display=swap`;
      document.getElementsByTagName('head')[0].appendChild(linkNode);
    }
  }

  setSectionPropertyValue(field: any, section: any, tagName?: string) {
    let values: { [key: string]: any } = {};
    let propKeys = Object.keys(section.properties);
    propKeys.forEach((el: string) => {
      let key = el;
      if (typeof section.properties[el] == 'object') {
        this.setSectionPropertyValue(field, section.properties[el], tagName);
      }
      if (tagName && field && field[key + tagName]) {
        values[el] = field[key + tagName];
      }
      else if (!tagName && field && field[key]) {
        values[el] = field[key]
      }
    })
    section['values'] = values;
    return section;
  }
}
