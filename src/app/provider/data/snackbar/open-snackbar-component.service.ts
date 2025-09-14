import { Injectable } from "@angular/core";
import { MatSnackBar, MatSnackBarConfig } from "@angular/material/snack-bar";
import { SnackbarCustomComponentRendererComponent } from "src/app/angularMaterial/attach-component/snackbar/snackbar-custom-component-renderer/snackbar-custom-component-renderer.component";
import { ComponentConfig } from "src/app/angularMaterial/field.interface";

@Injectable({ providedIn: 'root' })
export class OpenSnackbarComponentService {

    constructor(
        public snackbar: MatSnackBar
    ) { }

    open(fieldComponentConfig: ComponentConfig, configValueObject: any) {
        let snackbarConfig = new MatSnackBarConfig();
        if (fieldComponentConfig?.component && 'snackbarMessage' in fieldComponentConfig?.component) {
            snackbarConfig = this.setConfigInSnackbar(snackbarConfig, configValueObject);
            var element = document.querySelector(".cdk-overlay-container");
            if (element) {
                element.classList.add("custom-theme");
            }
            this.snackbar.open(fieldComponentConfig?.component?.snackbarMessage, fieldComponentConfig?.component?.snackbarAction, snackbarConfig).afterDismissed().subscribe(res => {
                element.classList.remove("custom-theme");
            });
        }
        else {
            snackbarConfig.data = {
                componentId: fieldComponentConfig.component?.pid ? fieldComponentConfig.component?.pid : fieldComponentConfig.component?.id
            }
            snackbarConfig = this.setConfigInSnackbar(snackbarConfig, configValueObject);
            var element = document.querySelector(".cdk-overlay-container");
            if (element) {
                element.classList.add("custom-theme");
            }
            this.snackbar.openFromComponent(SnackbarCustomComponentRendererComponent, snackbarConfig)
                .afterDismissed()
                .subscribe(res => {
                    element.classList.remove("custom-theme");
                });
        }
    }

    setConfigInSnackbar(snackbarConfig: MatSnackBarConfig, config: any) {
        if (config) {
            let keys = Object.keys(snackbarConfig);
            for (let index = 0; index < keys.length; index++) {
                const key = keys[index];
                if (key === 'data' && config[key]) {
                    snackbarConfig[key] = { ...snackbarConfig[key], ...config[key] };
                }
                else {
                    if ((!config[key] || config[key] === false) && snackbarConfig[key] === true) {
                        snackbarConfig[key] = false;
                    }
                    else if (config[key]) {
                        snackbarConfig[key] = config[key];
                    }
                }
            }
            let configKeys = Object.keys(config);
            for (let index = 0; index < configKeys.length; index++) {
                const key = configKeys[index];
                if (config[key] && !snackbarConfig[key]) {
                    snackbarConfig[key] = config[key];
                }
            }
        }
        return snackbarConfig;
    }

}