import { Component, OnInit, OnDestroy } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, Validators } from '@angular/forms';
import { ServiceService } from '../../provider/service.service';
import { EndPoints } from '../../provider/endPoints';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { HeaderMsgServiceService } from '../header-msg-service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit, OnDestroy {
  headerMsg = "SIGN IN to Download the Figma Angular Material UI Kit & Convert your Figma mockups to Angular code"
  loginForm: UntypedFormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  apiError: any = { show: false, msg: '' };
  disabled: any = false;

  constructor(
    private service: ServiceService,
    private endPoint: EndPoints,
    private router: Router,
    private SpinnerService: NgxSpinnerService,
    private headerMsgService: HeaderMsgServiceService
  ) {
    this.headerMsgService.setHeaderMessage(this.headerMsg);
  } 
  ngOnInit() {
    this.form();
  }

  form() {
    this.loginForm = new UntypedFormGroup({
      email    : new UntypedFormControl('', [Validators.required, Validators.maxLength(256), Validators.pattern(/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/)]),
      password : new UntypedFormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(16)])
    });
  }

  login() {
    this.disabled = true;
    if (this.loginForm.invalid) {
      this.disabled = false;
      this.service.addAnimation('login-btn', 'animated shake');
      return;
    }
    this.SpinnerService.show();
    this.service.postApi(this.endPoint.endPointObj.login, this.loginForm.value, 0).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.disabled = false;
      if (success.status === 200) {
        localStorage.setItem('id', success.body.clientId);
        this.SpinnerService.hide();
        this.router.navigate(['uibuilder']);
      } else {
        this.service.addAnimation('login-btn', 'animated shake');
        this.SpinnerService.hide();
        this.apiError = { show: true, msg: 'Something went wrong' };
        this.hideApiError();

      }
    }, error => {
      this.disabled = false;
      this.SpinnerService.hide();
      this.apiError = this.service.returnError(error);
      this.service.addAnimation('login-btn', 'animated shake');
      setTimeout(() => {
        this.service.addAnimation('signup-error', 'animated flash');
      }, 500);

      this.hideApiError();
    });
  }

  hideApiError() {
    setTimeout(() => {
      this.apiError = { show: false, msg: '' };
    }, 4000);
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

}
