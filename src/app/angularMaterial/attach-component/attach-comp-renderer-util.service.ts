import { Injectable } from "@angular/core";
import { ComponentConfig, FieldConfig, FieldScopeVariable } from "../field.interface";
import { ServiceService } from "src/app/provider/service.service";
import { CodeGeneratorUtilsService } from "src/app/provider/code-generator/code-generator-utils.service";
import { PROPERTY_TYPES } from "src/app/provider/materialDataObj";
import { UntypedFormBuilder } from "@angular/forms";

@Injectable({
    providedIn: 'root'
})
export class AttachCompRendererUtilService {

    constructor(
        private service: ServiceService,
        private codeGeneratorService: CodeGeneratorUtilsService,
        private fb: UntypedFormBuilder
    ) { }

    async constructConfigData(componentConfig: FieldConfig[]) {
        let config: any = {};
        for (let index = 0; index < componentConfig.length; index++) {
            const prop = componentConfig[index];
            if (this.codeGeneratorService.checkIfAttachedWithVariable(prop)) {
                await this.service.findValueVar(prop.variable, prop.value).then(res => {
                    config[prop.label] = res;
                })
            }
            else if (prop?.value && prop?.label) {
                config[prop.label] = prop.value;
            }
        }
        return config;
    }
    getUpdatedDataControl(control: FieldConfig, scopeVariables: FieldScopeVariable): FieldConfig {
        if (this.service.simpleContainerWidgets.includes(control.type)) {
            for (let index = 0; index < control.value?.length; index++) {
                const subControl = control.value[index];
                control.value[index] = this.getUpdatedDataControl(subControl, scopeVariables);
            }
        }
        if (this.service.complexContainerWidgets.includes(control.type)) {
            for (let index = 0; index < control.value?.length; index++) {
                const subControlParent = control.value[index];
                for (let sIndex = 0; sIndex < subControlParent.value?.length; sIndex++) {
                    const subControl = subControlParent.value[sIndex];
                    control.value[index].value[sIndex] = this.getUpdatedDataControl(subControl, scopeVariables);
                }
            }
        }
        control.scopeVariables = scopeVariables;
        PROPERTY_TYPES.forEach((type: any) => {
            if (control[type] && control[type].length > 0) {
                control[type].forEach(c => {
                    c.scopeVariables = scopeVariables;
                })
            }
        });
        return control;
    }


    getDataInControls(controlsArr: FieldConfig[], scopeVariables: FieldScopeVariable): FieldConfig[] {
        controlsArr.forEach(control => {
            control = this.getUpdatedDataControl(control, scopeVariables)
        });
        return controlsArr;
    }

    createControl(data: FieldConfig[]) {
        const group = this.fb.group({});
        if (data?.length > 0) {
            data?.forEach((prop: FieldConfig) => {
                const control = this.fb.control(prop.value);
                group.addControl(prop.name, control);
            })
        }
        return group;
    }

    disableSaveConfigButton(config): boolean {
        return ((config?.existingFunction && config?.functionError)
            || (!config?.existingFunction && (config?.functionNameError || config?.functionDuplicateError)))
            || config?.componentNameError
            || config?.viewType == ''
            || (config?.viewType == 'snackbar' && !config?.snackbarCustomComponent && config?.snackbarMessageError)

    }

}