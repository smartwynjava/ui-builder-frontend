
import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { BackgroundType } from "src/app/components/sidebar/right-sidebar-style-tab/background-section/models";
import { ComponentMapperService } from "../../component-mapper";
import { styleChangeableKeyProperties } from "../style-parser/style-properties";
import { idGeneratorService } from "../../utils/id-generator.service";

@Injectable({
  providedIn: 'root'
})
export class StyleParserUtilService {

  constructor(
    private componentMapperService: ComponentMapperService,
    private idGenerator: idGeneratorService
  ) { }

  getClassfromStr(str) {
    let classActual: any = str.split('-');
    classActual.splice(classActual.length - 1, 1);
    classActual = classActual.join('-');
    classActual = '.' + classActual + '-';
    return classActual;
  }

  getTagFromClass(widget, className) {
    if (this.componentMapperService.componentMapper[widget] === undefined) {
      return null
    }
    if (widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout') {
      return (Object.values(this.componentMapperService.componentMapper[widget].getTags(widget)) as any[])
        ?.find((t: any) => t.cssClassName == className)?.tagName;
    }
    else {
      return (Object.values(this.componentMapperService.componentMapper[widget].getTags()) as any[])
        ?.find((t: any) => t.cssClassName == className)?.tagName;
    }
  }

  isSpecialProperty(prop) {
    let propVal = prop.trim();
    let values = ['background-image']
    for (let i = 0; i < values.length; i++) {
      let value = values[i];
      if (propVal.indexOf(value) == 0) {
        return true;
      }
    }
    return false;
  }

  splitSpecialProp(prop) {
    let obj = [];
    let propVal = prop.trim();
    let values = ['background-image']
    for (let i = 0; i < values.length; i++) {
      let value = values[i];
      if (propVal.indexOf(value) == 0) {
        propVal = propVal.replace(value, '').trim();
        propVal = propVal.substring(1).trim();
        obj[0] = value;
        obj[1] = propVal;
      }
    }
    return obj;
  }


  getCssChangeableKey(key) {
    return styleChangeableKeyProperties[key];
  }

