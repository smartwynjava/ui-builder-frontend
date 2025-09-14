import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FieldConfig, Viewport } from 'src/app/angularMaterial/field.interface';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ContainerUtilService } from 'src/app/provider/containers/container-util.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { ServiceService } from 'src/app/provider/service.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';

@Component({
  selector: 'app-general-components-renderer',
  templateUrl: './general-components-renderer.component.html',
  styleUrls: ['./general-components-renderer.component.scss']
})
export class GeneralComponentsRenderer implements OnInit, AfterViewInit {

  controls$: FieldConfig[];
  @Input() set controls(val: FieldConfig[]) {
    this.controls$ = val;
    this.customStyleChild = this.outerTagCssHandler.setOuterTagStylesForControls(this.controls, this.viewport);
  }
  get controls() {
    return this.controls$;
  }

  viewport$: Viewport;
  @Input() set viewport(val: Viewport) {
    this.viewport$ = val;
    this.customStyleChild = this.outerTagCssHandler.setOuterTagStylesForControls(this.controls, this.viewport);
  }
  get viewport() {
    return this.viewport$;
  }

  containerStyle$: any;
  @Input() set containerStyle(val: any) {
    this.containerStyle$ = val;
  }
  get containerStyle() {
    return this.containerStyle$;
  }

  @Input() droppable: boolean;
  @Input() containerClass: string;
  @Input() containerExistingStyles: string;
  @Output() controlDropped = new EventEmitter<FieldConfig[]>();

  @ViewChild(MatMenuTrigger) matMenuTrigger: MatMenuTrigger;
  @ViewChild('mainDrag') mainComponent: TemplateRef<any>;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  form: UntypedFormGroup;
  moveItem: boolean = true;
  selectedControl;
  selectedField: FieldConfig;
  resize;
  menuTopLeftPosition = {
    x: "sd",
    y: "sd"
  }
  customStyleChild: any = {};

  constructor(
    public service: ServiceService,
    private containerUtils: ContainerUtilService,
    private outerTagCssHandler: OuterTagCssHandlerService
  ) {
  }

  ngOnInit(): void {
    this.form = this.service.createControl(this.controls);
    this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
      this.selectedField = this.service.selectedField;
      this.resize = {};
      this.selectedControl = {};
      if (this.selectedField) {
        this.resize[this.selectedField.id] = true;
        this.selectedControl[this.selectedField.id] = true;
      }
    });
    this.customStyleChild = this.outerTagCssHandler.setOuterTagStylesForControls(this.controls, this.viewport);
  }

  onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    this.controls = this.containerUtils.getDroppedWidgets(this.controls, dropResult, this.selectedField)?.value;
    this.form = this.service.createControl(this.controls);
    this.controlDropped.emit(this.controls)
  }

  getSelectedData(event, field: FieldConfig) {
    event.stopPropagation();
    this.selectField(field);
  }

  selectField(field: FieldConfig) {
    if (this.service.mouseDownBubbled) {
      this.service.mouseDownBubbled = false;
      return;
    }
    let previousField = this.service.selectedField || {};
    if (previousField.type) {
      if (previousField['id'] === field['id']) {
        return;
      }
    }

    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
    this.service.selectedTab.next('property');
  }

  setMoveOnMouseDown() {
    this.moveItem = false;
  }

  setMoveOnMouseUp() {
    this.moveItem = true;
  }

  onRightClick(event, field: FieldConfig) {
    event.stopPropagation();
    this.service.selectedField = field;
    this.service.selectedFieldSubject.next(null);
    if (event.x >= 0) {
      event.preventDefault();
      this.menuTopLeftPosition.x = event.clientX + 'px';
      this.menuTopLeftPosition.y = event.clientY + 'px';
      this.matMenuTrigger.openMenu();
    }
  }

  container(field: FieldConfig) {
    if (field) {
      if (['flexLayout', 'grid', 'card', 'sideNav', 'accordion', 'toolbar', 'matExpansionPanel', 'tab', 'form', 'tabGroup', 'stepper', 'page', 'matList'].includes(field.type)) {
        return true;
      }
      else {
        return false
      }
    }
  }
  onResizeEnd(event, field: FieldConfig) {
  }

  resetItems() {
    this.service.selectedTab.next('');
  }

  // remove control from dragged array
  delete(fieldId: any) {
    this.controls.splice(this.controls.findIndex(control => control.id === fieldId), 1);
    this.controlDropped.emit(this.controls);
  }

  ngAfterViewInit() {
  }

}
