import { Injectable } from '@angular/core';
import { ServiceService } from './service.service';


@Injectable()

export class ManageControls {

  constructor(
    private service: ServiceService
  ) {}

  saveControlApi(url, data, header) {
    this.service.postApi(url, data, header).subscribe(success => {
      if (success.status === 200) {
        this.service.currentControlId = success.body.id;
        this.service.openSnackBar('Data saved successfully', 'close');
        this.service.draggedArrayStatus = 'update';
      } else {
        this.service.openSnackBar('Internal server error', 'close');
      }
    }, error => {
      this.service.openSnackBar('Internal server error', 'close');
    });
  }

  updateControlApi(url, data, header) {
    this.service.putApi(url, data, header).subscribe(success => {
      if (success.status === 200) {
        // this.service.openSnackBar('Data updated successfully', 'close');
      } else {
        this.service.openSnackBar('Internal server error', 'close');
      }
    }, error => {
      this.service.openSnackBar('Internal server error', 'close');
    });
  }

  deleteControlApi(url, header) {
    
    this.service.deleteApi(url, header).subscribe(success => {
      this.service.openSnackBar('Internal server error', 'close');
    }, error => {
      if (error.status === 200) {
        // this.service.openSnackBar('Data updated successfully', 'close');
        this.service.draggedArrayStatus = 'add';
        this.service.currentControlId=null;
      } else {
        this.service.openSnackBar('Internal server error', 'close');
      }
    });
  }

}
