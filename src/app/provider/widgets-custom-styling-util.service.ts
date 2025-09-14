import { Injectable } from "@angular/core";
import { BackgroundType } from "../components/sidebar/right-sidebar-style-tab/background-section/models";

@Injectable({
    providedIn: 'root'
})
export class WidgetsCustomStylingUtilService {

    constructor() { }

    public getCssStyles(cssProps: { cssKey: string, fieldKey: string }[], field: any) {
        let styleMap = {};
        for (let index = 0; index < cssProps.length; index++) {
            const cssProp = cssProps[index];
            if (field[cssProp.fieldKey]) {
                styleMap[cssProp.cssKey] = field[cssProp.fieldKey];
            }
        }
        return styleMap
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

    getTransformOriginProp(field, tagName) {
        let transformStr = this.getWebkitTransformStr(field, tagName);
        if (transformStr.includes('scale3d') || transformStr.includes('translate3d') || transformStr.includes('rotateZ')) {
            return { 'transform-style': 'preserve-3d' }
        }
        else return {};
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
                        let inset = item.type == 'Inner' ? 'inset' : ''
                        str = `,${inset} ${axis.xAxis} ${axis.yAxis} ${item.blur} ${item.size} ${item.color}`;
                        str = str.trim();
                        boxShadowStr += str;
                        if (boxShadowStr.charAt(0) == ',') {
                            boxShadowStr = str.substring(1).trim();
                        }
                    }
                })
            }
        }
        return boxShadowStr;
    }

    getBackgroundStyles(field, tagName) {
        let cKey = 'background' + tagName;
        if (field[cKey]) {
            return this.getBackgroundStyleObj(field[cKey]);
        } else {
            return {};
        }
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
        if (perspective && field['spDistance']) {
            transformStr = `perspective(${field['spDistance']}) ` + transformStr;
        } else if (!perspective && field['spDistance']) {
            transformStr = transformStr + ` perspective(${field['spDistance']})`;

        }
        return transformStr.trim();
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
        this.getBorderStyles(mainObj, field, tagName);
        return mainObj;
    }

    getFlexStyle(field, tagName) {
        let propObj = {
            'display': field['display' + tagName] ? field['display' + tagName] : ""
        };
        if (propObj['display'] === "flex") {
            let flexProps = {
                'flex-direction': field['flexDirection' + tagName],
                'align-items': field['alignItems' + tagName],
                'justify-content': field['justifyContent' + tagName],
                'row-gap': field['gridRowGap' + tagName],
                'column-gap': field['gridColumnGap' + tagName],
                'flex-wrap': field['flexWrap' + tagName],
                'align-content': field['alignContent' + tagName]
            }
            propObj = { ...propObj, ...flexProps }
        }
        return propObj;

    }

    getFlexChildStyle(field, tagName) {
        let propObj = {
            'flex': this.getFlexProperty(field, tagName),
            'align-self': field['alignSelf' + tagName] ? field['alignSelf' + tagName] : "",
            'order': field['flexOrder' + tagName] ? field['flexOrder' + tagName] : "",

        };
        return propObj;

    }

    getFlexProperty(field, tagName) {
        if (field['flex' + tagName] == 'custom') {
            return `${field['flexGrow' + tagName]} ${field['flexShrink' + tagName]} ${field['flexBasis' + tagName]}`;
        }
        else return field['flex' + tagName];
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

    getBackgroundStyleObj(field) {
        let imageStr = '';
        let sizeStr = '';
        let positionStr = '';
        let repeatStr = '';
        let attachmentStr = '';
        if (field && field.length) {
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

}