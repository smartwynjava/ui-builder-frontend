import { Component, EventEmitter, Inject, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { DataInput } from '../data/modals';
import { ExtendedPropertiesRendererServiceService } from '../services/extended-properties-renderer-service.service';


@Component({
  selector: 'app-extended-properties-renderer',
  templateUrl: './extended-properties-renderer.component.html',
  styleUrls: ['./extended-properties-renderer.component.scss']
})
export class ExtendedPropertiesRendererComponent implements OnInit {

  form: UntypedFormGroup = new UntypedFormGroup({});
  data: DataInput;
  propsPanels: any[] = [];
  currentPropsPanels: any[] = [];
  withoutPanelProps: FieldConfig[] = [];
  updateOutput = new EventEmitter();

  constructor(
    private dialogRef: MatDialogRef<ExtendedPropertiesRendererComponent>,
    @Inject(MAT_DIALOG_DATA) data: DataInput,
    private extendedpropsService: ExtendedPropertiesRendererServiceService
  ) {
    this.dialogRef.updatePosition({
      top: `6%`,
      left: `58%`
    });
    this.form = this.extendedpropsService.createControl(data);
    this.data = data;
    this.currentPropsPanels = this.extendedpropsService.getPanels(this.data);
    this.propsPanels = JSON.parse(JSON.stringify(this.currentPropsPanels));
    this.withoutPanelProps = this.extendedpropsService.fillWithoutPanelProps(this.data)
  }

  ngOnInit(): void {
  }

  onSearch(value: string) {
    if (value === "") {
      this.currentPropsPanels = JSON.parse(JSON.stringify(this.propsPanels));
    }
    this.currentPropsPanels = this.filterPanels(JSON.parse(JSON.stringify(this.propsPanels)), value.toLowerCase());

  }

  filterPanels(panels, value) {
    let p = panels
    p.forEach(panel => {
      panel.value = panel.value.filter(prop => prop.label.toLowerCase().includes(value));
    })
    return p;
  }

  close(data) {
    this.dialogRef.close(data);
  }

  /**
   * 
   * @param event field of which the value has changed
   */
  valueChanged(field: FieldConfig) {
    if (this.data?.propsToAdd && field) {
      let propIndex: number = this.data.propsToAdd?.findIndex(prop => prop.changeableKey === field.changeableKey);
      if (propIndex >= 0) {
        this.data.propsToAdd[propIndex] = field;
      }
    }
    this.updateOutput.emit(this.data.propsToAdd);
  }
}
