import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { ComponentsRoutingModule } from "./components-routing.module";
import { CommonModule } from "@angular/common";
import { SharedModule } from 'src/app/shared/shared.module';
import { OutputData } from '../../assets/outputFileData';
import { EndPoints } from '../provider/endPoints';
import { ManageControls } from '../provider/manageControlsApi';

import { HomeComponent } from "./home/home.component";
import { HeaderComponent } from "./header/header.component";
import { DesignComponent } from "./design/design.component";
import { LeftSidebarComponent } from "./sidebar/left-sidebar/left-sidebar.component";
import { RightSidebarComponent } from "./sidebar/right-sidebar/right-sidebar.component";
import { RightSidebarNotesTabComponent } from "./sidebar/right-sidebar-notes-tab/right-sidebar-notes-tab.component";
import { RightSidebarPropertyTabComponent } from "./sidebar/right-sidebar-property-tab/right-sidebar-property-tab.component";

// Pipe

import { DateAgoPipe } from './../pipe/date-ago.pipe';

// material component
import { MatListComponent } from "../angularMaterial/mat-component/mat-list/mat-list.component";
import { InputComponent } from "../angularMaterial/mat-component/input/input.component";
import { MenuComponent } from "../angularMaterial/mat-component/menu/menu.component";
import { MenuItemComponent } from "../angularMaterial/mat-component/menu/menuItem/menu-item.component";
import { ButtonToggleComponent } from "../angularMaterial/mat-component/button-toggle/button-toggle.component";
import { TooltipComponent } from "../angularMaterial/mat-component/tooltip/tooltip.component";
import { ButtonComponent } from "../angularMaterial/mat-component/button/button.component";
import { TreeComponent } from "../angularMaterial/mat-component/tree/tree.component";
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
import { PreviewComponent } from './preview/preview.component';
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

