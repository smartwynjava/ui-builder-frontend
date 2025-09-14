import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSelectionList } from '@angular/material/list';

@Component({
  selector: 'app-attach-component-selection-list',
  templateUrl: './attach-component-selection-list.component.html',
  styleUrls: ['./attach-component-selection-list.component.scss']
})
export class AttachComponentSelectionListComponent implements OnInit {

  @Input() listHeading: string;
  @Input() list: any[];
  @Input() selectedConditionKey: string;
  @Input() selectedComponent: any;
  @Input() displayKey: string;
  @Output() deselectOptions = new EventEmitter<any>();
  @Output() selectionChange = new EventEmitter<any>();

  @ViewChild('comps') selectionList: MatSelectionList;

  constructor() { }

  ngOnInit(): void {
  }

  deselect() {
    this.selectionList.selectedOptions.clear();
    this.deselectOptions.emit()
  }

  selectionChanges(event) {
    this.selectionChange.emit(event)
  }

}
