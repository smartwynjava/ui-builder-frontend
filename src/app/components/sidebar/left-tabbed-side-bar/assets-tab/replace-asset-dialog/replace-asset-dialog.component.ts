import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-replace-asset-dialog',
  templateUrl: './replace-asset-dialog.component.html',
  styleUrls: ['./replace-asset-dialog.component.scss']
})
export class ReplaceAssetDialogComponent implements OnInit {
  constructor(
    public dialogRef: MatDialogRef<ReplaceAssetDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data,
  ) { }

  ngOnInit(): void {
  }
  cancel(): void {
    this.dialogRef.close();
  }
  repalce() {
    this.dialogRef.close(this.data?.id)
  }
}
