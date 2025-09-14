import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ServiceApiService {
  url = environment.baseUrl + 'service';
  constructor(private httpClient: HttpClient) { }

  getServicesByPageId(pageId, cached = true) : Observable<any>{
    const url = `${this.url}/details/${pageId}`;
    return this.httpClient.get(`${this.url}/details/${pageId}`);
  }
}
