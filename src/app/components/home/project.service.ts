import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { EndPoints } from "src/app/provider/endPoints";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root"
})
export class ProjectService {
    url = environment.baseUrl + 'project';
    constructor(
        private http: HttpClient
    ) {}

    getProjects(): Observable<any>{
        return this.http.get(`${this.url}/get-by-client/${localStorage.getItem('id')}`);
    }

    getProject(id: number): Observable<any>{
        return this.http.get(`${this.url}/details/${id}`);
    }

    updateProject(project): Observable<any>{
        return this.http.put(`${this.url}/${project.id}`, project);
    }
}