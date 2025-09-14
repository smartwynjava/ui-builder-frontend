import { Component, OnInit, OnDestroy, ViewEncapsulation, Input, Inject, Output, EventEmitter } from '@angular/core';
import { ServiceService } from 'src/app/provider/service.service';
import { EndPoints } from '../../../../provider/endPoints';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogWidget } from 'src/app/provider/data/dialog/mat-dialog';
import { ControlService } from 'src/app/provider/control.service';
import { MatBottomSheetWidget } from 'src/app/provider/data/bottom-sheet/mat-bottom-sheet';
import { SnackbarWidget } from 'src/app/provider/data/snackbar/snackbar';
import { ConfirmationDialogComponent, ConfirmationType } from 'src/app/shared/components/confirmation-dialog/confirmation-dialog.component';
import { idGeneratorService } from 'src/app/provider/utils/id-generator.service';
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
    private endPoints: EndPoints,
    private activatedRoute: ActivatedRoute,
    public dialog: MatDialog,
  ) { }

  ngOnInit() {
    // this.loadjs();

    this.form();
    this.getParamData();
    this.pageLayouts = this.endPoints.pageLayouts;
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
    this.openDialog();
  }


  getPageList() {
    this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        // console.log('success ==>>', success, this.pageType);
        if(success && success.body){
          success.body.forEach(element => {
            element.pid=element.id;
          });
          this.pageList = success.body;
          // console.log('this.pageList ==>>', this.pageList)
          this.pageList.forEach(element => {
            element.pid=element.id;
          });
          this.pageListCopy = success.body;
          this.service.currentProjectPageList = success.body;
          
          if(this.pageList[0]){

            this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
            this.currPage=this.pageList[0];
          }
          else{
            this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });

          }
          this.sendPagesToLeftTab();
        }
      } else {
        this.pageList = [];
      }
      this.service.currentProjectPageListObserver.next(this.pageList);
    }, error => {
      this.pageList = [];
      this.service.currentProjectPageListObserver.next(this.pageList);
    });
  }

  searchPage(searchValue) {
    const filteredList = this.pageListCopy.filter(item => {
      return (item.pageName.toLowerCase().includes(searchValue.toLowerCase()) && (item.viewType === this.pageType));
    });
    this.pageList = filteredList;
  }
  clearValueSearch() {
    const filteredList = this.pageListCopy.filter(item => {
      return ((item.viewType === this.pageType));
    });
    this.pageList = filteredList;
    this.searchValue = "";
  }
  openDeleteModal(page, index) {
    this.selectedPageData = page;
    this.index = index;
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete View",
        message: "Are you sure you want to delete this View?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe(result => {
      if (result) {
        this.deleteYes()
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
      panelClass: 'fc-modal-dialog',
      disableClose: true,
      data: {
        selectedPageData: this.selectedPageData
      }
    });
    dialogref.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      this.getPageList();
      // if (result !== null || result !== undefined) {
      //   this.pageList[this.index] = result;
      //   // this.service.pageDataForNotes.next({ pageData: result.body, pageType: 'oldPage' });

      // }

    });

  }

  deleteYes() {
    this.service.deleteApi(this.endPoints.endPointObj.deletePage + this.selectedPageData.pid, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.service.openSnackBar('Internal server error', 'close');
      this.service.addAnimation('delete-page-yes', 'animated shake');
    }, error => {
      if (error.status === 200) {
        this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });
        this.draggedArray = [];
        this.service.draggedArray.next(this.draggedArray);
        $('#delete-page').appendTo('body').modal('hide');
        this.service.openSnackBar('Page deleted successfully!', 'close');
        this.getPageList();
      } else {
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
        this.service.addAnimation('delete-page-yes', 'animated shake');
      }
    });
  }
  getselectedPageData(page) {
    this.currPage=page
    this.service.currentControlId = null;
    this.service.pageDataForNotes.next({ pageData: page, pageType: 'oldPage' });
    this.sendPagesToLeftTab();
    this.service.selectedField = null;
    this.service.selectedFieldSubject.next(null);
    this.service.selectedTab.next('tools');
    this.service.undoArray = [];
    this.service.redoArray = [];
  }


  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
  openDialog(): void {
    const dialogRef = this.dialog.open(AddpageModal, {
      panelClass: 'fc-modal-dialog',
      data: {},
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
  // pageType: any;
  constructor(
    public dialogRef: MatDialogRef<AddpageModal>,
    @Inject(MAT_DIALOG_DATA) public data: pageData,
    private service: ServiceService,
    private endPoints: EndPoints,
    private activatedRoute: ActivatedRoute

  ) {
    this.form();
    this.selectedPageData = this.data.selectedPageData;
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
      // this.getPageList();
    });
  }
  getPageList() {
    this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        // console.log('success ==>>', success, this.pageType);
        success.body.forEach(element => {
          element.pid=element.id;
        });
        this.pageList = success.body;

        console.log('this.pageList ==>>', this.pageList)
        this.pageListCopy = success.body;
        this.service.currentProjectPageList = success.body;
        this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
      } else {
        this.pageList = [];
      }
    }, error => {
      this.pageList = [];
    });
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
      viewType: this.selectedPageData.viewType
    };
    
    this.service.putApi(this.endPoints.endPointObj.updatePageDetail + this.selectedPageData.pid, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.createPageDisable = false;

        // $('#edit-page').modal('hide');
        success.body.pid = this.selectedPageData.pid;
        if (this.selectedPageData.viewType === 'page') {
          this.service.pageDataForNotes.next({ pageData: success.body, pageType: 'oldPage' });
          this.service.openSnackBar('Page updated successfully!', 'close');
          this.dialogRef.close(success.body);
        } else {
          this.service.openSnackBar('Form updated successfully!', 'close');
          this.dialogRef.close(success.body);
        }
      } else {
        this.service.openSnackBar('Internal server error', 'close');
        this.service.addAnimation('edit-page-yes', 'animated shake');
      }
      
    }, error => {
      this.createPageDisable = false;

      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      this.service.addAnimation('edit-page-yes', 'animated shake');
    });
  }



}

