import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, of, ReplaySubject, Subject } from "rxjs";
import { map, mergeAll, shareReplay, switchMap } from "rxjs/operators";
import { environment } from "../../../../environments/environment";

import { HttpRequestCache } from "./http-request-cache";

@Injectable({
  providedIn: 'root'
})
export class VariableAPIService {
 
  url = environment.baseUrl + 'variable';
  constructor(private httpClient: HttpClient) { }

  getVariablesByPageId(pageId, cached = true) : Observable<any>{
    const url = `${this.url}/details/${pageId}`;
    return this.httpClient.get(`${this.url}/details/${pageId}`);
  }

}

