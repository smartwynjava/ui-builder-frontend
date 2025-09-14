import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ScriptParserService {
  
  functionResp;
  functionArray;

  constructor(
    private http: HttpClient,
  ) { 
  }

  getFunctions(scriptStr: string) {
    return new Promise((resolve, reject) => {
      const headers = new HttpHeaders({
        "Content-Type": "application/json"
      });
      this.http.post(environment.baseUrl + 'page/return-method-names', scriptStr, {
        headers,
        observe: "response"
      }).subscribe(success => {

        if (success.status === 200) {
          this.functionResp = success.body;

          this.functionArray = this.functionResp.functions;
          // adding class methods in functionArray
          this.functionArray = this.functionArray.concat(
            this.functionResp.classes.map((a) => a.methods).reduce((a, b) => a.concat(b)));
          resolve(this.functionArray);
        } else {
          this.functionArray = null;
          resolve(this.functionArray);
        }
      }, error => {
        this.functionArray = null;
        reject(this.functionArray);
      })
    })
  }

}