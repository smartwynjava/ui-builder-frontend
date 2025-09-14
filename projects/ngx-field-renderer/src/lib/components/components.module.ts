import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { ComponentsRoutingModule } from "./components-routing.module";
import { CommonModule } from "@angular/common";
import { SharedModule } from '../shared/shared.module';
import { LeftSidebarComponent } from "./sidebar/left-sidebar/left-sidebar.component";
// Pipe


// material component

import { InputComponent } from "../angularMaterial/mat-component/input/input.component";
import { ButtonComponent } from "../angularMaterial/mat-component/button/button.component";
import { SelectComponent } from "../angularMaterial/mat-component/select/select.component";
import { CheckboxComponent } from "../angularMaterial/mat-component/checkbox/checkbox.component";
import { FormArrayComponent } from "../angularMaterial/normal-component/form-array/form-array.component";
import { TextAreaComponent } from '../angularMaterial/mat-component/text-area/text-area.component';
import { AutoCompleteComponent } from '../angularMaterial/mat-component/mat-auto-complete/mat-auto-complete.component';
import { AngularMaterialData } from '../provider/angularMaterialData';
import { ToggleComponent } from '../angularMaterial/mat-component/toggle/toggle.component';
import { DatePickerComponent } from '../angularMaterial/mat-component/date-picker/date-picker.component';
import { GridComponent } from '../angularMaterial/mat-component/grid/grid.component';
import { ToolbarComponent } from '../angularMaterial/mat-component/toolbar/toolbar.component';
import { SpanComponent } from '../angularMaterial/mat-component/span/span.component';
import { MatTableComponent } from '../angularMaterial/mat-component/mat-table/mat-table.component';
import { ListComponent } from '../angularMaterial/mat-component/list/list.component';
import { MatExpensionPanelComponent } from '../angularMaterial/mat-component/mat-expension-panel/mat-expension-panel.component';
import { MatTabComponent } from '../angularMaterial/mat-component/mat-tab/mat-tab.component';
import { MatStapperComponent } from '../angularMaterial/mat-component/mat-stapper/mat-stapper.component';
import { MatSliderComponent } from '../angularMaterial/mat-component/mat-slider/mat-slider.component';
import { MatProgressBarComponent } from '../angularMaterial/mat-component/mat-progress-bar/mat-progress-bar.component';
import { MatSpinnerComponent } from '../angularMaterial/mat-component/mat-spinner/mat-spinner.component';
import { MatIconsComponent } from '../angularMaterial/mat-component/mat-icon/mat-icon.component';

