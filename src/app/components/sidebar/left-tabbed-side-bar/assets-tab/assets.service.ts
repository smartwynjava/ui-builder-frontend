import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, Injector } from '@angular/core';
import { Observable, of } from 'rxjs';
import { assets } from 'src/app/models/assets.service.mock-data';
import { AssetResponse, ImageAsset } from 'src/app/models/AssetsModals';
import { EndPoints } from 'src/app/provider/endPoints';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AssetsService {
  public url = environment.baseUrl;
  public endPoints = {
    createAsset: "assets",
    editAsset: "assets/",
    deleteAsset: "assets/",
    getAssetsList: "assets/",
    downloadAsset: "assets/",
  }
  cashedData: any = {};
  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });
  constructor(
    private httpClient: HttpClient,
    public inject: Injector
  ) { }
  public getAssets(projectId): Observable<any> {
    return this.httpClient.get(this.url + this.endPoints.getAssetsList + projectId, {
      headers: this.headers,
      observe: "response"
    });
  }

  public createAsset(asset: ImageAsset): Observable<any> {
    const formData = new FormData();
    formData.append("fileData", asset.fileData);
    formData.append("projectId", asset.projectId.toString());
    formData.append("name", asset.name);
    return this.httpClient.post(this.url + this.endPoints.createAsset, formData, {
      observe: "events",
      reportProgress: true
    });
  }

  public updateAsset(asset: ImageAsset, id: string): Observable<any> {
    const formData = new FormData();
    formData.append("fileData", asset.fileData);
    formData.append("projectId", asset.projectId.toString());
    formData.append("name", asset.name);
    return this.httpClient.put(`${this.url}${this.endPoints.editAsset}${id}`, formData, {
      observe: "events",
      reportProgress: true
    });
  }

  public deleteAsset(assetId: string): Observable<any> {
    return this.httpClient.delete(`${this.url}${this.endPoints.deleteAsset}${assetId}`, {
      headers: this.headers,
      observe: "response",
      responseType: "text",
    });
  }

  public getAssetsByProjectID(projectId: string): Observable<AssetResponse[]> {
    return new Observable(observer => {
      let assets: AssetResponse[] = [];
      this.getAssets(projectId).subscribe(res => {
        assets = res?.body;
        observer.next(assets);
      })
    })
  }
}
