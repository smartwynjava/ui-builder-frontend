import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { AngularMaterialData } from "../angularMaterialData";
import { WidgetTag } from "../data/tag";
import { EventsCodeGeneratorService } from "./events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "./flex-properties-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "./global-properties-code-generator.service";

@Injectable({
  providedIn: 'root'
})
export class CodeGeneratorUtilsService {

  exp = '';
  globalObj = ['customName', 'customLabel', 'forForm', 'accessKey', 'dirname', 'lang', 'translate']

  constructor(
  ) { }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  
  checkIfAttachedWithVariable(prop: FieldConfig) {
    return prop && prop.linkVariable && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable"
  }

  getGeneralProps(field,tag){
    let str="";
    if(field){
      str+=`${this.returnbindedAttribute(field,'title'+tag,"properties","title")}
      ${this.returnbindedAttribute(field,'dir'+tag,"properties","dir")}
      ${this.returnbindedAttribute(field,'accessKey'+tag,"properties","accessKey")}
      ${this.returnbindedAttribute(field,'tabindex'+tag,"properties","tabindex")}
      ${this.returnbindedAttribute(field,'lang'+tag,"properties","lang")}
      ${this.returnbindedAttribute(field,'translate'+tag,"properties","translate")}
      ${this.returnbindedAttribute(field,'hidden'+tag,"behavior","hidden")}
      ${this.returnbindedAttribute(field,'draggable'+tag,"behavior","draggable")}
      ${this.returnbindedAttribute(field,'contenteditable'+tag,"behavior","contenteditable")}
      ${this.returnbindedAttribute(field,'dirname'+tag,"properties","dirname")}
      ${this.returnbindedAttribute(field,'forForm'+tag,"properties","form")}
      ${this.returnbindedAttribute(field,'autofocus'+tag,"behavior","autofocus")}`
    }
    return str.trim();
  }
  getCustomStyleClass(field) {
    let str = '';
    if (field.styleClass) {
      str += `{{${field.styleClass}}}`
    }
    return str;
  }
  addFormAttr(field) {
    let str = '';
    if (field.forForm) {
      str += this.returnbindedAttribute(field,'forForm','properties','form');
    }
    return str.trim();
  }
  addfxLayout(field:any) {
    let str='';
    if(field.fxLayoutDir || field.fxLayoutDir == ''){
      str += `fxLayout="${field.fxLayoutDir} ${field.wrapping && field.wrapping!=='normal'?field.wrapping:''}"`;
    }
    if(field.fxLayoutDirXs || field.fxLayoutDirXs == ''){
      str += `fxLayout.xs="${field.fxLayoutDirXs} ${field.wrappingXs && field.wrappingXs!=='normal'?field.wrappingXs:''}"`;
    }
    if(field.fxLayoutDirSm || field.fxLayoutDirSm == ''){
      str += `fxLayout.sm="${field.fxLayoutDirSm} ${field.wrappingSm && field.wrappingSm!=='normal'?field.wrappingSm:''}"`;
    }
    if(field.fxLayoutDirMd || field.fxLayoutDirMd == ''){
      str += `fxLayout.md="${field.fxLayoutDirMd} ${field.wrappingMd && field.wrappingMd!=='normal'?field.wrappingMd:''}"`;
    }
    if(field.fxLayoutDirLg || field.fxLayoutDirLg == ''){
      str += `fxLayout.lg="${field.fxLayoutDirLg} ${field.wrappingLg && field.wrappingLg!=='normal'?field.wrappingLg:''}"`;
    }
    if(field.fxLayoutDirXl || field.fxLayoutDirXl == ''){
      str += `fxLayout.xl="${field.fxLayoutDirXl} ${field.wrappingXl && field.wrappingXl!=='normal'?field.wrappingXl:''}"`;
    }
    if(field.fxLayoutDirLtSm || field.fxLayoutDirLtSm == ''){
      str += `fxLayout.lt-sm="${field.fxLayoutDirLtSm} ${field.wrappingLtSm && field.wrappingLtSm!=='normal'?field.wrappingLtSm:''}"`;
    }
    if(field.fxLayoutDirLtMd || field.fxLayoutDirLtMd == ''){
      str += `fxLayout.lt-md="${field.fxLayoutDirLtMd} ${field.wrappingLtMd  && field.wrappingLtMd!=='normal'?field.wrappingLtMd:''}"`;
    }
    if(field.fxLayoutDirLtLg || field.fxLayoutDirLtLg == ''){
      str += `fxLayout.lt-lg="${field.fxLayoutDirLtLg} ${field.wrappingLtLg  && field.wrappingLtLg!=='normal'?field.wrappingLtLg:''}"`;
    }
    if(field.fxLayoutDirLtXl || field.fxLayoutDirLtXl == ''){
      str += `fxLayout.lt-xl="${field.fxLayoutDirLtXl} ${field.wrappingLtXl && field.wrappingLtXl!=='normal'?field.wrappingLtXl:''}"`;
    }
    if(field.fxLayoutDirGtXs || field.fxLayoutDirGtXs == ''){
      str += `fxLayout.gt-xs="${field.fxLayoutDirGtXs} ${field.wrappingGtXs && field.wrappingGtXs!=='normal'? field.wrappingGtXs :''}"`;
    }
    if(field.fxLayoutDirGtSm || field.fxLayoutDirGtSm == ''){
      str += `fxLayout.gt-sm="${field.fxLayoutDirGtSm} ${field.wrappingGtSm && field.wrappingGtSm!=='normal'?field.wrappingGtSm:''}"`;
    }
    if(field.fxLayoutDirGtMd || field.fxLayoutDirGtMd == ''){
      str += `fxLayout.gt-md="${field.fxLayoutDirGtMd} ${field.wrappingGtMd && field.wrappingGtMd!=='normal'?field.wrappingGtMd:''}"`;
    }
    if(field.fxLayoutDirGtLg || field.fxLayoutDirGtLg == ''){
      str += `fxLayout.gt-lg="${field.fxLayoutDirGtLg} ${field.wrappingGtLg && field.wrappingGtLg!=='normal'?field.wrappingGtLg:''}"`;
    }
    return str.trim();
  }
  addfxLayoutAlign(field:any) {
    let str='';
    if(field.fxLayoutAlignh || field.fxLayoutAlignh == '' || field.fxLayoutAlignv || field.fxLayoutAlignv ===''){
      str += `fxLayoutAlign = "${field.fxLayoutAlignh} ${field.fxLayoutAlignv}"`;
    }
    if(field.fxLayoutAlignhXs || field.fxLayoutAlignhXs == '' || field.fxLayoutAlignvXs || field.fxLayoutAlignvXs ===''){
      str += `fxLayoutAlign.xs = "${field.fxLayoutAlignhXs} ${field.fxLayoutAlignvXs}"`;
    }
    if(field.fxLayoutAlignhSm || field.fxLayoutAlignhSm == '' || field.fxLayoutAlignvSm || field.fxLayoutAlignvSm ===''){
      str += `fxLayoutAlign.sm = "${field.fxLayoutAlignhSm} ${field.fxLayoutAlignvSm}"`;
    }
    if(field.fxLayoutAlignhMd || field.fxLayoutAlignhMd == '' || field.fxLayoutAlignvMd || field.fxLayoutAlignvMd ===''){
      str += `fxLayoutAlign.md = "${field.fxLayoutAlignhMd} ${field.fxLayoutAlignvMd}"`;
    }
    if(field.fxLayoutAlignhLg || field.fxLayoutAlignhLg == '' || field.fxLayoutAlignvLg || field.fxLayoutAlignvLg ===''){
      str += `fxLayoutAlign.lg = "${field.fxLayoutAlignhLg} ${field.fxLayoutAlignvLg}"`;
    }
    if(field.fxLayoutAlignhXl || field.fxLayoutAlignhXl == '' || field.fxLayoutAlignvXl || field.fxLayoutAlignvXl ===''){
      str += `fxLayoutAlign.xl = "${field.fxLayoutAlignhXl} ${field.fxLayoutAlignvXl}"`;
    }
    if(field.fxLayoutAlignhGtXs || field.fxLayoutAlignhGtXs == '' || field.fxLayoutAlignvGtXs || field.fxLayoutAlignvGtXs ===''){
      str += `fxLayoutAlign.gt-xs = "${field.fxLayoutAlignhGtXs} ${field.fxLayoutAlignvGtXs}"`;
    }
    if(field.fxLayoutAlignhGtSm || field.fxLayoutAlignhGtSm == '' || field.fxLayoutAlignvGtSm || field.fxLayoutAlignvGtSm ===''){
      str += `fxLayoutAlign.gt-sm = "${field.fxLayoutAlignhGtSm} ${field.fxLayoutAlignvGtSm}"`;
    }
    if(field.fxLayoutAlignhGtMd || field.fxLayoutAlignhGtMd == '' || field.fxLayoutAlignvGtMd || field.fxLayoutAlignvGtMd ===''){
      str += `fxLayoutAlign.gt-md = "${field.fxLayoutAlignhGtMd} ${field.fxLayoutAlignvGtMd}"`;
    }
    if(field.fxLayoutAlignhGtLg || field.fxLayoutAlignhGtLg == '' || field.fxLayoutAlignvGtLg || field.fxLayoutAlignvGtLg ===''){
      str += `fxLayoutAlign.gt-lg = "${field.fxLayoutAlignhGtLg} ${field.fxLayoutAlignvGtLg}"`;
    }
    if(field.fxLayoutAlignhLtSm || field.fxLayoutAlignhLtSm == '' || field.fxLayoutAlignvLtSm || field.fxLayoutAlignvLtSm ===''){
      str += `fxLayoutAlign.lt-sm = "${field.fxLayoutAlignhLtSm} ${field.fxLayoutAlignvLtSm}"`;
    }
    if(field.fxLayoutAlignhLtMd || field.fxLayoutAlignhLtMd == '' || field.fxLayoutAlignvLtMd || field.fxLayoutAlignvLtMd ===''){
      str += `fxLayoutAlign.lt-md = "${field.fxLayoutAlignhLtMd} ${field.fxLayoutAlignvLtMd}"`;
    }
    if(field.fxLayoutAlignhLtLg || field.fxLayoutAlignhLtLg == '' || field.fxLayoutAlignvLtLg || field.fxLayoutAlignvLtLg ===''){
      str += `fxLayoutAlign.lt-lg = "${field.fxLayoutAlignhLtLg} ${field.fxLayoutAlignvLtLg}"`;
    }
    if(field.fxLayoutAlignhLtXl || field.fxLayoutAlignhLtXl == '' || field.fxLayoutAlignvLtXl || field.fxLayoutAlignvLtXl ===''){
      str += `fxLayoutAlign.lt-xl = "${field.fxLayoutAlignhLtXl} ${field.fxLayoutAlignvLtXl}"`;
    }

    return str.trim();
  }
  getMenuIdStr(str) {
    if (str.startsWith('Menu-')) {
      return str.slice(5);
    }
    return str; 
  }
  addMenuAttr(field) {
    let str = '';
    if (field.matMenu !== '') {
      let menuId = this.getMenuIdStr(field.matMenu);
      str = `[matMenuTriggerFor]="Menu${menuId}"`
    }
    return str.trim();
  }
  addMatBadgeAttr(field) {
    let str = "";
    if (field.matBadge) {
      str += `matBadge="${field.matBadge}"`;
      str += `matBadgeDescription="${field.matBadgeDescription}"`;
      str += `matBadgeSize="${field.matBadgeSize}"`;
      str += `matBadgeColor="${field.matBadgeColor}"`;
      str += `matBadgePosition="${field.matBadgePosition}"`;
      if(field.matBadgeOverlap){
        str += `matBadgeOverlap="${field.matBadgeOverlap}"`;
      }
      if(field.matbadgehidden) {
        str += `matBadgeHidden="${field.matbadgehidden}"`;
        }
        if(field.matBadgeDisabled){
        str += `matBadgeDisabled="${field.matBadgeDisabled}"`;
      }
    }
    return str.trim();
  }
  addTooltipAttr(field: any) {
    let str = '';
    if (field.matTooltip) {
      str += `matTooltip="${field.matTooltip}"`;
      str += `matTooltipPosition="${field.matTooltipPosition}"`;
      str += `matTooltipHideDelay="${field.matTooltipHideDelay}"`;
      str += `matTooltipShowDelay="${field.matTooltipShowDelay}"`;
      if(field.matTooltipClass!=='') {
        str += `matTooltipClass="${field.matTooltipClass}"`;
      }
      str += `matTooltipTouchGestures="${field.matTooltipTouchGestures}"`;
      if(field.matTooltipDisabled) {
        str += `matTooltipDisabled="${field.matTooltipDisabled}"`;
      }
      if(field.matTooltipPositionAtOrigin) {
        str += `matTooltipPositionAtOrigin="${field.matTooltipPositionAtOrigin}"`;
      }
    }
    return str.trim();
  }
  addFormnovalidate(field) {
    let str = '';
    if (field.formnovalidate) {
      str += `formnovalidate="${field.formnovalidate}"`;
    }
    return str.trim();
  }
  addFormTargetAttr(field) {
    let str = "";
    if (field.formtarget) {
      str += `formtarget="${field.formtarget}"`;
    }
    return str.trim();
  }
  addFormenctypeAttr(field) {
    let str = '';
    if (field.formenctype) {
      str += `formenctype="${field.formenctype}"`;
    }
    return str.trim();
  }
  addFormmethodAttr(field) {
    let str = '';
    if (field.formmethod) {
      str += `formmethod="${field.formmethod}"`;
    }
    return str.trim();
  }
  addFormActionAttr(field) {
    let str = '';
    if (field.formaction) {
      str += `formaction="${field.formaction}"`;
    }
    return str.trim();
  }
  addColorAttribute(field) {
    let str = '';
    if (field.matFormFieldColor) {
      str += this.returnbindedAttribute(field,"matFormFieldColor","properties","color");
      // str += `color="${field.matFormFieldColor}"`;
    }
    return str.trim();
  }
  addStepperDirectives(field: any) {
    let str="";
    if(field.matStepperNext){
      str+=`matStepperNext`;
    }
    else if(field.matStepperPrevious)
    {
      str+='matStepperPrevious';
    }
    return str.trim();
  }
  addButtondirective(field) {
    let str = '';
    if (field.btnDirective) {
      switch (field.btnDirective) {
        case 'mat-button': str += 'mat-button';
          break;
        case 'mat-raised-button': str += 'mat-raised-button';
          break;
        case 'mat-flat-button': str += 'mat-flat-button';
          break;
        case 'mat-stroked-button': str += 'mat-stroked-button';
          break;
        case 'mat-icon-button': str += 'mat-icon-button';
          break;
        case 'mat-fab': str += 'mat-fab';
          break;
        case 'mat-mini-fab': str += 'mat-mini-fab';
          break;
      }
    }
    return str.trim();
  }