  getTextShadowValue(givenValue) {
    let shadowsArray = [];
    let shadowsList = this.getShadowList(givenValue);
    let x, y, d, angle, color, blur;
    if (shadowsList.length) {
      shadowsList.forEach(element => {
        let values = (element.trim()).split(' ');
        if (values.length) {
          if (values.length == 4) {
            x = values[0];
            y = values[1];
            blur = values[2];
            color = values[3];
          } else if (values.length == 3) {
            x = values[0];
            y = values[0];
            blur = values[1];
            color = values[2];
          }
        }
        shadowsArray.push({
          blur: blur,
          color: color,
          coordinates: { xAxis: x, yAxis: y, },
          hidden: false,
          id: this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 100)
        });
      });
    }
    return shadowsArray;
  }

  getShadowList(value: string) {
    return value.split(',');
  }

  getBoxShadowValue(givenValue) {
    let shadowsArray = [];
    let shadowsList = this.getShadowList(givenValue);
    if (shadowsList.length) {
      shadowsList.forEach(element => {
        let x, y, d, angle, color, blur, type, size;
        let values = (element.trim()).split(' ');
        if (values.length) {
          if (values.length == 6) {
            type = values[0] == 'inset' ? 'Inner' : 'Outer';
            x = values[1];
            y = values[2];
            blur = values[3];
            size = values[4]
            color = values[5];
          } else if (values.length == 5) {
            type = 'Outer';
            x = values[0];
            y = values[1];
            blur = values[2];
            size = values[3]
            color = values[4];
          }
        }
        shadowsArray.push({
          blur: blur,
          color: color,
          coordinates: { xAxis: x, yAxis: y, },
          hidden: false,
          size: size,
          type: type,
          id: this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 999)
        });
      });
    }
    return shadowsArray;
  }

  getTransformValue(givenValue: string, field, tagName) {
    let transformArray: any[] = [];
    if (givenValue.length) {
      for (let i = 0; i < givenValue.length; i++) {
        if (givenValue.substring(i, i + 'translate3d('.length) == 'translate3d(') {
          let values = this.getTransformPropObj(givenValue, i, 'move', 'translate3d(');
          let index = givenValue.indexOf(')', i);
          i = index;
          transformArray.push(values);
        }
        else if (givenValue.substring(i, i + 'perspective('.length) == 'perspective(') {
          let index = givenValue.indexOf(')', i);
          let value = givenValue.substring(i + 'perspective('.length, index);
          field['spDistance' + tagName] = value;
          i = index;
        }
        else if (givenValue.substring(i, i + 'translate('.length) == 'translate(') {
          let values = this.getTransformPropObj(givenValue, i, 'move', 'translate(');
          let index = givenValue.indexOf(')', i);
          i = index;
          transformArray.push(values);
        }
        else if (givenValue.substring(i, i + 'scale3d('.length) == 'scale3d(') {
          let values = this.getTransformPropObj(givenValue, i, 'scale', 'scale3d(');
          let index = givenValue.indexOf(')', i);
          i = index;
          transformArray.push(values);
        }
        else if (givenValue.substring(i, i + 'scale('.length) == 'scale(') {
          let values = this.getTransformPropObj(givenValue, i, 'scale', 'scale(');
          let index = givenValue.indexOf(')', i);
          i = index;
          transformArray.push(values);
        }
        else if (givenValue.substring(i, i + 'rotateX('.length) == 'rotateX(') {
          let zIndex = givenValue.indexOf('rotateZ(', i);
          let endIndex = givenValue.indexOf(')', zIndex);
          let propStr = givenValue.substring(i, endIndex + 1)
          let values = propStr.split(' ');
          let obj = {
            type: 'rotate',
            hidden: false,
            id: this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 999),
            axis: {
              xAxis: values[0].substring(8, values[0].length - 1),
              yAxis: values[1].substring(8, values[1].length - 1),
              zAxis: values[2].substring(8, values[2].length - 1)
            }
          }
          transformArray.push(obj);
          i = endIndex;
        }
        else if (givenValue.substring(i, i + 'skew('.length) == 'skew(') {
          let endIndex = givenValue.indexOf(')', i);
          let propStr = givenValue.substring(i, endIndex + 1)
          propStr = propStr.substring(5, propStr.length - 1);
          let values = propStr.split(',');
          let obj = {
            type: 'skew',
            hidden: false,
            id: this.idGenerator.generateNumericId() + 33,
            axis: {
              xAxis: values[0].trim(),
              yAxis: values[1].trim(),
              zAxis: ''
            }
          }
          transformArray.push(obj);
          i = endIndex;
        }
      }
    }
    return transformArray;
  }

  getTransformPropObj(givenValue: string, sIndex: number, type: string, property: string) {
    let index = givenValue.indexOf(')', sIndex);
    let valueStr = givenValue.substring(sIndex + property.length, index)
    let values = valueStr.split(',');
    let axisObj;
    if (values.length == 3) {
      axisObj = { xAxis: values[0].trim(), yAxis: values[1].trim(), zAxis: values[2].trim() }
    }
    else {
      axisObj = { xAxis: values[0].trim(), yAxis: values[1].trim() }
    }
    return {
      type: type,
      hidden: false,
      id: this.idGenerator.generateNumericId() + 22,
      axis: axisObj
    }
  }

  getTransitionValue(givenValue: string, field, tagName) {
    const transition = givenValue;
    const transitionArray: any = [];

    const case1Patern = /([a-z-])* ([0-9]*[a-z]*) ([A-Za-z-]*\([A-Za-z0-9,. ]*\))/g; //opacity 200ms cubic-bezier(.959,.352, .234, .72)
    const case2Patern = /[a-z-]+ [0-9]+[a-z]+ [a-z-]+/g; //opacity 250ms ease-in
    const case3Patern = /[a-z-]+ [0-9]+[a-z]+/g; //opacity 250ms

    const case1Array = transition.match(case1Patern) || [];

    let tmpTransition = transition.replace(case1Patern, '');
    const case2Array = tmpTransition.match(case2Patern) || [];

    tmpTransition = tmpTransition.replace(case2Patern, '');
    const case3Array = tmpTransition.match(case3Patern) || [];

    const transIndexMap: any = {};
    [...case1Array, ...case2Array, ...case3Array].forEach(trans => {
      const valArr = trans.split(' ');
      transIndexMap[transition.indexOf(trans)] = {
        type: valArr[0],
        duration: valArr[1],
        id: this.idGenerator.generateNumericId() + Math.ceil(Math.random() * 100)
      }

      if (valArr[2]) {
        const bi = valArr[2].indexOf('(');
        const easeValue = bi > -1 ? valArr[2].slice(0, bi) : valArr[2];
        transIndexMap[transition.indexOf(trans)].easeValue = easeValue;
      }

      const easeVals = trans.match(/\([0-9., ]+\)/g)
      if (easeVals && easeVals.length > 0) {
        transIndexMap[transition.indexOf(trans)]['value'] = easeVals[0].slice(1, -1).split(',').map(v => parseFloat(v.trim()))
      }
    });

    // numeric keys are automatically sorted
    Object.keys(transIndexMap).forEach(index => {
      transitionArray.push(transIndexMap[index]);
    })
    return transitionArray;
  }

  getFilterValue(givenValue: string) {
    let propArray: any[] = [];
    let valArray = givenValue.split(' ');
    valArray.forEach((item, index) => {
      if (item) {
        let sIndex = item.indexOf('(');
        let eIndex = item.indexOf(')');
        let type = item.substring(0, sIndex);
        let itemValue = item.substring(sIndex + 1, eIndex);
        propArray.push({
          type: type,
          id: this.idGenerator.generateNumericId() + index,
          hidden: false,
          amount: itemValue
        })
      }
    })
    return propArray;
  }

  setBackgroundValue(givenValue, field, tagName) {
    let bgKey = 'background' + tagName;
    field[bgKey] = [];
    let propVal = givenValue['background-image'];
    let newVal = ''
    let propArray = [];
    propVal = propVal.trim();
    for (let i = 0; i < propVal.length; i++) {
      if (propVal.substring(i, i + 4) == 'url(') {
        let nextIndex = propVal.indexOf(')', i + 4);

        let obj = {
          backgroundImage: propVal.substring(i + 4, nextIndex),
          id: this.idGenerator.generateNumericId() + 1,
          type: BackgroundType.Image,
          hidden: false
        }
        propArray.push(obj);
        i = nextIndex;
      }
      else if (propVal.substring(i, i + 'repeating-linear-gradient'.length) == 'repeating-linear-gradient') {
        let nextIndex = propVal.indexOf(')', i + 'repeating-linear-gradient'.length);
        let innerVal = propVal.substring(i + 'repeating-linear-gradient('.length, nextIndex)
        let values = innerVal.split(',');
        let colors: any = [];
        for (let i = 1; i < values.length; i++) {
          colors.push({
            id: this.idGenerator.generateNumericId() + 2,
            color: values[i].trim()
          })
        }
        let obj = {
          type: BackgroundType.LinearGradient,
          id: this.idGenerator.generateNumericId() + 3,
          hidden: false,
          angle: values[0].trim(),
          repeat: true,
          colors: colors
        }
        propArray.push(obj);
        i = nextIndex;
      }
      else if (propVal.substring(i, i + 'linear-gradient'.length) == 'linear-gradient') {
        let nextIndex = propVal.indexOf(')', i + 'linear-gradient'.length);
        let innerVal = propVal.substring(i + 'linear-gradient('.length, nextIndex)
        let values = innerVal.split(',');
        let colors: any = [];
        for (let i = 1; i < values.length; i++) {
          colors.push({
            id: this.idGenerator.generateNumericId() + 4,
            color: values[i].trim()
          })
        }
        let obj = {
          type: this.getBgType(values[0].trim(), colors),
          id: this.idGenerator.generateNumericId() + 5,
          angle: values[0].trim(),
          repeat: false,
          hidden: false,
          colors: colors
        }
        propArray.push(obj);
        i = nextIndex;
      }
      else if (propVal.substring(i, i + 'radial-gradient'.length) == 'radial-gradient') {
        let nextIndex = propVal.indexOf(')', i + 'radial-gradient'.length);
        let innerVal = propVal.substring(i + 'radial-gradient('.length, nextIndex)
        let values = innerVal.split(',');
        let colors: any = [];
        let radialValues = this.splitRadialValues(values[0]);
        for (let i = 1; i < values.length; i++) {
          colors.push({
            id: this.idGenerator.generateNumericId() + 6,
            color: values[i].trim()
          })
        }
        let obj = {
          type: BackgroundType.RadicalGradient,
          id: this.idGenerator.generateNumericId() + 7,
          hidden: false,
          repeat: false,
          backgroundSize: radialValues[0],
          backgroundPosition: radialValues[1],
          colors: colors
        }
        propArray.push(obj);
        i = nextIndex;
      }
      else if (propVal.substring(i, i + 'repeating-radial-gradient'.length) == 'repeating-radial-gradient') {
        let nextIndex = propVal.indexOf(')', i + 'repeating-radial-gradient'.length);
        let innerVal = propVal.substring(i + 'repeating-radial-gradient('.length, nextIndex)
        let values = innerVal.split(',');
        let colors: any = [];
        let radialValues = this.splitRadialValues(values[0]);
        for (let i = 1; i < values.length; i++) {
          colors.push({
            id: this.idGenerator.generateNumericId() + 8,
            color: values[i].trim()
          })
        }
        let obj = {
          type: BackgroundType.RadicalGradient,
          id: this.idGenerator.generateNumericId() + 9,
          repeat: true,
          hidden: false,
          backgroundSize: radialValues[0],
          backgroundPosition: radialValues[1],
          colors: colors
        }
        propArray.push(obj);
        i = nextIndex;
      }
    }
    field[bgKey] = [...propArray];
    this.setOtherBgProp(field, givenValue['background-size'], tagName, 'backgroundSize');
    this.setOtherBgProp(field, givenValue['background-position'], tagName, 'backgroundPosition');
    if (givenValue['background-attachment']) {
      this.setOtherBgProp(field, givenValue['background-attachment'], tagName, 'backgroundAttachment');
    }
    if (givenValue['background-repeat']) {
      this.setOtherBgProp(field, givenValue['background-repeat'], tagName, 'backgroundRepeat');
    }

  }

  setOtherBgProp(field, prop, tag, propKey) {
    let propArray = field['background' + tag];
    let values = prop.split(',');
    if (values.length) {
      values.forEach((element, index) => {
        if (propArray[index].type == BackgroundType.Image) {
          propArray[index][propKey] = element.trim();
        }
      });
    }
  }

  setFlexChildValue(givenValue, field, tagName) {
    let flexValue = givenValue['flex'];
    let values = flexValue.split(' ');
    if (flexValue == '0 auto' || flexValue == '1' || flexValue == '0 0 auto') {
      field['flex' + tagName] = flexValue;
    }
    else if (values.length == 2) {
      field['flex' + tagName] = 'custom';
      field['flexGrow' + tagName] = values[0];
      let isNum = /^\d+$/.test(values[1]);
      if (isNum) {
        field['flexShrink' + tagName] = values[1];

      } else {
        field['flexBasis' + tagName] = values[1];
      }
    }
    else if (values.length == 3) {
      field['flex' + tagName] = 'custom';
      field['flexGrow' + tagName] = values[0];
      field['flexShrink' + tagName] = values[1];
      field['flexBasis' + tagName] = values[2];

    }
  }

  setRadiusProperties(values, field: any, tagName: string) {
    let radius = values['border-radius'];
    let radiusArray = radius.trim().split(' ');
    if (radiusArray.length == 1) {
      field['radius' + tagName] = radius;
      field['radiusTopLeft' + tagName] = radius;
      field['radiusTopRight' + tagName] = radius;
      field['radiusBottomLeft' + tagName] = radius;
      field['radiusBottomRight' + tagName] = radius;
    }
    else if (radiusArray.length == 2) {
      field['radiusTopLeft' + tagName] = radiusArray[0];
      field['radiusBottomRight' + tagName] = radiusArray[0];
      field['radiusTopRight' + tagName] = radiusArray[1];
      field['radiusBottomLeft' + tagName] = radiusArray[1];
    }
    else if (radiusArray.length == 3) {
      field['radiusTopLeft' + tagName] = radiusArray[0];
      field['radiusTopRight' + tagName] = radiusArray[1];
      field['radiusBottomLeft' + tagName] = radiusArray[1];
      field['radiusBottomRight' + tagName] = radiusArray[2];
    }
    else if (radiusArray.length == 4) {
      field['radiusTopLeft' + tagName] = radiusArray[0];
      field['radiusTopRight' + tagName] = radiusArray[1];
      field['radiusBottomRight' + tagName] = radiusArray[2];
      field['radiusBottomLeft' + tagName] = radiusArray[3];
    }

  }

  setBorderProperties(values, field: any, tagName: string) {
    if (values['border']) {
      let center = values['border'];
      let centerValueArray = center.split(' ');
      centerValueArray.forEach(val => {
        if (this.isBorderStyle(val.trim())) {
          field['borderStyle' + tagName] = val;
        }
        else if (this.isColor(val.trim())) {
          field['borderColor' + tagName] = val;
        }
        else {
          field['borderWidth' + tagName] = val;
        }
      });

    }
    else {
      if (values['border-top'] || values['border-right'] || values['border-bottom'] || values['border-left']) {
        this.setBorderEdgeProp(values, field, tagName);
      }
    }
  }

  isBorderStyle(value) {
    let stylesArray = ['none', 'solid', 'dashed', 'dotted']
    if (stylesArray.includes(value)) {
      return true
    }
    else {
      return false
    }
  }

  isColor(value: string) {
    if (value.charAt(0) == '#' && value.length == 7) {
      return true;
    }
    else if (
      value.substring(0, 3) == 'rgb' ||
      value.substring(0, 4) == 'rgba' ||
      value.substring(0, 4) == 'hsla' ||
      value.substring(0, 3) == 'hsl') {
      return true
    } else if (this.isKeywordColor(value)) {
      return true
    }
    else return false
  }

  isKeywordColor(value) {
    let num = this.removeUnit(value);
    if (num) {
      return false
    }
    else return true;
  }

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
    else {
      return '';
    }
  }


  getBgType(angle, colors) {
    if (angle == '180deg') {
      if (colors.length == 2 && (colors[0].color).trim() === (colors[1].color).trim()) {
        return BackgroundType.Overlay;
      }
      else {
        return BackgroundType.LinearGradient;
      }
    }
    else {
      return BackgroundType.LinearGradient;
    }
  }

  splitRadialValues(value: string) {
    let arr: any = [];
    let splitStr = value.split(' ');
    arr[0] = splitStr[1];
    arr[1] = splitStr[splitStr.length - 2] + ' ' + splitStr[splitStr.length - 1];
    return arr;
  }

  setBorderEdgeProp(values, field: FieldConfig, tagName: string) {
    let borderProps = ['border-top', 'border-right', 'border-bottom', 'border-left'];
    borderProps.forEach(prop => {
      if (values[prop]) {
        let value = values[prop];
        let cKey = this.getCssChangeableKey(prop)
        let propValues = value.trim().split(' ');
        propValues.forEach(val => {
          if (this.isBorderStyle(val.trim())) {
            field[cKey + 'Style' + tagName] = val;
          }
          else if (this.isColor(val.trim())) {
            field[cKey + 'Color' + tagName] = val;
          }
          else {
            field[cKey + 'Width' + tagName] = val;
          }
        });
      }
    });
  }
}