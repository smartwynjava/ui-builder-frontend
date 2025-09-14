import { Component, OnInit, ChangeDetectorRef, } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { filter, take, takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';

@Component({
  selector: 'app-mat-card-title-group',
  templateUrl: './mat-card-title-group.component.html',
  styleUrls: ['./mat-card-title-group.component.scss']
})
export class MatCardTitleGroupComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  fxlayout: any;
  fxlayoutalign: any;
  selectedField: any = null;
  resize: any = {};
  constructor(private service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef) { }

    ngOnInit() {
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.group = this.createControl();
      
      this.service.selectedField.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        console.log('selectedField',selectedField);
        this.selectedField = selectedField;
        this.resize = {};
        if(this.selectedField && this.selectedField.field){
          this.resize[selectedField.field.id]=true;
        }
        console.log(this.resize);
      });
    }
    getFieldStyle(controlField: FieldConfig) {
      return {
        width: ['flexLayout', 'grid', 'matTable', 'form','content'].includes(controlField.type) ? '100%' : '',
      };
    }
  
    async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
      this.applyDragElement(this.draggedArray, dropResult);
      this.group = this.createControl();
      this.service.draggedArray.next(this.draggedArray);
      this.selectControl(dropResult.value);
    }
  
    private createControl() {
      const group = this.fb.group({});
      return this.service.addControl(this.field.value, group);
    }
  
    private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
      dropResult.value.isFormField = true;
      draggedArray.forEach(element => {
        if (["flexLayout", "form", "grid", "gridTile","content","footer","actions","card","header","group"].includes(element.type)) {
          this.applyDragElement(element.value, dropResult);
        }
      });
    }
  
    // to select child of container
    selectControl(field: FieldConfig) {
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField.next({ field });
      this.service.selectedTab.next('property');
    }
  
    // to delete child component
    deleteFormControl(controlField: FieldConfig) {
      this.spliceMethod(this.draggedArray, this.field, controlField);
      this.service.draggedArray.next(this.draggedArray);
    }
  
    private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
      for (let i = 0; i < draggedArray.length; i++) {
        if (draggedArray[i].type === 'form' || draggedArray[i].type === 'grid' || draggedArray[i].type === 'gridTile') {
          this.spliceMethod(draggedArray[i].value, field, controlField);
        }
        if (draggedArray[i].id === field.id) {
          for (let j = 0; j < draggedArray[i].value.length; j++) {
            if (draggedArray[i].value[j].id === controlField.id) {
              draggedArray[i].value.splice(j, 1)
            }
          }
        }
      }
      return draggedArray;
    }
  
    resizeItem(event, field, dArray) {
      dArray.forEach(element => {
        // console.log('element', element);
        if (element.id === field.id) {
          if (event.edges.right || event.edges.left) {
            element.width = event.rectangle.width;
            if (['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
              element.fxFlex = undefined;
            }
          }
          if (event.edges.bottom) {
            element.height = element.height + event.edges.bottom;
            if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
              element.fxFlex = undefined;
            }
          }
          if (event.edges.top) {
            element.height = element.height + event.edges.top;
            if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
              element.fxFlex = undefined;
            }
          }
          this.cd.detectChanges();
          this.service.draggedArray.next(this.draggedArray);
        } else if (Array.isArray(element.value)) {
          // console.log('element data array');
          this.resizeItem(event, field, element.value);
        }
      });
    }
    onResizeEnd(event: ResizeEvent, field) {
      this.resizeItem(event, field, this.draggedArray);
    }
  
    setField(field) {
      console.log(field);
      this.field = field;
      this.fxlayout = this.field.fxLayoutDir +' '+this.field.wrapping;
      this.fxlayoutalign = this.field.fxLayoutAlignh+' '+this.field.fxLayoutAlignv;
      // document.createElement("")
    }
  
  
  
  }
  

