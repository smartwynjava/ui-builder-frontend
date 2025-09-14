import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CreateViewportComponent } from '../sidebar/right-sidebar/create-viewport/create-viewport.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ViewportService } from '../sidebar/right-sidebar/viewport.service';
import { Viewport } from 'src/app/angularMaterial/field.interface';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-breakpoint-selection',
  templateUrl: './breakpoint-selection.component.html',
  styleUrls: ['./breakpoint-selection.component.scss']
})
export class BreakpointSelectionComponent implements OnInit {
  viewportDialogRef: MatDialogRef<CreateViewportComponent>;
  selectedViewport: Viewport;
  @Input() projectId;
  viewports: Viewport[] = [];
  @Output() viewport: EventEmitter<any> = new EventEmitter();
  constructor(
    private viewportService: ViewportService,
    private dialog: MatDialog,
  ) {
   }
  ngOnInit(): void {
    this.viewportService?.selectedViewport?.next(this.selectedViewport);
    this.viewport.emit(this.selectedViewport);
    this.getViewports();
  }
  getViewports() {
    this.viewportService.getViewportsByProjectId(this.projectId).subscribe(res => {
      this.viewports = res;
      const ex = res.find(vp => vp.id === this.selectedViewport?.id);
      this.selectedViewport = ex || res[0];
      this.viewport.emit(this.selectedViewport);
      this.viewportService?.selectedViewport?.next(this.selectedViewport);
      this.viewportService.allViewportList.next(this.viewports);
    })
  }
  openCreateViewPortModal(viewport: Viewport = null) {
    if (!viewport?.isDefault) {
      this.viewportDialogRef = this.dialog.open(CreateViewportComponent, {
        data: { viewport: viewport, projectId: this.projectId}
      });
      this.viewportDialogRef.afterClosed().subscribe(res => {
        if (res) {
          this.getViewports();
        };
      })
    }
  }
  openDeleteDialog(viewport: Viewport) {
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete Breakpoint",
        message: "Are you sure you want to delete this breakpoint?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.deleteViewPortModal(viewport)
      }
    });
  }
  deleteViewPortModal(viewport: Viewport) {
    this.viewportService.deleteViewport(this.projectId ,viewport.id).subscribe(res => {
      this.getViewports();
    });
  }
  emitViewportChange(event) {
    this.viewportService?.selectedViewport?.next(this.selectedViewport);
    this.viewport.emit(this.selectedViewport);
  }
}
