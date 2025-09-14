import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of, ReplaySubject, Subject } from "rxjs";
import { map, mergeAll, shareReplay, switchMap } from "rxjs/operators";
import { environment } from "../../../../environments/environment";
import { CacheService } from "./cache.service";

import { HttpRequestCache } from "./http-request-cache";
import { VariableAPIService } from "./variable-api.service";

@Injectable({
  providedIn: 'root'
})
export class VariableService {
  // private readonly refreshSubject = new Subject<any>();

  url = environment.baseUrl + 'variable';
  cashedData: any = {};

  constructor(
    private httpClient: HttpClient,
    private readonly cache: CacheService,
    private varApi: VariableAPIService
  ) { }

  getVariableById(id: number): Observable<any> {
    return this.httpClient.get(`${this.url}/${id}`);
  }

  createVariable(body): Observable<any> {
    return this.httpClient.post(this.url, body);
  }

  deleteVariable(id: number): Observable<any> {
    return this.httpClient.delete(`${this.url}/${id}`);
  }

  updateVariable(body, id: number): Observable<any> {
    return this.httpClient.put(`${this.url}/${id}`, body);
  }

  getVariables(): Observable<any> {
    return this.httpClient.get(this.url);
  }

  // @HttpRequestCache<VariableService>(function() {
  //   return {
  //     storage: this.cache,
  //     refreshSubject: this.refreshSubject
  //   };
  // })
  getVariablesByPageId(pageId, cached = true) {
    const url = `variable/details/${pageId}`;
    if (!cached || !this.cashedData[url]) {
      this.cashedData[url] = new ReplaySubject();
      this.httpClient.get(`${this.url}/details/${pageId}`).subscribe(resp => {
        this.cashedData[url].next(resp);
      });
    }
    return this.cashedData[url];
  }

  clearCache(pageId) {
    const url = `variable/details/${pageId}`;
    this.cashedData[url] = null;
  }

}
