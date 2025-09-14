import { Component, Input, OnInit } from '@angular/core';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { TableProcessorService, ProcessControlsResult } from 'src/app/provider/data/extTable/table-processor.service';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-dialog-canvas',
  templateUrl: './dialog-canvas.component.html',
  styleUrls: ['./dialog-canvas.component.scss']
})
export class DialogCanvasComponent implements OnInit {
  field: FieldConfig;
  from;
  customStyle;
  customStyleTitle;
  customStyleContent;
  customStyleActions;
  customStyleFlex;
  customStyleTitleFlex;
  customStyleContentFlex;
  customStyleActionsFlex;
  mainDraggedArray: FieldConfig[];
  actionContainerClass: string = "";
  viewport: Viewport;

  constructor(
    private service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private objectUtilService: ObjectUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) { }

  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }

  async onDrop(dropResult: FieldConfig[], index: number) {
    this.field.value[index].value = dropResult;
    if (this.tableProcessor.checkParentIsTable(this.field)) {
      let tableResult: ProcessControlsResult = this.tableProcessor.processControls(this.field, this.mainDraggedArray, "value");
      if (tableResult) {
        this.field = tableResult.updatedField;
        tableResult.updatedDraggedArr = this.service.checkWidgetInsideComponent(tableResult.updatedDraggedArr, false, false);
        this.service.draggedArray.next(tableResult.updatedDraggedArr);
      }
    }
    else {
      let draggedArray = this.objectUtilService.copyObject(this.updateDraggedArrService.updateDraggedArray(this.mainDraggedArray, this.field));
      draggedArray = this.objectUtilService.copyObject(this.service.checkWidgetInsideComponent(draggedArray, false, false));
      this.service.draggedArray.next(draggedArray);
    }
  }

  setField(field: FieldConfig) {
    this.field = field;
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    if (this.field?.alignActions === 'start') {
      this.actionContainerClass = 'custom-dialog-actions';
    }
    else if (this.field?.alignActions === 'end') {
      this.actionContainerClass = 'custom-dialog-actions-end';
    }
    else if (this.field?.alignActions === 'center') {
      this.actionContainerClass = 'custom-dialog-actions-center';
    }
    this.actionContainerClass += field?.classActions;
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
        this['customStyleFlex'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true, true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
        this['customStyle' + tag.tagName + 'Flex'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true, true);
      }
    })
  }


  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }

}
