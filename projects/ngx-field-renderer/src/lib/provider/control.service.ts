import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of, ReplaySubject, Subject } from "rxjs";
import { environment } from "../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ControlService {

  url = environment.baseUrl + 'control';
  cashedData: any = {};

  constructor(
    private httpClient: HttpClient
  ) { }

  createControl(data) {
    return this.httpClient.post(this.url, data);
  }

  updateControl(id: number, data) {
    return this.httpClient.put(`${this.url}/${id}`, data);
  }

  deleteControl(id: number) {
    this.httpClient.delete(`${this.url}/${id}`);
  }

  getControlsByPageId(pageId: number, cached = true) {
    const url = `${this.url}/${pageId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new ReplaySubject();
      this.httpClient.get(url).subscribe(resp => {
        this.cashedData[url].next(resp);
      });
    }
    return this.cashedData[url];
  }

}
