import { Component, Inject, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ViewportService } from '../viewport.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-create-viewport',
  templateUrl: './create-viewport.component.html',
  styleUrls: ['./create-viewport.component.scss']
})
export class CreateViewportComponent implements OnInit {

  viewportForm: UntypedFormGroup;
  title: string;
  constructor(
    private formBuilder: UntypedFormBuilder,
    public dialogRef: MatDialogRef<CreateViewportComponent>,
    @Inject(MAT_DIALOG_DATA) public data,
    private viewportService: ViewportService,
    private activatedRoute: ActivatedRoute,
  ) { 
  }

  ngOnInit(): void {
    this.initViewportForm();
    if(this.data.viewport) {
      this.viewportForm.patchValue(this.data.viewport);
    }
    this.title = this.data.viewport? 'Edit Viewport' : 'Create Viewport';
  }

  initViewportForm() {
    this.viewportForm = this.formBuilder.group({
      name: [],
      width: [],
      height: [],
      id: [],
      clientId: [localStorage.getItem("id")],
      projectId: this.data.projectId,
    });
  }

  saveViewPort() {
    if(this.data?.viewport) {
      this.viewportService.updateViewport(this.data.projectId, this.viewportForm.value, this.data?.viewport.id).subscribe(res => {
        this.dialogRef.close(res);
      });
    } else {
      this.viewportService.createViewport(this.data.projectId, this.viewportForm.value).subscribe(res => {
        this.dialogRef.close(res);
      });
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
