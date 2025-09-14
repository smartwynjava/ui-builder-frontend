import { Injectable } from "@angular/core";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { AttributeService } from "../attributes.service";
import { IWidget } from "../IWidget";
import { WidgetTag } from "../models/widget-models";
import { StyleService } from "../styles.service";
import { TableMarkupGeneratorService } from "./table-markup-generator-service";
import { TableProps } from "./table-props";
import { TableScriptGeneratorService } from "./table-script-generator-service";

export interface TemplatesPropertyData {
    templateRefName: string,
    templateRefControls: string
}

@Injectable({ providedIn: 'root' })
export class TableWidget implements IWidget {

    constructor(
        private attributeService: AttributeService,
        private styleService: StyleService,
        private tableScriptGeneratorService: TableScriptGeneratorService,
        private tableProps: TableProps,
        private tableMarkupGenerator: TableMarkupGeneratorService
    ) {

    }

    getWidgetObj = (objId): FieldConfig => {
        let tableObj: FieldConfig = { ...this.getObj(objId) };
        let tags = this.getTags();
        let options: { tagLabel: string, tagName: string }[] = [{ tagLabel: "table", tagName: "mat-table-ext" }]
        tableObj.properties = [
            ...tableObj.properties,
            ...(this.tableProps.getTableProps(objId)),
            ...(this.attributeService.getGeneralPropertyChangerProps(["globalproperties", "events", "styles"], objId, "table", options)),
            ...(this.attributeService.getGlobalTags(objId, tags) as []),
            ...(this.styleService.getTagEvents(objId, tags) as []),
        ];
        return tableObj;
    }

    getNestedPanels() {
        return [
            {
                name: 'Column',
                propType: 'columnDef',
                value: [],
            }
        ]
    }

    getPanels() {
        return [
            {
                name: 'Table',
                propType: 'tableProps',
                value: [],
            },
            {
                name: 'Column Definition',
                propType: 'columnDefProps',
                value: []
            },
            {
                name: 'Columns',
                propType: 'columnProps',
                value: []
            },
            {
                name: 'Pagination',
                propType: 'paginationProps',
                value: []
            },
            {
                name: 'Expansion',
                propType: 'expansionProps',
                value: []
            },
            {
                name: 'Selection',
                propType: 'selectionProps',
                value: []
            },
            {
                name: 'Toolbar',
                propType: 'toolbarProps',
                value: []
            },
            {
                name: 'Row',
                propType: 'rowProps',
                value: []
            },
            {
                name: 'Row Editing',
                propType: 'rowEditingProps',
                value: []
            },
            {
                name: 'General',
                propType: 'globalProp',
                value: [],
            },
            {
                name: 'Accessibility',
                propType: 'ariaFrom',
                value: [],
            },
        ]
    }

    getTags(): WidgetTag {
        return {
            table: {
                cssClassName: ".table-",
                type: "simple",
                tagName: "",
            }
        }
    }

    getWidgetForSideBar(objId) {
        return {
            sideBarToolData: {
                image: "credit_card",
                label: "table",
            },
            formField: true,
            type: "table",
            id: objId
        }
    }

    getCode(field: any): string {
        return this.tableMarkupGenerator.getCode(field, this.getTags());
    }

    getObj(objId: string): FieldConfig {
        let tableObj: FieldConfig = {
            id: objId,
            customId: objId,
            type: "table",
            name: "table",
            from: "",
            class: "",
            showPaginator: true,
            multiSelectable: true,
            showFirstLastButtons: true,
            dataSource: null,
            loadingIndicator: false,
            toolbarHeight: "120px",
            columns: [],
            properties: [],
            columnDefName: "columns" + objId,
            toolbarTemplateRefName: "toolbarTemplateRef" + objId,
            expansionTemplateRefName: "expansionTemplateRef" + objId,
            inlineEditingTemplateRefName: "inlineEditingTemplateRef" + objId,
            cellEditingTemplateRefName: "cellEditingTemplateRef" + objId,
            tagEvent: 'table'
        }
        return tableObj
    }

    getScript(field: FieldConfig): { editableData: string, nonEditableData: string, nonEditableColumnTemplatePart: string, controls: FieldConfig[] } {
        let columnDefStr = this.tableScriptGeneratorService.getColumnScript(field);
        let dataSourceStr = this.tableScriptGeneratorService.getDataSourceScript(field);
        let colTemplatesViewChildStr = this.tableScriptGeneratorService.getViewChildStrForColumns(field);
        let allTemplatesControls = this.tableScriptGeneratorService.getControlsForAllTemplates(field);
        let editableData: string = "";
        editableData += columnDefStr;
        editableData += dataSourceStr
        return {
            editableData: editableData,
            nonEditableData: colTemplatesViewChildStr.declarationStr,
            nonEditableColumnTemplatePart: colTemplatesViewChildStr.assignmentStr,
            controls: allTemplatesControls
        };
    }

    getInputProps(): string[] {
        let templates: TemplatesPropertyData[] = this.getTemplates();
        let tableTemplateRefs: string[] = [];
        templates?.forEach(temp => {
            tableTemplateRefs.push(temp.templateRefControls);
            tableTemplateRefs.push(temp.templateRefName);
        })
        let columnTemplates = ["columnDefName"]
        return this.tableMarkupGenerator.listOfTableOtherProps.concat(tableTemplateRefs).concat(columnTemplates);
    }

    getTemplates(): TemplatesPropertyData[] {
        return [
            {
                templateRefName: "toolbarTemplateRefName",
                templateRefControls: "toolbarTemplateRef"
            },
            {
                templateRefName: "cellEditingTemplateRefName",
                templateRefControls: "cellEditingTemplateRef"
            },
            {
                templateRefName: "inlineEditingTemplateRefName",
                templateRefControls: "inlineEditingTemplateRef"
            },
            {
                templateRefName: "expansionTemplateRefName",
                templateRefControls: "expansionTemplateRef"
            }
        ]
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "table-",
        ]
        return classes.map(cls => { return cls + id });
    }

}