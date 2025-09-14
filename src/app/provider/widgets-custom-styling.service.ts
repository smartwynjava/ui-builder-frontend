import { Injectable } from "@angular/core";
import { FieldConfig, Viewport } from "../angularMaterial/field.interface";
import { WidgetsCustomStylingUtilService } from "./widgets-custom-styling-util.service";
import { ServiceService } from "./service.service";
import { BreakpointStylesUtilService } from "./breakpoint-styles-util.service";

@Injectable({
    providedIn: 'root'
})
export class WidgetsCustomStylingService {

    private commonStyleMap: { cssKey: string, fieldKey: string }[] = [
        {
            cssKey: "overflow",
            fieldKey: "overflow"
        },
        {
            cssKey: "padding-left",
            fieldKey: "paddingLeft"
        },
        {
            cssKey: "padding-right",
            fieldKey: "paddingRight"
        },
        {
            cssKey: "padding-top",
            fieldKey: "paddingTop"
        },
        {
            cssKey: "padding-bottom",
            fieldKey: "paddingBottom"
        },
        {
            cssKey: "padding",
            fieldKey: "padding"
        },
        {
            cssKey: "cursor",
            fieldKey: "cursor"
        },
        {
            cssKey: "background-color",
            fieldKey: "backgroundColor"
        },
        {
            cssKey: "-webkit-background-clip",
            fieldKey: "backgroundClip"
        },
        {
            cssKey: "background-clip",
            fieldKey: "backgroundClip"
        },
        {
            cssKey: "-webkit-text-fill-color",
            fieldKey: "fillColor"
        },
        {
            cssKey: "font-style",
            fieldKey: "fontStyle"
        },
        {
            cssKey: "font-size",
            fieldKey: "fontSize"
        },
        {
            cssKey: "line-height",
            fieldKey: "lineHeight"
        },
        {
            cssKey: "color",
            fieldKey: "fontColor"
        },
        {
            cssKey: "text-align",
            fieldKey: "textAlign"
        },
        {
            cssKey: "font-family",
            fieldKey: "fontFamily"
        },
        {
            cssKey: "font-weight",
            fieldKey: "fontWeight"
        },
        {
            cssKey: "object-fit",
            fieldKey: "objectFit"
        },
        {
            cssKey: "text-decoration",
            fieldKey: "textDecoration"
        },
        {
            cssKey: "letter-spacing",
            fieldKey: "letterSpacing"
        },
        {
            cssKey: "text-indent",
            fieldKey: "textIndent"
        },
        {
            cssKey: "text-transform",
            fieldKey: "textTransform"
        },
        {
            cssKey: "direction",
            fieldKey: "direction"
        },
        {
            cssKey: "white-space",
            fieldKey: "whiteSpace"
        },
        {
            cssKey: "column-count",
            fieldKey: "columnCount"
        },
        {
            cssKey: "column-gap",
            fieldKey: "columnGap"
        },
        {
            cssKey: "column-rule-style",
            fieldKey: "columnRuleStyle"
        },
        {
            cssKey: "column-rule-width",
            fieldKey: "columnRuleWidth"
        },
        {
            cssKey: "column-rule-color",
            fieldKey: "columnRuleColor"
        },
        {
            cssKey: "column-span",
            fieldKey: "columnSpan"
        }
    ];

    private outerTagStyleMap: { cssKey: string, fieldKey: string }[] = [
        {
            cssKey: "position",
            fieldKey: "position"
        },
        {
            cssKey: "top",
            fieldKey: "top"
        },
        {
            cssKey: "bottom",
            fieldKey: "bottom"
        },
        {
            cssKey: "left",
            fieldKey: "left"
        },
        {
            cssKey: "right",
            fieldKey: "right"
        },
        {
            cssKey: "clear",
            fieldKey: "clear"
        },
        {
            cssKey: "float",
            fieldKey: "float"
        },
        {
            cssKey: "z-index",
            fieldKey: "zIndex"
        },
        {
            cssKey: "margin-bottom",
            fieldKey: "marginBottom"
        },
        {
            cssKey: "margin-top",
            fieldKey: "marginTop"
        },
        {
            cssKey: "margin-left",
            fieldKey: "marginLeft"
        },
        {
            cssKey: "margin-right",
            fieldKey: "marginRight"
        },
        {
            cssKey: "mix-blend-mode",
            fieldKey: "blending"
        },
        {
            cssKey: "opacity",
            fieldKey: "opacity"
        },
        {
            cssKey: "height",
            fieldKey: "height"
        },
        {
            cssKey: "min-height",
            fieldKey: "minHeight"
        },
        {
            cssKey: "max-height",
            fieldKey: "maxHeight"
        },
        {
            cssKey: "width",
            fieldKey: "width"
        },
        {
            cssKey: "min-width",
            fieldKey: "minWidth"
        },
        {
            cssKey: "max-width",
            fieldKey: "maxWidth"
        },
    ]

    constructor(
        private customStylingUtil: WidgetsCustomStylingUtilService
    ) { }


    setStylesMainWidget(field: any, tagName: string, mainTag: boolean, filterFlexProps?: boolean): any {
        if (field) {
            let flexStyles = this.getFlexStyles(field);
            if (filterFlexProps && flexStyles) {
                return { ...flexStyles };
            }
            let effectStyles = this.customStylingUtil.getEffectStyles('', field);
            let backgroundStyles = this.customStylingUtil.getBackgroundStyles(field, '');
            let borderStyles = this.customStylingUtil.getRadiusAndBorderStyle(field, '');
            let textShadow = this.customStylingUtil.getTextShadowStr(field['textShadow' + ''])
            let commonStyles = {
                ...this.customStylingUtil.getCssStyles(this.commonStyleMap, field),
            }
            if (textShadow) {
                commonStyles['text-shadow'] = textShadow;
            }
            if (backgroundStyles) {
                commonStyles = { ...commonStyles, ...backgroundStyles };
            }
            if (effectStyles) {
                commonStyles = { ...commonStyles, ...effectStyles };
            }
            if (borderStyles) {
                commonStyles = { ...commonStyles, ...borderStyles };
            }
            if (flexStyles) {
                commonStyles = { ...commonStyles, ...flexStyles };
            }
            let customStyles = {
                ...commonStyles,
                ...this.customStylingUtil.getCssStyles(this.outerTagStyleMap, field),
                ...this.customStylingUtil.getFlexChildStyle(field, '')
            }
            if (mainTag) {
                return { ...commonStyles };
            }
            return { ...customStyles };
        }
        return {};
    }

    getFlexStyles(field) {
        let flexStyles = this.customStylingUtil.getFlexStyle(field, '');
        if (flexStyles) {
            return {
                ...flexStyles
            };
        }
    }

}