import { Component, Input, OnInit } from '@angular/core';
import { GeneralEvents } from '../../../../provider/data/generalEvents';
import { ServiceService } from '../../../../provider/service.service';

@Component({
  selector: 'app-form-field-icon',
  templateUrl: './form-field-icon.component.html',
  styleUrls: ['./form-field-icon.component.scss']
})
export class FormFieldIconComponent extends GeneralEvents  implements OnInit {

  @Input() field:any;
  constructor(public service:ServiceService){
    super(service);
  }
  ngOnInit(): void {
  }

}
