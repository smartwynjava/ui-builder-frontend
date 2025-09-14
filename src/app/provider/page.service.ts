import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, ReplaySubject } from "rxjs";
import { environment } from "src/environments/environment";
import { ScriptParserService } from "./code-parser/script-parser/script-parser.service";

@Injectable({
  providedIn: 'root'
})
export class PageService {

  url = environment.baseUrl + 'page';
  cashedData: any = {};

  constructor(
    private httpClient: HttpClient,
    private scriptParserService: ScriptParserService
  ) { }

  getPageById(id: number): Observable<any> {
    return this.httpClient.get(`${this.url}/${id}`);
  }

  createPage(body): Observable<any> {
    return this.httpClient.post(this.url, body);
  }

  deletePage(id: number): Observable<any> {
    return this.httpClient.delete(`${this.url}/${id}`);
  }

  updatePage(body, id: number): Observable<any> {
    return this.httpClient.put(`${this.url}/${id}`, body);
  }

  getPages(): Observable<any> {
    return this.httpClient.get(this.url);
  }

  getPagesByProjectId(paramId): Observable<any> {
    return this.httpClient.get(`${this.url}/${paramId}`)
  }

  getFunctionsByPageId(pid) {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders({
        "Content-Type": "application/json"
      });
      this.httpClient.get<any>(environment.baseUrl + 'page/get-script-string' + `?pageId=${pid}`, {
        headers,
        observe: "response"
      }).subscribe(success => {
        if (success.status === 200) {
          this.scriptParserService.getFunctions(success.body.data).then(res => {
            resolve(res);
          })
        }
      });
    })
  }

  convertPageNameToComponentFolder(pageName) {
    var value = pageName.replace(/\s+/g, '').replace(/([A-Z])/g, '-$1').toLowerCase();
    var returnValue = (value[0] === '-' ? value.substring(1) : value);
    return returnValue;
  }

}
