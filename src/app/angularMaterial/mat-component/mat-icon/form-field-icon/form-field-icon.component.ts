import { Component, Injector, Input, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/provider/service.service';

@Component({
  selector: 'app-form-field-icon',
  templateUrl: './form-field-icon.component.html',
  styleUrls: ['./form-field-icon.component.scss']
})
export class FormFieldIconComponent implements OnInit {

  @Input() field: any;
  constructor(public service: ServiceService) {
  }
  ngOnInit(): void {
  }

}
