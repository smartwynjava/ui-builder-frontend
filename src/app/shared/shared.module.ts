import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MentionModule } from "angular-cascadable-mentions";
import { MaterialModule } from "src/app/shared/material.module";
import { ExpressionInputComponent } from "src/app/shared/components/expression-input/expression-input.component";
import { AttchVariableModalComponent } from "src/app/shared/components/attch-variable-modal/attch-variable-modal.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatListModule } from '@angular/material/list';
import { ResizableModule } from 'angular-resizable-element';
import { MonacoEditorModule } from '@materia-ui/ngx-monaco-editor';
import { NgxDnDModule } from '@swimlane/ngx-dnd';
import { NgCustomStyle } from './directives/ng-custom-styles';
import { PreviewComponent } from "../components/preview/preview.component";
import { AgGridModule } from "ag-grid-angular";
import { PropertiesRendererComponent } from "./components/properties-renderer/properties-renderer.component";
import { LoadComponentDirective } from "../directive/load-component.directive";
import { SearchComponent } from "../components/search/search.component";
import { FlexChildPropsRendererComponent } from "../components/flexChild/flex-child-props-renderer/flex-child-props-renderer.component";
import { ToggleButtonSelectionComponent } from './components/toggle-button-selection/toggle-button-selection.component';
import { InputAndUnitSelectComponent } from "./components/input-and-unit-select/input-and-unit-select.component";
import { OptionSelectionComponent } from './components/option-selection/option-selection.component';
import { ColorPickerComponent } from './components/color-picker/color-picker/color-picker.component';
import { ColorPickerModule } from "ngx-color-picker";
import { ColorPickerDialogComponent } from './components/color-picker/color-picker-dialog/color-picker-dialog.component';
import { AngleSelectorComponent } from './components/angle-selector/angle-selector.component';
import { SliderInputComponent } from './components/slider-input/slider-input.component';
import { DragListStyleComponent } from './components/drag-list-style/drag-list-style.component';
import { AngleInputComponent } from './components/angle-input/angle-input.component';
import { CoordinateSelectorComponent } from './components/coordinate-selector/coordinate-selector.component';
import { DataOperationsComponent } from './components/data-operations/data-operations.component';
import { SliderInputUnitComponent } from './components/slider-input-unit/slider-input-unit.component';
import { InputUnitComponent } from './components/input-unit/input-unit.component';
import { CoordinateInputComponent } from './components/coordinate-input/coordinate-input.component';
import { ExtendedPropertiesRendererComponent } from "../angularMaterial/extTable/column-definition-panel/extended-properties-renderer/extended-properties-renderer.component";
import { AttachComponentComponent } from "../angularMaterial/attach-component/attach-component.component";
import { AttachComponentSelectionListComponent } from "../angularMaterial/attach-component/attach-component-selection-list/attach-component-selection-list.component";
import { EventBinderDirective } from "../directive/event-binder.directive";
import { DialogCustomComponentRendererComponent } from "../angularMaterial/attach-component/dialog/dialog-custom-component-renderer/dialog-custom-component-renderer.component";
import { BottomSheetCustomComponentRendererComponent } from "../angularMaterial/attach-component/bottom-sheet/bottom-sheet-custom-component-renderer/bottom-sheet-custom-component-renderer.component";
import { SnackbarCustomComponentRendererComponent } from "../angularMaterial/attach-component/snackbar/snackbar-custom-component-renderer/snackbar-custom-component-renderer.component";
import { ConfirmationDialogComponent } from "./components/confirmation-dialog/confirmation-dialog.component";

export const SHARED_IMPORTS = [
  MaterialModule,
  FormsModule,
  ReactiveFormsModule,
  MentionModule,
  FlexLayoutModule,
  ResizableModule,
  MatListModule,
  NgxDnDModule,
  MonacoEditorModule,
  AgGridModule
];

@NgModule({
  imports: [ColorPickerModule, CommonModule, ...SHARED_IMPORTS],
  declarations: [
    LoadComponentDirective,
    EventBinderDirective,
    SearchComponent,
    FlexChildPropsRendererComponent,
    ExpressionInputComponent,
    AttchVariableModalComponent,
    PropertiesRendererComponent,
    NgCustomStyle,
    ToggleButtonSelectionComponent,
    InputAndUnitSelectComponent,
    OptionSelectionComponent,
    ColorPickerComponent,
    ColorPickerDialogComponent,
    AngleSelectorComponent,
    SliderInputComponent,
    DragListStyleComponent,
    AngleInputComponent,
    CoordinateSelectorComponent,
    DataOperationsComponent,
    SliderInputUnitComponent,
    InputUnitComponent,
    CoordinateInputComponent,
    ExtendedPropertiesRendererComponent,
    AttachComponentComponent,
    DialogCustomComponentRendererComponent,
    BottomSheetCustomComponentRendererComponent,
    SnackbarCustomComponentRendererComponent,
    AttachComponentSelectionListComponent,
    ConfirmationDialogComponent
  ],
  // entryComponents: [AttchVariableModalComponent],
  exports: [
    ...SHARED_IMPORTS,
    LoadComponentDirective,
    EventBinderDirective,
    SearchComponent,
    FlexChildPropsRendererComponent,
    ExpressionInputComponent,
    AttchVariableModalComponent,
    PropertiesRendererComponent,
    NgCustomStyle,
    ToggleButtonSelectionComponent,
    InputAndUnitSelectComponent,
    ColorPickerComponent,
    ColorPickerModule,
    OptionSelectionComponent,
    SliderInputComponent,
    DragListStyleComponent,
    AngleSelectorComponent,
    AngleInputComponent,
    CoordinateSelectorComponent,
    DataOperationsComponent,
    SliderInputUnitComponent,
    InputUnitComponent,
    CoordinateInputComponent,
    ColorPickerDialogComponent,
    ExtendedPropertiesRendererComponent,
    AttachComponentComponent,
    DialogCustomComponentRendererComponent,
    BottomSheetCustomComponentRendererComponent,
    SnackbarCustomComponentRendererComponent,
    AttachComponentSelectionListComponent
  ],
})
export class SharedModule { }
