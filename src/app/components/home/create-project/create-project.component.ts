import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-project',
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.scss']
})
export class CreateProjectComponent implements OnInit {

  addProjectForm: UntypedFormGroup;
  invalidForm;
  constructor() { }

  ngOnInit(): void {
    this.addProjectForm = new UntypedFormGroup({
      projectName  : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(32), Validators.pattern(/^\S+(?: \S+)*$/)]),
      description  : new UntypedFormControl('', [Validators.maxLength(1000)]),
    });
  }

  
  createProject() {
    // this.SpinnerService.show();
    // if (this.addProjectForm.invalid) {
    //   this.invalidForm = true;
    //   this.service.addAnimation('create-project', 'animated shake');
    //   return;
    // }
    // const apireq = {
    //   clientID     : Number(localStorage.getItem('id')),
    //   name         : this.addProjectForm.value.projectName,
    //   description  : this.addProjectForm.value.description,
    // };
    // this.service.postApi(this.endPoints.endPointObj.createProject, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     this.getProjectList();
    //     this.SpinnerService.hide();
    //     this.service.openSnackBar('Project created successfully', 'close');
    //     $('#addnew-project').modal('hide');

    //   } else {
    //     this.SpinnerService.hide();
    //     this.service.addAnimation('create-project', 'animated shake');
    //     this.service.openSnackBar('Something went wrong', 'close');
    //   }
    // }, error => {
    //   this.SpinnerService.hide();
    //   this.service.addAnimation('create-project', 'animated shake');
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    // });
  }

}
