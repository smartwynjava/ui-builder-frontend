

import { Injectable } from "@angular/core";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { ComponentConfig, FieldConfig } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetTag } from "../tag";
import { ScriptGeneratorUtilService } from "../../code-generator/script-generator/script-generator-util.service";

@Injectable({ providedIn: 'root' })
export class DialogScriptGenerator {

    constructor(
        private scriptGeneratorUtilService: ScriptGeneratorUtilService,
    ) { }

    addImports(scriptData: string): string {
        if (scriptData.indexOf('this.dialog') > -1) {
            scriptData = this.scriptGeneratorUtilService.addComponentInjectionInConstructor(scriptData, 'this.dialog', 'private dialog: MatDialog,');
        }
        return scriptData;
    }

    getOpenDialogStr(comp: ComponentConfig): string {
        let configStr: string = this.scriptGeneratorUtilService.getConfigObject(comp)
        let configObject: string = `let config: MatDialogConfig = ` + configStr + '\n';;
        let compName = comp?.component?.pageName.charAt(0).toUpperCase() + comp?.component?.pageName.slice(1)
        let openingStr = `this.dialog.open(${compName}, config); \n`;
        if (configStr === "{}") {
            return `this.dialog.open(${compName}); \n`;
        }
        return configObject + openingStr;
    }

}