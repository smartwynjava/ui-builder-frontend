import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {

  @Output() searchValueEmitter = new EventEmitter<string>();
  searchValue:string;

  constructor() { }

  ngOnInit() {
  }
  searchValueChanged(value:string) {
    this.searchValueEmitter.emit(value);
  }
  clearValue(){
    this.searchValueEmitter.emit("");
    this.searchValue="";
  }

}
