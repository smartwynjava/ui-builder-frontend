import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";

@Injectable({
  providedIn: 'root'
})
export class ObjectUtilService {

  findObj(arr: any[], itemId: number|string, nestingKey: string) {
    return arr.reduce((a, item) => {
      if (a) {
        return a
      };
      if (typeof item.customId == 'number') {
        if (item.customId == itemId) {
          return item;
        }
      }
      if (typeof item.customId == 'string') {
        if (item.customId == itemId.toString()) {
          return item;
        }
      }

      if (item[nestingKey] && typeof item[nestingKey] == 'object') {
        return this.findObj(item[nestingKey], itemId, nestingKey);
      }
    }, null)
  };

  findObjID(arr: any[], itemId: number|string, nestingKey: string) {
    return arr.reduce((a, item) => {
      if (a) {
        return a
      };
      if (item.id == itemId) {
        return item;
      }
      if (item[nestingKey] && typeof item[nestingKey] == 'object') {
        return this.findObjID(item[nestingKey], itemId, nestingKey);
      }
    }, null)
  };

  //return variable type and value simplified
  // list  case p[0]
  // object case1 p['sd']
  // object case2 p.sd
  // object list case1 p[0].sd
  // object list case2 p[0]['sd']
  objectOrList(value) {
    if (value === false || value === true) {
      return { index: '', type: 'simple', value: value };
    }
    value = value.trim();
    let regexForlist = /\[[0-9]\]/;
    let simpleObject1 = /(\['+[a-zA-Z0-9]+'\])/;
    let simpleObject2 = /[.]+[a-zA-Z_-]+\d{0,}/;
    let listObject1 = /\[[0-9]\]+\.+[a-zA-Z_-]+\d{0,}/
    let listObject2 = /(\[[0-9]\])(\['+[a-zA-Z0-9]+'\])/;
    if (listObject1.test(value)) {
      //list objet case 1 var[0].key
      let key = value.slice(value.indexOf(`.`) + 1, value.length);//key
      let index = value.slice(value.indexOf('[') + 1, value.indexOf(']'));
      let val = value.slice(0, value.indexOf(`[`));
      return { index: index, key: key, type: 'objectList', value: val };
    }
    else if (listObject2.test(value)) {
      //list object case 2 var[0]['key']
      let key = value.slice(value.indexOf(`['`) + 2, value.indexOf(`']`));//key
      let index = value.slice(value.indexOf('[') + 1, value.indexOf(']'));
      let val = value.slice(0, value.indexOf(`[`));
      return { index: index, key: key, type: 'objectList', value: val };

    }
    else if (simpleObject1.test(value)) {
      //object case 1
      let index = value.slice(value.indexOf(`['`) + 2, value.indexOf(`']`));
      let val = value.slice(0, value.indexOf(`['`));
      return { index: index, type: 'object', value: val };
    }

    else if (simpleObject2.test(value)) {
      //object case 2
      let index = value.slice(value.indexOf(`.`) + 1, value.length);
      let val = value.slice(0, value.indexOf(`.`));
      return { index: index, type: 'object', value: val };
    }
    else if (regexForlist.test(value)) {
      //list simple
      let index = value.slice(value.indexOf('[') + 1, value.indexOf(']'));
      let val = value.slice(0, value.indexOf('['));
      if (!Number.isNaN(Number(index))) {
        return { index: Number(index), type: 'list', value: val };
      }
    }
    else {
      return { index: '', type: 'simple', value: value };
    }
  }

  findIndexFromList(value: any) {
    let index;
    index = value.replace(this.objectOrList(value)?.value, '').replace(/}}/g, '');
    return index;
  }

  copyObject(obj: any) {
    return JSON.parse(JSON.stringify(obj));
  }

  findExistingObject(attributes: any[], backupArray: FieldConfig[]) {
    const existingObjId = attributes.find(attr => attr.name === 'customId');
    let existingObj;
    if (existingObjId) {
      existingObj = this.findObj(backupArray, Number(existingObjId.value.trim()), 'value');
    }
    return existingObj
  }

  extractAllItemClasses(str: string): string {
    const regex = /item\.(\w+)/g;
    const matches = str.match(regex);
    return matches ? matches.map(match => match.trim())?.join(' ') : []?.join(' ');
  }

  removeItemClasses(inputStr: string): string {
    const regex = /{{.*?}}|item\.\w+\s?/g;
    let itemClassRemovedStr = inputStr?.replace(regex, '')?.replace(/\s+/g, ' ').trim();
    if(itemClassRemovedStr){
      return itemClassRemovedStr;
    }
    else return inputStr;
  }
}