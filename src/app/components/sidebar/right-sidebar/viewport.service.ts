import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, ReplaySubject } from "rxjs";
import { map, shareReplay, takeUntil } from "rxjs/operators";
import { Viewport } from "src/app/angularMaterial/field.interface";
import { EndPoints } from "src/app/provider/endPoints";
import { ServiceService } from "src/app/provider/service.service";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ViewportService {
  url = environment.baseUrl + 'viewport';
  cachedData: any = {};
  selectedViewport = new BehaviorSubject<Viewport>(null);
  currentSelectedViewport = this.selectedViewport.asObservable();
  allViewportList = new BehaviorSubject<Viewport[]>(undefined);
  currentRouter: any = "";
  projectData: any;
  constructor(
    private httpClient: HttpClient,
  ) { }
  createViewport(projectId,body: Viewport): Observable<any> {
    const createUrl = this.url;
    return this.httpClient.post(createUrl, body).pipe(
      map(response => {
        // Clear cache for getViewportsByProjectId
        //const projectId = parseInt(localStorage.getItem("id"));
        const getViewportsByProjectIdUrl = `${this.url}/findByProjectId/${projectId}`;
        this.clearCache(getViewportsByProjectIdUrl);
        return response;
      })
    );
  }

  deleteViewport(projectId, id: number): Observable<any> {
    const deleteUrl = `${this.url}/${id}`;
    return this.httpClient.delete(deleteUrl).pipe(
      map(response => {
        // Clear cache for getViewportsByProjectId
        //const projectId = parseInt(localStorage.getItem("id"));
        const getViewportsByProjectIdUrl = `${this.url}/findByProjectId/${projectId}`;
        this.clearCache(getViewportsByProjectIdUrl);
        return response;
      })
    );
  }

  updateViewport(projectId, body: Viewport, id: number): Observable<any> {
    const updateUrl = `${this.url}/${id}`;
    return this.httpClient.put(updateUrl, body).pipe(
      map(response => {
        // Clear cache for getViewportsByProjectId
        //const projectId = parseInt(localStorage.getItem("id"));
        const getViewportsByProjectIdUrl = `${this.url}/findByProjectId/${projectId}`;
        this.clearCache(getViewportsByProjectIdUrl);
        return response;
      })
    );
  }

  getViewports(cached = true): Observable<any> {
    const url = this.url;

    if (cached && this.cachedData[url]) {
      return this.cachedData[url].asObservable();
    }

    const data$ = this.httpClient.get(url).pipe(
      shareReplay(1)
    );

    if (cached) {
      this.cachedData[url] = new ReplaySubject<any>();
      data$.subscribe(resp => {
        this.cachedData[url].next(resp);
      });
    }

    return data$;
  }
  
  getViewportsByProjectId(projectId: number, cached = true): Observable<any> {
    // if (!projectId) {
    //   projectId = parseInt(localStorage.getItem("id"));
    // }

    const url = `${this.url}/findByProjectId/${projectId}`;

    if (cached && this.cachedData[url]) {
      return this.cachedData[url].asObservable();
    }

    const data$ = this.httpClient.get(url).pipe(
      shareReplay(1)
    );

    if (cached) {
      this.cachedData[url] = new ReplaySubject<any>();
      data$.subscribe(resp => {
        this.cachedData[url].next(resp);
      });
    }

    return data$;
  }

  clearCache(url: string) {
    this.cachedData[url] = null;
  }
}
