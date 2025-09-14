import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, ReplaySubject, of } from "rxjs";
import { environment } from "src/environments/environment";
import { map } from 'rxjs/operators';
import { ComponentConfig } from "../angularMaterial/field.interface";

export const componentConfigs: IComponentConfig[] = [
    {
        component: JSON.stringify({
            createdAt: new Date('2023-04-13'),
            id: 6692,
            pageName: 'dialog',
            pid: 6692,
            projectId: 1370,
            projectName: 'hgghg',
            viewType: 'dialog'
        }).replace(/'/gi, "'"),
        config: JSON.stringify([
            {
                "name": "data",
                "value": null,
                "label": "data",
                "type": "input",
                "inputType": "text",
                "changeableKey": "data",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "object",
                "linkVariable": true,
                "readonly": true,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "hasBackdrop",
                "value": true,
                "label": "hasBackdrop",
                "type": "checkbox",
                "changeableKey": "hasBackdrop",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "backdropClass",
                "value": null,
                "label": "backdropClass",
                "type": "input",
                "inputType": "text",
                "changeableKey": "backdropClass",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "list",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "panelClass",
                "value": null,
                "label": "panelClass",
                "type": "input",
                "inputType": "text",
                "changeableKey": "panelClass",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "list",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "position",
                "value": null,
                "label": "position",
                "type": "input",
                "inputType": "text",
                "changeableKey": "position",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "object",
                "linkVariable": true,
                "readonly": true,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "enterAnimationDuration",
                "value": null,
                "label": "enterAnimationDuration",
                "type": "input",
                "inputType": "text",
                "changeableKey": "enterAnimationDuration",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "exitAnimationDuration",
                "value": null,
                "label": "exitAnimationDuration",
                "type": "input",
                "inputType": "text",
                "changeableKey": "exitAnimationDuration",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "height",
                "value": null,
                "label": "height",
                "type": "input",
                "inputType": "text",
                "changeableKey": "height",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "width",
                "value": null,
                "label": "width",
                "type": "input",
                "inputType": "text",
                "changeableKey": "width",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "maxHeight",
                "value": null,
                "label": "maxHeight",
                "type": "input",
                "inputType": "text",
                "changeableKey": "maxHeight",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "maxWidth",
                "value": null,
                "label": "maxWidth",
                "type": "input",
                "inputType": "text",
                "changeableKey": "maxWidth",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "minHeight",
                "value": null,
                "label": "minHeight",
                "type": "input",
                "inputType": "text",
                "changeableKey": "minHeight",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "minWidth",
                "value": null,
                "label": "minWidth",
                "type": "input",
                "inputType": "text",
                "changeableKey": "minWidth",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "id",
                "value": null,
                "label": "id",
                "type": "input",
                "inputType": "text",
                "changeableKey": "id",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "disableClose",
                "value": false,
                "label": "disableClose",
                "type": "checkbox",
                "changeableKey": "disableClose",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "closeOnNavigation",
                "value": false,
                "label": "closeOnNavigation",
                "type": "checkbox",
                "changeableKey": "closeOnNavigation",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "restoreFocus",
                "value": false,
                "label": "restoreFocus",
                "type": "checkbox",
                "changeableKey": "restoreFocus",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "delayFocusTrap",
                "value": false,
                "label": "delayFocusTrap",
                "type": "checkbox",
                "changeableKey": "delayFocusTrap",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "autoFocus",
                "value": false,
                "label": "autoFocus",
                "type": "checkbox",
                "changeableKey": "autoFocus",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "role",
                "value": null,
                "label": "role",
                "type": "input",
                "inputType": "text",
                "changeableKey": "role",
                "id": 1681204483464,
                "from": "rightSideBar",
                "readonly": false,
                "linkVariable": true,
                "list": "simple",
                "propType": "configProp",
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "ariaDescribedBy",
                "value": null,
                "label": "ariaDescribedBy",
                "type": "input",
                "inputType": "text",
                "changeableKey": "ariaDescribedBy",
                "id": 1681204483464,
                "from": "rightSideBar",
                "readonly": false,
                "linkVariable": true,
                "list": "simple",
                "propType": "configProp",
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "ariaLabel",
                "value": null,
                "label": "ariaLabel",
                "type": "input",
                "inputType": "text",
                "changeableKey": "ariaLabel",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "ariaLabelledBy",
                "value": null,
                "label": "ariaLabelledBy",
                "type": "input",
                "inputType": "text",
                "changeableKey": "ariaLabelledBy",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            },
            {
                "name": "ariaModal",
                "value": false,
                "label": "ariaModal",
                "type": "checkbox",
                "changeableKey": "ariaModal",
                "id": 1681204483464,
                "from": "rightSideBar",
                "propType": "configProp",
                "list": "simple",
                "linkVariable": true,
                "readonly": false,
                "variable": {
                    "variableType": "",
                    "variableData": "",
                    "apiUrl": "",
                    "requestType": "",
                    "variableName": "",
                    "serviceName": "",
                    "methodName": "",
                    "parameter": "",
                    "pipes": []
                }
            }
        ]).replace(/'/gi, "'"),
        functionName: 'open',
        pageId: 6690,
    },
];

export interface IComponentConfig {
    pageId: number;
    component: string,
    config: string,
    functionName: string,
}

@Injectable({
    providedIn: 'root'
})
export class ComponentConfigService {

    url = environment.baseUrl + 'componentConfig';
    private cashedData: any = {};

    constructor(
        private httpClient: HttpClient
    ) {
        componentConfigs
    }
    // createConfig(data: IComponentConfig) {
    //     return of(
    //         componentConfigs
    //             .push(data)
    //     );
    // }

    // updateConfig(functionName: string, data: IComponentConfig) {
    //     let deletedConfig = componentConfigs.splice(componentConfigs.findIndex((config: any) => config.functionName == functionName), 1, ...[data])
    //     return of(
    //         deletedConfig?.length > 0 ? true : false
    //     );
    // }

    // getConfigsByPageId(pageId): Observable<ComponentConfig[]> {
    //     return of(
    //         componentConfigs.filter(config => config.pageId === pageId)
    //     ).pipe(map((element: IComponentConfig[]) => {
    //         return this.convertApiDataToComponentsAttachedData(element);
    //     }));
    // }

    convertApiDataToComponentsAttachedData(data: IComponentConfig[]): ComponentConfig[] {
        let transformedData: ComponentConfig[] = [];
        for (let index = 0; index < data?.length; index++) {
            const element = data[index];
            let transformedDataObject: ComponentConfig = {
                component: JSON.parse(element?.component),
                config: JSON.parse(element?.config),
                pageId: element?.pageId,
                functionName: element?.functionName,
                existingFunction: true
            };
            transformedData.push(transformedDataObject);
        }
        return transformedData;
    }

    createConfig(data: IComponentConfig) {
        this.clearCache(data.pageId);
        return this.httpClient.post(this.url, data);
    }

    updateConfig(functionName: string, data: IComponentConfig) {
        this.clearCache(data.pageId);
        return this.httpClient.put(`${this.url}/${functionName}`, data);
    }

    deleteConfig(functionName: string, pageId: number) {
        this.clearCache(pageId);
        this.httpClient.delete(`${this.url}/${functionName}`);
    }

    getConfigsByPageId(pageId: number, cached = true): ReplaySubject<ComponentConfig[]> {
        const url = `${this.url}/details/${pageId}`;
        if (!cached || !this.cashedData[url]) {
            this.cashedData[url] = new ReplaySubject(1);
            this.httpClient.get(url).pipe(map((element: IComponentConfig[]) => {
                return this.convertApiDataToComponentsAttachedData(element);
            })).subscribe(resp => {
                this.cashedData[url]?.next(resp);
            });
        }
        return this.cashedData[url];
    }

    clearCache(id) {
        const url = `${this.url}/details/${id}`
        this.cashedData[url] = null;
    }
}