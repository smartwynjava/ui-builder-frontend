export declare interface IWidget {
    getWidgetObj(objId,name?);
    getPanels(type?:any);
    getTags(type?);
    getWidgetForSideBar(objId, name?);
    getCode(field, type?, formGroup?);
}