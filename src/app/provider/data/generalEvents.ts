import { environment } from "src/environments/environment";
import { ServiceService } from "../service.service";
import { ComponentConfig, FieldConfig } from "src/app/angularMaterial/field.interface";
import { SaveComponentConfigService } from "../save-component-config.service";
import { Injectable, Injector, OnInit } from "@angular/core";
import { AttachCompRendererUtilService } from "src/app/angularMaterial/attach-component/attach-comp-renderer-util.service";
import { OpenDialogComponentService } from "./dialog/open-dialog-component.service";
import { OpenBottomSheetComponentService } from "./bottom-sheet/open-bottomSheet-component.service";
import { MatDialog } from "@angular/material/dialog";
import { OpenSnackbarComponentService } from "./snackbar/open-snackbar-component.service";

@Injectable({ providedIn: 'root' })

export class GeneralEvents implements OnInit {

    componentConfigs: ComponentConfig[] = [];
    pageData: any;

    constructor(public service: ServiceService,
        public matDialog: MatDialog,
        public injector: Injector) {
        this.service.currentPageDataForNotes.pipe().subscribe(pageData => {
            this.pageData = pageData.pageData;
        })
    }

    ngOnInit() {
    }

    getEventCB(field, eventKey, event) {
        if (field && eventKey) {
            if (field[eventKey]?.functionAttached && !environment.library) {
                this.openAttachedComponent(field, eventKey);
            }
            else if (field[eventKey] && environment.library) {
                field[eventKey].functionCB(...field[eventKey].parameters, event);
            }
        }
    }

    async getComponentConfigThroughFunctionName(functionName: string, pageId: number) {
        const saveComponentConfig = this.injector.get(SaveComponentConfigService);
        this.componentConfigs = await saveComponentConfig.getConfigsByPageId(pageId);
        if (this.componentConfigs?.length > 0) {
            return this.componentConfigs?.find(config => config?.functionName === functionName);
        }
    }

    async openAttachedComponent(field: FieldConfig, eventKey: string) {
        const attachedComponentRendererUtil = this.injector.get(AttachCompRendererUtilService)
        if (field && field[eventKey]?.functionAttached) {
            let fieldComponentConfig: ComponentConfig = await this.getComponentConfigThroughFunctionName(field[eventKey]?.functionAttached, field[eventKey]?.pageId);
            if (fieldComponentConfig) {
                attachedComponentRendererUtil.constructConfigData(fieldComponentConfig?.config).then(res => {
                    let configValueObject: any = res;
                    let map = {
                        dialog: this.injector.get(OpenDialogComponentService),
                        bottomSheet: this.injector.get(OpenBottomSheetComponentService),
                        snackbar: this.injector.get(OpenSnackbarComponentService),
                    }
                    map[fieldComponentConfig?.component?.viewType]?.open(fieldComponentConfig, configValueObject)
                })
            }
        }
    }
}