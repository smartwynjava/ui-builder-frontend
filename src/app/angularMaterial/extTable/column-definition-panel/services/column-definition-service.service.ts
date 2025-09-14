import { Injectable } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { CodeGeneratorUtilsService } from 'src/app/provider/code-generator/code-generator-utils.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { propsToAdd } from '../data/columnDefProperties'
import { DataInput } from '../data/modals';
import { ExtendedPropertiesRendererComponent } from '../extended-properties-renderer/extended-properties-renderer.component';
@Injectable({
  providedIn: 'root'
})
export class ColumnDefinitionServiceService {

  propertiesToAdd: FieldConfig[] = [];

  constructor(
    public matDialog: MatDialog,
    public service: ServiceService,
    private codeGeneratorService: CodeGeneratorUtilsService
  ) {
    this.propertiesToAdd = propsToAdd;
  }

  addTemplateNames(result: FieldConfig[]): FieldConfig[] {
    let fieldName = result?.find(r => r.changeableKey == 'field');
    let cellTempRef = result?.find(r => r.changeableKey == 'cellTemplateRef');
    let headerTempRef = result?.find(r => r.changeableKey == 'headerTemplateRef');
    if(fieldName?.value){
      let fieldValue = this.codeGeneratorService.capitalizeFirstLetter(fieldName.value);
      for (let index = 0; index < result?.length; index++) {
        const res = result[index];
        if (res.changeableKey === "cellTemplateRefName" && fieldName?.value && (!res.value || res.value=="") && cellTempRef?.value) {
          res.value = "cellTemplateRef" + fieldValue + res.id;
        }
        if (res.changeableKey === "headerTemplateRefName" && fieldName?.value && (!res.value || res.value=="") && headerTempRef?.value) {
          res.value = "headerTemplateRef" + fieldValue + res.id;
        }
      }
    }
    return result;
  }

  construtColumnsControls(field: FieldConfig): { columnName: string, controls: FieldConfig[] }[] {
    let columnsControls: { columnName: string, controls: FieldConfig[] }[] = []
    if (field.columns?.length > 0) {
      field.columns.forEach((col, index: number) => {
        col.extendedProps?.forEach(prop => {
          if (prop.changeableKey === "field") {
            columnsControls.push({
              columnName: prop.value,
              controls: []
            })
          }
        })
      });
    }
    return columnsControls
  }

  addColumnDef(field: FieldConfig, functionsArray?: any): FieldConfig {
    if (field) {
      let indexx: number = field.columns?.length + 1;
      let name: string = field.arrayName + indexx;
      this.propertiesToAdd?.forEach(prop => {
        prop['id'] = field.id;
        if (prop['index'] >= 0) {
          prop['index'] = indexx;
        }
        if (prop.functype) {
          if (functionsArray)
            prop.options = functionsArray;
        }
      })
      let extendedProps: FieldConfig[] = [];
      extendedProps = JSON.parse(JSON.stringify([...this.propertiesToAdd]));
      field.columns?.push({
        name: name,
        index: indexx,
        extendedProps: extendedProps
      });
    }
    return field;
  }

  removeColumnDef(field: FieldConfig, index: number): FieldConfig {
    if (field) {
      field.columns?.splice(index, 1);
      field = this.updateColumns(field);
    }
    return field;
  }

  updateColumns(field: FieldConfig): FieldConfig {
    if (field) {
      field.columns?.forEach((col, index) => {
        const indexx: number = index + 1;
        col.name = field.arrayName + indexx;
        col.index = indexx;
        col.extendedProps?.forEach(prop => {
          if (prop['index'] >= 0) {
            prop['index'] = indexx;
          }
        })
      })
    }
    return field;
  }

  openPropertiesRendererModal(data: DataInput): MatDialogRef<ExtendedPropertiesRendererComponent, any> {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.data = data;
    dialogConfig.hasBackdrop = false;
    dialogConfig.width = "19%";
    dialogConfig.height = "85%";
    dialogConfig.panelClass = 'custom-dialog-container';
    const dialogRef = this.matDialog.open(ExtendedPropertiesRendererComponent, dialogConfig);
    return dialogRef;
  }

  async constructColumnObject(propsToAdd: FieldConfig[]): Promise<any> {
    let column: any = {};
    for (let index = 0; index < propsToAdd.length; index++) {
      const prop = propsToAdd[index];
      if (!["cellTemplateProp", "headerTemplateProp"].includes(prop.propType)) {
        if (this.codeGeneratorService.checkIfAttachedWithVariable(prop)) {
          await this.service.findValueVar(prop.variable, prop.value).then(res => {
            column[prop.label] = res;
          })
        }
        else if (prop?.value && prop?.label) {
          column[prop.label] = prop.value;
        }
      }
      else if (prop.changeableKey == "cellTemplateRef" && prop.value) {
        column['cellTemplate'] = "dndCellTemplate";
      }
      else if (prop.changeableKey == "headerTemplateRef" && prop.value) {
        column['headerTemplate'] = "dndHeaderTemplate";
      }
    }
    return column;
  }

  async constructColumnArray(field) {
    let columns: any[] = [];
    if (field?.columns) {
      for (let index = 0; index < field.columns.length; index++) {
        const column = field.columns[index];
        if (column.extendedProps) {
          let columnObj;
          await this.constructColumnObject(column.extendedProps).then(res => {
            columnObj = res;
          })
          if (columnObj && Object.entries(columnObj).length !== 0) {
            columns.push(columnObj);
          }
        }
      }
    }
    return columns;
  }



}
