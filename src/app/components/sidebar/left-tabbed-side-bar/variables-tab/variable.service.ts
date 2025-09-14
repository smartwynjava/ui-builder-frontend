import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, ReplaySubject, Subject } from "rxjs";
import { map, mergeAll, shareReplay, switchMap } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { CacheService } from "./cache.service";

import { HttpRequestCache } from "./http-request-cache";
import { VariableAPIService } from "./variable-api.service";

@Injectable({
  providedIn: 'root'
})
export class VariableService {
  // private readonly refreshSubject = new Subject<any>();

  url = environment.baseUrl + 'variable';
  cashedData: {[key: string]: ReplaySubject<any>} = {};
  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });
  constructor(
    private httpClient: HttpClient,
    private readonly cache: CacheService,
    private varApi: VariableAPIService
  ) { }

  getVariableById(id: number): Observable<any> {
    return this.httpClient.get(`${this.url}/${id}`);
  }

  createVariable(body): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.post(this.url, body,{
      headers:this.headers,
      observe: "response"
    });
  }

  deleteVariable(id: number, pageId): Observable<any> {
    this.clearCache(pageId);
    return this.httpClient.delete(`${this.url}/${id}`,{
      headers:this.headers,
      observe: "response"
    });
  }

  updateVariable(body, id: number): Observable<any> {
    this.clearCache(body.pageId);
    return this.httpClient.put(`${this.url}/${id}`, body, {
      headers:this.headers,
      observe: "response"
    });
  }

  getVariables(): Observable<any> {
    return this.httpClient.get(this.url,{
      headers:this.headers,
      observe: "response"
    });
  }

  getVariablesByPageId(pageId, cached = true): ReplaySubject<any> {
    const url = `${this.url}/details/${pageId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new ReplaySubject(1);
      this.httpClient.get(`${this.url}/details/${pageId}`).subscribe(resp => {
        this.cashedData[url]?.next(resp);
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
