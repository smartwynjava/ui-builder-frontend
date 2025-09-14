import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class EmailVerificationService {
  url = environment.baseUrl
  constructor(
    private http: HttpClient,
    private service: ServiceService,
    private endPoints: EndPoints
  ) { }
  verifyCode(code, email) {
    let body = {
      code: code,
      email: email
    }
    return this.http.post<any>(`${this.url}verifyCode`, body);
  }
  
}
