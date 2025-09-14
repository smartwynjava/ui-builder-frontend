import { Injectable } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { DataInput } from '../data/modals';

@Injectable({
  providedIn: 'root'
})
export class ExtendedPropertiesRendererServiceService {

  constructor(
    private fb: UntypedFormBuilder
  ) { }

  createControl(data: DataInput) {
    const group = this.fb.group({});
    if (data?.propsToAdd?.length > 0) {
      data?.propsToAdd?.forEach((prop: FieldConfig) => {
        const control = this.fb.control(prop.value);
        group.addControl(prop.name, control);
      })
    }
    return group;
  }

  getPanels(data: DataInput): any[] {
    if (data?.panels?.length > 0 && data?.propsToAdd?.length > 0) {
      data.panels.forEach(panel => {
        data.propsToAdd.forEach(prop => {
          if (panel.propType === prop.propType) {
            panel.value.push(prop);
          }
        })
      })
      return data.panels;
    }
    return [];
  }

  fillWithoutPanelProps(data: DataInput): FieldConfig[] {
    let props: FieldConfig[] = [];
    if (data?.propsToAdd?.length > 0) {
      data.propsToAdd?.forEach(prop => {
        if (prop.withoutPanel) {
          props.push(prop);
        }
      })
    }
    return props;
  }

  getVariableBindValue(field) {
    if (field?.variable) {
      if (field.variable?.variableType === "expression") {
        return field.variable.variableData;
      }
      else {
        return field.value
      }
    }
    return "";
  }

  isExtendedProp(field) {
    return field?.extendedProp;
  }
}