import { FormComponent } from '../angularMaterial/mat-component/form/form.component';
import { ImageUploaderComponent } from '../angularMaterial/mat-component/image-uploader/image-uploader.component';
import { RadioComponent } from '../angularMaterial/mat-component/radio/radio.component';
import { MatCardComponent } from '../angularMaterial/normal-component/mat-card/mat-card.component';
import { HelpDir, IconComponent } from '../directive/help.directive';
import { FlexLayoutComponent } from '../angularMaterial/normal-component/flex-layout/flex-layout.component';
import { LeftTabbedSideBarComponent } from './sidebar/left-tabbed-side-bar/left-tabbed-side-bar.component';
import { WidgetsTabComponent } from './sidebar/left-tabbed-side-bar/widgets-tab/widgets-tab.component';
import { AddpageModal, DeletePageModal, EditPageModal, PagesTabComponent } from './sidebar/left-tabbed-side-bar/pages-tab/pages-tab.component';
import { VariablesTabComponent } from './sidebar/left-tabbed-side-bar/variables-tab/variables-tab.component';
import { NgContainerComponent } from '../angularMaterial/mat-component/ng-container/ng-container.component';
import { MatDividerComponent } from '../angularMaterial/mat-component/mat-divider/mat-divider.component';
import { MatCardContentComponent } from "../angularMaterial/normal-component/mat-card-content/mat-card-content.component";
import { MatCardActionsComponent } from "../angularMaterial/normal-component/mat-card-actions/mat-card-actions.component";
import { MatCardFooterComponent } from "../angularMaterial/normal-component/mat-card-footer/mat-card-footer.component";
import { MatCardHeaderComponent } from "../angularMaterial/normal-component/mat-card-header/mat-card-header.component";
import { MatCardTitleGroupComponent } from "../angularMaterial/normal-component/mat-card-title-group/mat-card-title-group.component";
import { ChipListComponent } from "../angularMaterial/mat-component/chip-list/chip-list.component";
import { ImageComponent } from "../angularMaterial/mat-component/image/image.component";
import { HeadingComponent } from '../angularMaterial/normal-component/heading/heading.component';
import { AccordionComponent } from "../angularMaterial/normal-component/accordion/accordion.component";
import { MatExpansionPanelComponent } from "../angularMaterial/normal-component/mat-expansion-panel/mat-expansion-panel.component";
import { MatStepperComponent } from "../angularMaterial/normal-component/mat-stepper/mat-stepper.component";
import { MatStepComponent } from "../angularMaterial/normal-component/mat-step/mat-step.component";
import { HeaderFormArrayComponent } from "../angularMaterial/normal-component/header-form-array/header-form-array.component";
import { SideNavComponent } from "../angularMaterial/normal-component/side-nav/side-nav.component";
import { TabComponent } from "../angularMaterial/mat-component/tab/tab.component";
import { TabGroupComponent } from "../angularMaterial/mat-component/tab-group/tab-group.component";
import { EventsComponent } from "../angularMaterial/normal-component/events/events.component";
import { ComponentRendererComponent } from "../angularMaterial/pages/component-renderer/component-renderer.component";
import { GridRendererComponent } from "../angularMaterial/ag-grid/grid-renderer/grid-renderer.component";
import { IconComponent1, IconDirective } from "../directive/icon.directive";
import { FieldRendererComponent } from "../angularMaterial/ag-grid/field-renderer/field-renderer.component";
import { CreateVariableComponent } from "./sidebar/left-tabbed-side-bar/variables-tab/create-variable/create-variable.component";
import { FormFieldIconComponent } from "../angularMaterial/mat-component/mat-icon/form-field-icon/form-field-icon.component";
import { MaterialModule } from "../shared/material.module";
import { BadgeComponent } from "src/app/angularMaterial/mat-component/badge/badge.component";
@NgModule({
  declarations: [
    LeftSidebarComponent,
    InputComponent,
    ButtonComponent,
    IconComponent,
    IconComponent1,
    SelectComponent,
    CheckboxComponent,
    FormArrayComponent,
    HeaderFormArrayComponent,
    TextAreaComponent,
    AutoCompleteComponent,
    ToggleComponent,
    DatePickerComponent,
    GridComponent,
    BadgeComponent,
    ToolbarComponent,
    SpanComponent,
    MatTableComponent,
    ListComponent,
    MatExpensionPanelComponent,
    MatTabComponent,
    MatStapperComponent,
    MatSpinnerComponent,
    MatIconsComponent,
    MatSliderComponent,
    MatProgressBarComponent,
    FormComponent,
    ImageUploaderComponent,
    RadioComponent,
    MatCardComponent,
    HelpDir,
    IconComponent,
    FlexLayoutComponent,
    LeftTabbedSideBarComponent,
    WidgetsTabComponent,
    PagesTabComponent,
    VariablesTabComponent,
    AddpageModal,
    DeletePageModal,
    EditPageModal,
    CreateVariableComponent,
    NgContainerComponent,
    MatDividerComponent,
    MatCardContentComponent,
    MatCardActionsComponent,
    MatCardFooterComponent,
    MatCardHeaderComponent,
    MatCardTitleGroupComponent,
    ImageComponent,
    ChipListComponent,
    HeadingComponent,
    AccordionComponent,
    MatExpansionPanelComponent,
    MatStepperComponent,
    MatStepComponent,
    SideNavComponent,
    TabComponent,
    TabGroupComponent,
    EventsComponent,    
    ComponentRendererComponent,
    GridRendererComponent,
    FieldRendererComponent,
    IconDirective,
    FormFieldIconComponent
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    SharedModule
    ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [AngularMaterialData],
  exports:[SharedModule,FieldRendererComponent]
})
export class ComponentsModule {}
