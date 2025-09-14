import { Injectable, Injector } from "@angular/core";
import { FieldConfig, TableTemplateRef } from "src/app/angularMaterial/field.interface";
import { AngularMaterialData } from "../../angularMaterialData";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetTag } from "../tag";
import { TableMarkupUtilService } from "./table-markup-util.service";

@Injectable({ providedIn: 'root' })
export class TableMarkupGeneratorService {

  listOfTableOtherProps: string[] = ['loadingIndicator', 'sorting', 'stickyHeader', 'stickyFooter', 'enableDelete', 'globalSearch', 'scrollbarH',
    'tableHeight', 'tableWidth', 'showFooterRow', 'columnHidable', 'columnPinnable', 'columnResizable', 'dndColumns', 'columnFilter', 'showPagination',
    'showFirstLastButtons', 'pageSizeOptions', 'expandRows', 'rowSelection', 'multiRowSelection', 'showToolbar', 'exportButtonEnable', 'toolbarTitle', 'toolbarHeight',
    'rowHover', 'stripedRows', 'inCellEditing', 'popupRowEditing', 'inlineRowEditing'];
  tableEvents: string[] = ['selectionChanged', 'inlineChange', 'popupChange', 'cellChange', 'rowDeleted', 'expansionChange'];

  constructor(
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private injector: Injector,
    private tableMarkupUtil: TableMarkupUtilService
  ) {
  }

  getCode(field: FieldConfig, tags: WidgetTag): string {
    const parentService = this.injector.get(AngularMaterialData);
    if (field) {
      let htmlCode: string = `
        <mat-table-ext
        class="${this.codeGeneratorUtilsService.getClassFromTag(tags, '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        ${this.generateColDefs(field)}
        ${this.generateDataSourceTable(field)}
        ${this.getOtherInputPropStrTable(field)}
        ${this.addTemplateRef(field, 'expansionTemplateRef')}
        ${this.addTemplateRef(field, 'toolbarTemplateRef')}
        ${this.addTemplateRef(field, 'inlineEditingTemplateRef')}
        ${this.addTemplateRef(field, 'cellEditingTemplateRef',)}
        ${this.generateSpecificEvents(this.tableEvents, field)}
        >
        </mat-table-ext>
        `;
      htmlCode += this.addCellTemplateRef(field, parentService);
      htmlCode += this.addTableTemplates(field, 'expansionTemplateRef', parentService);
      htmlCode += this.addTableTemplates(field, 'toolbarTemplateRef', parentService);
      htmlCode += this.addTableTemplates(field, 'inlineEditingTemplateRef', parentService);
      htmlCode += this.addTableTemplates(field, 'cellEditingTemplateRef', parentService);
      return htmlCode;
    }
  }

  addTemplateRef(field: FieldConfig, changeableKey: TableTemplateRef): string {
    let str = "";
    if (field && field[changeableKey + 'Name']) {
      let templateName = field[changeableKey + 'Name'];
      if (this.tableMarkupUtil.checkVariableBinded(field, changeableKey)) {
        str += `[${changeableKey}] = "${this.tableMarkupUtil.getVariableBinded(field, changeableKey)} ? ${templateName}: undefined"`
      }
      else if (field[changeableKey]) {
        str += `[${changeableKey}] = "${templateName}"`
      }
    }
    return str;
  }

  addTableTemplates(field: FieldConfig, changeableKey: TableTemplateRef, parentService): string {
    let template: string = "";
    if (this.tableMarkupUtil.checkVariableBinded(field, changeableKey) || field[changeableKey]) {
      let controls = this.tableMarkupUtil.getControls(field, 'table', changeableKey);
      template += this.tableMarkupUtil.getTemplates(field[changeableKey + 'Name'], controls, changeableKey, field.id, parentService);
    }
    return template;
  }


  addCellTemplateRef(field: FieldConfig, parentService): string {
    let template: string = "";
    if (field?.columns?.length > -1) {
      for (let index = 0; index < field.columns.length; index++) {
        const column = field.columns[index];
        if (column?.cellTemplate === 'dndCellTemplate') {
          let controls = this.tableMarkupUtil.getControls(field, 'column', "cellTemplateRef", column.field);
          let templateName: string = this.tableMarkupUtil.getTemplateName(field, 'column', 'cellTemplateRef', column.field);
          template += this.tableMarkupUtil.getTemplates(templateName, controls, "cellTemplateRef", field.id, parentService)
        }
        if (column?.headerTemplate === 'dndHeaderTemplate') {
          let controls = this.tableMarkupUtil.getControls(field, 'column', "headerTemplateRef", column.field);
          let templateName: string = this.tableMarkupUtil.getTemplateName(field, 'column', 'headerTemplateRef', column.field);
          template += this.tableMarkupUtil.getTemplates(templateName, controls, "headerTemplateRef", field.id, parentService)
        }

      }
    }
    return template;
  }

  generateSpecificEvents(events: string[], field: FieldConfig): string {
    let str: string = "";
    for (let index = 0; index < events.length; index++) {
      const event = events[index];
      if (field && field[event] && field[event]?.name) {
        let params: string[] = this.eventsCodeGeneratorService.getParamValues(field[event]);
        str += ' (' + event + ')="' + field[event]?.name + `(${params})"`;
        str += '\n';
      }
    }
    return str;
  }

  getOtherInputPropStrTable(field: FieldConfig): string {
    let str: string = "";
    this.listOfTableOtherProps.forEach(prop => {
      str += this.codeGeneratorUtilsService.returnBindedAttributeForInputProps(field, prop, 'properties', prop, 'changeableKey')
    })
    return str;
  }
  generateDataSourceTable(field: FieldConfig) {
    let str = '';
    if (field?.dataSource?.length > 0) {
      let prop = field?.properties?.find(prop => prop.changeableKey === "dataSource");
      if (prop) {
        str += `[dataSource]="${prop.scriptVariable}"`;
      }
    }
    return str;
  }
  generateColDefs(field) {
    let str = '';
    if (field?.columns?.length > 0 && field.columnDefName) {
      str += `[columns]="${field.columnDefName}"`;
    }
    return str;
  }
}