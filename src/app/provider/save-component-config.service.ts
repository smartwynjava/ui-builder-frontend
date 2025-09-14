import { Injectable } from "@angular/core";
import { ComponentConfig } from "../angularMaterial/field.interface";
import { ComponentConfigService, IComponentConfig } from "./component-config.service";

@Injectable({
    providedIn: 'root'
})
export class SaveComponentConfigService {

    constructor(
        private componentConfigService: ComponentConfigService
    ) { }

    createConfig(data: ComponentConfig) {
        let apireq: IComponentConfig = {
            pageId: data?.pageId,
            component: JSON.stringify(data?.component).replace(/'/gi, "'"),
            functionName: data?.functionName,
            config: JSON.stringify(data?.config).replace(/'/gi, "'"),
        }
        return this.componentConfigService.createConfig(apireq);
    }

    updateConfig(functionName: string, data: ComponentConfig) {
        let apireq: IComponentConfig = {
            pageId: data?.pageId,
            component: JSON.stringify(data?.component).replace(/'/gi, "'"),
            functionName: data?.functionName,
            config: JSON.stringify(data?.config).replace(/'/gi, "'"),
        }
        return this.componentConfigService.updateConfig(functionName, apireq);
    }

    deleteConfig(functionName: string, data: ComponentConfig) {
        return this.componentConfigService.deleteConfig(functionName, data?.pageId);
    }

    async getConfigsByPageId(pageId: number): Promise<ComponentConfig[]> {
        return new Promise(resolve => {
            let config: ComponentConfig[] = [];
            this.componentConfigService.getConfigsByPageId(pageId).subscribe(
                res => {
                    config = res
                    resolve(config);
                }
            );
        })
    }
}