import { Injectable } from "@angular/core";
import { ServiceService } from "./service.service";
import { ObjectUtilService } from "./utils/object-util.service";
import { FieldConfig, Viewport } from "../angularMaterial/field.interface";
import { GenerateCssService } from "./generate-css.service";
import { StyleParserService } from "./code-parser/style-parser/style-parser.service";
import { TableCssUtilService } from "./data/extTable/table-css-util.service";

@Injectable({
    providedIn: 'root'
})
export class ParseCssService {

    constructor(
        private service: ServiceService,
        private objectUtilService: ObjectUtilService,
        private styleParser: StyleParserService,
        private cssGeneratorService: GenerateCssService,
        private tableCssUtil: TableCssUtilService
    ) { }

    deleteAppDefinedCssMediaQueries(viewports: Viewport[], draggedArray: FieldConfig[], css: string) {
        let index = 0;
        let refinedCss: string = "";
        for (const viewport of viewports) {
            let mediaQueryBodyFromCss: string = this.styleParser.getBreakpointBody(viewports, viewport, css);
            if (mediaQueryBodyFromCss) {
                let bodyCss: string = this.deleteCssFromMediaQuery(draggedArray, mediaQueryBodyFromCss);
                if (viewport?.width?.toString() === "1440") {
                    refinedCss += bodyCss;
                }
                else if (bodyCss?.trim()?.length > 0) {
                    let bpstart: string = this.cssGeneratorService.getBreakpointStartingCss(viewport);
                    refinedCss += bpstart + '{' + bodyCss + '}';
                }
            }
            index++;
        }
        return refinedCss;
    }

    deleteCssFromMediaQuery(draggedArray: FieldConfig[], css: string) {
        for (let index = 0; index < draggedArray.length; index++) {
            const element = draggedArray[index];
            css = this.deleteAppDefinedCss(css, element);
        }
        return css;
    }

    deleteAppDefinedCssTable(css: string, element: FieldConfig) {
        let controls: FieldConfig[] = this.tableCssUtil.getAllChildTemplateControls(element);
        for (let index = 0; index < controls.length; index++) {
            const control = controls[index];
            css = this.deleteAppDefinedCss(css, control);
        }
        return css;
    }

    deleteAppDefinedCss(css: string, element: FieldConfig) {
        if (element?.type == 'table') {
            css = this.deleteAppDefinedCssTable(css, element);
        }
        if (['flexLayout', 'matList', 'card', 'accordion', 'toolbar', 'toolbarRow', 'matExpansionPanel', 'form', 'sideNav', 'stepper', 'step', 'tabGroup', 'tab', 'div', 'bottomSheet', 'snackbar', 'dialog'].includes(element.type)) {
            css = this.findClassesAndRemoveFromStr(css, element);
            for (let index = 0; index < element.value.length; index++) {
                const valueElement = element.value[index];
                css = this.deleteAppDefinedCss(css, valueElement);
            }
        }
        if (['cardContent', 'cardGroup', 'cardAction', 'cardHeader', 'panelHeader', 'panelContent', 'panelActions', 'panelTitle', 'panelDescription', 'cardFooter', 'sideNavContainer', 'sideNavLeft', 'sideNavRight', 'tabLabel', 'tabContent', 'matDialogContent', 'matDialogTitle', 'matDialogActions'].includes(element.type)) {
            for (let index = 0; index < element.value.length; index++) {
                const valueElement = element.value[index];
                css = this.deleteAppDefinedCss(css, valueElement);
            }
        }
        else
            css = this.findClassesAndRemoveFromStr(css, element);
        return css;
    }

    findClassesAndRemoveFromStr(css, element) {
        let classes = this.service.getTagClasses(element.type);
        if (classes?.length <= 0) {
            // let cssClass = element?.properties?.find(prop=>prop.cssClass 
            //               && !prop.changeableKey.includes('fx')).cssClass;
            let cssClass = ".page-" + element.id;
            let startindex = css.indexOf(cssClass);
            let endIndex = css.indexOf(';}', startindex) + 2;
            let str;
            if (startindex >= 0 && endIndex >= 0) {
                str = css.slice(startindex, endIndex);
                css = css.replace(str, '');
            }
        }
        else {
            classes = classes.map(cs => cs = cs + element.id);
            classes.forEach(cssClass => {
                let startindex = css.indexOf(cssClass);
                let endIndex = css.indexOf(';}', startindex) + 2;
                let str;
                if (startindex >= 0 && endIndex >= 0) {
                    str = css.slice(startindex, endIndex);
                    css = css.replace(str, '');
                }
            });
        }
        return css;
    }

    removeBodyMediaQuery(str: string, media: string) {
        let start = str.indexOf(`${media}{`) + `${media}{`.length;
        if (start < 0) {
            start = str.indexOf(`${media}{`) + `${media}{`.length;
        }
        let end = start;
        let bracketsCount = 1;
        while (bracketsCount > 0 && end < str.length) {
            if (str[end] === "{") {
                bracketsCount++;
            } else if (str[end] === "}") {
                bracketsCount--;
            }
            end++;
        }
        return str.replace(str.substring(start - `${media}{`.length, end).trim(), '');
    }
}