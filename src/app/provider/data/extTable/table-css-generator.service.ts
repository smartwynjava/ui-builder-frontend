import { Injectable, Injector } from "@angular/core";
import { FieldConfig, Viewport } from "src/app/angularMaterial/field.interface";
import { GenerateCssService } from "../../generate-css.service";
import { TableCssUtilService } from "./table-css-util.service";

@Injectable({ providedIn: 'root' })
export class TableCssGeneratorService {

    constructor(
        private injector: Injector,
        private tableCssUtil: TableCssUtilService
    ) { }

    getChildControlsCss(tableField: FieldConfig, breakpoint: Viewport): string {
        let controlsCss: string = "";
        let controls: FieldConfig[] = this.tableCssUtil.getAllChildTemplateControls(tableField);
        for (let index = 0; index < controls.length; index++) {
            const control = controls[index];
            let controlCss: string = this.injector.get(GenerateCssService).getCssContent(control, breakpoint);
            if (controlCss?.trim()?.length > 0) {
                controlsCss += controlCss;
            }
        }
        return controlsCss;
    }
}