  getFieldClass(field: FieldConfig, tagObj: WidgetTag, tag: string) {
    return `${this.getClassFromTag(tagObj, tag)}${field.id} ${this.getClassFromBreakpoint(field, tag)}`;
  }

  private getClassFromBreakpoint(field: FieldConfig, tag: string) {
    if (tag == '') {
      tag = field?.type
    }
    return (field?.css && field?.css[tag] && field?.css[tag]['11'] && field?.css[tag]['11']?.class) ? field?.css[tag]['11']?.class : '';
  }

  getClassFromTag(tagsObj: WidgetTag, tag: string) {
    if (tagsObj) {
      return Object.values(tagsObj).find(t => t.tagName === tag)?.cssClassName.replace(/\./, '');
    }
  }

  formatItemClass(str: string): string {
    return str.replace(/\b(item\.\w+)\b/g, '{{$1}}');
  }

  getClassBindedWithItem(classStr: string): string {
    if (classStr?.indexOf('item.') >= 0) {
      return this.formatItemClass(classStr);
    }
    return classStr;
  }

  getStrDisplay1(data, property) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `item[${data[property]}]`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = flag;
      }
      else {
        str = `item[${flag}]`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      //binded
      str = data[property];
    }
    // else if(data && data[property]){
    //   str = `item['${data[property]}']`
    // }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {

      str = `item`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {

      str = data[property]
    }
    return str.trim();
  }

  getStrValue1(data, property) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `[value]="item[${data[property]}]"`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = `[value]=${flag}`
      }
      else {
        str = `[value]="item[${flag}]"`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = `[value]="${data[property]}"`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {
      str = `[value]="${data[property]}"`
    }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {
      str = `[value]="item"`
    }
    return str.trim();
  }

  getTitleValue(data, property) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `[tooltip]="item[${data[property]}]"`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = `[tooltip]=${flag}`
      }
      else {
        str = `[tooltip]="item[${flag}]"`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = `[tooltip]="${data[property]}"`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {
      str = `[tooltip]="${data[property]}"`
    }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {
      str = `[tooltip]="item"`
    }
    return str.trim();
  }

  getStrProp(data, property, display) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `[${display}]="item[${data[property]}]"`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = `[${display}]=${flag}`
      }
      else {
        str = `[${display}]="item[${flag}]"`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = `[${display}]="${data[property]}"`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {
      str = `[${display}]="${data[property]}"`
    }
    return str.trim();
  }

  addLabelButton(field) {
    let str = '';
    if (field && field.label) {
      str += ` ${this.addBindedLabels(field, "label", "properties")}`;
    }
    return str.trim();
  }

  parseVariableForBinding(variable) {
    let startIndex = variable.indexOf("{{");
    let endIndex = variable.indexOf("}}", startIndex);
    return variable.slice(startIndex + 2, endIndex);
  }

  expToHTML(value: string): string {
    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{([\w.]+)}}/g, "$1");
  }
  

  addStyle(field: any, tagName) {
    let str = '';
    if (field['style' + tagName]) {
      str += `style="${field['style' + tagName].trim()}"`;
      str = str.trim();
    }
    return str.trim();
  }
  getStrDisplay(data, property) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `item[${data[property]}]`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = flag;
      }
      else {
        str = `item[${flag}]`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      //binded
      str = data[property];
    }
    // else if(data && data[property]){
    //   str = `item['${data[property]}']`
    // }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {

      str = `item`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {

      str = data[property]
    }
    return str?.includes("{{") ? `${str}`.trim() : `{{${str}}}`.trim();
  }

  getStrMenuDisplay(data, property) {
    let str = "";
    let options = data.properties?.find(prop => prop.name === 'options');
    let prop = data.properties?.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `item[${data[property]}]`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = flag;
      }
      else {
        str = `item[${flag}]`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = data[property];
    }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {
      str = `item`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {

      str = data[property]
    }
    if (data.role == 'menuitemcheckbox') {
      str = `<mat-checkbox class="mat-menu-item">{{${str}}}</mat-checkbox>`
    }
    if (data.role == 'menuitemradio') {
      str = `<mat-radio-button>{{${str}}}</mat-radio-button>`
    }
    if (data.role != 'menuitemcheckbox' && data.role != 'menuitemradio') {
      str = `{{${str}}}`
    }
    return str.trim();
  }
  getStrValue(data, property) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `[value]="item[${data[property]}]"`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = `[value]=${flag}`
      }
      else {
        str = `[value]="item[${flag}]"`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = `[value]="${data[property]}"`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {
      str = `[value]="${data[property]}"`
    }
    else if (data && (data[property] === null || data[property] === '' || !data[property])) {
      str = `[value]="item"`
    }
    return str.trim();
  }
  addHideRequireMarkerAtteribute(field) {
    let str = '';
    if (field.requireMarker)
      str += `hideRequiredMarker="${field.requireMarker}"`
    return str.trim();
  }

  addIcon(field) {
    var str = '';
    if (field.iconListItemIcon) {
      let innerValue = this.getInnerValue(field, "iconListItemIcon", "properties")
      let ngIfValue = innerValue.includes("{{") ? `*ngIf="${innerValue.replace("{{", "").replace("}}", "")}"` : '';
      str += `<mat-icon ${ngIfValue} matListIcon> ${innerValue} </mat-icon>`
    }
    return str.trim();
  }
  getInnerValue(field: FieldConfig, propKey: string, propSet: string) {
    if (field[propSet]) {
      let varData = field[propSet].filter(prop => prop.changeableKey === propKey)[0].variable;
      if (varData && varData?.variableData) {
        let value = varData?.variableType === "expression" ? varData.variableData : varData.variableData.variableName;
        return (value).includes("{{") && (value).includes("}}") ? value : `{{${value}}}`
      } else {
        return field[propKey];
      }
    }
  }
  
  addImage(field, tag) {
    var str = '';
    if (field.listItemImage) {
      str += `<img *ngIf="item.listItemImage" matListAvatar
       ${this.addImageSource(field, 'listItemImage', tag)} />`
    }
    return str.trim();
  }
  addChild(data) {
    return data.trim();
  }
  addIdAttr(field) {
    let str = '';
    if (field.customId) {
      str += `id="${field.customId ? field.customId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }

  addBindedLabels(element: any, property: string, proptype: string) {
    let str = '';
    if (element && element[property]) {
      if (element[proptype] && element[proptype].find(prop => prop.name === property)) {
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            str += '{{' + value + '}}';

          }
          else {
            str += '{{' + this.parseVariableForBinding(prop.value) + '}}';
          }
        }
        else {
          element[property] ? str += element[property] : '';
        }

      }

    }
    return str.trim();
  }

  addExtraDirectives(field: any, extraDirectives: any) {
    let str = '';
    if (extraDirectives.length > 0) {
      extraDirectives.forEach(dir => {
        str = str + ' ' + dir;
      })
    }
    return str;
  }

  addTemplateRefAttr(field) {
    if (field.templateRef) {
      return `#${field.templateRef}`;
    }
    return '';
  }

  addMenudirective(field) {
    let str = '';
    if (field.menuType) {
      str += 'mat-icon-button';
    }
    else {
      str += 'mat-button';
    }
    return str.trim();
  }
  public calendarProps = ['showToolbar', "showCreateEventButton", "isExpanded", "isOpenDayExpanded", "activeDayIsOpen","tooltipAppendToBody"];
  returnExpressionAttribute(element, property) {
    let str = '';
    if (element && element[property]) {
      if (
        element.properties && element.properties.find(prop => prop.name === property)
      ) {

        let prop = element.properties.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            let flag = this.expToHTML(value);
            if (property === "customName") {
              str += '[' + 'name' + ']="' + flag + '"'
            }
            else if (property === "placeholderStart" || property === "placeholderEnd") {
              str += '[' + 'placeholder' + ']="' + flag + '"'
            }
            else if (property === "requiredStart" || property === "requiredEnd") {
              str += '[' + 'required' + ']="' + flag + '"'
            }
            else if (property === "disableOptionCentering") {
              str += '[disableOptionCentering]="' + flag + '"';
            }
            else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
              str += '[' + 'color' + ']="' + flag + '"'
            }
            else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
              str += '[' + 'disabled' + ']="' + flag + '"'
            }
            else if (property === "svgToggle") {
              str += '[' + 'md-svg-src' + ']="' + flag + '"';
            }
            else {
              property === "multiple" ?
                str += '[multiple]="' + flag + '"' :
                str += '[' + prop.name + ']="' + flag + '"';
            }
          }
          else {
            if (property === "customName") {
              str += '[' + 'name' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "placeholderStart" || property === "placeholderEnd") {
              str += '[' + 'placeholder' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "requiredStart" || property === "requiredEnd") {
              str += '[' + 'required' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "disableOptionCentering") {
              str += '[disableOptionCentering]="' + element[property] + '"';

            }
            else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
              str += '[' + 'color' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
              str += '[' + 'disabled' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "svgToggle") {
              str += '[' + 'md-svg-src' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "errorStateMatcherStart") {
              str += '[' + 'errorStateMatcher' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "errorStateMatcher") {
              str += '[' + 'errorStateMatcher' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else {
              property === "multiple" ?
                str += '[multiple]="' + element[property] + '"' :
                str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
          }

        }
        else {
          //simple no variable
          if (property === "customName") {
            element['name'] ? str += 'name' + '="' + element['customName'] + '"' : str = '';

          }
          if (property === "requiredStart" || property === "requiredEnd") {
            element[property] ? str += 'required' + '="' + element[property] + '"' : str = '';

          }
          else if (property === "placeholderStart" || property === "placeholderEnd") {
            element[property] ? str += 'placeholder' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "disableOptionCentering") {
            (element[property] ? str += 'disableOptionCentering' : str = '');

          }
          else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
            element[property] ? str += 'color' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
            element[property] ? str += 'disabled' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "svgToggle") {
            element[property] ? str += 'md-svg-src' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "dateClass") {
            element[property] ? str += '[dateClass]' + '="' + element[property] + '"' : str = '';
          }
          else if (element.type == "checkbox" && property === "disabled") {
            element[property] ? str += '[disabled]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "calenderClass") {
            element[property] ? str += '[calendarClass]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcherStart") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcher") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
          }
          else if (this.calendarProps.includes(property)) {
            element[property] ? str += `[${property}]` + '="' + element[property] + '"' : str = '';
          }
          else {
            property === "multiple" ?
              (element[property] ? str += 'multiple' : str = '') :
              element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
          }
        }

      } else if (
        element.matFormFieldProperties &&
        element.matFormFieldProperties.find(prop => prop.name === property)
      ) {
        let prop = element.matFormFieldProperties.find(prop => prop.name === property);

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            let flag = this.expToHTML(value);
            console.log('expression or not >', flag);
            if (property === "requireMarker") {
              str += '[' + 'hideRequiredMarker' + ']=" ' + flag + ' "'
            }
            if (property === "matFormFieldColor") {
              str += '[' + 'color' + ']=" ' + flag + ' "'
            }
            else {
              str += '[' + prop.name + ']=" ' + flag + ' "'

            }
          }
          else {
            if (property === "requireMarker") {
              str += '[' + 'hideRequiredMarker' + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

            }
            if (property === "matFormFieldColor") {
              str += '[' + 'color' + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

            }
            else
              str += '[' + prop.name + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

          }
        }
        else {
          if (property === "requireMarker") {
            element[property] ? str += 'hideRequiredMarker' + '="' + element[property] + '"' : str = '';
          }
          if (property === "matFormFieldColor") {
            element[property] ? str += 'color' + '="' + element[property] + '"' : str = '';
          }
          else
            element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      } else if (
        element.validation &&
        element.validation.find(prop => prop.name === property)
      ) {
        let prop = element.validation.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression") {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            let flag = this.expToHTML(value);
            property === "required" ?
              str += '[required]="' + flag + '"' :
              str += '[' + prop.name + ']="' + flag + '"';
          }
          else {
            property === "required" ?
              str += '[required]="' + element[property] + '"' :
              str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
          }
        }
        else {
          property === "required" ?
            (element[property] ? str += 'required' : str = '') :
            element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      } else if (
        element.behavior &&
        element.behavior.find(prop => prop.name === property)
      ) {
        let prop = element.behavior.find(prop => prop.name === property);

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            let flag = this.expToHTML(value);
            str += '[' + prop.name + ']=" ' + flag + ' "';
          }
          else {
            str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
          }
        }
        else {
          element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      }

      else if (
        element.accessibility &&
        element.accessibility.find(prop => prop.name === property)
      ) {
        let prop = element.accessibility.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData && prop.value) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            let flag = this.expToHTML(value);
            if (property === "ariaLabelRadio") {
              str += '[ariaLabel]="' + flag + '"'
            }
            else if (property === "ariaLabel") {
              str += '[aria-label]="' + flag + '"'
            }
            else if (property === "arialabel") {
              str += '[aria-label]="' + flag + '"'
            }
            else if (property === "ariaLabelledby") {
              str += '[aria-labelledby]="' + flag + '"'
            }
            else if (property === "arialabelledby") {
              str += '[aria-labelledby]="' + flag + '"'
            }
            else if (property === "ariaLabelledbyRadio") {
              str += '[ariaLabelledby]="' + flag + '"'
            }
            else if (property === "ariaDescribedby") {
              str += '[aria-describedby]="' + flag + '"'
            }
            else if (property === "ariadescribedby") {
              str += '[aria-describedby]="' + flag + '"'
            }
            else if (property === "ariaDescribedbyRadio") {
              str += '[ariaDescribedby]="' + flag + '"'
            }
            else if (property === "ariaControls") {
              str += '[aria-controls]="' + flag + '"'
            }
            else if (property === "ariaDisabled") {
              str += '[aria-disabled]="' + flag + '"'
            }
            else {
              str += '[' + prop.name + ']="' + flag + '"';
            }
          }
          else {
            if (property === "ariaLabel") {
              str += '[aria-label]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "arialabel") {
              str += '[aria-label]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelRadio") {
              str += '[ariaLabel]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelledby") {
              str += '[aria-labelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "arialabelledby") {
              str += '[aria-labelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelledbyRadio") {
              str += '[ariaLabelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaDescribedby") {
              str += '[aria-describedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariadescribedby") {
              str += '[aria-describedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaDescribedbyRadio") {
              str += '[ariaDescribedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaHidden") {
              str += '[aria-hidden]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaControls") {
              str += '[aria-controls]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaDisabled") {
              str += '[aria-disabled]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else {
              str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
          }
        }
        else {
          // simple value, no var/exp
          if (property === "ariaLabel") {
            element[property] ? str += 'aria-label="' + element[property] + '"' : str = '';
          }
          else if (property === "arialabel") {
            element[property] ? str += 'aria-label="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelRadio") {
            element[property] ? str += 'ariaLabel="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelledby") {
            element[property] ? str += 'aria-labelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "arialabelledby") {
            element[property] ? str += 'aria-labelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelledbyRadio") {
            element[property] ? str += 'ariaLabelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDescribedby") {
            element[property] ? str += 'aria-describedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariadescribedby") {
            element[property] ? str += 'aria-describedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDescribedbyRadio") {
            element[property] ? str += 'ariaDescribedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaControls") {
            element[property] ? str += 'aria-controls="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaHidden") {
            element[property] ? str += 'aria-hidden="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaControls") {
            element[property] ? str += 'aria-controls="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDisabled") {
            element[property] ? str += 'aria-disabled="' + element[property] + '"' : str = '';
          }
          else {
            element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
          }
        }
      } else {
        // not found in properties
        element[property] ? str += property + '="' + element[property] + '"' : str = '';
      }
    }

    return str.trim();
  }

  returnbindedAttributeTags(element, property, proptype, display, tagName) {
    let str = '';
    let key = property + tagName;
    if (element && element[key] == "" && element[proptype] && element[proptype].find(prop => prop.changeableKey === key)) {
      let prop = element[proptype].find(prop => prop.changeableKey === key);
      if (prop.variable && prop.variable.variableData) {
        if (prop.variable.variableType === 'expression') {
          this.exp = '';
          let value = prop.variable.variableData.trim();
          // if(this.checkExpressionOrNot(value)){
          let flag = this.expToHTML(value);
          str += '[' + display + ']="' + flag + '"';
        }
        else {
          if (prop.variable.pipes !== undefined) {
            let pipedStr = this.parseVariableForBinding(prop.value)
            let pipes = prop.variable.pipes;
            pipes.forEach(pipe => {
              pipedStr += '|' + pipe.pipeName;

            });
            str += '[' + display + ']="' + pipedStr + '"';

          }
          else
            // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
            str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

        }
      }
    }
    else if (element && element[key] && element[key] !== "unset") {
      if (element[proptype] && element[proptype].find(prop => prop.changeableKey === key)) {
        let prop = element[proptype].find(prop => prop.changeableKey === key);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '[' + display + ']="' + flag + '"';

          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
          // let variableValue = this.getValueOfVariable(prop.variable.variableData,this.parseVariableForBinding(prop.value));

        }
        else {
          if (property === "required") {
            str += 'required'
          }
          else {
            element[key] ? str += display + '="' + element[key] + '"' : str = '';
          }
        }

      }

    }
    return str.trim();
  }

  returnBindedAttributeForInputProps(element: FieldConfig, propertyKey: string, propType: string, display: string, comparisonKey: string) {
    let str = "";
    if (element && element[propType] && propertyKey) {
      let property = element[propType]?.find(prop => {
        if (comparisonKey) {
          return prop[comparisonKey] === propertyKey;
        }
        return prop.changeableKey === propertyKey;
      });
      if (property && property.value !== null) {
        //check if it is a function bindable property
        if (property.functype) {
          str += '[' + display + ']="' + property.value + '()"';
        }
        //check if variable/expression binded
        else if (element[propertyKey] && property.variable?.variableData) {
          //check if expression is binded
          if (property.variable.variableType === "expression") {
            let value = property.variable.variableData.trim();
            let flag = this.expToHTML(value);
            str += '[' + display + ']="' + flag + '"';
          }
          //check if variable is binded
          else {
            //check if pipes are attached or not
            if (property.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(property.value)
              let pipes = property.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              str += '[' + display + ']="' + this.parseVariableForBinding(property.value) + '"';

          }
        }
        else if (element[propertyKey] && property[comparisonKey] === "required") {
          str += 'required'
        }
        else if (element[propertyKey]) {
          //boolean type variable => dont need to wrap them.
          if (property.type == "checkbox") {
            str += '[' + display + ']' + '="' + element[propertyKey] + '"';
          }
          //string type variable=> wrap them in single quotes
          if (["input", "select"].includes(property.type)) {
            str += '[' + display + ']' + `="'` + element[propertyKey] + `'"`;
          }

        }
      }
    }
    return str.trim();
  }
  
  returnbindedAttribute(element, property, proptype, display, componentInputProp?) {
    let str = '';
    if (element && element[proptype]?.find(prop => prop.name === property) && element[proptype].find(prop => prop.name === property).value !== null && element[proptype].find(prop => prop.name === property).functype) {
      let prop = element[proptype].find(prop => prop.name === property);
      str += '[' + display + ']="' + prop.value + '()"';
    }
    else if (element && element[property] === "" && element[proptype] && element[proptype].find(prop => prop.name === property)) {
      let prop = element[proptype].find(prop => prop.name === property);
      if (prop.variable && prop.variable.variableData) {
        if (prop.variable.variableType === 'expression') {
          this.exp = '';
          let value = prop.variable.variableData.trim();
          // if(this.checkExpressionOrNot(value)){
          let flag = this.expToHTML(value);
          str += '[' + display + ']="' + flag + '"';
        }
        else {
          if (prop.variable.pipes !== undefined) {
            let pipedStr = this.parseVariableForBinding(prop.value)
            let pipes = prop.variable.pipes;
            pipes.forEach(pipe => {
              pipedStr += '|' + pipe.pipeName;

            });
            str += '[' + display + ']="' + pipedStr + '"';

          }
          else
            // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
            str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

        }
      }
    }
    else if (element && element[property] && element[property] !== "unset") {
      if (element[proptype] && element[proptype].find(prop => prop.name === property)) {
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = element[prop.changeableKey]?.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '[' + display + ']="' + flag + '"';

          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
          // let variableValue = this.getValueOfVariable(prop.variable.variableData,this.parseVariableForBinding(prop.value));

        }
        else {
          if (property === "required") {
            str += 'required'
          }
          else {
            if(componentInputProp){
              element[property] ? str += '[' + display + ']' + '="' + element[property] + '"' : str = '';
            }
            else{
              element[property] ? str += display + '="' + element[property] + '"' : str = '';
            }
          }
        }

      }
    }

    if (property == "multiple" && element.type == "matList") {
      str += '[' + property + ']' + '=' + element[property];
    }
    
    return str.trim();
  }
  getAssetImageSourceCode(field, propKey: string): string {
    let str = "";
    if (field[propKey]) {
      let url = field[propKey].url;
      if (url) {
        str = `src="${url}"`
      }
    }
    return str;
  }
  addNgIfTags(field, tagName) {
    let str = '';
    let prop = field.properties.find(prop => prop.changeableKey === 'ngIF' + tagName);
    if (field && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression" && prop.variable.variableData !== '') {
      this.exp = '';
      let value = prop.variable.variableData.trim();
      let flag = this.expToHTML(value);
      str += '*ngIf="' + flag + '"';
    }
    else if (field && field['ngIF' + tagName] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData !== null) {
      str += '*ngIf="' + prop.variable.variableData.variableName + '"';
    }
    else if (field && field['ngIF' + tagName]) {
      str += '*ngIf="' + field['ngIF' + tagName] + '"';
    }

    return str.trim();
  }
  addImageSource(field, propKey, tagName) {
    if (field[propKey + tagName]) {
      let str = '';
      let src = field[propKey + tagName];
      if (src.type == 'Asset') {
        let imgName = src.fileData.name;
        str = `src="images/${imgName}"`
      }
      else if (src.type == 'Url') {
        let propIndex = field.properties.findIndex(p => p.changeableKey == (propKey + tagName));
        if (propIndex > 0) {
          let variableData = field.properties[propIndex].variable.variableData;
          if (variableData && typeof variableData == "object") {
            if (variableData.variableName) {
              str += `[src] = "${variableData.variableName}"`
            } else {
              str = `src="${src.url}"`;
            }
          } else {
            str = `src="${src.url}"`;
          }
        }
      } else if (typeof src === 'string') {
        str += `[src] = "${src}"`
      }
      else return '';
      return str;
    }
    else return '';
  }
  generateFormControlStrChip(field, type) {
    var str = '';
    if (field.formControl && field.objectType && field.objectType !== "autocomplete" && type === "form") {
      str += `formControlName = "${field.formControl || (field.type + field.id)}"`;
    }
    else if (field.formControl && field.objectType && field.objectType !== "autocomplete" && type === "") {
      str += `[formControl] = "${field.formControl || (field.type + field.id)}"`;
    }
    return str.trim();
  }
  addmatChipListStacked(field: any) {
    let str = '';
    if (field.matChipListStacked) {
      str += `[ngClass]="'mat-chip-list-stacked'" aria-orientation="vertical"`;
    }
    return str.trim();
  }
  returnNgForAttr(field: any) {
    let str = '';
    if (field) {
      if (field.options && field.options.length !== 0 && field.properties.find(prop => prop.changeableKey === 'options').variable && (field.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
        let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
        str += `*ngFor="let item of ${optionss}"`;
      }
    }
    return str.trim();
  }
  returnOptionDisplayKey(field: any) {
    let str = '';
    if (field && field.options && field.options.length !== 0) {
      if (field.optionDisplayKey &&
        field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable
        && (field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData === '' || field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData === null)) {
        str += `{{${field.optionDisplayKey}}}`;
      }
      else if (field.optionDisplayKey === null || field.optionDisplayKey === '' || field.optionDisplayKey === undefined || field.options === '') {
        str += `{{item}}`;
      }
      else if (field.optionDisplayKey && field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable
        && (field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData !== null)) {
        str += `{{${field.optionDisplayKey}}}`;
      }

    }
    return str.trim();
  }
  returnSelectedValueKey(field: any) {
    let str = '';
    if (field && field.options && field.options.length !== 0) {
      if (field.selectedValueKey &&
        field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable
        && ((field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData === ''
          || field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData === null))) {
        if (field.selectedValueKey.includes('item')) {
          str += `${field.selectedValueKey}`
        }
        else {
          str += field.selectedValueKey;
        }
      }
      else if (field.selectedValueKey === null || field.selectedValueKey === '' || field.selectedValueKey === '' || field.selectedValueKey === undefined || field.options === '') {
        str += `item`;
      }
      else if (field.selectedValueKey && field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable
        && (field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData !== null)) {
        str += field.selectedValueKey;
      }

    }
    if (str) {
      return `[value]="` + str + `"`;
    }
    else {
      return str.trim();
    }
  }
  returnStyleClass(field) {
    
  }
  addChipIconStr(field) {
    let str = '';
    if (field && field.properties && field.properties.find(prop => prop.name === "removable")) {
      let prop = field.properties.find(prop => prop.name === "removable");
      if (prop.variable && prop.variable.variableData && (prop.variable.variableData !== '' || prop.variable.variableData !== null)) {
        if (prop.variable.variableType === "expression")
          str += `    <mat-icon
        matChipRemove *ngIf="${this.expToHTML(prop.variable.variableData)}">${this.geticon(field)}</mat-icon>`;
        else if (prop.variable.variableType === "exVariable")
          str += `    <mat-icon
        matChipRemove *ngIf="${this.parseVariableForBinding(prop.value)}">${this.geticon(field)}</mat-icon>`;

      }
      else if (field && field.removable && field.removable === true) {
        str += `    <mat-icon
        matChipRemove>${this.geticon(field)}</mat-icon>
        `
      }
    }

    return str.trim();
  }
  geticon(field) {
    let str = "";
    if (field && field.properties && field.properties.find(prop => prop.name === "icon")) {
      let prop = field.properties.find(prop => prop.name === "icon");
      if (prop.variable && prop.variable.variableData && (prop.variable.variableData !== '' || prop.variable.variableData !== null)) {
        if (prop.variable.variableType === "expression")
          str += `{{${this.expToHTML(prop.variable.variableData)}}}`;
        else if (prop.variable.variableType === "exVariable")
          str += `{{${this.expToHTML(prop.value)}}}`;

      }
      else if (field.icon) {
        str += `${field.icon}`;
      }

    }
    return str.trim();
  }
  returnValueKeyF(field: any,key) {
    let str = '';
    if (field && field.optionsAutocomplete && field.optionsAutocomplete.length !== 0) {
      if (field.properties.find(prop => prop.changeableKey === key).variable
        && (field.properties.find(prop => prop.changeableKey === key).variable.variableData === '' || field.properties.find(prop => prop.changeableKey === key).variable.variableData === null)) {
        str += field[key];
      }
      else if (field[key] === null || field.optionsAutocomplete === '') {
        str += `item`;
      }
      else if (field.properties.find(prop => prop.changeableKey === key).variable
        && (field.properties.find(prop => prop.changeableKey === key).variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === key).variable.variableData !== null)) {
        str += field[key];
      }

    }
    if (str) {
      return `[value]="` + str + `"`;
    }
    else {
      return str.trim();
    }
  }
  returnNgForAttrFiltered(field: any) {
    let str = '';
    if (field) {
      if (field.optionsAutocomplete && field.optionsAutocomplete.length !== 0 && field.properties.find(prop => prop.changeableKey === 'optionsAutocomplete').variable && (field.properties.find(prop => prop.changeableKey === 'optionsAutocomplete').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'optionsAutocomplete').variable.variableData !== null)) {
        let optionss = field.properties.find(prop => prop.changeableKey === 'optionsAutocomplete').variable.variableData.variableName;
        str += `*ngFor="let item of ${optionss}"`;
      }
    }
    return str.trim();
  }
  returnDisplayKeyF(field: any, key = "optionDisplayKey") {
    let str = '';
    if (field && field.optionsAutocomplete && field.optionsAutocomplete.length !== 0) {
      if (field.properties.find(prop => prop.changeableKey === key).variable
        && (field.properties.find(prop => prop.changeableKey === key).variable.variableData === '' || field.properties.find(prop => prop.changeableKey === key).variable.variableData === null)) {
        str += `{{${field[key]}}}`;
      }
      else if (field[key] === null || field.optionsAutocomplete === '') {
        str += `{{item}}`;
      }
      else if (field.properties.find(prop => prop.changeableKey === key).variable
        && (field.properties.find(prop => prop.changeableKey === key).variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === key).variable.variableData !== null)) {
        str += `{{${field[key]}}}`;
      }

    }
    return str.trim();
  }
  addDataAttr(field: any) {
    let str = '';
    if (field.dataAttr) {
      str += `data-${field.dataAttr}="${field.dataValue}"`;
    }
    return str.trim();
  }
  getClassKeyProperty(field: FieldConfig): string {
    let str = '';
    if (field['classKey']) {
      str = `[ngClass]="${field['classKey']}"`
    }
    return str.trim();
  }
  addAdvDataAttr(field: any, tag?) {
    let str = '';
    if (field["dataAttr" + tag]) {
      str += `data-${field["dataAttr" + tag]}="${field['dataValue' + tag]}"`;
    }
    return str.trim();
  }
  addNgIf(field) {
    let str = '';

    let prop = field.properties.find(prop => prop.name === "ngIF");
    if (field && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression" && prop.variable.variableData !== '') {
      this.exp = '';
      let value = prop.variable.variableData.trim();
      // if(this.checkExpressionOrNot(value)){
      let flag = this.expToHTML(value);
      str += '*ngIf="' + flag + '"';
    }
    else if (field && field.ngIF && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData !== null) {
      str += '*ngIf="' + prop.variable.variableData.variableName + '"';
    }
    else if (field && field.ngIF) {
      str += '*ngIf="' + field.ngIF + '"';
    }

    return str.trim();
  }
  addAriaControls(field) {
    let str = '';
    if (field.customId) {
      str += `aria-controls="${field.customId ? field.customId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }
  addTemplateRefAttrSideNav(field, type) {
    if (field.sideNavOrDrawer === 'sideNav') {
      if (field.templateRefLeft && type == 'left') {
        return `#${field.templateRefLeft}`;
      }
      else if (field.templateRefRight && type == 'right') {
        return `#${field.templateRefRight}`;
      }
    }
    else if (field.sideNavOrDrawer === 'drawer') {
      if (field.templateRefLeft && type == 'left') {
        return `#${field.templateRefLeft}`;
      }
      else if (field.templateRefRight && type == 'right') {
        return `#${field.templateRefRight}`;
      }
    }
    return '';
  }
  public titleCase(str) {
    str = str.toLowerCase().split(' ');
    for (var i = 0; i < str.length; i++) {
      str[i] = str[i].charAt(0).toUpperCase() + str[i].slice(1);
    }
    return str.join(' ');
  }
}