import { Injectable } from "@angular/core";
import { FieldConfig } from "../angularMaterial/field.interface";
import { BackgroundType } from "../components/sidebar/right-sidebar-style-tab/background-section/models";

@Injectable({
  providedIn: 'root'
})
export class LayoutStyleService {
  constructor() { }

  getLayoutStylesCss(field, tag) {
    let styles = this.getCssStylesObject(field, tag);
    let result = {};
    let keys = Object.keys(styles);
    if (keys.length) {
      keys.forEach((key) => {
        if (typeof styles[key] == 'string') {
          if (styles[key] && styles[key].trim() && styles[key].trim() !== 'undefined' && styles[key].trim() !== 'null') {
            result[key] = styles[key];
          }
        }
        else if (typeof styles[key] == 'number') {
          result[key] = JSON.stringify(styles[key]);
        }

      });
    }

    return result;
  }

  getCssStylesObject(field: FieldConfig, tagName: string) {
    let backgroundStyles = this.getBackgroundStyles(field, tagName);
    let borderStyles = this.getRadiusAndBorderStyle(field, tagName);
    let effectsStyles = this.getEffectStyles(tagName, field);
    let flexChildStyles = this.getFlexChildStyle(field, tagName);
    return {
      'overflow': field['overflow' + tagName],
      'width': field['width' + tagName],
      'min-width': field['minWidth' + tagName],
      'max-width': field['maxWidth' + tagName],
      'margin-left': field['marginLeft' + tagName],
      'margin-top': field['marginTop' + tagName],
      'margin-right': field['marginRight' + tagName],
      'margin-bottom': field['marginBottom' + tagName],
      'padding-left': field['paddingLeft' + tagName],
      'padding-top': field['paddingTop' + tagName],
      'padding-right': field['paddingRight' + tagName],
      'padding-bottom': field['paddingBottom' + tagName],
      'padding': field['padding' + tagName] ? field['padding' + tagName] : " ",
      'display': field['display' + tagName],
      'flex-direction': field['flexDirection' + tagName],
      'align-items': field['alignItems' + tagName],
      'justify-content': field['justifyContent' + tagName],
      'grid-row-gap': field['gridRowGap' + tagName],
      'grid-column-gap': field['gridColumnGap' + tagName],
      'flex-wrap': field['flexWrap' + tagName],
      'align-content': field['alignContent' + tagName],
      'cursor': field['cursor' + tagName],
      'background-color': field['backgroundColor' + tagName] + ' ',
      'background-clip': field['backgroundClip' + tagName] + ' ',
      '-webkit-background-clip': field['backgroundClip' + tagName] + ' ',
      '-webkit-text-fill-color': field['fillColor' + tagName] + ' ',
      'height': field['height' + tagName],
      'min-height': field['minHeight' + tagName],
      'max-height': field['maxHeight' + tagName],
      'font-style': field['fontStyle' + tagName],
      'font-size': field['fontSize' + tagName],
      'line-height': field['lineHeight' + tagName],
      'color': field['fontColor' + tagName],
      'text-align': field['textAlign' + tagName],
      'font-family': field['fontFamily' + tagName],
      'font-weight': field['fontWeight' + tagName],
      'object-fit': field['objectFit' + tagName],
      'object-position': field['objectPosition' + tagName],
      'top': field['top' + tagName],
      'left': field['left' + tagName],
      'right': field['right' + tagName],
      'bottom': field['bottom' + tagName],
      'z-index': field['zIndex' + tagName],
      'text-decoration': field['textDecoration' + tagName],
      'letter-spacing': field['letterSpacing' + tagName],
      'text-indent': field['textIndent' + tagName],
      'text-transform': field['textTransform' + tagName],
      'direction': field['direction' + tagName],
      'white-space': field['whiteSpace' + tagName],
      'column-count': field['columnCount' + tagName],
      'column-gap': field['columnGap' + tagName],
      'column-rule-style': field['columnRuleStyle' + tagName],
      'column-rule-width': field['columnRuleWidth' + tagName],
      'column-rule-color': field['columnRuleColor' + tagName],
      'column-span': field['columnSpan' + tagName],
      'text-shadow': this.getTextShadowStr(field['textShadow' + tagName]),
      'position': field['position' + tagName],
      'clear': field['clear' + tagName],
      'float': field['float' + tagName],
      ...backgroundStyles,
      ...borderStyles,
      ...effectsStyles,
      ...flexChildStyles
    }
  }