@Component({
  selector: 'addpageModal',
  templateUrl: 'addpageModal.html',
  styleUrls: ['./pages-tab.component.scss']

})
export class AddpageModal {
  addPageForm: UntypedFormGroup;
  createPageDisable: any = false;
  selectedLayout: any = 'blank';
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  paramData: any;
  pageType = "page";
  pageList: any = [];
  pageListCopy: any = [];
  pageLayouts: any = [];
  dialog: any;
  pageAddedPid: number;
  constructor(
    public dialogRef: MatDialogRef<AddpageModal>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private service: ServiceService,
    private endPoints: EndPoints,
    private dialogWidget: MatDialogWidget,
    private bottomsheetWidget: MatBottomSheetWidget,
    private snackbarWidget: SnackbarWidget,
    private controlService: ControlService,
    private idGenerator: idGeneratorService,
  ) {
    this.form();
    this.pageLayouts = this.endPoints.pageLayouts;
    this.getParamData();
  }
  form() {
    this.addPageForm = new UntypedFormGroup({
      formName: new UntypedFormControl('', [Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)]),
      pageName: new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^\S+(?: \S+)*$/)]),
      viewType: new UntypedFormControl('page'),
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
  getPageList() {
    this.service.getApi(this.endPoints.endPointObj.getPageList + this.paramData.id, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        // console.log('success ==>>', success, this.pageType);
        if(success && success.body){
          success.body.forEach(element => {
            element.pid=element.id;
          });
          this.pageList = success.body;
          this.pageListCopy = success.body;
          this.service.currentProjectPageList = success.body;
          if(this.pageList[0]){
            this.service.pageDataForNotes.next({ pageData: this.pageList[0], pageType: 'oldPage' });
          }
          else{
            this.service.pageDataForNotes.next({ pageData: null, pageType: 'oldPage' });
          }
        }
      } else {
        this.pageList = [];
      }
    }, error => {
      this.pageList = [];
    });
  }

  getParamData() {
    this.service.parameterPassingObject.subscribe(param => {
      this.paramData = param;
      // this.getPageList();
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

  createPage() {
    this.createPageDisable = true;
    let apireq;
    if (this.addPageForm['controls'].pageName.invalid) {
      return;
    }
    apireq = {
      name: this.addPageForm.value.pageName,
      projectId: this.paramData.id,
      pageLayout: this.selectedLayout,
      viewType: this.addPageForm.value.viewType
    };

    this.service.postApi(this.endPoints.endPointObj.createPage, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {
      this.createPageDisable = false;
      if (success.status === 200) {
        // $('#addnew-page').modal('hide');
        success.body.pid=success.body.id;
        this.pageAddedPid = success.body.pid;
        this.service.currentControlId = null;
        if (['dialog', 'bottomSheet', 'snackbar'].includes(this.addPageForm?.value.viewType)) {
          await this.createControlForOtherComponentType(this.pageAddedPid, this.addPageForm?.value.viewType)
        }
        await this.endPoints.createLayout(success.body, this.paramData.id);
        // this.getPageList();
        this.service.pageDataForNotes.next({ pageData: success.body, pageType: 'newPage' });
        var pageComponent = (this.addPageForm.value.pageName.charAt(0).toUpperCase() + this.addPageForm.value.pageName.slice(1));
        console.log('new page component>>>', pageComponent);
        let injections: string = this.getComponentsInjections(this.addPageForm?.value?.viewType, pageComponent);
        const homeTsContent = `
        import {MatTreeFlatDataSource, MatTreeFlattener, MatTreeNestedDataSource, FlatTreeControl ,NestedTreeControl } from '@angular/material/tree'
        import { Component, OnInit, Input, Output, EventEmitter, ViewChild,OnDestroy, TemplateRef, Inject } from '@angular/core';
        import { FormGroup , FormControl , FormGroupDirective, NgForm,  Validators } from '@angular/forms';
        import { MatTableDataSource } from '@angular/material/table';
        import { MatPaginator } from '@angular/material/paginator';
        import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
        import { MatSort } from '@angular/material/sort';
        ${this.addPageForm?.value.viewType === 'dialog'? `import {MatDialogRef, MAT_DIALOG_DATA} from '@angular/material/dialog';\n` : ''}
        ${this.addPageForm?.value.viewType === 'bottomSheet'? `import {MatBottomSheetRef, MAT_BOTTOM_SHEET_DATA} from '@angular/material/bottom-sheet';\n` : ''}
        ${this.addPageForm?.value.viewType === 'snackbar'? `import {MAT_SNACK_BAR_DATA} from '@angular/material/snack-bar';\n` : ''}
        @Component({
            selector: 'app-${this.getComponentSelectorName(this.addPageForm.value.pageName)}',
            templateUrl: './${this.addPageForm.value.pageName}.html',
            styleUrls: ['./${this.addPageForm.value.pageName}.scss']
          })
          export class ${pageComponent}Component implements OnInit, OnDestroy {
            //ATTENTION! All Variables declarations goes here. THIS PART IS NOT EDITABLE. DONOT REMOVE THIS LINE.!!!
            //END OF NOT EDITABLE VARIABLE PART
            //ATTENTION! All FORM-CONTROL Variables declarations goes here. THIS PART IS NOT EDITABLE. DONOT REMOVE THIS LINE.!!!
            //END OF FORM-CONTROL Variables PART

            constructor(${injections ? injections : ''}) {}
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
              console.log('page script saved=>',success);
              this.service.openSnackBar('Script saved successfully!', 'close');
            } else {
              this.service.openSnackBar(success.body.message, 'close')
            }
          }, error => {
            this.service.openSnackBar(this.service.returnError(error).msg, 'close');
          });
        this.service.openSnackBar('Page created successfully!', 'close');
        this.onNoClick();
        this.service.selectedTab.next('tools');
      } else {
        this.service.openSnackBar(success.body.message, 'close');
        this.service.addAnimation('create-page', 'animated shake');
      }
    }, error => {
      this.createPageDisable = false;
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      this.service.addAnimation('create-page', 'animated shake');
    });
  }

  getComponentsInjections(viewType: string, pageComponent: string): string {
    let map = {
      "dialog": this.dialogWidget.getScript(`${pageComponent}Component`),
      "bottomSheet": this.bottomsheetWidget.getScript(`${pageComponent}Component`),
      "snackbar": this.snackbarWidget.getScript()
    }
    return map[viewType];
  }

  async createControl(pageAddedPid: number, controlData: FieldConfig[]): Promise<void> {
    const apireq = {
      controlDescription: JSON.stringify(controlData).replace(/'/gi, "'"),
      pageId: pageAddedPid,
      projectId: Number(this.paramData.id)
    };
    await this.controlService.createControl(apireq).subscribe(async (success: any) => {
      if (success) {
        const data = success.controlDescription;
        await this.service.draggedArray.next(JSON.parse(data));
      }
    });
  }

  async createControlForOtherComponentType(pageAddedPid: number, type: string): Promise<void> {
    let controlData;
    let map = {
      dialog: [this.dialogWidget.getWidgetObj(this.idGenerator.generateNumericId())],
      bottomSheet: [this.bottomsheetWidget.getWidgetObj(this.idGenerator.generateNumericId())],
      snackbar: [this.snackbarWidget.getWidgetObj(this.idGenerator.generateNumericId())]
    }
    controlData = map[type];
    await this.createControl(pageAddedPid, controlData);
  }
  getComponentSelectorName(name: string) {
    if (name) {
      return name.split(/(?=[A-Z])/).join("-").toLowerCase();
    }
    return '';
  }

}
