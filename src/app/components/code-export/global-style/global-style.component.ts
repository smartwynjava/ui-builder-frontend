import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-global-style',
  templateUrl: './global-style.component.html',
  styleUrls: ['./global-style.component.scss']
})
export class GlobalStyleComponent implements OnInit {
  selectedStyle;
  @Output() style = new EventEmitter();
  constructor() { }

  ngOnInit(): void {
  }
  getStyle(event) {
    if (this.selectedStyle.length > 0) {
      this.style.emit(true);
    }
    else {
      this.style.emit(false);
    }
  }
}
