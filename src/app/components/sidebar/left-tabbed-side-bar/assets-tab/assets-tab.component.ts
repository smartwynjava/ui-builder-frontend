import { HttpErrorResponse, HttpEvent, HttpEventType } from '@angular/common/http';
import { Component, Input, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { ActivatedRoute } from '@angular/router';
import { ReplaySubject } from 'rxjs';
import { catchError, takeUntil } from 'rxjs/operators';
import { AssetResponse, ImageAsset } from 'src/app/models/AssetsModals';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { AssetsService } from './assets.service';
import { DeleteAssetsComponent } from './delete-assets/delete-assets.component';
import { ReplaceAssetDialogComponent } from './replace-asset-dialog/replace-asset-dialog.component';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';
@Component({
  selector: 'app-assets-tab',
  templateUrl: './assets-tab.component.html',
  styleUrls: ['./assets-tab.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AssetsTabComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  selectedProject: any;
  selectedAsset: ImageAsset;
  paramData;
  pathMap: { [key: string]: string | ArrayBuffer } = {};
  progress: number;
  uploadError: boolean = false;
  uploadErrorMessage: string = "";
  uploadSuccessMessage: string = "";
  assets: AssetResponse[] = [];
  constructor(
    private assetsService: AssetsService,
    private activatedRoute: ActivatedRoute,
    private service: ServiceService,
    private endPoints: EndPoints,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.getParamData();
  }
  getParamData() {
    let unsubscriber = this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      this.getProjectData(param);
    });
    unsubscriber.unsubscribe();
  }
  getProjectData(param) {
    this.service.getApi(this.endPoints.endPointObj.getProjectDetail + param.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.selectedProject = success.body;
        this.assets = [];
        this.getAssetsByProjectId();
      }
    });
  }
  getAssetsByProjectId() {
    this.assetsService.getAssetsByProjectID(this.selectedProject?.id.toString()).subscribe((assets: any[]) => {
      this.assets = assets;
    });
  }
  getNewAssets(event: File[]) {
    this.handleFiles(event);
  }
  async handleFiles(files: File[]) {
    for (let i = 0; i < files.length; i++) {
      const file: File = files[i];
      if (!file.type.startsWith('image/')) {
        this.service.openSnackBar("Unsupported asset type", "close");
        continue;
      }
      if (this.unSupportedType(file.type)) {
        this.service.openSnackBar(`${file.name}: Unsupported image format`, "close");
        continue;
      }
      if (this.isFileOverSized(file)) {
        this.service.openSnackBar("Maximum allowed file size is 10MB or less", "close");
        continue;
      }
      let assetsIndex = this.assets.findIndex(assets => assets.name === file.name);
      let newAsset: ImageAsset = {};
      newAsset.name = file.name;
      newAsset.projectId = this.selectedProject.id.toString();
      newAsset.fileData = file;
      await this.addAssets(newAsset, assetsIndex);
    }
  }
  readFile(asset: ImageAsset) {
    let binaryData = [];
    binaryData.push(asset.fileData);
    let reader = new FileReader();
    reader.onload = (ev) => {
      this.pathMap[asset.name] = ev.target.result;
    }
    reader.readAsDataURL(new Blob(binaryData, { type: "application/zip" }));
  }
  async addAssets(asset: ImageAsset, alreadyExistingIndex) {
    if (alreadyExistingIndex >= 0) {
      this.openReplaceDialog(asset, this.assets[alreadyExistingIndex]?.id, alreadyExistingIndex)
    }
    else {
      await this.createAsset(asset);
    }
  }
  async updateAsset(asset: ImageAsset, id, index) {
    await this.assetsService.updateAsset(asset, id).subscribe((event: HttpEvent<any>) => {
      switch (event?.type) {
        case HttpEventType.Sent:
          console.log('Update Request has been made!');
          break;
        case HttpEventType.ResponseHeader:
          console.log('Update Response header has been received!');
          break;
        case HttpEventType.UploadProgress:
          this.progress = Math.round(event.loaded / event.total * 100);
          break;
        case HttpEventType.Response:
          if (event?.body) {
            this.assets.splice(index, 1);
            this.assets.push(event.body);
            this.uploadSuccessMessage = "Update Successful!"
          }
          setTimeout(() => {
            this.progress = 0;
            this.uploadSuccessMessage = "";
          }, 1500);
      }

    }, (error) => {
      this.uploadError = true;
      this.uploadErrorMessage = this.service.returnError(error).msg;
      setTimeout(() => {
        this.progress = 0;
        this.uploadErrorMessage = "";
        this.uploadError = false;
      }, 1500);
    })
  }
  async createAsset(asset: ImageAsset) {
    await this.assetsService.createAsset(asset).subscribe((event: HttpEvent<any>) => {
      switch (event?.type) {
        case HttpEventType.Sent:
          console.log('Request has been made!');
          break;
        case HttpEventType.ResponseHeader:
          console.log('Response header has been received!');
          break;
        case HttpEventType.UploadProgress:
          this.progress = Math.round(event.loaded / event.total * 100);
          break;
        case HttpEventType.Response:
          if (event?.body) {
            this.assets.push(event.body);
            this.uploadSuccessMessage = "Upload Successful!"
          }
          setTimeout(() => {
            this.progress = 0;
            this.uploadSuccessMessage = "";
          }, 1500);
      }

    }, (error) => {
      this.uploadError = true;
      this.uploadErrorMessage = this.service.returnError(error).msg;
      setTimeout(() => {
        this.progress = 0;
        this.uploadErrorMessage = "";
        this.uploadError = false;
      }, 1500);
    })
  }
  openDeleteModal(assetId) {
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete Asset",
        message: "Are you sure you want to delete this Image(s)?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe(result => {
      if (result) {
        this.deleteYes(assetId);
      }
    });

  }
  deleteYes(id) {
    this.assetsService.deleteAsset(id).subscribe(res => {
      if (res) {
        let index = this.assets.findIndex(res => res.id == id);
        this.assets.splice(index, 1);
      }
    })
  }
  openReplaceDialog(assetData, id, existingIndex) {
    const dialogref = this.dialog.open(ReplaceAssetDialogComponent, {
      width: '600px',
      panelClass: 'fc-modal-dialog',
      disableClose: true,
      data: {
        id: id
      }
    });
    dialogref.afterClosed().subscribe(async result => {
      if (result) {
        await this.updateAsset(assetData, id, existingIndex);
      }

    });

  }
  menuTopLeftPosition = { x: '0', y: '0' }
  @ViewChild(MatMenuTrigger) matMenuTrigger: MatMenuTrigger;
  onRightClick(event, asset) {
    event.preventDefault();
    this.selectedAsset = asset;
    this.menuTopLeftPosition = { x: '0', y: '0' }
    this.menuTopLeftPosition.x = event.x + 'px';
    this.menuTopLeftPosition.y = (event.y - 55) + 'px';
    this.matMenuTrigger.openMenu();
  }
  isFileOverSized(file) {
    let size = 10000000; // max size of file is 10MB
    if (file.size > size) {
      return true;
    }
    return false;
  }
  unSupportedType(type) {
    let supportedTypes = ['image/jpg', 'image/png', 'image/svg', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif', 'image/bmp', 'image/ico'];
    if (supportedTypes.includes(type)) {
      return false;
    }
    return true;
  }

}
