import { Component, OnInit, OnDestroy, ViewEncapsulation, Input, Inject, Output, EventEmitter } from '@angular/core';
import { ServiceService } from '../../../../provider/service.service';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { FieldConfig } from '../../../../angularMaterial/field.interface';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
declare var $: any;
export interface DialogData {
  pageType: any;
}
export interface pageData {
  selectedPageData: any;
  pageType: any;
}
@Component({
  selector: 'app-pages-tab',
  templateUrl: './pages-tab.component.html',
  styleUrls: ['./pages-tab.component.scss']
})
export class PagesTabComponent implements OnInit {
  @Input() type: string;
  addPageForm: UntypedFormGroup;
  editPageForm: UntypedFormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  paramData: any;
  pageList: any = [];
  pageListCopy: any = [];
  createPageDisable: any = false;
  selectedPageData: any = {};
  index: any;
  pageLayouts: any = [];
  selectedLayout: any = 'blank';
  pageType: any = 'page';
  draggedArray: FieldConfig[] = [];
  searchValue: string = "";
  @Output() sendPages = new EventEmitter();
  sendPagesToLeftTab() {this.sendPages.emit(this.pageList);}
  public currPage:any

  constructor(
    private service: ServiceService,
    private activatedRoute: ActivatedRoute,
    public dialog: MatDialog
  ) { }

