import { Attribute, Injectable } from "@angular/core";
import { AttributeService, defaultVariableData, GlobalAttributeName } from "./attributes.service";
import { IWidget } from "./IWidget";
import { StyleService } from "./styles.service";

@Injectable({ providedIn: 'root' })
export class CustomComponentWidget implements IWidget {
    constructor(
        public attributeService: AttributeService,
        private styleService: StyleService
    ) {

    }
    getWidgetObj(objId: any, name?) {
        let page = this.getObj(objId,name);
        let defaultValues = {};
        defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
        let globalAttributes = [
            GlobalAttributeName.CUSTOM_ID,
            GlobalAttributeName.TITLE, GlobalAttributeName.HIDDEN,
            GlobalAttributeName.DIR, GlobalAttributeName.DRAGGABLE,
            GlobalAttributeName.ACCESS_KEY,
            GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
            GlobalAttributeName.STYLE, GlobalAttributeName.TABINDEX,
            GlobalAttributeName.AUTOFOCUS,
            GlobalAttributeName.DIRNAME,
            GlobalAttributeName.FORM, GlobalAttributeName.LANG,
            GlobalAttributeName.TRANSLATE, GlobalAttributeName.CONTENTEDITABLE,
        ];
        page = { ...page, ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues) }
        const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
        page.properties = [...page.properties, ...globalAttributesObjectArray,
        ...(this.styleService.getStyles(objId, ".page-", "", '') || []),
        ...(this.styleService.getCommonInputEvents(objId, '') || [])];
        ["properties"].forEach(prop => {
            page[prop]?.forEach(element => {
                if (element.changeableKey === "minHeight") {
                    element.value = "100";
                    page['minHeight'] = "100";
                }
                else if (element.changeableKey === "minWidth") {
                    element.value = "250";
                    page['minWidth'] = "250";
                }
                element.variable = { ...defaultVariableData };
            });
        });
        return page;
    }
    private getObj(objId,pageName) {
        return {
            type: "page",
            id: objId,
            properties: [],
            inputs: [],
            outputs: [],
            sideBarToolData:{
                image: "insert_drive_file",
                label: pageName
            }
        }
    }
    getPanels() {
        // throw new Error("Method not implemented.");
    }
    getTags() {
        return {
            page:{
              cssClassName:'.page-',
              type:'container',
              tagName:''
            }
        }
    }
    getWidgetForSideBar(pageName?) {
        return {
            image: "insert_drive_file",
            label: pageName
        };
    }
    getCode(field: any, type: any, formGroup: any) {
        // throw new Error("Method not implemented.");
    }

}