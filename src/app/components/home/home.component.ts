import { Component, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ServiceService } from '../../provider/service.service';
import { EndPoints } from '../../provider/endPoints';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProjectService } from './project.service';
import { Router } from '@angular/router';
import { StringUtilService } from 'src/app/provider/utils/string-util.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';

declare var $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  addProjectForm: UntypedFormGroup;
  editProjectForm: UntypedFormGroup;
  projectId : any;
  invalidForm: any = false;
  projectList: any;
  projectFetched = false;
  selectedProjectData: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  
  pageList:any;
  paramData:any;

  constructor(
    private service: ServiceService,
    private endPoints: EndPoints,
    private SpinnerService: NgxSpinnerService,
    private projectService: ProjectService,
    private router: Router,
    private stringUtilService: StringUtilService,
    public dialog: MatDialog,
  ) { }

  ngOnInit() {
    this.form();
    this.getProjectList();
  }

  form() {
    this.addProjectForm = new UntypedFormGroup({
      projectName  : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(32), Validators.pattern(/^\S+(?: \S+)*$/)]),
      description  : new UntypedFormControl('', [Validators.maxLength(1000)]),
    });
    this.editProjectForm = new UntypedFormGroup({
      projectName  : new UntypedFormControl(''),
      description  : new UntypedFormControl(''),
    });
  }
  
  openEditProjectModal(data) {
   this.editProjectForm = new UntypedFormGroup({
    projectName  : new UntypedFormControl(data.name, [Validators.required, Validators.minLength(2), Validators.maxLength(32), Validators.pattern(/^\S+(?: \S+)*$/)]),
    description  : new UntypedFormControl(data.description, [Validators.maxLength(1000)]),
   })
   this.selectedProjectData = data;
    $('#edit-project').modal({backdrop: 'static', keyboard: false});
  }

  editProject(){
    const apireq = {
      clientId     : Number(localStorage.getItem('id')),
      name         : this.editProjectForm.value.projectName,
      description  : this.editProjectForm.value.description,
    };
    this.service.putApi(this.endPoints.endPointObj.editProject + this.selectedProjectData.id,apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.getProjectList();
        this.service.openSnackBar('Project updated successfully!', 'close');
        $('#edit-project').modal('hide');
      } else {
        this.service.addAnimation('create-project', 'animated shake');
        this.service.openSnackBar('Something went wrong', 'close');
      }
    }, error => {
      this.service.openSnackBar('Something went wrong!!', 'close');
    });
  }
  openCreateProjectModal() {
    this.addProjectForm.reset();
    this.invalidForm = false;
    $('#addnew-project').modal({backdrop: 'static', keyboard: false});
  }


  createProject() {
    this.SpinnerService.show();
    if (this.addProjectForm.invalid) {
      this.invalidForm = true;
      this.service.addAnimation('create-project', 'animated shake');
      return;
    }
    const apireq = {
      clientID     : Number(localStorage.getItem('id')),
      name         : this.addProjectForm.value.projectName,
      description  : this.addProjectForm.value.description,
    };
    this.service.postApi(this.endPoints.endPointObj.createProject, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.getProjectList();
        this.SpinnerService.hide();
        this.service.openSnackBar('Project created successfully', 'close');
        $('#addnew-project').modal('hide');

      } else {
        this.SpinnerService.hide();
        this.service.addAnimation('create-project', 'animated shake');
        this.service.openSnackBar('Something went wrong', 'close');
      }
    }, error => {
      this.SpinnerService.hide();
      this.service.addAnimation('create-project', 'animated shake');
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }

  createPage(projectID) {
    let apireq;
    let pageName = "View1";
    let pageType = "page";
    apireq = {
      name: pageName,
      projectId: projectID,
      viewType: pageType
    };


    this.service.postApi(this.endPoints.endPointObj.createPage, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {

      if (success.status === 200) {
        // $('#addnew-page').modal('hide');
        this.service.currentControlId = null;
        success.body.pid = success.body.id;

        await this.endPoints.createLayout(success.body, projectID);
        //this.getPageList();
        this.service.pageDataForNotes.next({ pageData: success.body, pageType: 'newPage' });
        if (pageType.toUpperCase() === 'PAGE') {
          var pageComponent = (pageName.charAt(0).toUpperCase() + pageName.slice(1));
          console.log('new page component', pageComponent);
          const homeTsContent = `import { Component, OnInit, Input, Output, EventEmitter, ViewChild, OnDestroy, TemplateRef } from '@angular/core';
          import { FormGroup , FormControl ,FormGroupDirective, NgForm,Validators } from '@angular/forms';
          import { MatTableDataSource } from '@angular/material/table';
  
          @Component({
              selector: 'app-${pageName}',
              templateUrl: './${pageName}.html',
              styleUrls: ['./${pageName}.scss']
            })
            export class ${pageComponent}Component implements OnInit, OnDestroy {
              //ATTENTION! All Variables declarations goes here. THIS PART IS NOT EDITABLE. DONOT REMOVE THIS LINE.!!!
              //END OF NOT EDITABLE VARIABLE PART
              //ATTENTION! All FORM-CONTROL Variables declarations goes here. THIS PART IS NOT EDITABLE. DONOT REMOVE THIS LINE.!!!
              //END OF FORM-CONTROL Variables PART

              constructor() {}
              ngOnInit() {

                //ALL FUNCTION CALLS GOES HERE. DONT REMOVE THIS LINE.
                //END OF FUNCTION PART


              }

              ngOnDestroy(){}
            }`;

          const apireq = {
            pageId: success.body.id,
            scriptString: homeTsContent
          };
          this.service.postApi(this.endPoints.endPointObj.saveScriptString, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
            if (success.status === 200) {
              this.service.openSnackBar('Script saved successfully!', 'close');
            } else {
              this.service.openSnackBar(success.body.message, 'close')
            }
          }, error => {
            this.service.openSnackBar(this.service.returnError(error).msg, 'close');
          });
          this.service.openSnackBar('Page created successfully!', 'close');
          // this.onNoClick();
        } else {
          this.service.openSnackBar('Form created successfully!', 'close');
          // this.onNoClick();

        }
        this.service.selectedTab.next('tools');
      } else {
        this.service.openSnackBar(success.body.message, 'close');
        this.service.addAnimation('create-page', 'animated shake');
      }
    });
  }


  getProjectList() {
    this.SpinnerService.show();
    this.projectService.getProjects().pipe(takeUntil(this.destroyed$)).subscribe(res => {
      if (res) {
        this.projectList = res.map(project => {
          project.createdAt = this.stringUtilService.convertUtcDateStrToLocalDate(project.createdAt);
          return project;
        });
        this.SpinnerService.hide();
        this.projectFetched = true;
      }
    }, error => {
      this.projectList = [];
      this.SpinnerService.hide();
    });

  }

  openDeleteProjectModal(projectData) {
    this.selectedProjectData = projectData;
    this.dialog.open(ConfirmationDialogComponent, {
     data: {
      title: "Delete Project",
      message: "Are you sure you want to delete this project?",
      type: ConfirmationType.Delete
     },
     panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe(res => {
      if(res) {
        this.deleteYes();
      }
    });
    // $('#delete-project').modal({ backdrop: 'static', keyboard: false });
  }
  

  deleteYes() {
    this.service.deleteApi(this.endPoints.endPointObj.deleteProject + this.selectedProjectData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.service.addAnimation('delete-project-yes', 'animated shake');
      this.service.openSnackBar('Something went wrong', 'close');
    }, error => {
      if (error.status === 200) {
        this.getProjectList();
        this.service.openSnackBar('Project deleted successfully!', 'close');
        $('#delete-project').modal('hide');
      } else {
        this.service.addAnimation('delete-project-yes', 'animated shake');
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      }
    });
  }

  resetProjectData(project) {
    this.service.currentControlId = null;
    this.service.draggedArray.next([]);
    this.service.pageDataForNotes.next({pageData: null, pageType: 'oldPage'});
    this.router.navigate([`/uibuilder/design/${project.id}`]);
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
}
