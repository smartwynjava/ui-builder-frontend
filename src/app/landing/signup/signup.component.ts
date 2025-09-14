import { Component, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { EndPoints } from '../../provider/endPoints';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog } from '@angular/material/dialog';
import { HeaderMsgServiceService } from '../header-msg-service.service';

declare var $: any;

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit, OnDestroy {
  headerMsg = "Design-to-code Solution for Angular Material Web Applications"
  signupForm: UntypedFormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  apiError: any = { show: false, msg: '' };
  disabled: any = false;

  constructor(
    private SpinnerService: NgxSpinnerService,
    private service: ServiceService,
    private endPoint: EndPoints,
    private router: Router,
    public dialog: MatDialog,
    private headerMsgService: HeaderMsgServiceService
  ) {
    this.headerMsgService.setHeaderMessage(this.headerMsg);
  }

  ngOnInit() {
    this.form();
  }

  form() {
    this.signupForm = new UntypedFormGroup({
      firstName    : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z][a-zA-Z ]*$/)]),
      lastName    : new UntypedFormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[a-zA-Z][a-zA-Z ]*$/)]),
      email   : new UntypedFormControl('', [Validators.required, Validators.maxLength(256), Validators.pattern(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)]),
      password: new UntypedFormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(16)])
    });
  }

  signup() {
    this.disabled = true;
    if (this.signupForm.invalid) {
      this.disabled = false;
      this.service.addAnimation('btn-submit', 'animated shake');
      return;
    }
    const apireq = {
      country  : '',
      email    : this.signupForm.value.email,
      firstName     : this.signupForm.value.firstName,
      lastName     : this.signupForm.value.lastName,
      password : this.signupForm.value.password
    };
    this.service.postApi(this.endPoint.endPointObj.signup, apireq, 0).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.disabled = false;
      if (success.status === 200) {
        this.router.navigate(['verify'], { queryParams: { email: apireq.email } });
      } else {
        this.service.addAnimation('btn-submit', 'animated shake');
        this.SpinnerService.hide();
        this.apiError = { show: true, msg: 'Something went wrong' };
        this.hideError();
      }
    }, error => {
      if (error.status === 500) {
        this.apiError.show = true;
        this.apiError.msg = `An account with email ${apireq.email} already exists`;
      }
      this.disabled = false;
      this.SpinnerService.hide();
      this.service.addAnimation('btn-submit', 'animated shake');
      setTimeout(() => {
        this.service.addAnimation('signup-error', 'animated flash');
      }, 500);
      this.hideError();
    });
  }

  hideError() {
    setTimeout(() => {
      this.apiError = { show: false, msg: '' };
    }, 5000);
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

}
