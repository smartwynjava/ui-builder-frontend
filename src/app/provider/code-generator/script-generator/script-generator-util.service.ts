import { Injectable } from '@angular/core';
import { ComponentConfig, FieldConfig } from 'src/app/angularMaterial/field.interface';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { EventsCodeGeneratorService } from '../events-code-generator.service';

@Injectable({
  providedIn: 'root'
})
export class ScriptGeneratorUtilService {

  constructor(
    private eventCodeGenerator: EventsCodeGeneratorService
  ) { }

  checkIfExpressionAttached(prop: FieldConfig) {
    return prop.linkVariable && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression";
  }

  checkIfVariableAttached(prop: FieldConfig) {
    return prop.linkVariable && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable";
  }

  checkTypeOfData(data: any) {
    return ((typeof (data) === 'object') || (typeof (data) === 'boolean') || (!isNaN(Number(data.toString()))) || (data.includes('this.')));
  }

  getValueBasedOnType(data: any) {
    if (this.checkTypeOfData(data)) {
      return data;
    }
    else {
      return `'${data}'`;
    }
  }

  expToHTML(value: string): string {
    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{([\w.]+)}}/g, "$1");
  }

  getEventPropertiesOfWidget(widget: FieldConfig): FieldConfig[] {
    let eventProps: FieldConfig[] = [];
    for (let i = 0; i < PROPERTY_TYPES?.length; i++) {
      const proptype = PROPERTY_TYPES[i];
      for (let j = 0; j < widget[proptype]?.length; j++) {
        const property = widget[proptype][j];
        if (this.eventCodeGenerator.eventObj.includes(property.name) || property.type === 'events') {
          eventProps.push(property);
        }
      }
    }
    return eventProps;
  }


  getConfigObject(comp: ComponentConfig): string {
    let configStr: string = "";
    comp?.config?.forEach((prop, index) => {
      if (this.checkIfVariableAttached(prop)) {
        let variableValue = `this.${this.expToHTML(prop.value)}`;
        configStr += `${prop.label}:${this.getValueBasedOnType(variableValue)}`;
      }
      else if (this.checkIfExpressionAttached(prop)) {
        configStr += `${prop.label}:${prop.value}`;
      }
      else {
        if (prop.functype && prop.value) {
          //deal with functions over here
          configStr += `${prop.label}:this.${prop.value}`
        }
        else if (prop.value) {
          configStr += `${prop.label}:${this.getValueBasedOnType(prop.value)}`;
        }
      }
      if (prop.value && index + 1 < comp?.config?.length) {
        configStr += ',';
      }
    })
    return '{' + configStr + '}';
  }
  
  addComponentInjectionInConstructor(scriptData: string, key: string, injectionToadd: string): string {
    const startIndexC = scriptData.indexOf('constructor(') + `constructor(`.length;
    let lastIndexC = scriptData.indexOf(') {', startIndexC);
    let constructorParams = "";
    if (lastIndexC < 0) {
      lastIndexC = scriptData.indexOf('){', startIndexC);
    }
    if (startIndexC >= 0 && lastIndexC >= 0) {
      constructorParams = scriptData.substring(startIndexC, lastIndexC);
    }
    if (startIndexC >= 0 && constructorParams?.indexOf(key) < 0) {
      scriptData = scriptData.replace('constructor(', 'constructor(' + `${injectionToadd}`);
    }
    return scriptData;
  }

}
