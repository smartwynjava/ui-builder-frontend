import { Component, OnInit } from '@angular/core';
import { HeaderMsgServiceService } from '../header-msg-service.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  headerMessage: string;
  constructor(
    private headerMsgService: HeaderMsgServiceService
  ) { }

  ngOnInit() {
    this.headerMsgService.headerMessage$.subscribe((message) => {
      this.headerMessage = message;
    });
  }
}
