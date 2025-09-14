

import { Injectable } from "@angular/core";
import { MarkupGeneratorUtilService } from "../../code-generator/markup-generator-util.service";
import { ComponentConfig, FieldConfig } from "src/app/angularMaterial/field.interface";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetTag } from "../tag";
import { ScriptGeneratorUtilService } from "../../code-generator/script-generator/script-generator-util.service";

@Injectable({ providedIn: 'root' })
export class BottomSheetScriptGenerator {

    constructor(
        private scriptGeneratorUtilService: ScriptGeneratorUtilService,
    ) { }

    getOpenBottomSheetStr(comp: ComponentConfig): string {
        let configStr: string = this.scriptGeneratorUtilService.getConfigObject(comp)
        let configObject: string = `let config: MatBottomSheetConfig = ` + configStr + '\n';;
        let compName = comp?.component?.pageName.charAt(0).toUpperCase() + comp?.component?.pageName.slice(1)
        let openingStr = `this.bottomSheet.open(${compName}Component, config); \n`;
        if (configStr === "{}") {
            return `this.bottomSheet.open(${compName}Component); \n`;
        }
        return configObject + openingStr;
    }

    addImports(scriptData: string): string {
        if (scriptData.indexOf('this.bottomSheet') > -1) {
            scriptData = this.scriptGeneratorUtilService.addComponentInjectionInConstructor(scriptData, 'this.bottomSheet', 'private bottomSheet: MatBottomSheet,');
        }
        return scriptData;
    }
}