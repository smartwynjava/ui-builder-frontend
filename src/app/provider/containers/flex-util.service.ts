import { Injectable } from "@angular/core";
import { FieldConfig, Viewport } from "src/app/angularMaterial/field.interface";
import { ServiceService } from "../service.service";

@Injectable({
    providedIn: 'root'
})
export class FlexUtilService {

    simpleContainerWidgets = ['form', 'grid', 'gridTile', 'flexLayout', 'stepper', 'step', 'accordion', 'toolbar', 'toolbarRow', 'tabGroup', 'matList', 'simpleList', 'actionList', 'selectionList', 'navigationList', 'bottomSheet', 'snackbar', 'div'];
    complexContainerWidgets = ["card", "tab", "sideNav", "dialog", "accordion"];

    constructor() { }

    getDisplayPropFromField(field: FieldConfig, breakpoint: Viewport, parent?: FieldConfig) {
        let map = {
            'sideNavLeft': 'SideNavLeft',
            'sideNavRight': 'SideNavRight',
            'sideNavContent': 'SideNavContent',
            'panelHeader': 'PanelHeader',
            'panelActions': 'PanelActions',
            'panelTitle': 'PanelTitle',
            'panelDescription': 'PanelDescription',
            'matDialogTitle': 'Title',
            'matDialogActions': 'Actions',
            'matDialogContent': 'Content',
            'cardContent': 'Content',
            'cardAction': 'Action',
            'cardFooter': 'Footer',
            'cardHeader': 'Header',
            'cardGroup': 'Group',
        }
        if (parent && field && map[field.type] && parent.css && parent.css[map[field.type]] && (!parent.css[map[field.type]][breakpoint?.width?.toString()] || !parent.css[map[field.type]][breakpoint?.width?.toString()]?.display)) {
            return parent.css[map[field.type]]["1440"]?.display;
        }
        else if (parent && field && map[field.type] && parent.css && parent.css[map[field.type]] && parent.css[map[field.type]][breakpoint?.width?.toString()]) {
            return parent.css[map[field.type]][breakpoint?.width?.toString()]?.display;
        }
        else if (field?.css && field?.css[field.type] && (!field.css[field.type][breakpoint?.width?.toString()] || !field.css[field.type][breakpoint?.width?.toString()]?.display)) {
            return field.css[field.type]["1440"]?.display;
        }
        else if (field?.css && field?.css[field.type] && field.css[field.type][breakpoint?.width?.toString()]) {
            return field.css[field.type][breakpoint?.width?.toString()]?.display;
        }
    }

    checkParentDisplayIsFlex(draggedArr: FieldConfig[], field: FieldConfig, breakpoint: Viewport, isDisplayFlex?: boolean): boolean {
        let flag: boolean;
        for (let index = 0; index < draggedArr?.length; index++) {
            const element2 = draggedArr[index];
            if (this.simpleContainerWidgets.includes(element2.type)) {
                let displayProp: string = this.getDisplayPropFromField(element2, breakpoint);
                flag = this.checkParentDisplayIsFlex(element2.value, field, breakpoint, displayProp === 'flex');
                if (flag) {
                    return flag;
                }
            }
            if (this.complexContainerWidgets.includes(element2.type)) {
                for (let i = 0; i < element2.value.length; i++) {
                    const element1 = element2.value[i];
                    let displayProp: string = this.getDisplayPropFromField(element1, breakpoint, element2);
                    if (element1?.type === 'sideNavContainer' && !element2.addSideNavContent) {
                        displayProp = element2['display'];
                    }
                    if (element1?.type === 'sideNavContainer' && element2.addSideNavContent) {
                        displayProp = element2['displaySideNavContent'];
                    }
                    flag = this.checkParentDisplayIsFlex(element1.value, field, breakpoint, displayProp === 'flex');
                    if (flag) {
                        return flag;
                    }
                }
            }
            if (['matExpansionPanel'].includes(element2.type)) {
                for (let i = 0; i < element2.value.length; i++) {
                    const element1 = element2.value[i];
                    if (['panelHeader'].includes(element1.type)) {
                        for (let i = 0; i < element1.value.length; i++) {
                            const element3 = element1.value[i];
                            let displayProp: string = this.getDisplayPropFromField(element3, breakpoint, element2);
                            flag = this.checkParentDisplayIsFlex(element3.value, field, breakpoint, displayProp === 'flex');
                            if (flag) {
                                return flag;
                            }
                        }
                    }
                    else {
                        let displayProp: string = this.getDisplayPropFromField(element1, breakpoint, element2);
                        flag = this.checkParentDisplayIsFlex(element1.value, field, breakpoint, displayProp === 'flex');
                        if (flag) {
                            return flag;
                        }
                    }
                }
            }
            if (element2 && field?.id === element2.id) {
                return isDisplayFlex;
            }
        };
        return flag;
    }
}