import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { Viewport } from '../sidebar/right-sidebar/iviewport';
import { ViewportService } from '../sidebar/right-sidebar/viewport.service';
import { ActivatedRoute } from '@angular/router';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-preview-dialog-box',
  templateUrl: './preview-dialog-box.component.html',
  styleUrls: ['./preview-dialog-box.component.scss']
})
export class PreviewDialogBoxComponent implements OnInit {
  selectedViewport: Viewport;
  constructor(
    public dialogRef: MatDialogRef<PreviewDialogBoxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {viewport: Viewport, projectId: any},
    public service: ServiceService,
    public viewportService: ViewportService,
  ) {
  }
  viewports: Viewport[] = [];
  viewportControl = new UntypedFormControl();
  
  ngOnInit(): void {
    this.selectedViewport = this.data.viewport;
    this.viewportService.getViewportsByProjectId(this.data.projectId).subscribe(res => {
      this.viewports = res;
    });
    
    setTimeout(() => {
      window.postMessage(
        {
          eventId: 'pageData',
          pageData: this.service.currentPageData,
          projectData: this.data.projectId,
          size:{
            height: this.selectedViewport?this.selectedViewport.height:0,
            width: this.selectedViewport?this.selectedViewport.width:0
          },
          viewport: this.selectedViewport
        },
        "*"
        );
      }, 5000);
    // this.service.preview.next(this.selectedViewport);
    this.viewportControl.setValue(this.selectedViewport.id);
    }

  closeModal() {
    this.dialogRef.close();
  }

  setViewport(viewport){
    if(window){
      // setTimeout(() => {
        window.postMessage({
          eventId: 'pageData',
          pageData: this.service.currentPageData,
          size:{
            height: viewport?viewport.height:0,
            width: viewport?viewport.width:0
          },
          viewport: viewport
        },'*')
      // },2000)
      this.selectedViewport = viewport;
      // this.service.preview.next(this.selectedViewport);

    }
  }

}
