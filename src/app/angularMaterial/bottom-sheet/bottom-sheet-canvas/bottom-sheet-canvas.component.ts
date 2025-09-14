import { Component, OnInit } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { ProcessControlsResult, TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-bottom-sheet-canvas',
  templateUrl: './bottom-sheet-canvas.component.html',
  styleUrls: ['./bottom-sheet-canvas.component.scss']
})
export class BottomSheetCanvasComponent implements OnInit {

  field: FieldConfig;
  from;
  customStyle;
  customStyleFlex: any = {};
  mainDraggedArray: FieldConfig[];
  viewport: Viewport;

  constructor(
    private service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    public objectUtilService: ObjectUtilService,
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

  setField(field: FieldConfig) {
    this.field = field;
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }

  async onDrop(dropResult: FieldConfig[]) {
    this.field.value = dropResult;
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
