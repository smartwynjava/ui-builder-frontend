import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "./code-generator-utils.service";


@Injectable({
  providedIn: 'root'
})
export class FlexPropertiesCodeGeneratorService {

  
  private fxFlexProps = ['fxFlexFill', 'fxFlex', 'fxFlexOrder', 'fxFlexOffset', 'fxFlexAlign']
  private responiveSuffixesLabels = ['', 'xs', 'sm', 'md', 'lg', 'xl', 'lt-sm', 'lt-md', 'lt-lg', 'lt-xl', 'gt-xs', 'gt-sm', 'gt-md', 'gt-lg'];
  private responiveSuffixesName = ['', 'Xs', 'Sm', 'Md', 'Lg', 'Xl', 'LtSm', 'LtMd', 'LtLg', 'LtXl', 'GtXs', 'GtSm', 'GtMd', 'GtLg'];

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService
  ) { }

  generateFlexChildString(field, subType, tagName) {
    let str = '';
    let flexProp = [];
    field.properties.forEach(prop => {
      if (prop.propType.includes('containerfxFlex') && prop.flexType !== undefined) {
        flexProp.push(prop);
      }
    })
    for (let i = 0; i < flexProp.length; i++) {
      if (tagName !== '') {
        let key = flexProp[i].name + tagName
        if (field[key] && flexProp[i].flexType) {
          if (key === flexProp[i].changeableKey) {
            str += this.addFlexChildTagsCode(field, flexProp[i].name, tagName);
          }
        }
      }
      else {
        let key = flexProp[i].name
        if (field[key]) {
          if (key === flexProp[i].changeableKey) {
            str += this.addFlexChildTagsCode(field, flexProp[i].name, tagName);
          }
        }
      }
    }
    return str.trim();
  }

  addFlexChildTagsCode(field: any, property, tagName) {
    let displayProp;
    let str = "";
    this.fxFlexProps.forEach(f => {
      if (f === property) {
        str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, property, "properties", property, tagName);
      }
    })
    for (let i = 1; i < this.responiveSuffixesName.length; i++) {
      if (property.includes(this.responiveSuffixesName[i])) {
        let index = property.indexOf(this.responiveSuffixesName[i]);
        displayProp = property.slice(0, index) + '.' + this.responiveSuffixesLabels[i];
        if (field[property + tagName]) {
          str += this.codeGeneratorUtilsService.returnbindedAttributeTags(field, property, "properties", displayProp, tagName);
        }
      }
    }
    return str.trim();
  }

  addFlexResponsiveProps(field:any,property,display?){
    let str="";
    for(let i = 0 ; i < this.responiveSuffixesLabels.length ; i++){
      if(this.responiveSuffixesName[i]===""){
        if(display){
          str+= this.codeGeneratorUtilsService.returnbindedAttribute(field,property,"properties",display)
        }
        else{
          str+= this.codeGeneratorUtilsService.returnbindedAttribute(field,property,"properties",property)
        }
      }
      else{
        if(display){
          str+= this.codeGeneratorUtilsService.returnbindedAttribute(field,property+this.responiveSuffixesName[i],"properties",display+'.'+this.responiveSuffixesLabels[i]);
        }
        else{
          str+= this.codeGeneratorUtilsService.returnbindedAttribute(field,property+this.responiveSuffixesName[i],"properties",property+'.'+this.responiveSuffixesLabels[i]);
        }
      }
    }
    return str.trim();
  }
}