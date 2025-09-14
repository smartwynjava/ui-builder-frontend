import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, ReplaySubject, Subject } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ControlService {

  url = environment.baseUrl + 'control';
  private cashedData: any = {};

  constructor(
    private httpClient: HttpClient
  ) { }

  createControl(data: IControl) {
    this.clearCache(data.pageId);
    return this.httpClient.post(this.url, data);
  }

  updateControl(id: number, data: IControl) {
    this.clearCache(data.pageId);
    return this.httpClient.put(`${this.url}/${id}`, data);
  }

  deleteControl(id: number) {
    this.clearCache(id);
    this.httpClient.delete(`${this.url}/${id}`);
  }

  getControlsByPageId(pageId: number, cached = true) {
    const url = `${this.url}/${pageId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new BehaviorSubject([]);
      this.httpClient.get(url).subscribe(resp => {
        this.cashedData[url]?.next(resp);
      });
    }
    return this.cashedData[url];
  }


  clearCache(pageId) {
    const url = `${this.url}/${pageId}`
    this.cashedData[url] = null;
  }
}

export interface IControl {
  controlDescription: string;
  pageId: number;
  projectId: number;
}
