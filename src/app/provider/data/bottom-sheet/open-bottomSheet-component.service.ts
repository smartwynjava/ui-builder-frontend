import { Injectable } from "@angular/core";
import { MatBottomSheet, MatBottomSheetConfig } from "@angular/material/bottom-sheet";
import { BottomSheetCustomComponentRendererComponent } from "src/app/angularMaterial/attach-component/bottom-sheet/bottom-sheet-custom-component-renderer/bottom-sheet-custom-component-renderer.component";
import { ComponentConfig } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class OpenBottomSheetComponentService {

    constructor(
        public matBottomSheet: MatBottomSheet
    ) { }

    open(fieldComponentConfig: ComponentConfig, configValueObject: any) {
        let bottomSheetConfig = new MatBottomSheetConfig();
        bottomSheetConfig.data = {
            componentId: fieldComponentConfig.component?.pid ? fieldComponentConfig.component?.pid : fieldComponentConfig.component?.id
        }
        bottomSheetConfig = this.setConfigInBottomSheet(bottomSheetConfig, configValueObject);
        var element = document.querySelector(".cdk-overlay-container");
        if (element) {
            element.classList.add("custom-theme");
        }
        this.matBottomSheet.open(BottomSheetCustomComponentRendererComponent, bottomSheetConfig).afterDismissed().subscribe(res => {
            element.classList.remove("custom-theme");
        });
    }

    setConfigInBottomSheet(bottomSheetConfig: MatBottomSheetConfig, config: any) {
        if (config) {
            let keys = Object.keys(bottomSheetConfig);
            for (let index = 0; index < keys.length; index++) {
                const key = keys[index];
                if (key === 'data' && config[key]) {
                    bottomSheetConfig[key] = { ...bottomSheetConfig[key], ...config[key] };
                }
                else {
                    if ((!config[key] || config[key] === false) && bottomSheetConfig[key] === true) {
                        bottomSheetConfig[key] = false;
                    }
                    else if (config[key]) {
                        bottomSheetConfig[key] = config[key];
                    }
                }
            }
            let configKeys = Object.keys(config);
            for (let index = 0; index < configKeys.length; index++) {
                const key = configKeys[index];
                if (config[key] && !bottomSheetConfig[key]) {
                    bottomSheetConfig[key] = config[key];
                }
            }
        }
        return bottomSheetConfig;
    }

}