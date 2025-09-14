import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root'
})
export class StyleUtilService {

  removeUnit(value) {
    if (typeof value == 'string') {
      let expression = /\d+/g;
      let res = value.match(expression);
      if (!(res)) {
        return '';
      }
      let result = parseInt(res[0]);
      return (result);
    }
    return '';
  }

  getUnit(value) {
    if (value) {
      const expression = /\d+/g;
      const unit = value.replace(expression, '');
      if (unit) {
        return unit;
      }
    }
    return 'px';
  }
}