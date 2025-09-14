import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class HeaderMsgServiceService {
  private headerMessageSubject = new BehaviorSubject<string>('Default Message');
  headerMessage$ = this.headerMessageSubject.asObservable();
  constructor() { }
  setHeaderMessage(message: string): void {
    this.headerMessageSubject.next(message);
  }
}