import { RightSidebarStyleTabComponent } from './sidebar/right-sidebar-style-tab/right-sidebar-style-tab.component';
import { RightSidebarEventTabComponent } from './sidebar/right-sidebar-event-tab/right-sidebar-event-tab.component';
import { FormComponent } from '../angularMaterial/mat-component/form/form.component';
import { ImageUploaderComponent } from '../angularMaterial/mat-component/image-uploader/image-uploader.component';
import { RadioComponent } from '../angularMaterial/mat-component/radio/radio.component';
import { MatCardComponent } from '../angularMaterial/normal-component/mat-card/mat-card.component';
import { HelpDir, IconComponent } from '../directive/help.directive';
import { FlexLayoutComponent } from '../angularMaterial/normal-component/flex-layout/flex-layout.component';
import { LeftTabbedSideBarComponent } from './sidebar/left-tabbed-side-bar/left-tabbed-side-bar.component';
import { WidgetsTabComponent } from './sidebar/left-tabbed-side-bar/widgets-tab/widgets-tab.component';
import { AddpageModal, EditPageModal, PagesTabComponent } from './sidebar/left-tabbed-side-bar/pages-tab/pages-tab.component';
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
import { PreviewDialogBoxComponent } from './preview-dialog-box/preview-dialog-box.component';
import { HeaderFormArrayComponent } from "../angularMaterial/normal-component/header-form-array/header-form-array.component";
import { SideNavComponent } from "../angularMaterial/normal-component/side-nav/side-nav.component";
import { TabComponent } from "../angularMaterial/mat-component/tab/tab.component";
import { TabGroupComponent } from "../angularMaterial/mat-component/tab-group/tab-group.component";
import { EventsComponent } from "../angularMaterial/normal-component/events/events.component";
import { ComponentRendererComponent } from "../angularMaterial/pages/component-renderer/component-renderer.component";
import { LeftSidebarThemeComponent } from './sidebar/left-sidebar-theme/left-sidebar-theme.component';
import { ThemesTabComponent } from './sidebar/left-tabbed-side-bar/themes-tab/themes-tab.component';
import { GridRendererComponent } from "../angularMaterial/ag-grid/grid-renderer/grid-renderer.component";
import { IconComponent1, IconDirective } from "../directive/icon.directive";
import { PropsArrComponent } from "../angularMaterial/general/props-arr/props-arr.component";
import { FieldRendererComponent } from "../angularMaterial/ag-grid/field-renderer/field-renderer.component";
import { AddThemeComponent } from "./sidebar/left-tabbed-side-bar/themes-tab/add-theme/add-theme.component";
import { FontPickerComponent } from './sidebar/left-tabbed-side-bar/themes-tab/font-picker/font-picker.component';
import { ThemeTypographyComponent } from './sidebar/left-tabbed-side-bar/themes-tab/theme-typography/theme-typography.component';
import { CreateVariableComponent } from "./sidebar/left-tabbed-side-bar/variables-tab/create-variable/create-variable.component";
import { FormFieldIconComponent } from "../angularMaterial/mat-component/mat-icon/form-field-icon/form-field-icon.component";
import { CreateViewportComponent } from './sidebar/right-sidebar/create-viewport/create-viewport.component';
import { LayoutSectionComponent } from './sidebar/right-sidebar-style-tab/layout-section/layout-section.component';
import { FlexStylesComponent } from './sidebar/right-sidebar-style-tab/layout-section/flex-styles/flex-styles.component';
import { SpacingSectionComponent } from './sidebar/right-sidebar-style-tab/spacing-section/spacing-section.component';
import { MarginStylesComponent } from './sidebar/right-sidebar-style-tab/spacing-section/margin-styles/margin-styles.component';
import { PaddingStylesComponent } from './sidebar/right-sidebar-style-tab/spacing-section/padding-styles/padding-styles.component';
import { MenuPanelComponent } from './sidebar/right-sidebar-style-tab/spacing-section/menu-panel/menu-panel.component';
import { ButtonWidget } from "../provider/data/mat-button/button";
import { SizeSectionComponent } from './sidebar/right-sidebar-style-tab/size-section/size-section.component';
import { WidthStylesComponent } from './sidebar/right-sidebar-style-tab/size-section/width-styles/width-styles.component';
import { HeightStylesComponent } from './sidebar/right-sidebar-style-tab/size-section/height-styles/height-styles.component';
import { ObjectStylesComponent } from './sidebar/right-sidebar-style-tab/size-section/object-styles/object-styles.component';
import { PositionPropertyMenuComponent } from './sidebar/right-sidebar-style-tab/size-section/object-styles/position-property-menu/position-property-menu.component';
import { PositionSectionComponent } from './sidebar/right-sidebar-style-tab/position-section/position-section.component';
import { PositionStylesComponent } from './sidebar/right-sidebar-style-tab/position-section/position-styles/position-styles.component';
import { PositionSelectionComponent } from './sidebar/right-sidebar-style-tab/position-section/position-selection/position-selection.component';
import { BorderSectionComponent } from './sidebar/right-sidebar-style-tab/border-section/border-section.component';
import { RadiusStylesComponent } from './sidebar/right-sidebar-style-tab/border-section/radius-styles/radius-styles.component';
import { BorderStylesComponent } from './sidebar/right-sidebar-style-tab/border-section/border-styles/border-styles.component';
import { BorderSelectionIconsComponent } from './sidebar/right-sidebar-style-tab/border-section/border-styles/border-selection-icons/border-selection-icons.component';
import { BorderInputComponent } from './sidebar/right-sidebar-style-tab/border-section/border-styles/border-input/border-input.component';
import { EffectsSectionComponent } from './sidebar/right-sidebar-style-tab/effects-section/effects-section.component';
import { StyleControlComponent } from "./sidebar/right-sidebar-style-tab/effects-section/style-control/style-control.component";
import { OpacityControlComponent } from "./sidebar/right-sidebar-style-tab/effects-section/opacity-control/opacity-control.component";
import { BlendingStyleComponent } from "./sidebar/right-sidebar-style-tab/effects-section/blending-style/blending-style.component";
import { BoxShadowsComponent } from './sidebar/right-sidebar-style-tab/effects-section/box-shadows/box-shadows.component';
import { TypographySectionComponent } from "./sidebar/right-sidebar-style-tab/typography-section/typography-section.component";
import { BackgroundSectionComponent } from './sidebar/right-sidebar-style-tab/background-section/background-section.component';
import { ImageStylesComponent } from './sidebar/right-sidebar-style-tab/background-section/image-styles/image-styles.component';
import { LinearGradientStylesComponent } from './sidebar/right-sidebar-style-tab/background-section/linear-gradient-styles/linear-gradient-styles.component';
import { RadicalGradientStylesComponent } from './sidebar/right-sidebar-style-tab/background-section/radical-gradient-styles/radical-gradient-styles.component';
import { TransformsComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/transforms.component';
import { TransformsMenuComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/transforms-menu/transforms-menu.component';
import { SettingsMenuComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/settings-menu/settings-menu.component';
import { ChildPerspectiveComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/settings-menu/child-perspective/child-perspective.component';
import { AxisSelectorComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/transforms-menu/axis-selector/axis-selector.component';
import { TextColumnStylesComponent } from "./sidebar/right-sidebar-style-tab/typography-section/text-column-styles/text-column-styles.component";
import { TextShadowStylesComponent } from "./sidebar/right-sidebar-style-tab/typography-section/text-shadow-styles/text-shadow-styles.component";
import { TransitionControlComponent } from './sidebar/right-sidebar-style-tab/effects-section/transition-control/transition-control.component';
import { FilterControlComponent } from './sidebar/right-sidebar-style-tab/effects-section/filter-control/filter-control.component';
import { BackdropFilterControlComponent } from './sidebar/right-sidebar-style-tab/effects-section/backdrop-filter-control/backdrop-filter-control.component';
import { CursorControlComponent } from './sidebar/right-sidebar-style-tab/effects-section/cursor-control/cursor-control.component';
import { ScaleAxisSelectorComponent } from './sidebar/right-sidebar-style-tab/effects-section/transforms/transforms-menu/axis-selector/scale-axis-selector/scale-axis-selector.component';
import { GeneralSectionComponent } from './sidebar/right-sidebar-style-tab/general-section/general-section.component';
import { ColorSelectionAndListComponent } from './sidebar/right-sidebar-style-tab/background-section/color-selection-and-list/color-selection-and-list.component';
import { AssetsTabComponent } from './sidebar/left-tabbed-side-bar/assets-tab/assets-tab.component';
import { AddAssetsComponent } from './sidebar/left-tabbed-side-bar/assets-tab/add-assets/add-assets.component';
import { DeleteAssetsComponent } from './sidebar/left-tabbed-side-bar/assets-tab/delete-assets/delete-assets.component';
import { ImgSourceComponent } from "../angularMaterial/right-sidebar-components/img-source/img-source.component";
import { AttachAssetComponent } from "../angularMaterial/right-sidebar-components/attach-asset/attach-asset.component";
import { ProgressBarComponent } from "../angularMaterial/mat-component/progress-bar/progress-bar.component";
import { FlexChildSectionComponent } from './sidebar/right-sidebar-style-tab/flex-child-section/flex-child-section.component';
import { ToolbarRowComponent } from "../angularMaterial/mat-component/toolbar-row/toolbar-row.component";
import { SliderComponent } from "../angularMaterial/mat-component/slider/slider.component";
import { BadgeComponent } from "../angularMaterial/mat-component/badge/badge.component";
import { AngularServicesTabComponent } from './sidebar/left-tabbed-side-bar/services-tab/angular-services-tab.component';
import { CreateServiceComponent } from './sidebar/left-tabbed-side-bar/services-tab/create-service/create-service.component';
import { DataSetComponent } from './sidebar/left-tabbed-side-bar/services-tab/data-set/data-set.component';
import { FunctionsComponent } from './sidebar/left-tabbed-side-bar/services-tab/functions/functions.component';
import { TableComponent } from "../angularMaterial/extTable/table/table.component";
import { ColumnDefinitionPanelComponent } from "../angularMaterial/extTable/column-definition-panel/column-definition-panel/column-definition-panel.component";
import { PropertiesRendererComponent } from "../shared/components/properties-renderer/properties-renderer.component";
import { ExtendedPropertiesRendererComponent } from "../angularMaterial/extTable/column-definition-panel/extended-properties-renderer/extended-properties-renderer.component";
import { TableCustomComponentsRenderer } from "../angularMaterial/extTable/table/custom-components/table-custom-components-renderer/table-custom-components-renderer.component";
import { GeneralComponentsRenderer } from "../angularMaterial/extTable/table/custom-components/general-components-renderer/general-components-renderer.component";
import { DialogCanvasComponent } from "../angularMaterial/dialog/dialog-canvas/dialog-canvas.component";
import { BottomSheetCanvasComponent } from "../angularMaterial/bottom-sheet/bottom-sheet-canvas/bottom-sheet-canvas.component";
import { CodeExportComponent } from './code-export/code-export.component';
import { DependencyDetailsComponent } from './code-export/dependency-details/dependency-details.component';
import { SnackbarCanvasComponent } from "../angularMaterial/snackbar/snackbar-canvas/snackbar-canvas.component";
import { DivComponent } from "../angularMaterial/containers/div/div.component";
import { ReplaceAssetDialogComponent } from "./sidebar/left-tabbed-side-bar/assets-tab/replace-asset-dialog/replace-asset-dialog.component";
import { BreakpointSelectionComponent } from './breakpoint-selection/breakpoint-selection.component';
import { ServiceListComponent } from './code-export/service-list/service-list.component';
import { ThemeListComponent } from './code-export/theme-list/theme-list.component';
import { GlobalStyleComponent } from './code-export/global-style/global-style.component';
import { CreateProjectComponent } from "./home/create-project/create-project.component";
import { EmailVerificationComponent } from "../landing/email-verification/email-verification.component";
import { FileUploaderComponent } from "../angularMaterial/mat-component/file-uploader/file-uploader.component";

@NgModule({
  declarations: [
    HomeComponent,
    HeaderComponent,
    DesignComponent,
    LeftSidebarComponent,
    MatListComponent,
    RightSidebarComponent,
    RightSidebarNotesTabComponent,
    RightSidebarPropertyTabComponent,
    InputComponent,
    MenuComponent,
    MenuItemComponent,
    ButtonToggleComponent,
    BadgeComponent,
    TooltipComponent,
    ButtonComponent,
    TreeComponent,
    IconComponent,
    IconComponent1,
    SelectComponent,
    CheckboxComponent,
    DateAgoPipe,
    FormArrayComponent,
    HeaderFormArrayComponent,
    TextAreaComponent,
    AutoCompleteComponent,
    ToggleComponent,
    DatePickerComponent,
    GridComponent,
    ToolbarComponent,
    ToolbarRowComponent,
    PreviewComponent,
    SpanComponent,
    MatTableComponent,
    ListComponent,
    MatExpensionPanelComponent,
    MatTabComponent,
    MatStapperComponent,
    MatSpinnerComponent,
    EmailVerificationComponent,
    MatIconsComponent,
    MatSliderComponent,
    MatProgressBarComponent,
    RightSidebarStyleTabComponent,
    RightSidebarEventTabComponent,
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
    PreviewDialogBoxComponent,
    SideNavComponent,
    TabComponent,
    TabGroupComponent,
    EventsComponent,
    ComponentRendererComponent,
    LeftSidebarThemeComponent,
    ThemesTabComponent,
    AddThemeComponent,
    FontPickerComponent,
    ThemeTypographyComponent,
    GridRendererComponent,
    FieldRendererComponent,
    IconDirective,
    PropsArrComponent,
    FormFieldIconComponent,
    CreateViewportComponent,
    LayoutSectionComponent,
    FlexStylesComponent,
    SpacingSectionComponent,
    MarginStylesComponent,
    PaddingStylesComponent,
    MenuPanelComponent,
    SizeSectionComponent,
    WidthStylesComponent,
    HeightStylesComponent,
    ObjectStylesComponent,
    PositionPropertyMenuComponent,
    PositionSectionComponent,
    PositionStylesComponent,
    PositionSelectionComponent,
    BorderSectionComponent,
    RadiusStylesComponent,
    BorderStylesComponent,
    BorderSelectionIconsComponent,
    BorderInputComponent,
    EffectsSectionComponent,
    StyleControlComponent,
    OpacityControlComponent,
    BlendingStyleComponent,
    BoxShadowsComponent,
    TransformsComponent,
    TransformsMenuComponent,
    SettingsMenuComponent,
    ChildPerspectiveComponent,
    AxisSelectorComponent,
    TypographySectionComponent,
    TextColumnStylesComponent,
    TextShadowStylesComponent,
    BackgroundSectionComponent,
    ImageStylesComponent,
    LinearGradientStylesComponent,
    RadicalGradientStylesComponent,
    TransitionControlComponent,
    FilterControlComponent,
    BackdropFilterControlComponent,
    CursorControlComponent,
    ScaleAxisSelectorComponent,
    GeneralSectionComponent,
    ColorSelectionAndListComponent,
    AssetsTabComponent,
    AddAssetsComponent,
    DeleteAssetsComponent,
    ImgSourceComponent,
    AttachAssetComponent,
    ProgressBarComponent,
    FlexChildSectionComponent,
    SliderComponent,
    AngularServicesTabComponent,
    CreateServiceComponent,
    DataSetComponent,
    FunctionsComponent,
    TableComponent,
    ColumnDefinitionPanelComponent,
    TableCustomComponentsRenderer,
    GeneralComponentsRenderer,
    DialogCanvasComponent,
    BottomSheetCanvasComponent,
    CodeExportComponent,
    DependencyDetailsComponent,
    SnackbarCanvasComponent,
    DivComponent,
    ReplaceAssetDialogComponent,
    BreakpointSelectionComponent,
    ServiceListComponent,
    ThemeListComponent,
    GlobalStyleComponent,
    CreateProjectComponent,
    FileUploaderComponent
  ],
  imports: [
    CommonModule,
    ComponentsRoutingModule,
    SharedModule,
  ],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [OutputData, EndPoints, ManageControls, AngularMaterialData,ButtonWidget],
  exports: []
})
export class ComponentsModule { }
