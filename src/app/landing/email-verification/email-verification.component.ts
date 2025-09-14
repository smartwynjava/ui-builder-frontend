import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { EndPoints } from "src/app/provider/endPoints";
import { ServiceService } from "src/app/provider/service.service";
import { EmailVerificationService } from "./email-verification.service";
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from "ngx-spinner";
import { ReplaySubject } from "rxjs";
import { takeUntil } from "rxjs/operators";
@Component({
  selector: 'app-email-verification',
  templateUrl: './email-verification.component.html',
  styleUrls: ['./email-verification.component.scss']
})
export class EmailVerificationComponent implements OnInit {
  verificationForm: FormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  userEmail: string;
  apiError: { show: boolean; msg: any; };
  constructor(
    private formBuilder: FormBuilder,
    private service: ServiceService,
    private endPoint: EndPoints,
    private emailVerification: EmailVerificationService,
    private route: ActivatedRoute,
    private SpinnerService: NgxSpinnerService,
    private router: Router,
  ) {
    this.route.queryParams.subscribe(params => {
      const email = params['email'];
      this.userEmail = email;
    });
   }

  ngOnInit(): void {
    this.verificationForm = this.formBuilder.group({
      code: ['', Validators.required] 
    });
  }
  
  verify() {
    const verificationCode = this.verificationForm.get('code').value;
      this.emailVerification.verifyCode(verificationCode, this.userEmail).subscribe(res => {
        if (res?.verified=== true) {
          this.SpinnerService.show();
          localStorage.setItem('id', res.clientId);
          this.createDefaultEmptyProject();
        } 
      }, error => {
        if (error.status === 500) {
          this.verificationForm.get('code').setErrors({ invalidToken: true });
          }
          this.apiError = this.service.returnError(error);
          this.service.addAnimation('btn-submit', 'animated shake');
          setTimeout(() => {
            this.service.addAnimation('btn-submit', 'animated flash');
          }, 500);
        });
  }
  createDefaultEmptyProject(){
    const apireq = {
      clientID: Number(localStorage.getItem('id')),
      name: "Sample Project",
      description: "This is a sample project",
    };
    this.service.postApi(this.endPoint.endPointObj.createProject, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.SpinnerService.hide();
      this.router.navigate(['uibuilder']);
    }, error => {
      this.SpinnerService.hide();
      this.router.navigate(['uibuilder']);
    });
  }
  }

