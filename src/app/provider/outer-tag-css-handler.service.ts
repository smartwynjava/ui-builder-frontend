import { Injectable, Injector } from "@angular/core";
import { simpleWidgets, formFieldWidgets, spanWidgets } from "./data/widgets";
import { FieldConfig, Viewport } from "../angularMaterial/field.interface";
import { ServiceService } from "./service.service";
import { BreakpointStylesUtilService } from "./breakpoint-styles-util.service";

@Injectable({
    providedIn: 'root'
})
export class OuterTagCssHandlerService {

    simpleWidgets = simpleWidgets;
    formFieldWidgets = formFieldWidgets;
    spanWidgets = spanWidgets;


    constructor(
        private breakpointStylesUtil: BreakpointStylesUtilService
    ) { }

    setOuterTagStylesForControls(controls: FieldConfig[], viewport?: Viewport) {
        let map: any = {};
        for (let index = 0; index < controls?.length; index++) {
            const control: FieldConfig = controls[index];
            map[control.id] = this.getChildOuterTagStyles(control, viewport);
        }
        return map;
    }

    getChildOuterTagStyles(field: FieldConfig, viewport?: Viewport): any {
        let commonStyles = {
            'position': this.determineWidgetBasedProperty(field, 'position', viewport),
            'clear': this.determineWidgetBasedProperty(field, 'clear', viewport),
            'float': this.determineWidgetBasedProperty(field, 'float', viewport),
            'top': this.determineWidgetBasedProperty(field, 'top', viewport),
            'bottom': this.determineWidgetBasedProperty(field, 'bottom', viewport),
            'left': this.determineWidgetBasedProperty(field, 'left', viewport),
            'right': this.determineWidgetBasedProperty(field, 'right', viewport),
            'z-index': this.determineWidgetBasedProperty(field, 'zIndex', viewport),
            'margin-left': this.determineWidgetBasedProperty(field, 'marginLeft', viewport),
            'margin-top': this.determineWidgetBasedProperty(field, 'marginTop', viewport),
            'margin-right': this.determineWidgetBasedProperty(field, 'marginRight', viewport),
            'margin-bottom': this.determineWidgetBasedProperty(field, 'marginBottom', viewport),
            'margin': this.determineWidgetBasedProperty(field, 'margin', viewport) ? this.determineWidgetBasedProperty(field, 'margin', viewport) : '  ',
            'gap': this.determineWidgetBasedProperty(field, 'gridColumnGap', viewport) + ' ' + this.determineWidgetBasedProperty(field, 'gridRowGap', viewport),
            'max-width': this.determineWidgetBasedProperty(field, 'maxWidth', viewport),
            'min-width': this.determineWidgetBasedProperty(field, 'minWidth', viewport),
            'width': this.determineWidgetBasedProperty(field, 'width', viewport),
            'height': this.determineWidgetBasedProperty(field, 'height', viewport),
            'min-height': this.determineWidgetBasedProperty(field, 'minHeight', viewport),
            'max-height': this.determineWidgetBasedProperty(field, 'maxHeight', viewport),
            'display': this.determineWidgetBasedProperty(field, 'display', viewport),
        }
        let flexPropMap = {
            'flexGrow': this.determineWidgetBasedProperty(field, 'flexGrow', viewport),
            'flexShrink': this.determineWidgetBasedProperty(field, 'flexShrink', viewport),
            'flexBasis': this.determineWidgetBasedProperty(field, 'flexBasis', viewport),
        }
        let flexChildProps = {
            'flex': this.determineWidgetBasedProperty(field, 'flex', viewport),
            'order': this.determineWidgetBasedProperty(field, 'flexOrder', viewport),
            'align-self': this.determineWidgetBasedProperty(field, 'alignSelf', viewport)
        }
        if (flexChildProps['flex'] = 'custom') {
            flexChildProps['flex'] = flexPropMap['flexGrow'] + ' ' + flexPropMap['flexShrink'] + ' ' + flexPropMap['flexBasis'];
        }
        return { ...flexChildProps, ...commonStyles };
    }

    determineWidgetBasedProperty(field, property, viewport?: Viewport) {
        if (viewport) {
            let outerTag: string = "";
            if (this.simpleWidgets.includes(field.type)
                || (field.type === "chiplist" && field.objectType && field.objectType === "simple")
                || (field.type === "tabGroup" && field.tabOrNav && field.tabOrNav !== 'tabNav')
                || (field.type === "sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer === 'sideNav')
            ) {
                outerTag = "";
            }
            if (field.type === 'radioButton') {
                outerTag = "RadioGroup";
            }
            if (this.formFieldWidgets.includes(field.type)
                || (field.type === "chiplist" && field.objectType && ['input', 'autocomplete'].includes(field.objectType))) {
                outerTag = "MatFormField";
            }
            if (this.spanWidgets.includes(field.type)) {
                outerTag = "Span";
            }
            if (field.type === "tabGroup" && field.tabOrNav && field.tabOrNav === 'tabNav') {
                outerTag = "TabNav";
            }
            if (field.type === "sideNav" && field.sideNavOrDrawer && field.sideNavOrDrawer === 'drawer') {
                outerTag = "Drawer";
            }
            let stylesToBeLoaded: any = this.breakpointStylesUtil.getSpecificBreakpointStyles(field, outerTag, viewport);
            if (stylesToBeLoaded && property === 'margin' && !stylesToBeLoaded[property]) {
                return '  ';
            }
            return stylesToBeLoaded ? stylesToBeLoaded[property] : undefined;
        }
        return;
    }

}