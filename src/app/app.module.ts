import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { WidgetService } from './provider/materialDataObj';
import { AngularMaterialData } from './provider/angularMaterialData';
import { CssContentObj } from './provider/cssContentObj';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDnDModule } from '@swimlane/ngx-dnd';
import { EndPoints } from './provider/endPoints';
import { ManageControls } from './provider/manageControlsApi';
import { ServiceService } from './provider/service.service';
import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { MatBadgeIconDirective } from './directive/mat-badge-icon.directive';
import { ColorPickerModule } from 'ngx-color-picker';
import { AgGridModule } from 'ag-grid-angular';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ButtonWidget } from './provider/data/mat-button/button';
import { AssetsDndDirective } from './directive/assets-dnd.directive';
import { TreeWidget } from './provider/data/mat-tree/tree';
import { MaterialModule } from './shared/material.module';;
@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    MatBadgeIconDirective,
    AssetsDndDirective,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    FormsModule,
    NgxDnDModule.forRoot(),
    ColorPickerModule,
    AgGridModule,
    DragDropModule,
    MaterialModule

  ],
  exports:[
  ],
  providers: [EndPoints,ManageControls,WidgetService, AngularMaterialData, CssContentObj,ButtonWidget,TreeWidget,
    {
      provide: STEPPER_GLOBAL_OPTIONS,
      useValue: { displayDefaultIndicatorType: false }
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }
