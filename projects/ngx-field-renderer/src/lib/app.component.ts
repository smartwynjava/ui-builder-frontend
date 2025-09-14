import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router'
import { ServiceService } from './provider/service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'uiBuilder';
  url: any = '';

  constructor(
    private router: Router,
    private service: ServiceService
  ) {
    router.events.subscribe(e => {
      if (e instanceof NavigationEnd) {
        this.service.router.next(e.urlAfterRedirects);
        this.url = e.urlAfterRedirects.split("/")[2];
      }
    });
  }
}
