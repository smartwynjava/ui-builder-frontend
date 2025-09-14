import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { ComponentConfig, ComponentData, FieldConfig, ViewType } from '../field.interface';
import { FormControl, UntypedFormGroup } from '@angular/forms';
import { ComponentMapperService } from 'src/app/provider/component-mapper';
import { AttachCompRendererUtilService } from './attach-comp-renderer-util.service';
import { SaveComponentConfigService } from 'src/app/provider/save-component-config.service';

@Component({
  selector: 'app-attach-component',
  templateUrl: './attach-component.component.html',
  styleUrls: ['./attach-component.component.scss']
})
export class AttachComponentComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  form: UntypedFormGroup = new UntypedFormGroup({});
  saveDisabled: boolean = true;
  attachComponent: UntypedFormGroup = new UntypedFormGroup({
    existingFunction: new FormControl<boolean>(false),
    viewType: new FormControl<string>(''),
    functionName: new FormControl<string>(''),
    function: new FormControl<ComponentConfig>({}),
    componentName: new FormControl<ComponentData>({}),
    snackbarCustomComponent: new FormControl<boolean>(true),
    snackbarMessage: new FormControl<string>(''),
    snackbarAction: new FormControl<string>('')
  })

  components: ComponentData[];
  filteredComponents: ComponentData[];
  componentConfig: FieldConfig[];
  existingFunctions: ComponentConfig[];
  filteredExistingFunctions: ComponentConfig[];
  currentPageData: ComponentData;
  field: FieldConfig;

  componentComparisonFunction = function (option, value): boolean {
    return option?.pageName === value?.pageName;
  }

  functionComparisonFunction = function (option, value): boolean {
    return option?.functionName === value?.functionName;
  }

  constructor(public dialogRef: MatDialogRef<AttachComponentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private service: ServiceService,
    private endPoints: EndPoints,
    private componentMapperService: ComponentMapperService,
    private attachCompUtil: AttachCompRendererUtilService,
    private saveConfigComponentsService: SaveComponentConfigService) {
  }

  async ngOnInit(): Promise<void> {
    let paramData = this.data?.paramsData;
    this.field = this.data?.field;
    this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
      this.currentPageData = pageData?.pageData;
    })

    await this.getComponentsList(paramData?.id).then((res: ComponentData[]) => {
      this.components = res;
    })
    this.existingFunctions = await this.getExistingFunctionsList(this.currentPageData?.pid | this.currentPageData?.id);

    if (this.field?.functionAttached) {
      let editedConfig = this.existingFunctions?.find(config => config.functionName === this.field?.functionAttached);
      if (editedConfig) {
        this.filteredComponents = [...this.components?.filter(p => p.viewType == editedConfig?.component?.viewType)];
        this.filteredExistingFunctions = [...this.existingFunctions.filter(f => f.component?.viewType === editedConfig?.component?.viewType)];
        this.attachComponent?.get('viewType')?.setValue(editedConfig?.component?.viewType);
        this.attachComponent?.get('existingFunction')?.setValue(true);
        this.attachComponent?.get('function')?.setValue(editedConfig);
        if ('pageName' in editedConfig?.component) {
          this.attachComponent?.get('componentName')?.setValue(editedConfig?.component);
          if (editedConfig?.component?.viewType === 'snackbar') {
            this.attachComponent?.get('snackbarCustomComponent')?.setValue(true);
          }
        }
        else {
          if (editedConfig?.component?.viewType === 'snackbar') {
            this.attachComponent?.get('snackbarCustomComponent')?.setValue(false);
          }
          this.attachComponent?.get('snackbarMessage').setValue('snackbarMessage' in editedConfig?.component ? editedConfig?.component?.snackbarMessage : '');
          this.attachComponent?.get('snackbarAction').setValue('snackbarAction' in editedConfig?.component ? editedConfig?.component?.snackbarAction : '');
        }
        this.componentConfig = editedConfig?.config;
        this.form = this.attachCompUtil.createControl(this.componentConfig);
        this.saveDisabled = false;
      }
    }
    this.attachComponent?.get('existingFunction').valueChanges.subscribe(existing => {
      this.setComponentConfig(existing);
    })

    this.attachComponent?.get('viewType')?.valueChanges.subscribe(viewType => {
      this.filteredComponents = [...this.components.filter(p => p.viewType == viewType)];
      this.filteredExistingFunctions = [...this.existingFunctions.filter(f => f.component?.viewType === viewType)];
      this.attachComponent?.get('componentName')?.setValue({});
      this.attachComponent?.get('functionName')?.setValue('');
      this.attachComponent?.get('function').setValue({});
      if (this.attachComponent?.get('existingFunction')?.value) {
        this.attachComponent?.get('function')?.setErrors({ required: true });
      }
      this.attachComponent?.get('snackbarMessage').setValue('');
      this.attachComponent?.get('snackbarAction').setValue('');
      this.attachComponent?.get('snackbarCustomComponent').setValue(false);
      this.setComponentConfig(this.attachComponent?.get('existingFunction')?.value);
    })

    this.attachComponent?.get('function')?.valueChanges.subscribe(func => {
      if (func?.component) {
        if ('pageName' in func?.component) {
          this.attachComponent?.get('componentName')?.setValue(func?.component);
          if (func?.component?.viewType === 'snackbar') {
            this.attachComponent?.get('snackbarCustomComponent')?.setValue(true);
          }
        }
        else {
          if (func?.component?.viewType === 'snackbar') {
            this.attachComponent?.get('snackbarCustomComponent')?.setValue(false);
          }
          this.attachComponent?.get('snackbarMessage').setValue('snackbarMessage' in func?.component ? func?.component?.snackbarMessage : '');
          this.attachComponent?.get('snackbarAction').setValue('snackbarAction' in func?.component ? func?.component?.snackbarAction : '');
        }
      }
      let editedConfig = this.existingFunctions?.find(config => config.functionName === func?.functionName);
      this.componentConfig = editedConfig?.config;
      this.form = this.attachCompUtil.createControl(this.componentConfig);
    })

    this.attachComponent?.get('functionName')?.valueChanges.subscribe(changes => {
      if (this.existingFunctions?.length > 0 && this.existingFunctions?.filter(func => func.functionName === changes)?.length > 0) {
        this.attachComponent?.get('functionName').setErrors({ existingFunctionError: true });
      }
    });

    this.attachComponent?.get('componentName')?.valueChanges.subscribe(selectedComponent => {
      this.setComponentConfig(this.attachComponent?.get('existingFunction')?.value);
    });

    this.attachComponent.valueChanges.subscribe(changes => {
      let conditionalObject = {
        existingFunction: this.attachComponent?.get('existingFunction').value,
        functionError: this.attachComponent?.get('function').hasError('required'),
        functionNameError: this.attachComponent?.get('functionName').hasError('required'),
        functionDuplicateError: this.attachComponent?.get('functionName').hasError('existingFunctionError'),
        componentNameError: this.attachComponent?.get('componentName').hasError('required'),
        viewType: this.attachComponent?.get('viewType').value,
        snackbarCustomComponent: this.attachComponent?.get('snackbarCustomComponent')?.value,
        snackbarMessageError: this.attachComponent?.get('snackbarMessage')?.hasError('required')
      }
      this.saveDisabled = this.attachCompUtil.disableSaveConfigButton(conditionalObject);
    })
  }

  getComponentsList(projectID: any) {
    return new Promise((resolve) => {
      this.service.getApi(this.endPoints.endPointObj.getPageList + projectID, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
        if (success.status === 200) {
          if (success && success.body) {
            success.body.forEach(element => {
              element.pid = element.id;
            });
            let components: ComponentData[] = success.body
            resolve(components);
          }
        } else {
          resolve([]);
        }
      }, error => {
        resolve([]);
      });
    })
  }

  async getExistingFunctionsList(pid): Promise<ComponentConfig[]> {
    return await this.saveConfigComponentsService.getConfigsByPageId(pid)
  }

  valueChanged(field: FieldConfig) {
    if (this.componentConfig && field) {
      let propIndex: number = this.componentConfig?.findIndex(prop => prop.changeableKey === field.changeableKey);
      if (propIndex >= 0) {
        this.componentConfig[propIndex] = field;
      }
    };
  }

  getWidgetConfig(widgetType: string, field: FieldConfig): FieldConfig[] {
    // if (!this.componentConfig || this.componentConfig?.length <= 0) {
    return widgetType ? JSON.parse(JSON.stringify(this.componentMapperService?.componentMapper[widgetType]?.getConfigProperties(field?.id))) : [];
    // }
    // return this.componentConfig;
  }

  getComponentConfig(functionName: string, widgetType: string, field: FieldConfig) {
    if (functionName !== '') {
      let editedConfig = this.existingFunctions?.find(config => config.functionName === functionName);
      this.componentConfig = editedConfig?.config;
    }
    else {
      this.componentConfig = this.getWidgetConfig(widgetType, field);
    }
  }

  setComponentConfig(existing: boolean) {
    if (existing) {
      this.getComponentConfig(this.attachComponent?.get('function').value?.functionName, this.attachComponent?.get('componentName')?.value?.viewType, this.field)
    }
    else {
      if (this.attachComponent?.get('viewType')?.value === 'snackbar' && !this.attachComponent?.get('snackbarCustomComponent').value) {
        this.getComponentConfig('', this.attachComponent?.get('viewType')?.value, this.field)
      }
      else {
        this.getComponentConfig('', this.attachComponent?.get('componentName')?.value?.viewType, this.field)
      }
    }
    this.form = this.attachCompUtil.createControl(this.componentConfig);
  }

  saveConfig(existing?: boolean) {
    let componentConfig: ComponentConfig = {
      pageId: this.currentPageData?.pid | this.currentPageData?.id,
      component: this.attachComponent?.get('componentName')?.value,
      config: this.componentConfig,
      functionName: existing ? this.attachComponent?.get('function')?.value?.functionName : this.attachComponent?.get('functionName')?.value,
      existingFunction: true
    };
    if (this.attachComponent?.get('viewType')?.value === 'snackbar' && !this.attachComponent?.get('snackbarCustomComponent')?.value) {
      componentConfig.component = {
        snackbarMessage: this.attachComponent?.get('snackbarMessage')?.value,
        snackbarAction: this.attachComponent?.get('snackbarAction')?.value,
        viewType: this.attachComponent?.get('viewType')?.value
      }
    }

    if (existing) {
      this.saveConfigComponentsService.updateConfig(componentConfig?.functionName, componentConfig).subscribe(res => { })
    }
    else {
      this.saveConfigComponentsService.createConfig(componentConfig).subscribe(res => { })
    }
    this.dialogRef.close({ functionAttached: componentConfig?.functionName, pageId: this.currentPageData.id | this.currentPageData.pid });
  }

}
