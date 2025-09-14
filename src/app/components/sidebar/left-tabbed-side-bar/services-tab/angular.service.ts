import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from 'src/environments/environment';
import { BehaviorSubject, Observable, ReplaySubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AngularService {
  url = environment.baseUrl + 'angularService';
  cashedData: any = {};
  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });
  constructor(
    private httpClient: HttpClient,

  ) { }

  getAngularServiceById(id: number): Observable<any> {
    return this.httpClient.get(`${this.url}/${id}`);
  }

  createAngularService(body): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.post(this.url, body,{
      headers:this.headers,
      observe: "response"
    });
  }

  deleteAngularService(id: number, pageId): Observable<any> {
    this.clearCache(pageId);
    return this.httpClient.delete(`${this.url}/${id}`,{
      headers:this.headers,
      observe: "response"
    });
  }

  updateAngularService(body, id: number): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.put(`${this.url}/${id}`, body, {
      headers:this.headers,
      observe: "response"
    });
  }

  getAngularServices(): Observable<any> {
    return this.httpClient.get(this.url,{
      headers:this.headers,
      observe: "response"
    });
  }

  getAngularServicesByProjectId(projectId, cached = true) {
    const url = `${this.url}/details/${projectId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new BehaviorSubject([]);
      this.httpClient.get(`${this.url}/details/${projectId}`).subscribe(resp => {
        this.cashedData[url].next(resp);
      });
    }
    return this.cashedData[url];
  }

  clearCache(pageId) {
    const url = `${this.url}/details/${pageId}`;
    // this.cashedData[url] = null;
    delete this.cashedData[url];
  }
}
