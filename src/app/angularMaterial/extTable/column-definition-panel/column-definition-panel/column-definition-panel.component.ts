import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, UntypedFormArray, UntypedFormGroup } from '@angular/forms';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { TableWidget } from 'src/app/provider/data/extTable/table';
import { PageService } from 'src/app/provider/page.service';
import { ServiceService } from 'src/app/provider/service.service';
import { ColumnDefinitionServiceService } from '../services/column-definition-service.service';
import { DataInput } from '../data/modals'
import { MatDialogRef } from '@angular/material/dialog';
import { ExtendedPropertiesRendererComponent } from '../extended-properties-renderer/extended-properties-renderer.component';
import { map } from 'rxjs/operators';
import { merge } from 'rxjs';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';


@Component({
  selector: 'app-column-definition-panel',
  templateUrl: './column-definition-panel.component.html',
  styleUrls: ['./column-definition-panel.component.scss']
})
export class ColumnDefinitionPanelComponent implements OnInit {

  field: FieldConfig;
  group: UntypedFormGroup;
  functionsArray;
  mainDraggedArray: FieldConfig[];
  currentPageInfo;
  dialogRef: MatDialogRef<ExtendedPropertiesRendererComponent, any>;
  cellTemplates: { [key: string]: any } = {};
  cellTemplatesFormArr: UntypedFormArray;
  headerTemplates: { [key: string]: any } = {};
  headerTemplatesFormArr: UntypedFormArray;

  constructor(
    private columnDefService: ColumnDefinitionServiceService,
    private service: ServiceService,
    private pageService: PageService,
    private tableWidget: TableWidget,
    private formBuilder: FormBuilder,
    private objectUtil: ObjectUtilService,
    private updateDraggedArrService: UpdateDraggedArrayService
  ) {
    this.cellTemplatesFormArr = this.formBuilder.array([]);
    this.service.currentPageDataForNotes.subscribe(success => {
      this.currentPageInfo = success;
    });
    this.pageService.getFunctionsByPageId(this.currentPageInfo?.pageData?.pid).then(res => {
      this.functionsArray = res;
    });
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
  }

  ngOnInit(): void {
  }

  setField(field: FieldConfig) {
    this.field = field;
  }

  addColumnDef() {
    this.field = this.columnDefService.addColumnDef(this.field, this.functionsArray);
  }

  async removeColumnDef(i: number) {
    this.field = this.columnDefService.removeColumnDef(this.field, i);
    await this.updateColumnDef(this.field);
  }

  openExtendedPanel(i: number) {
    let panels = this.tableWidget.getNestedPanels();
    let data: DataInput = {
      propsToAdd: this.field.columns[i].extendedProps,
      panels: panels,
      index: i,
      name: this.field.columns[i].name
    }
    this.dialogRef = this.columnDefService.openPropertiesRendererModal(data);
    this.dialogRef.componentInstance.updateOutput.subscribe(async (result: FieldConfig[]) => {
      result = this.columnDefService.addTemplateNames(result)
      this.field.columns[i].extendedProps = this.objectUtil.copyObject(result);
      await this.updateColumnDef(this.field);
    })
  }

  async updateColumnDef(field: FieldConfig) {
    let columns;
    await this.columnDefService.constructColumnArray(field).then(res => {
      columns = res;
    });
    this.mainDraggedArray = this.objectUtil.copyObject(this.updateDraggedArrService.updateDraggedArrayThroughProperty(this.mainDraggedArray, columns, field, "columns"));
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  changePosition(event: NgxDndEvent<any>, field: FieldConfig) {
    if (field?.columns?.length > 0 && event) {
      let newPositionIndex = event?.dropIndex - 1;
      let draggedColumn = event?.value;
      if (draggedColumn) {
        let draggedIndex = field.columns.findIndex(col => col.index === draggedColumn.index)
        if (draggedIndex > -1) {
          field.columns.splice(draggedIndex, 1);
        }
        field.columns.splice(newPositionIndex, 0, draggedColumn);
        field = this.columnDefService.updateColumns(field);
        this.updateColumnDef(field);
      }
    }
  }

}
