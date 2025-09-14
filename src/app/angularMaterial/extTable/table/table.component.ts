import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { TableUtilService } from '../column-definition-panel/services/table-util.service';
import { TableRendererOutput } from './custom-components/table-custom-components-renderer/table-renderer-util.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {
  @ViewChild('dndCellTemplate', { static: true }) dndCellTemplate!: TemplateRef<any>;
  @ViewChild('dndHeaderTemplate', { static: true }) dndHeaderTemplate!: TemplateRef<any>;
  field: FieldConfig;
  dataSource: any;
  customStyle;
  columns: any;
  mainDraggedArray: FieldConfig[];
  from: string;
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private tableUtil: TableUtilService,
    private objectUtilService: ObjectUtilService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
  }

  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
  }

  setField(field: FieldConfig) {
    this.field = field;
    this.columns = JSON.parse(JSON.stringify(this.field.columns));
    this.dataSource = this.getDatasource(this.field);
    if (this.columns?.length > 0) {
      this.columns.forEach(col => {
        if (col.cellTemplate === "dndCellTemplate") {
          col.cellTemplate = this.dndCellTemplate;
        }
        if (col.headerTemplate === "dndHeaderTemplate") {
          col.headerTemplate = this.dndHeaderTemplate;
        }
      });
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }

  getDatasource(field: FieldConfig) {
    if (field?.dataSource) {
      return new MatTableDataSource(field.dataSource);
    }
  }

  addControlsInField(controlsObj: TableRendererOutput) {
    if(this.field){
      if (controlsObj.componentToChange === "column") {
        let index: number = this.field?.properties?.findIndex(prop => prop.changeableKey === "columns");
        if (index > -1) {
          let colProp: FieldConfig = this.field.properties[index];
          let colIndex: number = this.tableUtil.getColumnIndex(colProp, "field", controlsObj?.columnName);
          colProp = this.tableUtil.setControlsForColumn(colProp, colIndex, controlsObj?.controls, controlsObj.templateRef);
          this.field.properties[index] = colProp;
        }
      }
      else if (controlsObj.componentToChange === "table") {
        let index: number = this.field?.properties?.findIndex(prop => prop.changeableKey === controlsObj.templateRef);
        if (index > -1 && this.field.properties[index].controls) {
          this.field.properties[index].controls = controlsObj.controls;

        }
      }
      let mainDraggedArray = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.mainDraggedArray, this.field));
      this.service.draggedArray.next(mainDraggedArray);
      this.service.selectedField = this.field;
      this.service.selectedFieldSubject.next({});
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
    })
  }

  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }
}
