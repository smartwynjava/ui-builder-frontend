import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from 'src/environments/environment';
import { Observable, ReplaySubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataSetService {

  url = environment.baseUrl + 'angularDataSet';
  getByService = "get-by-service";
  cashedData: any = {};
  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });
  constructor(
    private httpClient: HttpClient,
  ) {
    
   }

  getDataSetById(id: number): Observable<any> {
    return this.httpClient.get(`${this.url}/${this.getByService}/${id}`,{
      headers:this.headers,
      observe: "response"
    });
  }

  createDataSet(body): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.post(this.url, body,{
      headers:this.headers,
      observe: "response"
    });
  }

  deleteDataSet(id: number, pageId): Observable<any> {
    this.clearCache(pageId);
    return this.httpClient.delete(`${this.url}/${id}`,{
      headers:this.headers,
      observe: "response"
    });
  }

  updateDataSet(body, id: number): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.put(`${this.url}/${id}`, body, {
      headers:this.headers,
      observe: "response"
    });
  }

  getDataSet(): Observable<any> {
    return this.httpClient.get(this.url,{
      headers:this.headers,
      observe: "response"
    });
  }

  getDataSetByProjectId(projectId, cached = true) {
    const url = `${this.url}/${projectId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new ReplaySubject();
      this.httpClient.get(`${this.url}/details/${projectId}`).subscribe(resp => {
        this.cashedData[url].next(resp);
      });
    }
    return this.cashedData[url];
  }

  clearCache(pageId) {
    const url = `${this.url}/${pageId}`;
    this.cashedData[url] = null;
  }
}
