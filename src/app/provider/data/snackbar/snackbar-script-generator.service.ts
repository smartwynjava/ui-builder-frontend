

import { Injectable } from "@angular/core";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { ComponentConfig, FieldConfig } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetTag } from "../tag";
import { ScriptGeneratorUtilService } from "../../code-generator/script-generator/script-generator-util.service";

@Injectable({ providedIn: 'root' })
export class SnackbarScriptGenerator {

    constructor(
        private scriptGeneratorUtilService: ScriptGeneratorUtilService,
    ) { }

    getOpenSnackbarStr(comp: ComponentConfig): string {
        let configStr: string = this.scriptGeneratorUtilService.getConfigObject(comp)
        let configObject: string = `let config: MatSnackBarConfig = ` + configStr + '\n';;
        if (comp && 'snackbarMessage' in comp?.component) {
            let openingStr = `this.snackbar.open('${comp?.component?.snackbarMessage}','${comp?.component?.snackbarAction}', config); \n`;
            if (configStr === "{}") {
                return `this.snackbar.open('${comp?.component?.snackbarMessage}','${comp?.component?.snackbarAction}'); \n`
            }
            return configObject + openingStr;
        }
        else {
            let compName = comp?.component?.pageName?.charAt(0)?.toUpperCase() + comp?.component?.pageName?.slice(1)
            let openingStr = `this.snackbar.openFromComponent(${compName}, config); \n`;
            if (configStr === "{}") {
                return `this.snackbar.openFromComponent(${compName}); \n`;
            }
            return configObject + openingStr;
        }
    }

    addImports(scriptData: string): string {
        if (scriptData.indexOf('this.snackbar') > -1) {
            scriptData = this.scriptGeneratorUtilService.addComponentInjectionInConstructor(scriptData, 'this.snackbar', 'private snackbar: MatSnackBar,');
        }
        return scriptData;
    }
}