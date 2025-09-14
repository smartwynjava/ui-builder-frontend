import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../../../provider/service.service';
import { EndPoints } from '../../../provider/endPoints';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { StringUtilService } from 'src/app/provider/utils/string-util.service';

@Component({
  selector: 'app-right-sidebar-notes-tab',
  templateUrl: './right-sidebar-notes-tab.component.html',
  styleUrls: ['./right-sidebar-notes-tab.component.scss']
})
export class RightSidebarNotesTabComponent implements OnInit {

  pageData: any;
  destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  addNoteForm: UntypedFormGroup = new UntypedFormGroup({
    note: new UntypedFormControl('', [Validators.required])
  });
  addNoteApiError: any = { show: false, msg: '' };
  disabled: any = false;
  notesList: any = [];

  constructor(
    private service: ServiceService,
    private endPoints: EndPoints,
    private stringUtilService: StringUtilService,
  ) { }

  ngOnInit() {
    this.service.currentPageDataForNotes.subscribe(success => {
      this.pageData = success.pageData;
      this.getNotesList();
    });
  }

  addNote() {
    this.disabled = true;
    if (!this.pageData || this.addNoteForm.invalid) {
      this.disabled = false;
      return;
    }
    const apireq = {
      notes : this.addNoteForm.value.note,
      pageId: this.pageData.pid
    };
    this.service.postApi(this.endPoints.endPointObj.addNote, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.disabled = false;
      if (success.status === 200) {
        this.addNoteForm.reset();
        this.getNotesList();
      } else {
        this.addNoteApiError = {show: true, msg: 'Internal server error'};
        this.hideAddNoteApiError();
      }
    }, error => {
      this.disabled = false;
      this.addNoteApiError = this.service.returnError(error);
      this.hideAddNoteApiError();
    });
  }

  hideAddNoteApiError() {
    this.service.addAnimation('add-note-btn', 'animated shake');
    setTimeout(() => {
      this.service.addAnimation('add-note-alert', 'animated flash');
    }, 500);
    setTimeout(() => {
      this.addNoteApiError = { show: false, msg: '' };
    }, 4000);
  }

  getNotesList() {
    this.service.getApi(this.endPoints.endPointObj.getNotesList + this.pageData.pid, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.notesList = success.body.map(n => {
          n.createdAt = this.stringUtilService.convertUtcDateStrToLocalDate(n.createdAt);
          return n;
        });
      } else {
        this.notesList = [];
      }
    }, error => {
      this.notesList = [];
    });
  }

}
