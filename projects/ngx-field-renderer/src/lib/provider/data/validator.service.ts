import { Injectable } from '@angular/core';

export enum ValidatorName {
  READONLY = "readonly",
  REQUIRED = "required",
  REQUIRED_MESSAGE = "requiredMessage",
  MIN_LENGTH = "minLength",
  MIN_LENGTH_MESSAGE = "minLengthMessage",
  MAX_LENGTH = "maxLength",
  MAX_LENGTH_MESSAGE = "maxLengthMessage",
  PATTERN = "pattern",
  PATTERN_MESSAGE = "patternMessage",
  MAX = "max",
  MIN = "min",
  SIZE = "size",
  ERROR_MATCHER = "errorMatcher",
}

const objId = new Date().getTime();
// not creating a interface/class because there could be compatibility issues in other classes
export const commonValidator = {
  linkVariable: true,
  from: "rightSideBar",
  id: objId,
  propType: "validation",
};

const VALIDATORS = [
  {
    ...commonValidator,
    name: "readonly",
    type: "checkbox",
    label: "Read-only",
    value: false,
    changeableKey: "readonly",
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "required",
    type: "checkbox",
    label: "Required",
    value: false,
    changeableKey: "required",
    addToValidators: true,
  },
  {
    ...commonValidator,
    name: "requiredMessage",
    value: null,
    label: "Required error Message",
    type: "input",
    inputType: "text",
    changeableKey: "requiredMessage",
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "minLength",
    value: null,
    label: "Minimum length",
    type: "input",
    inputType: "number",
    changeableKey: "minLength",
    readonly: false,
    addToValidators: true,
  },
  {
    ...commonValidator,
    name: "minLengthMessage",
    value: null,
    label: "Minimum length error message",
    type: "input",
    inputType: "text",
    changeableKey: "minLengthMessage",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "maxLength",
    value: null,
    label: "Maximum length",
    type: "input",
    inputType: "number",
    changeableKey: "maxLength",
    readonly: false,
    addToValidators: true,
  },
  {
    ...commonValidator,
    name: "maxLengthMessage",
    value: null,
    label: "Maximum length error message",
    type: "input",
    inputType: "text",
    changeableKey: "maxLengthMessage",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "pattern",
    value: null,
    label: "Pattern",
    type: "input",
    inputType: "text",
    changeableKey: "pattern",
    readonly: false,
    addToValidators: true,
  },
  {
    ...commonValidator,
    name: "patternMessage",
    value: null,
    label: "Pattern error message",
    type: "input",
    inputType: "text",
    changeableKey: "patternMessage",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "max",
    value: null,
    label: "Max",
    type: "input",
    inputType: "number",
    changeableKey: "max",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "min",
    value: null,
    label: "Min",
    type: "input",
    inputType: "number",
    changeableKey: "min",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "size",
    value: null,
    label: "Size",
    type: "input",
    inputType: "number",
    changeableKey: "size",
    readonly: false,
    addToValidators: false,
  },
  {
    ...commonValidator,
    name: "errorMatcher",
    value: "matcher",
    label: "Error Matcher",
    type: "input",
    inputType: "text",
    changeableKey: "errorMatcher",
    addToValidators: false
  }
];

@Injectable({
  providedIn: 'root'
})
export class ValidatorService {

  getValidations(validators: ValidatorName[]) {
    const validatorsObjList = [];
    validators.forEach(validator => {
      const validatorObj = VALIDATORS.find(val => val.changeableKey === validator.toString());
      if (validatorObj) {
        validatorsObjList.push({...validatorObj});
      }
    });
    return validatorsObjList;
  }

  getObjectKeysForValidationAttributes(validators: ValidatorName[]) {
    const obj: any = {};
    validators.forEach(validator => {
      obj[validator] = undefined;
    });
    return obj;
  }

  private getValidator(
    name: string,
    type: string,
    label: string,
    value: any,
    changeableKey: string,
    addToValidators: boolean,
    inputType?: string,
    readOnly?: boolean,
  ) {
    const validator: any = {
      ...commonValidator,
      name,
      value,
      label,
      type,
      changeableKey,
      addToValidators
    };
    if (readOnly !== undefined) {
      validator.readOnly = readOnly;
    }
    if (inputType) {
      validator.inputType = inputType;
    }
  }

}
