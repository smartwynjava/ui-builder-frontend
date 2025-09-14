import { Component, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-span',
  template: `
    <span> {{field.value}} </span>
  `,
  styles: []
})
export class SpanComponent implements OnInit {

  field: FieldConfig;

  constructor() { }

  ngOnInit() {
  }

}
