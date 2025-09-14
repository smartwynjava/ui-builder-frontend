import { Component, Inject, OnInit } from '@angular/core';
import { ControlService } from 'src/app/provider/control.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { FieldConfig, Viewport } from 'src/app/angularMaterial/field.interface';
import { AttachCompRendererUtilService } from '../../attach-comp-renderer-util.service';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { AttachComponentData } from '../../dialog/dialog-custom-component-renderer/dialog-custom-component-renderer.component';
import { ViewportService } from 'src/app/components/sidebar/right-sidebar/viewport.service';

@Component({
  selector: 'app-bottom-sheet-custom-component-renderer',
  templateUrl: './bottom-sheet-custom-component-renderer.component.html',
  styleUrls: ['./bottom-sheet-custom-component-renderer.component.scss']
})
export class BottomSheetCustomComponentRendererComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  viewport: Viewport;
  components: FieldConfig[];

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: AttachComponentData,
    private controlService: ControlService,
    private attachCompUtil: AttachCompRendererUtilService,
    private viewportService: ViewportService
  ) {

    let scopedVariable;
    if (this.data) {
      scopedVariable = { data: { ...this.data } };
    }
    if (scopedVariable['data']['componentId']) {
      delete scopedVariable['data']['componentId'];
    }
    this.getComponentsControls(this.data?.componentId, scopedVariable);
    this.viewportService.currentSelectedViewport.subscribe(view=>{
      this.viewport = view;
    })
  }

  ngOnInit(): void {
  }

  getComponentsControls(componentId: number, scopeVariables: any) {
    this.controlService.getControlsByPageId(componentId).pipe(takeUntil(this.destroyed$)).subscribe(res => {
      if (res.length > 0) {
        let components: FieldConfig[] = JSON.parse(res[0].controlDescription);
        if (components.length > 0) {
          components = this.attachCompUtil.getDataInControls(components, scopeVariables);
          this.components = components;
        }
      }
    });
  }

}