  getTextShadowStr(values) {
    let textShadowStr = '';
    values?.forEach(item => {
      if (!(item.hidden)) {
        let axis = item.coordinates;
        let str = '';
        str = `, ${axis.xAxis} ${axis.yAxis} ${item.blur} ${item.color}`;
        str = str.trim();
        textShadowStr += str;
        if (textShadowStr.charAt(0) == ',') {
          textShadowStr = str.substring(1);
        }
      }
    })
    return textShadowStr;
  }

  getBackgroundStyles(field, tagName) {
    let cKey = 'background' + tagName;
    if (field[cKey]) {
      return this.getBackgroundStyleObj(field[cKey]);
    } else {
      return {};
    }
  }

  getBackgroundStyleObj(field) {
    let imageStr = '';
    let sizeStr = '';
    let positionStr = '';
    let repeatStr = '';
    let attachmentStr = '';
    if (field && field.length > 0) {
      field.forEach(element => {
        if (element.type == BackgroundType.Image && !(element.hidden)) {
          attachmentStr = `${attachmentStr}, ${element.backgroundAttachment}`
          imageStr = `${imageStr}, url(${element.backgroundImage})`
          sizeStr = `${sizeStr}, ${element.backgroundSize}`
          positionStr = `${positionStr}, ${element.backgroundPosition}`
          repeatStr = `${repeatStr}, ${element.backgroundRepeat}`
        }
        else if (element.type == BackgroundType.LinearGradient && !(element.hidden)) {
          let colorStr = this.getColorStr(element.colors)
          imageStr = `${imageStr}, ${element.repeat ? 'repeating-' : ''}linear-gradient(${element.angle} , ${colorStr})`
          positionStr = `${positionStr}, 0px 0px`
          sizeStr = `${sizeStr}, auto`
        }
        else if (element.type == BackgroundType.RadicalGradient && !(element.hidden)) {
          let colorStr = this.getColorStr(element.colors)
          imageStr = `${imageStr}, ${element.repeat ? 'repeating-' : ''}radial-gradient(circle ${element.backgroundSize} at ${element.backgroundPosition}, ${colorStr})`
          positionStr = `${positionStr}, 0px 0px`
          sizeStr = `${sizeStr}, auto`
        }
        else if (element.type == BackgroundType.Overlay && !(element.hidden)) {
          let colorStr = this.getColorStr(element.colors)
          imageStr = `${imageStr}, linear-gradient(180deg , ${element.color}, ${element.color})`
          positionStr = `${positionStr}, 0px 0px`
          sizeStr = `${sizeStr}, auto`
        }
      });
      if (imageStr.charAt(0) == ',') {
        imageStr = imageStr.substring(1);
      }
      if (sizeStr.charAt(0) == ',') {
        sizeStr = sizeStr.substring(1);
      }
      if (positionStr.charAt(0) == ',') {
        positionStr = positionStr.substring(1);
      }
      if (repeatStr.charAt(0) == ',') {
        repeatStr = repeatStr.substring(1);
      }
      if (attachmentStr.charAt(0) == ',') {
        attachmentStr = attachmentStr.substring(1);
      }
      return {
        'background-image': imageStr.trim(),
        'background-size': sizeStr.trim(),
        'background-repeat': repeatStr.trim(),
        'background-attachment': attachmentStr.trim(),
        'background-position': positionStr.trim(),
      }
    }
    else return {};
  }

  getColorStr(arr: any[]) {
    let newArr = [];
    if (arr != undefined) {
      arr.forEach(element => {
        newArr.push(element.color)
      });
      return newArr.join(' ,');
    }
    else return '';
  }

