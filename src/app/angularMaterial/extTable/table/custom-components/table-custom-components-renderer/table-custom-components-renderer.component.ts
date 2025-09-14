import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ComponentToChange, FieldConfig, FieldScopeVariable, TableIdentifiers, TableTemplateRef, Viewport } from 'src/app/angularMaterial/field.interface';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ServiceService } from 'src/app/provider/service.service';
import { TableRendererOutput, TableRendererUtilService } from './table-renderer-util.service';

@Component({
  selector: 'app-table-custom-components-renderer',
  templateUrl: './table-custom-components-renderer.component.html',
  styleUrls: ['./table-custom-components-renderer.component.scss']
})
export class TableCustomComponentsRenderer implements OnInit {
  @Input() tableField: FieldConfig;
  @Input() column: any;
  @Input() rowIndex: number;
  @Input() templateRef: TableTemplateRef;
  @Input() componentToChange: ComponentToChange;
  @Input() preview: string;

  $viewport: Viewport;
  @Input() set viewport(value: Viewport) {
    this.$viewport = value;
  }
  get viewport() {
    return this.$viewport;
  }

  $scopeVariables: FieldScopeVariable;
  @Input() set scopeVariables(value: any | null) {
    if (value['column']) {
      value['column'] = { ...value['column'] }
      if (value['column']['cellTemplate']) {
        delete value['column']['cellTemplate']
      }
      if (value['column']['headerTemplate']) {
        delete value['column']['headerTemplate'];
      }
    }
    this.$scopeVariables = value;
  }
  get scopeVariables() {
    return this.$scopeVariables;
  }


  @Output() controlDropped = new EventEmitter<TableRendererOutput>();

  controls: FieldConfig[];
  otherControls: FieldConfig[];
  tableData: TableIdentifiers;

  constructor(
    private fb: FormBuilder,
    public service: ServiceService,
    private tableRendererUtil: TableRendererUtilService
  ) {
  }

  ngOnInit(): void {
    this.tableData = this.tableRendererUtil.constructTableIdentifierField(this.tableField.id, this.templateRef, this.componentToChange, this.column?.field);
    this.controls = JSON.parse(JSON.stringify(this.tableRendererUtil.getControlsFromTemplate(this.tableField, this.column, this.componentToChange, this.templateRef)));
    this.controls = this.tableRendererUtil.getTableDataInControls(this.controls, this.tableData, this.scopeVariables);
    if (this.rowIndex !== undefined) {
      this.otherControls = this.tableRendererUtil.appendRowIndexFormControl(this.controls, this.rowIndex);
      this.otherControls = this.tableRendererUtil.getTableDataInControls(this.otherControls, this.tableData, this.scopeVariables)
    }
  }

  onDrop(dropResult: FieldConfig[]) {
    this.controls = dropResult;
    this.tableData = this.tableRendererUtil.constructTableIdentifierField(this.tableField.id, this.templateRef, this.componentToChange, this.column?.field);
    this.controls = this.tableRendererUtil.getTableDataInControls(this.controls, this.tableData, this.scopeVariables);
    if (this.rowIndex !== undefined) {
      this.otherControls = this.tableRendererUtil.appendRowIndexFormControl(this.controls, this.rowIndex);
    }
    this.service.pushInUndoArray(this.controls);
    let result: TableRendererOutput = { columnName: this.column?.field, controls: this.controls, templateRef: this.templateRef, componentToChange: this.componentToChange }
    this.controlDropped.emit(result);
  }

}
