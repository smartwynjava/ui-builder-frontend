import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttchVariableModalService {

  constructor(
    private httpClient: HttpClient,
  ) { }
  getParamHeader(data) {
    let headers = JSON.parse(data.requestHeaders);
    let params = JSON.parse(data.requestParams);
    const filteredHeaders = headers.filter(header => header.key && header.value);
    const filteredParams = params.filter(param => param.key && param.value);
    const headersObj: HttpHeaders = new HttpHeaders();
    let paramsObj: HttpParams = new HttpParams();
    filteredHeaders.forEach(header => {
      headersObj[header.key] = header.value;
    });
    filteredParams.forEach(param => {
      paramsObj = paramsObj.append(param.key, param.value);
    });
    return { headersObj, paramsObj };
  }
  createFunction(data): Observable<any> {
    let value = this.getParamHeader(data);
    return this.httpClient.post(data.apiURL, data.body,{
      headers: value.headersObj,
      params: value.paramsObj,
      observe: "response"
    });
  }

  deleteFunction(data): Observable<any> {
    return this.httpClient.delete(`${data.apiURL}`);
  }

  updateFunction(data): Observable<any> {
    let value = this.getParamHeader(data);
    return this.httpClient.put(data.apiURL, data.body,{
      headers: value.headersObj,
      params: value.paramsObj,
      observe: "response"
    });
  }

  getFunction(data): Observable<any> {
    let value = this.getParamHeader(data);
    return this.httpClient.get(data.apiURL,{
      headers: value.headersObj,
      params: value.paramsObj,
      observe: "response"
    });
  }
}
