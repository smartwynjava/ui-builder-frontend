import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { AssetsService } from 'src/app/components/sidebar/left-tabbed-side-bar/assets-tab/assets.service';
import { AssetResponse, ImageAsset } from 'src/app/models/AssetsModals';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';

@Component({
  selector: 'app-attach-asset',
  templateUrl: './attach-asset.component.html',
  styleUrls: ['./attach-asset.component.scss']
})
export class AttachAssetComponent implements OnInit {
  assets: AssetResponse[] = [];
  paramData;
  selectedProject;
  constructor(
    public dialogRef: MatDialogRef<AttachAssetComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {selectedAsset:ImageAsset, projectId: string},
    private assetService: AssetsService,
  ) { }

  ngOnInit(): void {
    this.getAssets();
  }

  getAssets(){
    this.assetService.getAssetsByProjectID(this.data.projectId).subscribe(res=>{
      this.assets = res;
    })
  }
  selectImage(asset){
    this.dialogRef.close(asset);
  }
  closeModal(){
    this.dialogRef.close();
  }

}
