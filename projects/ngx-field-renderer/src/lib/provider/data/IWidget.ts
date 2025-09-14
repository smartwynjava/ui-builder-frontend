export declare interface IWidget {
    getWidgetObj(objId);
    getPanels(type?);
    getTags();
    getWidgetForSideBar(objId);
    getCode(field, type, formGroup, childCode?: string);
}