  getRadiusAndBorderStyle(field, tagName) {
    let mainObj = {};
    let radiusObj = {
      'radius': field['radius' + tagName] ? field['radius' + tagName] : '',
      'bottomLeft': field['radiusBottomLeft' + tagName] ? field['radiusBottomLeft' + tagName] : '',
      'bottomRight': field['radiusBottomRight' + tagName] ? field['radiusBottomRight' + tagName] : '',
      'topLeft': field['radiusTopLeft' + tagName] ? field['radiusTopLeft' + tagName] : '',
      'topRight': field['radiusTopRight' + tagName] ? field['radiusTopRight' + tagName] : '',
    }
    if (radiusObj.bottomLeft == radiusObj.bottomRight &&
      radiusObj.bottomLeft == radiusObj.topLeft &&
      radiusObj.bottomLeft == radiusObj.topRight) {

      mainObj['border-radius'] = radiusObj.bottomLeft;
    }
    else if (radiusObj.topRight == radiusObj.bottomLeft && radiusObj.topLeft != radiusObj.bottomRight) {
      mainObj['border-radius'] = radiusObj.topLeft + " " + radiusObj.bottomLeft + " " + radiusObj.bottomRight;
    }
    else if (radiusObj.topLeft == radiusObj.bottomRight && radiusObj.topRight == radiusObj.bottomLeft) {
      mainObj['border-radius'] = radiusObj.topLeft + " " + radiusObj.bottomLeft;
    }
    else {
      mainObj['border-radius'] = radiusObj.topLeft + " " + radiusObj.topRight + " " + radiusObj.bottomRight + " " + radiusObj.bottomLeft;
    }
    this.getBorderStyles(mainObj, field, tagName)
    return mainObj;
  }

  getBorderStyles(obj, field, tagName) {
    let center = {
      style: field['borderStyle' + tagName] ? field['borderStyle' + tagName] : '',
      color: field['borderColor' + tagName] ? field['borderColor' + tagName] : '',
      width: field['borderWidth' + tagName] ? field['borderWidth' + tagName] : ''
    }
    let top = {
      style: field['borderTopStyle' + tagName] ? field['borderTopStyle' + tagName] : '',
      color: field['borderTopColor' + tagName] ? field['borderTopColor' + tagName] : '',
      width: field['borderTopWidth' + tagName] ? field['borderTopWidth' + tagName] : ''
    }
    let right = {
      style: field['borderRightStyle' + tagName] ? field['borderRightStyle' + tagName] : '',
      color: field['borderRightColor' + tagName] ? field['borderRightColor' + tagName] : '',
      width: field['borderRightWidth' + tagName] ? field['borderRightWidth' + tagName] : ''
    }
    let bottom = {
      style: field['borderBottomStyle' + tagName] ? field['borderBottomStyle' + tagName] : '',
      color: field['borderBottomColor' + tagName] ? field['borderBottomColor' + tagName] : '',
      width: field['borderBottomWidth' + tagName] ? field['borderBottomWidth' + tagName] : ''
    }
    let left = {
      style: field['borderLeftStyle' + tagName] ? field['borderLeftStyle' + tagName] : '',
      color: field['borderLeftColor' + tagName] ? field['borderLeftColor' + tagName] : '',
      width: field['borderLeftWidth' + tagName] ? field['borderLeftWidth' + tagName] : ''
    }
    if (center.style && center.color) {
      let val = center.width + ' ' + center.style + ' ' + center.color;
      obj['border'] = val.trim();
    }
    else {
      if (top.style && top.color) {
        let val = top.width + ' ' + top.style + ' ' + top.color;
        obj['border-top'] = val.trim();
      }
      if (right.style && right.color) {
        let val = right.width + ' ' + right.style + ' ' + right.color;
        obj['border-right'] = val.trim();
      }
      if (left.style && left.color) {
        let val = left.width + ' ' + left.style + ' ' + left.color;
        obj['border-left'] = val.trim();
      }
      if (bottom.style && bottom.color) {
        let val = bottom.width + ' ' + bottom.style + ' ' + bottom.color;
        obj['border-bottom'] = val.trim();
      }
    }
  }

