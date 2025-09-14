import { Injectable } from "@angular/core";
import { ComponentConfig } from "src/app/angularMaterial/field.interface";
import { DialogScriptGenerator } from "../../data/dialog/dialog-script-generator.service";
import { SaveComponentConfigService } from "../../save-component-config.service";
import { BottomSheetScriptGenerator } from "../../data/bottom-sheet/bottom-sheet-script-generator.service";
import { SnackbarScriptGenerator } from "../../data/snackbar/snackbar-script-generator.service";

@Injectable({
    providedIn: 'root'
})
export class AttachedComponentScriptGenerator {

    constructor(
        private dialogScriptGenerator: DialogScriptGenerator,
        private saveConfigComponent: SaveComponentConfigService,
        private bottomSheetScriptGenerator: BottomSheetScriptGenerator,
        private snackbarScriptGenerator: SnackbarScriptGenerator
    ) { }

    async fetchAttachedComponentsStr(pageID?: number): Promise<string> {
        let scriptStr = "";
        let allComponentsAttached: ComponentConfig[] = await this.getAttachedComponents(pageID);
        scriptStr += this.fetchAttachedComponentStr(allComponentsAttached);
        return scriptStr;
    }

    async getAttachedComponents(pid: number): Promise<ComponentConfig[]> {
        return await this.saveConfigComponent.getConfigsByPageId(pid)
    }

    fetchAttachedComponentStr(componentsAttached: ComponentConfig[]): string {
        let str: string = "";
        for (let index = 0; index < componentsAttached.length; index++) {
            const compAttached = componentsAttached[index];
            let funcStart = `${compAttached.functionName}(){`;
            let funcEnd = `}`;
            let funcBody = this.getAttachedComponentStr(compAttached);
            str += funcStart + '\n' + funcBody + '\n' + funcEnd;
        }
        return str;
    }

    getAttachedComponentStr(compAttached: ComponentConfig): string {
        switch (this.getComponentAttachedType(compAttached)) {
            case 'dialog': return this.dialogScriptGenerator.getOpenDialogStr(compAttached)
            case 'bottomSheet': return this.bottomSheetScriptGenerator.getOpenBottomSheetStr(compAttached)
            case 'snackbar': return this.snackbarScriptGenerator.getOpenSnackbarStr(compAttached)
        }
    }

    getComponentAttachedType(componentAttached: ComponentConfig): string {
        return componentAttached?.component?.viewType;
    }

}