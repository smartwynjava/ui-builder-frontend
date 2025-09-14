import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LandingRoutingModule } from './landing-routing.module';
import { SignupComponent } from './signup/signup.component';
import { ReactiveFormsModule } from '@angular/forms';
import { EndPoints } from '../provider/endPoints';
import { HeaderComponent } from './header/header.component';
import { LoginComponent } from './login/login.component';
import { ManageControls } from '../provider/manageControlsApi';
import { NgxSpinner, NgxSpinnerModule } from 'ngx-spinner';
import { EmailVerificationComponent } from './email-verification/email-verification.component';
import { MaterialModule } from '../shared/material.module';

@NgModule({
  declarations: [
    SignupComponent,
    HeaderComponent,
    LoginComponent,
    
  ],
  imports: [
    CommonModule,
    LandingRoutingModule,
    ReactiveFormsModule,
    MaterialModule,
    NgxSpinnerModule
  ],
  // exports: [
  //   HeaderComponent,
  //   SignupComponent
  // ],
  providers: [
    EndPoints, ManageControls
  ]
})
export class LandingModule { }