  ngOnInit() {
    // this.loadjs();

    this.form();
    this.getParamData();
    this.changePageType(this.type);
  }
  form() {
    this.addPageForm = new UntypedFormGroup({
      formName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)]),
      pageName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
    this.editPageForm = new UntypedFormGroup({
      pageName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
  }

  getParamData() {
    this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      this.service.parameterPassingObject.next(this.paramData);
      this.getPageList();
    });
  }
  openPageModal() {

    this.addPageForm.reset();
    // $('#addnew-page').modal({ backdrop: 'static', keyboard: false });
    this.openDialog();
  }

  createPage() {
    this.createPageDisable = true;
    let apireq;
    if (this.pageType.toUpperCase() === 'PAGE') {
      if (this.addPageForm['controls'].pageName.invalid) {
        this.createPageDisable = false;
        return;
      }
      apireq = {
        name: this.addPageForm.value.pageName,
        projectId: this.paramData.id,
        pageLayout: this.selectedLayout,
        pageOrForm: this.pageType.toUpperCase()
      };
    } else {
      if (this.addPageForm['controls'].formName.invalid) {
        this.createPageDisable = false;
        return;
      }
      apireq = {
        name: this.addPageForm.value.formName,
        projectId: this.paramData.id,
        pageOrForm: this.pageType.toUpperCase()
      };
    }
    // this.service.postApi(this.endPoints.endPointObj.createPage, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {
    //   this.createPageDisable = false;
    //   if (success.status === 200) {
    //     $('#addnew-page').appendTo('body').modal('hide');
    //     this.service.currentControlId = null;
    //     success.body.pid=success.body.id;
    //     await this.endPoints.createLayout(success.body, this.paramData.id);
    //     this.getPageList();
    //     this.service.pageDataForNotes.next({ pageData: success.body, pageType: 'newPage' });
    //     if (this.pageType.toUpperCase() === 'PAGE') {
    //       this.service.openSnackBar('Page created successfully!', 'close');
    //     } else {
    //       this.service.openSnackBar('Form created successfully!', 'close');

    //     }
    //     this.service.selectedTab.next('tools');
    //   } else {
    //     this.service.openSnackBar(success.body.message, 'close');
    //     this.service.addAnimation('create-page', 'animated shake');
    //   }
    // }, error => {
    //   this.createPageDisable = false;
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //   this.service.addAnimation('create-page', 'animated shake');
    // });
  }

  getPageList() {
    // this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     // console.log('success ==>>', success, this.pageType);
    //     if(success && success.body){
    //       success.body.forEach(element => {
    //         element.pid=element.id;
    //       });
    //       this.pageList = success.body.filter(item => {
    //         return item.pageOrForm === this.pageType.toUpperCase();
    //       });
    //       // console.log('this.pageList ==>>', this.pageList)
    //       this.pageList.forEach(element => {
    //         element.pid=element.id;
    //       });
    //       this.pageListCopy = success.body;
    //       this.service.currentProjectPageList = success.body;
          
    //       if(this.pageList[0]){

    //         this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
    //         this.currPage=this.pageList[0];
    //       }
    //       else{
    //         this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });

    //       }
    //       this.sendPagesToLeftTab();
    //     }
    //   } else {
    //     this.pageList = [];
    //   }
    // }, error => {
    //   this.pageList = [];
    // });
  }

  searchPage(searchValue) {
    const filteredList = this.pageListCopy.filter(item => {
      return (item.pageName.toLowerCase().includes(searchValue.toLowerCase()) && (item.pageOrForm === this.pageType.toUpperCase()));
    });
    this.pageList = filteredList;
  }
  clearValueSearch() {
    const filteredList = this.pageListCopy.filter(item => {
      return ((item.pageOrForm === this.pageType.toUpperCase()));
    });
    this.pageList = filteredList;
    this.searchValue = "";
  }
  openModal(page, modalId, event, index) {
    this.selectedPageData = page;
    this.index = index;
    if (event === 'edit') {
      this.editPageForm.patchValue({
        pageName: page.pageName
      });
    }
    $('#' + modalId).appendTo('body').modal({ backdrop: 'static', keyboard: false });
  }
  openDeleteModal(page, index) {
    this.selectedPageData = page;
    this.index = index;
    const dialogref = this.dialog.open(DeletePageModal, {
      width: '600px',
      panelClass: 'fc-modal-dialog',
      disableClose: true,

      data: {
        selectedPageData: this.selectedPageData,
        pageType: this.pageType,
      }
    });
    dialogref.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      if (result === "yes") {
        this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });
        this.draggedArray = [];
        this.service.draggedArray.next(this.draggedArray);
        this.getPageList();
      }

    });

  }
  openEditModal(page, index) {
    this.selectedPageData = page;
    this.index = index;
    const dialogref = this.dialog.open(EditPageModal, {
      width: '600px',
      panelClass: 'fc-modal-dialog',
      disableClose: true,
      data: {
        selectedPageData: this.selectedPageData,
        pageType: this.pageType,
      }
    });
    dialogref.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.getPageList();
      if (result !== null || result !== undefined) {
        this.pageList[this.index] = result;
        this.service.pageDataForNotes.next({ pageData: result.body, pageType: 'oldPage' });

      }

    });

  }

  deleteYes() {
    // this.service.deleteApi(this.endPoints.endPointObj.deletePage + this.selectedPageData.pid, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   this.service.openSnackBar('Internal server error', 'close');
    //   this.service.addAnimation('delete-page-yes', 'animated shake');
    // }, error => {
    //   if (error.status === 200) {
    //     this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });
    //     this.draggedArray = [];
    //     this.service.draggedArray.next(this.draggedArray);
    //     $('#delete-page').appendTo('body').modal('hide');
    //     this.service.openSnackBar('Page deleted successfully!', 'close');
    //     this.getPageList();
    //   } else {
    //     this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //     this.service.addAnimation('delete-page-yes', 'animated shake');
    //   }
    // });
  }
  getselectedPageData(page) {
    this.currPage=page
    this.service.currentControlId = null;
    this.service.pageDataForNotes.next({ pageData: page, pageType: 'oldPage' });
    this.sendPagesToLeftTab();

    this.service.selectedTab.next('tools');
    this.service.undoArray = [];
    this.service.redoArray = [];
  }

  editPage() {
    if (this.editPageForm.invalid) {
      return;
    }
    if (this.editPageForm.value.pageName === this.selectedPageData.pageName) {
      $('#edit-page').appendTo('body').modal('hide');
      this.service.openSnackBar('Page updated successfully!', 'close');
      return;
    }
    const apireq = {
      name: this.editPageForm.value.pageName,
      projectId: this.paramData.id,
      pageOrForm: this.selectedPageData.pageOrForm
    };
    // this.service.putApi(this.endPoints.endPointObj.updatePageDetail + this.selectedPageData.pid, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     success.body.forEach(element => {
    //       element.pid=element.id;
    //     });
    //     this.pageList[this.index] = success.body;
    //     this.service.pageDataForNotes.next({pageData: success.body, pageType: 'oldPage'});
    //     $('#edit-page').appendTo('body').modal('hide');
    //     if (this.selectedPageData.pageOrForm === 'PAGE') {
    //       this.service.openSnackBar('Page updated successfully!', 'close');
    //     } else {
    //       this.service.openSnackBar('Form updated successfully!', 'close');
    //     }
    //   } else {
    //     this.service.openSnackBar('Internal server error', 'close');
    //     this.service.addAnimation('edit-page-yes', 'animated shake');
    //   }
    // }, error => {
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //   this.service.addAnimation('edit-page-yes', 'animated shake');
    // });
  }

  changeLayout(data) {
    this.selectedLayout = data.layoutName;
  }

  stopEvent(event) {
    if (event.charCode === 32) {
      event.preventDefault();
    }
  }

  changePageType(type) {
    this.pageType = type;
    this.pageList = this.pageListCopy.filter(item => {
      return item.pageOrForm === this.pageType.toUpperCase();
    });;
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
  openDialog(): void {
    const dialogRef = this.dialog.open(AddpageModal, {
      width: '600px',
      height:'80%',
      panelClass: 'fc-modal-dialog',
      data: { pageType: this.pageType },
      disableClose: true

    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.getPageList();
      

    });
  }



}
@Component({
  selector: 'editPageModal',
  templateUrl: 'editPageModal.html',
  styleUrls: ['./pages-tab.component.scss']

})
export class EditPageModal {
  editPageForm: UntypedFormGroup;
  selectedPageData: any;
  pageList: any = [];
  pageListCopy: any = [];
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  createPageDisable: any = false;
  paramData: any;
  pageType: any;
  constructor(
    public dialogRef: MatDialogRef<AddpageModal>,
    @Inject(MAT_DIALOG_DATA) public data: pageData,
    private service: ServiceService,
    // private endPoints: EndPoints,
    private activatedRoute: ActivatedRoute

  ) {
    this.form();
    this.selectedPageData = this.data.selectedPageData;
    this.pageType = this.data.pageType;
    this.editPageForm.patchValue({
      pageName: this.selectedPageData.pageName
    });
    this.getParamData();
  }
  form() {
    this.editPageForm = new UntypedFormGroup({
      pageName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
  }
  stopEvent(event) {
    if (event.charCode === 32) {
      event.preventDefault();
    }
  }
  getParamData() {
    this.service.parameterPassingObject.subscribe(param => {
      this.paramData = param;
      this.getPageList();
    });
  }
  getPageList() {
    // this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     // console.log('success ==>>', success, this.pageType);
    //     success.body.forEach(element => {
    //       element.pid=element.id;
    //     });
    //     this.pageList = success.body.filter(item => {
    //       return item.pageOrForm === this.pageType.toUpperCase();
    //     });

    //     console.log('this.pageList ==>>', this.pageList)
    //     this.pageListCopy = success.body;
    //     this.service.currentProjectPageList = success.body;
    //     this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
    //   } else {
    //     this.pageList = [];
    //   }
    // }, error => {
    //   this.pageList = [];
    // });
  }
  onNoClick() {
    this.dialogRef.close("");
  }
  editPage() {
    this.createPageDisable = true;
    if (this.editPageForm.invalid) {
      this.createPageDisable = false;
      return;
    }
    if (this.editPageForm.value.pageName === this.selectedPageData.pageName) {
      this.dialogRef.close("");
      this.service.openSnackBar('Page updated successfully!', 'close');
      return;
    }
    const apireq = {
      name: this.editPageForm.value.pageName,
      projectId: this.paramData.id,
      pageOrForm: this.selectedPageData.pageOrForm
    };
    // this.service.putApi(this.endPoints.endPointObj.updatePageDetail + this.selectedPageData.pid, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     this.createPageDisable = false;

    //     // $('#edit-page').modal('hide');
    //     success.body.pid=success.body.id;
    //     this.dialogRef.close(success.body);
    //     if (this.selectedPageData.pageOrForm === 'PAGE') {
    //       this.service.openSnackBar('Page updated successfully!', 'close');
    //     } else {
    //       this.service.openSnackBar('Form updated successfully!', 'close');
    //     }
    //   } else {
    //     this.service.openSnackBar('Internal server error', 'close');
    //     this.service.addAnimation('edit-page-yes', 'animated shake');
    //   }
      
    // }, error => {
    //   this.createPageDisable = false;

    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //   this.service.addAnimation('edit-page-yes', 'animated shake');
    // });
  }



}
@Component({
  selector: 'deletePageModal',
  templateUrl: 'deletePageModal.html',
  styleUrls: ['./pages-tab.component.scss']

})
export class DeletePageModal {
  selectedPageData: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  pageOrForm: any = "page";
  constructor(
    public dialogRef: MatDialogRef<AddpageModal>,
    @Inject(MAT_DIALOG_DATA) public data: pageData,
    private service: ServiceService,
    // private endPoints: EndPoints,
    private activatedRoute: ActivatedRoute

  ) {
    this.selectedPageData = this.data.selectedPageData;
    this.pageOrForm = this.data.pageType;
  }
  onNoClick(): void {
    this.dialogRef.close("no");
  }
  deleteYes() {
    // this.service.deleteApi(this.endPoints.endPointObj.deletePage + this.selectedPageData.pid, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   this.service.openSnackBar('Internal server error', 'close');
    //   this.service.addAnimation('delete-page-yes', 'animated shake');
    // }, error => {
    //   if (error.status === 200) {
    //     if (this.pageOrForm === "page") {
    //       this.service.openSnackBar('Page deleted successfully!', 'close');
    //       this.dialogRef.close("yes");
    //     }
    //     else {
    //       this.service.openSnackBar('Form deleted successfully!', 'close');
    //       this.dialogRef.close("yes");
    //     }



    //   } else {
    //     this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //     this.service.addAnimation('delete-page-yes', 'animated shake');
    //   }
    // });
  }

}


@Component({
  selector: 'addpageModal',
  templateUrl: 'addpageModal.html',
  styleUrls: ['./pages-tab.component.scss']

})
export class AddpageModal {
  addPageForm: UntypedFormGroup;
  pageType: any = 'page';
  createPageDisable: any = false;
  selectedLayout: any = 'blank';
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  paramData: any;
  pageList: any = [];
  pageListCopy: any = [];
  pageLayouts: any = [];
  dialog: any;

  constructor(
    public dialogRef: MatDialogRef<AddpageModal>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private service: ServiceService,
    // private endPoints: EndPoints,
    private activatedRoute: ActivatedRoute

  ) {
    this.pageType = this.data.pageType;
    console.log("pagetypeeee here >> ", this.pageType);
    this.form();
    // this.pageLayouts = this.endPoints.pageLayouts;
    this.getParamData();
  }
  form() {
    this.addPageForm = new UntypedFormGroup({
      formName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)]),
      pageName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
  getPageList() {
    // this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
    //     // console.log('success ==>>', success, this.pageType);
    //     if(success && success.body){

    //       success.body.forEach(element => {
    //         element.pid=element.id;
    //       });
    //       this.pageList = success.body.filter(item => {
    //         return item.pageOrForm === this.pageType.toUpperCase();
    //       });
    //       // console.log('this.pageList ==>>', this.pageList)
    //       this.pageListCopy = success.body;
    //       this.service.currentProjectPageList = success.body;
    //       if(this.pageList[0]){
    //         this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
    //       }
    //       else{
    //         this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });
    //       }
    //     }
    //   } else {
    //     this.pageList = [];
    //   }
    // }, error => {
    //   this.pageList = [];
    // });
  }

  getParamData() {
    this.service.parameterPassingObject.subscribe(param => {
      this.paramData = param;
      this.getPageList();
    });
  }
  stopEvent(event) {
    if (event.charCode === 32) {
      event.preventDefault();
    }
  }
  changeLayout(data) {
    this.selectedLayout = data.layoutName;
  }
  changePageType(type) {
    this.pageType = type;
    this.pageList = this.pageListCopy.filter(item => {
      return item.pageOrForm === this.pageType.toUpperCase();
    });;
  }
  createPage() {
    this.createPageDisable = true;
    let apireq;
    if (this.pageType.toUpperCase() === 'PAGE') {
      if (this.addPageForm['controls'].pageName.invalid) {
        this.createPageDisable = false;
        return;
      }
      apireq = {
        name: this.addPageForm.value.pageName,
        projectId: this.paramData.id,
        pageLayout: this.selectedLayout,
        pageOrForm: this.pageType.toUpperCase()
      };
    } else {
      if (this.addPageForm['controls'].formName.invalid) {
        this.createPageDisable = false;
        return;
      }
      apireq = {
        name: this.addPageForm.value.formName,
        projectId: this.paramData.id,
        pageOrForm: this.pageType.toUpperCase()
      };
    }

    // this.service.postApi(this.endPoints.endPointObj.createPage, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {
    //   this.createPageDisable = false;
    //   if (success.status === 200) {
    //     // $('#addnew-page').modal('hide');
    //     success.body.pid=success.body.id;
    //     this.service.currentControlId = null;
    //     await this.endPoints.createLayout(success.body, this.paramData.id);
    //     // this.getPageList();
    //     this.service.pageDataForNotes.next({ pageData: success.body, pageType: 'newPage' });
    //     if (this.pageType.toUpperCase() === 'PAGE') {
    //       var pageComponent = (this.addPageForm.value.pageName.charAt(0).toUpperCase() + this.addPageForm.value.pageName.slice(1));
    //       console.log('new page component>>>', pageComponent);
    //       const homeTsContent = `import { Component, OnInit, Input, Output, EventEmitter, ViewChild } from '@angular/core';
    //       import { FormGroup , FormControl , FormGroupDirective, NgForm,  Validators } from '@angular/forms';
    //       import { MatTableDataSource } from '@angular/material/table';
    //       import { MatPaginator } from '@angular/material/paginator';
    //       import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
    //       import { MatSort } from '@angular/material/sort';
  
    //       @Component({
    //           selector: 'app-${this.addPageForm.value.pageName}',
    //           templateUrl: './${this.addPageForm.value.pageName}.component.html',
    //           styleUrls: ['./${this.addPageForm.value.pageName}.component.scss']
    //         })
    //         export class ${pageComponent}Component implements OnInit {
    //           //ATTENTION! All Variables declarations goes here. THIS PART IS EDITABLE. DONOT REMOVE THIS LINE.!!!
    //           //END OF EDITABLE VARIABLE PART
    //           //ATTENTION! All Variables declarations goes here. THIS PART IS NOT EDITABLE. DONOT REMOVE THIS LINE.!!!
    //           //END OF VARIABLE PART

    //           constructor() {}
    //           ngOnInit() {

    //             //ALL FUNCTION CALLS GOES HERE. DONT REMOVE THIS LINE.
    //             //END OF FUNCTION PART

                
    //           }
    //         }`;
    //         const apireq = {
    //           pageId: success.body.id,
    //           scriptString: homeTsContent
    //         };
    //         this.service.postApi(this.endPoints.endPointObj.saveScriptString, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //           if (success.status === 200) {
    //             console.log('page script saved=>',success);
    //             this.service.openSnackBar('Script saved successfully!', 'close');
    //           } else {
    //             this.service.openSnackBar(success.body.message, 'close')
    //           }
    //         }, error => {
    //           this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //         });
    //       this.service.openSnackBar('Page created successfully!', 'close');
    //       this.onNoClick();
    //     } else {
    //       this.service.openSnackBar('Form created successfully!', 'close');
    //       this.onNoClick();

    //     }
    //     this.service.selectedTab.next('tools');
    //   } else {
    //     this.service.openSnackBar(success.body.message, 'close');
    //     this.service.addAnimation('create-page', 'animated shake');
    //   }
    // }, error => {
    //   this.createPageDisable = false;
    //   this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    //   this.service.addAnimation('create-page', 'animated shake');
    // });
  }
}
