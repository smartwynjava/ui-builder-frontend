import { Injectable } from "@angular/core";
import { idGeneratorService } from "./id-generator.service";

@Injectable({
  providedIn: 'root'
})
export class NumberUtilService {

  constructor(private idGenerator: idGeneratorService){ }

  isNumeric(value: string) {
    return !new RegExp(/[^\d]/g).test(value.trim());
  }

  isNumber(value: string | number): boolean {
    return ((value != null) &&
      (value !== '') &&
      !isNaN(Number(value.toString())));
  }

  isNum(v) {
    return !isNaN(parseFloat(v)) && isFinite(v)
  }
  
  getRandomNumber() {
    let id = (): string => { return this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 999) };
    return id();
  }

  convertToNumber(variable: string): number {
    return parseInt(variable?.replace("px", ""));
  }
}