import { Component, OnInit, OnDestroy } from '@angular/core';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { takeUntil} from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { FieldConfig } from '../../../angularMaterial/field.interface';

declare var $: any;

@Component({
  selector: 'app-left-sidebar',
  templateUrl: './left-sidebar.component.html',
  styleUrls: ['./left-sidebar.component.scss']
})
export class LeftSidebarComponent implements OnInit, OnDestroy {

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

  constructor(
    private service: ServiceService,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit() {
    this.loadjs();
    this.form();
    this.getParamData();
    // this.pageLayouts = this.endPoints.pageLayouts;
   this.changePageType('page');
  }

  form() {
    this.addPageForm = new UntypedFormGroup({
      formName : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)]),
      pageName : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
    this.editPageForm = new UntypedFormGroup({
      pageName : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)])
    });
  }

  getParamData() {
    this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      this.getPageList();
    });
  }

  loadjs() {
    $(() => {
      $('[data-toggle="tooltip"]').tooltip();
    });
  }

  openPageModal() {
    this.addPageForm.reset();
    $('#addnew-page').appendTo('body').modal({ backdrop: 'static', keyboard: false });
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
        name      : this.addPageForm.value.pageName,
        projectId : this.paramData.id,
        pageLayout: this.selectedLayout,
        pageOrForm: this.pageType.toUpperCase()
      };
    } else {
      if (this.addPageForm['controls'].formName.invalid) {
        this.createPageDisable = false;
        return;
      }
      apireq = {
        name      : this.addPageForm.value.formName,
        projectId : this.paramData.id,
        pageOrForm: this.pageType.toUpperCase()
      };
    }

    // this.service.postApi(this.endPoints.endPointObj.createPage, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {
    //   this.createPageDisable = false;
    //   if (success.status === 200) {
    //     $('#addnew-page').appendTo('body').modal('hide');
    //     this.service.currentControlId = null;
    //     // await this.endPoints.createLayout(success.body, this.paramData.id);
    //     this.getPageList();
    //     this.service.pageDataForNotes.next({pageData: success.body, pageType: 'newPage'});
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
    //     this.pageList = success.body.filter(item => {
    //       return item.pageOrForm === this.pageType.toUpperCase();
    //     });
    //     // console.log('this.pageList ==>>', this.pageList)
    //     this.pageListCopy = success.body;
    //     this.service.currentProjectPageList = success.body;
    //     this.service.pageDataForNotes.next({pageData: this.pageList[0], pageType: 'oldPage'});
    //   } else {
    //     this.pageList = [];
    //   }
    // }, error => {
    //   this.pageList = [];
    // });
  }

  searchPage(event) {
    const filteredList = this.pageListCopy.filter(item => {
      return (item.pageName.toLowerCase().includes(event.target.value.toLowerCase()) && (item.pageOrForm === this.pageType.toUpperCase()));
    });
    this.pageList = filteredList;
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

  deleteYes() {
    // this.service.deleteApi(this.endPoints.endPointObj.deletePage + this.selectedPageData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   this.service.openSnackBar('Internal server error', 'close');
    //   this.service.addAnimation('delete-page-yes', 'animated shake');
    // }, error => {
    //   if (error.status === 200) {
    //     this.service.pageDataForNotes.next({pageData: null, pageType: 'oldPage'});
    //     this.draggedArray=[];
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
    this.service.currentControlId = null;
    this.service.pageDataForNotes.next({pageData: page, pageType: 'oldPage'});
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
      name      : this.editPageForm.value.pageName,
      projectId : this.paramData.id,
      pageOrForm: this.selectedPageData.pageOrForm
    };
    // this.service.putApi(this.endPoints.endPointObj.updatePageDetail + this.selectedPageData.id, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
    //   if (success.status === 200) {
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

}