  getEffectStyles(tagName, field) {
    let transformOrigin = this.getTransformOriginProp(field, tagName);
    let effectObj = {
      'opacity': field['opacity' + tagName] ? field['opacity' + tagName] : '',
      'mix-blend-mode': field['blending' + tagName] ? field['blending' + tagName] : '',
      'outline-color': field['outlineColor' + tagName] ? field['outlineColor' + tagName] : '',
      'outline-width': field['outlineWidth' + tagName] ? field['outlineWidth' + tagName] : '',
      'outline-offset': field['outlineOffset' + tagName] ? field['outlineOffset' + tagName] : '',
      'outline-style': field['outlineStyle' + tagName] ? field['outlineStyle' + tagName] : '',
      'cursor': field['cursor' + tagName] ? field['cursor' + tagName] : '',
      'box-shadow': this.getBoxShadowStr(field['boxShadow' + tagName]) ? this.getBoxShadowStr(field['boxShadow' + tagName]) : '',
      '-webkit-transform': this.getWebkitTransformStr(field, tagName) ? this.getWebkitTransformStr(field, tagName) : '',
      'transform': this.getWebkitTransformStr(field, tagName) ? this.getWebkitTransformStr(field, tagName) : '',
      '-webkit-filter': this.getFilterStr(field['filter' + tagName]) ? this.getFilterStr(field['filter' + tagName]) : '',
      'filter': this.getFilterStr(field['filter' + tagName]) ? this.getFilterStr(field['filter' + tagName]) : '',
      '-webkit-backdrop-filter': this.getFilterStr(field['backdropFilter' + tagName]) ? this.getFilterStr(field['backdropFilter' + tagName]) : '',
      'backdrop-filter': this.getFilterStr(field['backdropFilter' + tagName]) ? this.getFilterStr(field['backdropFilter' + tagName]) : '',
      '-webkit-transform-origin': field['transformOrigin' + tagName] ? field['transformOrigin' + tagName] : "",
      '-ms-transform-origin': field['transformOrigin' + tagName] ? field['transformOrigin' + tagName] : "",
      'transform-origin': field['transformOrigin' + tagName] ? field['transformOrigin' + tagName] : "",
      '-webkit-backface-visibility': field['backface' + tagName] ? field['backface' + tagName] : '',
      'backface-visibility': field['backface' + tagName] ? field['backface' + tagName] : '',
      '-webkit-perspective': field['perspective' + tagName] ? field['perspective' + tagName] : '',
      'perspective': field['perspective' + tagName] ? field['perspective' + tagName] : '',
      '-webkit-perspective-origin': field['perspectiveOrigin' + tagName] ? field['perspectiveOrigin' + tagName] : '',
      'perspective-origin': field['perspectiveOrigin' + tagName] ? field['perspectiveOrigin' + tagName] : '',
      'transition': this.getTransitionStr(field['transition' + tagName]),
      '-webkit-transition': this.getTransitionStr(field['transition' + tagName]),
      ...transformOrigin,
    }
    return effectObj;
  }

  getBoxShadowStr(values) {
    let boxShadowStr = '';
    if (values) {
      if (Array.isArray(values)) {
        values?.forEach(item => {
          if (!(item.hidden)) {
            let str = '';
            let axis = item.coordinates;
            if (axis) {
              let inset = item.type == 'Inner' ? 'inset' : ''
              str = `,${inset} ${axis.xAxis} ${axis.yAxis} ${item.blur} ${item.size} ${item.color}`;
              str = str.trim();
              boxShadowStr += str;
              if (boxShadowStr.charAt(0) == ',') {
                boxShadowStr = str.substring(1).trim();
              }
            }
          }
        })
      }
    }
    return boxShadowStr;
  }

  getTransitionStr(values) {
    if (values) {
      let transitionStr = '';
      values?.forEach(item => {
        if (!(item.hidden)) {
          let str = '';
          let easeValue = item.easeValue ? item.easeValue : '';
          if (easeValue.includes('cubic-bezier')) {
            let param = item.value
            easeValue = `cubic-bezier(${param[0]}, ${param[1]}, ${param[2]}, ${param[3]})`
          }
          str = `, ${item.type} ${item.duration} ${easeValue}`;
          str = str.trim();
          transitionStr += str;
          if (transitionStr.charAt(0) == ',') {
            transitionStr = str.substring(1);
          }
        }
      })
      return transitionStr;
    }
    return '';
  }

