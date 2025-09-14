import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "./code-generator-utils.service";


@Injectable({
  providedIn: 'root'
})
export class GlobalPropertiesCodeGeneratorService {
  globalProperties = ['customName', 'customLabel', 'forForm', 'accessKey', 'dirname', 'lang', 'translate','dir']

  globalPropsMapping = {
    dir: 'dir',
    lang: 'lang',
    translate: 'translate',
    forForm: 'form',
    accessKey: 'accessKey',
    customName: 'name',
    dirname: 'dirname',
  }

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService
  ) { }

  generateGlobalAttrString(field, subType, tagName) {
    let str = '';
    let globalProp = [];
    field.properties.forEach(prop => {
      if (prop.propType == 'globalProp') {
        globalProp.push(prop);
      }
    })
    for (let i = 0; i < globalProp.length; i++) {
      if (tagName !== '') {
        let key = globalProp[i].name + tagName
        if (field[key] && globalProp[i].globalType) {
          if (key === globalProp[i].changeableKey) {
            if (this.globalProperties.includes(globalProp[i].name)) {
              if (field[key] && this.globalPropsMapping[globalProp[i].name]) {
                str += " " + (this.globalPropsMapping[globalProp[i].name] + '= "' + field[key] + '"');
              }
            }
            else if (globalProp[i].name === 'dataAttr') {

              str += `data-${field['dataAttr' + tagName]}="${field['dataValue' + tagName]}"`;
            }
            else if (globalProp[i].name === 'customId') {
              str += `id="${field['customId' + tagName] ? field['customId' + tagName] : field.id ? field.id : ''}"`;
            }
            else if (globalProp[i].name === 'ngIF') {
              str += this.codeGeneratorUtilsService.addNgIfTags(field, tagName)
            }
            else if (globalProp[i].name === 'title') {
              str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, "title", "properties", "title", tagName);
            }
            else if (globalProp[i].name === 'tabindex') {
              str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, "tabindex", "properties", "tabindex", tagName);
            }
            else if (globalProp[i].name === 'dirname') {
              str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, "dirname", "properties", "dirname", tagName);
            }
            else if (globalProp[i].name === 'spellcheck') {
              str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, "spellcheck", "properties", "spellcheck", tagName);
            }
          }
        }
      }
      else {
        let key = globalProp[i].name
        if (field[key]) {
          if (key === globalProp[i].changeableKey) {
            if (this.globalProperties.includes(globalProp[i].name)) {
              if (field[key] && this.globalPropsMapping[globalProp[i].name]) {
                str += " " + (this.globalPropsMapping[globalProp[i].name] + '= "' + field[key] + '"');
              }
            }
            else if (globalProp[i].name === 'dataAttr') {

              str += `data-${field.dataAttr}="${field.dataValue}"`;
            }
            else if (globalProp[i].name === 'customId') {
              str += `id="${field.customId ? field.customId : field.id ? field.id : ''}"`;
            }
            else if (globalProp[i].name === 'ngIF') {
              str += this.codeGeneratorUtilsService.addNgIfTags(field, tagName)
            }
            else if (globalProp[i].name === 'title') {
              str += this.codeGeneratorUtilsService.returnbindedAttribute(field, "title", "properties", "title");
            }
            else if (globalProp[i].name === 'tabindex') {
              str += this.codeGeneratorUtilsService.returnbindedAttribute(field, "tabindex", "properties", "tabindex");
            }
            else if (globalProp[i].name === 'dirname') {
              str += this.codeGeneratorUtilsService.returnbindedAttribute(field, "dirname", "properties", "dirname");
            }
            else if (globalProp[i].name === 'spellcheck') {
              str += this.codeGeneratorUtilsService.returnbindedAttribute(field, "spellcheck", "properties", "spellcheck");
            }
          }
        }
      }
    }
    return str.trim();
  }

  getGeneralProps(field,tag){
    let str="";
    if(field){
      str+=`${this.codeGeneratorUtilsService.returnbindedAttribute(field,'title'+tag,"properties","title")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'dir'+tag,"properties","dir")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'accessKey'+tag,"properties","accessKey")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'tabindex'+tag,"properties","tabindex")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'lang'+tag,"properties","lang")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'translate'+tag,"properties","translate")}       
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'hidden'+tag,"behavior","hidden")}       
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'draggable'+tag,"behavior","draggable")}       
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'contenteditable'+tag,"behavior","contenteditable")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'dirname'+tag,"properties","dirname")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'forForm'+tag,"properties","form")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field,'autofocus'+tag,"behavior","autofocus")}`
    }
    return str.trim();
  }

}