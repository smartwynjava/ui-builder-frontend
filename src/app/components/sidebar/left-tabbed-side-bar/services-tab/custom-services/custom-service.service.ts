import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of, ReplaySubject, Subject } from "rxjs";
import { environment } from "src/environments/environment";
@Injectable({
  providedIn: 'root'
})
export class CustomServiceService {
  public dataSet = new BehaviorSubject({});
  public functionData = new BehaviorSubject({});
  public data: Observable<{}> = this.dataSet.asObservable();
  public fncData: Observable<{}> = this.functionData.asObservable();
  url = environment.baseUrl + 'service';
  cashedData: any = {};
  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });
  constructor() { }
 
  sendDataSet(data) {
    this.dataSet.next(data);
  }
  sendFunctionData(fncData) {
    this.functionData.next(fncData);
  }
}
