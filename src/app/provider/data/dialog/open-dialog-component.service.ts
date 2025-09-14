import { ElementRef, Injectable, Renderer2 } from "@angular/core";
import { MatDialog, MatDialogConfig } from "@angular/material/dialog";
import { DialogCustomComponentRendererComponent } from "src/app/angularMaterial/attach-component/dialog/dialog-custom-component-renderer/dialog-custom-component-renderer.component";
import { ComponentConfig } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class OpenDialogComponentService {

    constructor(
        public matDialog: MatDialog
    ) { }

    open(fieldComponentConfig: ComponentConfig, configValueObject: any) {
        let dialogConfig = new MatDialogConfig();
        dialogConfig.data = {
            componentId: fieldComponentConfig.component?.pid ? fieldComponentConfig.component?.pid : fieldComponentConfig.component?.id
        }
        dialogConfig = this.setConfigInDialog(dialogConfig, configValueObject);
        var element = document.querySelector(".cdk-overlay-container");
        if (element) {
            element.classList.add("custom-theme");
        }
        this.matDialog.open(DialogCustomComponentRendererComponent, dialogConfig).afterClosed().subscribe(res => {
            element.classList.remove("custom-theme");
        });

    }

    setConfigInDialog(dialogConfig: MatDialogConfig, config: any) {
        if (config) {
            let keys = Object.keys(dialogConfig);
            for (let index = 0; index < keys.length; index++) {
                const key = keys[index];
                if (key === 'data' && config[key]) {
                    dialogConfig[key] = { ...dialogConfig[key], ...config[key] };
                }
                else {
                    if ((!config[key] || config[key] === false) && dialogConfig[key] === true) {
                        dialogConfig[key] = false;
                    }
                    else if (config[key]) {
                        dialogConfig[key] = config[key];
                    }
                }
            }
        
            let configKeys = Object.keys(config);
                for (let index = 0; index < configKeys.length; index++) {
                    const key = configKeys[index];
                    if (config[key] && !dialogConfig[key]) {
                        dialogConfig[key] = config[key];
                    }
                }
            }
        return dialogConfig;
    }

}