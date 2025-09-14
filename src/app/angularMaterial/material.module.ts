import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { MatMomentDateModule } from "@angular/material-moment-adapter";
import {MatAutocompleteModule} from '@angular/material/autocomplete';

import {MatNativeDateModule, MatOptionModule, MatRippleModule} from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatSliderModule } from '@angular/material/slider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import {MatChipsModule} from '@angular/material/chips';

import { MatDialogModule } from '@angular/material/dialog';
import { AttchVariableModalComponent } from '../shared/components/attch-variable-modal/attch-variable-modal.component';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MentionModule } from 'angular-cascadable-mentions';
import { SharedModule } from '../shared/shared.module';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTreeModule } from '@angular/material/tree';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardContentComponent } from './normal-component/mat-card-content/mat-card-content.component';
import { MatCardComponent } from './normal-component/mat-card/mat-card.component';
import { MatCardActionsComponent } from './normal-component/mat-card-actions/mat-card-actions.component';
import { MatCardFooterComponent } from './normal-component/mat-card-footer/mat-card-footer.component';
import { MatCardHeaderComponent } from './normal-component/mat-card-header/mat-card-header.component';
import { ImageComponent } from './mat-component/image/image.component';
import { ChipListComponent } from './mat-component/chip-list/chip-list.component';

import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { AccordionComponent } from './normal-component/accordion/accordion.component';
import { MatExpansionPanelComponent } from './normal-component/mat-expansion-panel/mat-expansion-panel.component';
import { MatStepperComponent } from './normal-component/mat-stepper/mat-stepper.component';
import { MatStepComponent } from './normal-component/mat-step/mat-step.component';
import { CdkStepper } from '@angular/cdk/stepper';
import { MatCardTitleGroupComponent } from './normal-component/mat-card-title-group/mat-card-title-group.component';
import { HeaderFormArrayComponent } from './normal-component/header-form-array/header-form-array.component';
import { SideNavComponent } from './normal-component/side-nav/side-nav.component';
// import { MatProgressBarHarness } from '@angular/material/progress-bar/testing';
import {MatSidenavModule} from '@angular/material/sidenav';
import { TabComponent } from './mat-component/tab/tab.component';
import { TabGroupComponent } from './mat-component/tab-group/tab-group.component';
import { MatMenuModule } from '@angular/material/menu';
import { EventsComponent } from './normal-component/events/events.component';
import { ComponentRendererComponent } from './pages/component-renderer/component-renderer.component';
import { GridRendererComponent } from './ag-grid/grid-renderer/grid-renderer.component';
import { AgGridModule } from 'ag-grid-angular';
import { FieldRendererComponent } from './ag-grid/field-renderer/field-renderer.component';
import { PropsArrComponent } from './general/props-arr/props-arr.component';
import { PropertiesRendererComponent } from '../shared/components/properties-renderer/properties-renderer.component';
import { FormFieldIconComponent } from './mat-component/mat-icon/form-field-icon/form-field-icon.component';
@NgModule({
  declarations: [
    AttchVariableModalComponent,
    PropertiesRendererComponent,
    MatCardContentComponent,
    MatCardComponent,
    MatCardActionsComponent,
    MatCardFooterComponent,
    MatCardHeaderComponent,
    ImageComponent,
    AccordionComponent,
    MatExpansionPanelComponent,
    MatStepperComponent,
    MatStepComponent,
    MatCardTitleGroupComponent,
    HeaderFormArrayComponent,
    SideNavComponent,
    TabComponent,
    TabGroupComponent,
    EventsComponent,
    ComponentRendererComponent,
    GridRendererComponent,
    FieldRendererComponent,
    PropsArrComponent,
    FormFieldIconComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatMomentDateModule,
    MatSelectModule,
    MatOptionModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSlideToggleModule,
    MatGridListModule,
    MatToolbarModule,
    MatTableModule,
    MatSortModule,
    MatRippleModule,
    MatPaginatorModule,
    MatExpansionModule,
    MatTabsModule,
    MatStepperModule,
    MatSliderModule,
    MatProgressBarModule,
    MatDialogModule,
    MatTooltipModule,
    MatTreeModule,
    MatButtonToggleModule,
    MentionModule,
    SharedModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatSidenavModule,
    AgGridModule
    ],
  exports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatMomentDateModule,
    MatSelectModule,
    MatOptionModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSlideToggleModule,
    MatGridListModule,
    MatToolbarModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatExpansionModule,
    MatTabsModule,
    MatStepperModule,
    MatSliderModule,
    MatProgressBarModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatSidenavModule,
    MatMenuModule,
    AgGridModule,

  ],
  providers:[MatStepper,CdkStepper]
})
export class MaterialModule { }
