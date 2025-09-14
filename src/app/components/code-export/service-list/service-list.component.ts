import { Component, OnInit, Output, Input, EventEmitter  } from '@angular/core';
import { AngularService } from '../../sidebar/left-tabbed-side-bar/services-tab/angular.service';
import { DataSetService } from '../../sidebar/left-tabbed-side-bar/services-tab/data-set/data-set.service';
import { FunctionsService } from '../../sidebar/left-tabbed-side-bar/services-tab/functions/functions.service';


@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrls: ['./service-list.component.scss']
})
export class ServiceListComponent implements OnInit {
  @Output() selectedService = new EventEmitter();
  @Input() paramId;
  selectedServices: any[] = [];
  serviceList: any;
  variableList: any;
  elementDataSet=[];
  objectArray=[];
  dataSetArray= [];
  elementFunction=[];
  paramData: any;
  projectId: any;
  currentPage: any;

  constructor(
    private angularService: AngularService,
    private functionService: FunctionsService,
    private dataSetService: DataSetService,
  ) { }

  ngOnInit(): void {
    this.getServiceList();
  }
  getService(event) {
    this.selectedService.emit(this.selectedServices);
  }
  
  async getServiceList() {
    let serList = true;
    this.angularService.getAngularServicesByProjectId(this.paramId, serList).subscribe(async res => {
      if (res) {
        this.serviceList = res;
        await this.getDataSet();
      }
    });
  }
  async getDataSet() {
    let count = 0;
    for (let i = 0; i < this.serviceList.length; i++) {
      this.dataSetService.getDataSetById(this.serviceList[i].id).subscribe(async res => {
        if (res.status === 200) {
          this.serviceList[i]['dataSet'] = res.body;
        }
      })
      count++;
    }
    if (count === this.serviceList.length) {
      await this.getFunctions()
    }
  }
  async getFunctions() {
    let count = 0;
    for (let i = 0; i < this.serviceList.length; i++) {
      this.functionService.getFunctionById(this.serviceList[i].id).subscribe(async res => {
        if (res.status === 200) {
          this.serviceList[i]['functions'] = res.body;
          count++;
        }
      })
    }
  }

  onClick(event, data) {
    this.currentPage = data;
  }
}