  getTransformOriginProp(field, tagName) {
    let transformStr = this.getWebkitTransformStr(field, tagName);
    if (transformStr.includes('scale3d') || transformStr.includes('translate3d') || transformStr.includes('rotateZ')) {
      return { 'transform-style': 'preserve-3d' }
    }
    else return {};
  }

  getWebkitTransformStr(field, tagName) {
    let values = field['transform' + tagName] || [];
    let transformStr = '';
    let perspective = false;
    if (Array.isArray(values)) {
      values?.forEach(item => {
        if (!(item.hidden)) {
          let str = '';
          if (item.type === 'move' && item.axis.zAxis) {
            perspective = true;
            str = ` translate3d(${item.axis.xAxis}, ${item.axis.yAxis}, ${item.axis.zAxis})`;
          }
          else if (item.type === 'scale' && item.axis.zAxis) {
            perspective = true;
            str = ` scale3d(${item.axis.xAxis}, ${item.axis.yAxis}, ${item.axis.zAxis})`;
          }
          if (item.type === 'move' && !(item.axis.zAxis)) {
            str = ` translate(${item.axis.xAxis}, ${item.axis.yAxis})`;
          }
          else if (item.type === 'scale' && !(item.axis.zAxis)) {
            str = ` scale(${item.axis.xAxis}, ${item.axis.yAxis})`;
          }
          else if (item.type === 'rotate') {
            str = ` rotateX(${item.axis.xAxis}) rotateY(${item.axis.yAxis}) rotateZ(${item.axis.zAxis})`;
          }
          else if (item.type === 'skew') {
            str = ` skew(${item.axis.xAxis}, ${item.axis.yAxis})`;
          }
          transformStr += str;
        }
      })
    }
    if (perspective && field['spDistance' + tagName]) {
      transformStr = `perspective(${field['spDistance' + tagName]}) ` + transformStr;
    } else if (!perspective && field['spDistance']) {
      transformStr = transformStr + ` perspective(${field['spDistance' + tagName]})`;

    }
    return transformStr.trim();
  }

  getFilterStr(values) {
    if (values) {
      let filterStr = '';
      values?.forEach(item => {
        if (!(item.hidden)) {
          let str = '';
          str = ` ${item.type}(${item.amount})`;
          filterStr += str;
          if (filterStr.charAt(0) == ' ') {
            filterStr = str.substring(1);
          }
        }
      })
      return filterStr;
    }
  }

  getFlexChildStyle(field, tagName) {
    let propObj = {
      '-webkit-flex': this.getFlexStyleStr(field, tagName),
      '-ms-flex': this.getFlexStyleStr(field, tagName),
      'flex': this.getFlexStyleStr(field, tagName),
      '-webkit-align-self': field['alignSelf' + tagName] ? field['alignSelf' + tagName] : "",
      '-ms-flex-item-self': field['alignSelf' + tagName] ? field['alignSelf' + tagName] : "",
      '-ms-grid-row-self': field['alignSelf' + tagName] ? field['alignSelf' + tagName] : "",
      'align-self': field['alignSelf' + tagName] ? field['alignSelf' + tagName] : "",
      '-webkit-order': field['flexOrder' + tagName] ? field['flexOrder' + tagName] : "",
      '-ms-flex-order': field['flexOrder' + tagName] ? field['flexOrder' + tagName] : "",
      'order': field['flexOrder' + tagName] ? field['flexOrder' + tagName] : "",

    };
    return propObj;
  }

  getFlexStyleStr(field, tagName) {
    if (field['flex' + tagName] == 'custom' && (field['flexGrow' + tagName] || field['flexGrow' + tagName] || field['flexBasis' + tagName])) {
      let str = `${field['flexGrow' + tagName]} ${field['flexGrow' + tagName]} ${field['flexBasis' + tagName]}`;
      return str;
    }
    else {
      return field['flex' + tagName];

    }
  }
}