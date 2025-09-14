import { Injectable } from "@angular/core";
import { WidgetTag } from "../data/input";


@Injectable({
  providedIn: 'root'
})
export class CodeGeneratorUtilsService {

  exp = '';
  globalObj = ['customName', 'customLabel', 'forForm', 'accessKey', 'dirname', 'lang', 'translate']

  constructor(
  ) { }

  getClassFromTag(tagsObj: WidgetTag, tag: string) {
    return Object.values(tagsObj).find(t => t.tagName === tag).cssClassName.replace(/\./, '');
  }

  parseVariableForBinding(variable) {
    let startIndex = variable.indexOf("{{");
    let endIndex = variable.indexOf("}}", startIndex);
    return variable.slice(startIndex + 2, endIndex);
  }

  expToHTML(value) {
    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{((['a-z|A-Z|0-9|_[]]*)*)}}/g, "$1")
  }

  addStyle(field: any, tagName) {
    let str = '';
    if (field['style' + tagName]) {
      str += `style="${field['style' + tagName].trim()}"`;
      str = str.trim();
    }
    return str.trim();
  }

  addHideRequireMarkerAtteribute(field) {
    let str = '';
    if (field.requireMarker)
      str += `hideRequiredMarker="${field.requireMarker}"`
    return str.trim();
  }

  generateFormControlStr(field, type) {
    var str = '';
    if (field.formControl && type === '') {
      str += `[formControl]= "${field.formControl || (field.type + field.id)}"`;
    }
    if (field.formControl && (type === 'form' || type === 'step')) {
      str += `formControlName = "${field.formControl || (field.type + field.id)}"`;

    }
    return str.trim();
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
    let str='';
    if(extraDirectives.length>0){
      extraDirectives.forEach(dir=>{
        str= str+' '+dir;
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
          else if (property === "calenderClass") {
            element[property] ? str += '[calendarClass]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcherStart") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcher") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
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

  returnbindedAttribute(element, property, proptype, display) {
    let str = '';
    if (element && element[proptype]?.find(prop => prop.name === property) && element[proptype].find(prop => prop.name === property).value !== null && element[proptype].find(prop => prop.name === property).functype) {
      let prop = element[proptype].find(prop => prop.name === property);
      str += '[' + display + ']="' + prop.value + '()"';
    }
    else if (element && element[property] == "" && element[proptype] && element[proptype].find(prop => prop.name === property)) {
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
            element[property] ? str += display + '="' + element[property] + '"' : str = '';
          }
        }

      }

    }
    return str.trim();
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
}