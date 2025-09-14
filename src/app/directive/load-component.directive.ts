import { ComponentFactoryResolver, Directive, EventEmitter, Input, OnInit, Output, ViewContainerRef } from "@angular/core";
import { Form, UntypedFormGroup } from "@angular/forms";
import { FieldConfig, Viewport } from "../angularMaterial/field.interface";
import { InputComponent } from "../angularMaterial/mat-component/input/input.component";
import { MenuComponent } from "../angularMaterial/mat-component/menu/menu.component";
import { TooltipComponent } from "../angularMaterial/mat-component/tooltip/tooltip.component";
import { ButtonComponent } from "../angularMaterial/mat-component/button/button.component";
import { TreeComponent } from "../angularMaterial/mat-component/tree/tree.component";
import { SelectComponent } from "../angularMaterial/mat-component/select/select.component";
import { CheckboxComponent } from "../angularMaterial/mat-component/checkbox/checkbox.component";
import { FormArrayComponent } from "../angularMaterial/normal-component/form-array/form-array.component";
import { TextAreaComponent } from '../angularMaterial/mat-component/text-area/text-area.component';
import { AutoCompleteComponent } from '../angularMaterial/mat-component/mat-auto-complete/mat-auto-complete.component';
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
import { MatSpinnerComponent } from '../angularMaterial/mat-component/mat-spinner/mat-spinner.component';
import { MatIconsComponent } from '../angularMaterial/mat-component/mat-icon/mat-icon.component';
import { MatListComponent } from "../angularMaterial/mat-component/mat-list/mat-list.component";
import { ButtonToggleComponent } from "../angularMaterial/mat-component/button-toggle/button-toggle.component";
import { MatProgressBarComponent } from '../angularMaterial/mat-component/mat-progress-bar/mat-progress-bar.component';
import { FormComponent } from '../angularMaterial/mat-component/form/form.component';
import { ImageUploaderComponent } from '../angularMaterial/mat-component/image-uploader/image-uploader.component';
import { RadioComponent } from '../angularMaterial/mat-component/radio/radio.component';
import { MatCardComponent } from '../angularMaterial/normal-component/mat-card/mat-card.component';
import { NgContainerComponent } from '../angularMaterial/mat-component/ng-container/ng-container.component';
import { FlexLayoutComponent } from '../angularMaterial/normal-component/flex-layout/flex-layout.component';
import { MatDividerComponent } from '../angularMaterial/mat-component/mat-divider/mat-divider.component';
import { MatCardContent } from "@angular/material/card";
import { MatCardContentComponent } from "../angularMaterial/normal-component/mat-card-content/mat-card-content.component";
import { MatCardActionsComponent } from "../angularMaterial/normal-component/mat-card-actions/mat-card-actions.component";
import { MatCardFooterComponent } from "../angularMaterial/normal-component/mat-card-footer/mat-card-footer.component";
import { MatCardHeaderComponent } from "../angularMaterial/normal-component/mat-card-header/mat-card-header.component";
import { ImageComponent } from "../angularMaterial/mat-component/image/image.component";
import { ChipListComponent } from "../angularMaterial/mat-component/chip-list/chip-list.component";
import { BadgeComponent } from "../angularMaterial/mat-component/badge/badge.component";
import { HeadingComponent } from '../angularMaterial/normal-component/heading/heading.component';
import { AccordionComponent } from "../angularMaterial/normal-component/accordion/accordion.component";
import { MatExpansionPanel } from "@angular/material/expansion";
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
import { PropsArrComponent } from "../angularMaterial/general/props-arr/props-arr.component";
import { StyleService } from "../provider/data/styles.service";
import { LayoutSectionComponent } from "../components/sidebar/right-sidebar-style-tab/layout-section/layout-section.component";
import { BorderSectionComponent } from "../components/sidebar/right-sidebar-style-tab/border-section/border-section.component";
import { SpacingSectionComponent } from "../components/sidebar/right-sidebar-style-tab/spacing-section/spacing-section.component";
import { SizeSectionComponent } from "../components/sidebar/right-sidebar-style-tab/size-section/size-section.component";
import { PositionSectionComponent } from "../components/sidebar/right-sidebar-style-tab/position-section/position-section.component";
import { TypographySectionComponent } from "../components/sidebar/right-sidebar-style-tab/typography-section/typography-section.component";
import { EffectsSectionComponent } from "../components/sidebar/right-sidebar-style-tab/effects-section/effects-section.component";
import { BackgroundSectionComponent } from "../components/sidebar/right-sidebar-style-tab/background-section/background-section.component";
import { GeneralSectionComponent } from "../components/sidebar/right-sidebar-style-tab/general-section/general-section.component";
import { ImgSourceComponent } from "../angularMaterial/right-sidebar-components/img-source/img-source.component";
import { ProgressBarComponent } from "../angularMaterial/mat-component/progress-bar/progress-bar.component";
import { FlexChildSectionComponent } from "../components/sidebar/right-sidebar-style-tab/flex-child-section/flex-child-section.component";
import { SliderComponent } from "../angularMaterial/mat-component/slider/slider.component";
import { TableComponent } from "../angularMaterial/extTable/table/table.component";
import { ColumnDefinitionPanelComponent } from "../angularMaterial/extTable/column-definition-panel/column-definition-panel/column-definition-panel.component";
import { ExpressionEvalService } from "../provider/expression-evaluator/expression-eval-service.service";
import { DialogCanvasComponent } from "../angularMaterial/dialog/dialog-canvas/dialog-canvas.component";
import { BottomSheetCanvasComponent } from "../angularMaterial/bottom-sheet/bottom-sheet-canvas/bottom-sheet-canvas.component";
import { SnackbarCanvasComponent } from "../angularMaterial/snackbar/snackbar-canvas/snackbar-canvas.component";
import { DivComponent } from "../angularMaterial/containers/div/div.component";
import { FileUploaderComponent } from "../angularMaterial/mat-component/file-uploader/file-uploader.component";


const componentMapper = {
  input: InputComponent,
  bottomSheet: BottomSheetCanvasComponent,
  menu:MenuComponent,
  buttonToggle: ButtonToggleComponent,
  tooltip:TooltipComponent,
  button: ButtonComponent,
  dialog: DialogCanvasComponent,
  snackbar: SnackbarCanvasComponent,
  tree: TreeComponent,
  select: SelectComponent,
  checkbox: CheckboxComponent,
  formArray: FormArrayComponent,
  headerFormArray: HeaderFormArrayComponent,
  textArea : TextAreaComponent,
  autoComplete : AutoCompleteComponent,
  toggle: ToggleComponent,
  datePicker: DatePickerComponent,
  grid: GridComponent,
  toolbar: ToolbarComponent,
  matTable: MatTableComponent,
  matList: MatListComponent,
  list: ListComponent,
  accordion: AccordionComponent,
  tabGroup: TabGroupComponent,
  stepper: MatStepperComponent,
  slider: SliderComponent,
  spinner: MatSpinnerComponent,
  icon: MatIconsComponent,
  progressBar: ProgressBarComponent,
  form: FormComponent,
  image: ImageUploaderComponent,
  radioButton: RadioComponent,
  card: MatCardComponent,
  ngContainer: NgContainerComponent,
  flexLayout: FlexLayoutComponent,
  div: DivComponent,
  divider: MatDividerComponent,
  content:MatCardContentComponent,
  actions:MatCardActionsComponent,
  footer:MatCardFooterComponent,
  header:MatCardHeaderComponent,
  img:ImageComponent,
  h1: HeadingComponent,
  h2: HeadingComponent,
  h3: HeadingComponent,
  h4: HeadingComponent,
  h5: HeadingComponent,
  h6: HeadingComponent,
  span: HeadingComponent,
  p: HeadingComponent,
  chiplist:ChipListComponent,
  matExpansionPanel:MatExpansionPanelComponent,
  sideNav:SideNavComponent,
  events : EventsComponent,
  page: ComponentRendererComponent,
  agGrid: GridRendererComponent,
  propsArr: PropsArrComponent,
  layoutStyles: LayoutSectionComponent, 
  borderStyles: BorderSectionComponent,
  spacingStyles:SpacingSectionComponent,
  sizeStyles: SizeSectionComponent,
  positionStyles: PositionSectionComponent,
  typographyStyles: TypographySectionComponent,
  effectsStyles: EffectsSectionComponent,
  backgroundStyles: BackgroundSectionComponent,
  generalStyles: GeneralSectionComponent,
  imgSource: ImgSourceComponent,
  flexChildStyles: FlexChildSectionComponent,
  table:TableComponent,
  columnDef: ColumnDefinitionPanelComponent,
  badge: BadgeComponent,
  fileUploader: FileUploaderComponent
};

@Directive({
  selector: "[appLoadComponent]"
})
export class LoadComponentDirective implements OnInit {
  field$: FieldConfig;
  index$: number;

  propsToAdd$: boolean;
  @Input() set propsToAdd(val: boolean) {
    this.propsToAdd$ = val;
    if(this.componentRef && this.componentRef.instance.setpropsToAdd) {
      this.componentRef.instance.setpropsToAdd(this.propsToAdd);
    }
  }
  get propsToAdd() {
    return this.propsToAdd$;
  }
  
 
  @Input() set index(val: number) {
    this.index$ = val;
    if(this.componentRef && this.componentRef.instance.setIndex) {
      this.componentRef.instance.setIndex(this.index);
    }
  }
  get index() {
    return this.index$;
  }

  @Input() set field(val: FieldConfig) {
    if (val && val.from !== "rightSideBar") {
      let copiedField = JSON.parse(JSON.stringify(val))
        Object.keys(copiedField).forEach(key => {
          copiedField[key] = this.expEvalService.evaluateExp(copiedField.scopeVariables, copiedField, key);
        })
      this.field$ = copiedField;
    }
    else this.field$ = val;
    if (this.componentRef && this.componentRef.instance.setField) {
      this.componentRef.instance.setField(this.field);
    }
  }
  get field() {
    return this.field$;
  }
  group$: UntypedFormGroup;
  @Input() set group(val: UntypedFormGroup) {
    this.group$ = val;
    if(this.componentRef && this.componentRef.instance.setGroup) {
      this.componentRef.instance.setGroup(this.group);
    }
  }
  get group() {
    return this.group$;
  }

  selectedViewport$: Viewport;
  @Input() set selectedViewport(val: Viewport) {
    this.selectedViewport$ = val;
    if(this.componentRef && this.componentRef.instance.setSelectedViewport) {
      this.componentRef.instance.setSelectedViewport(this.selectedViewport);
    }
  }
  get selectedViewport() {
    return this.selectedViewport$;
  }

  
  functions$: UntypedFormGroup;
  @Input() set functions(val: any) {
    this.functions$ = val;
    if(this.componentRef && this.componentRef.instance.setFunctions) {
      this.componentRef.instance.setFunctions(val);
    }
  }
  get functions() {
    return this.functions$;
  }
  
  @Input() from: any;
  @Input() sizeViewport:any;
  componentRef: any;
  // @Input() index: number;
  @Output() generateOutputTable=new EventEmitter<any>();
  @Output() updateDraggedArray = new EventEmitter<any>();
  @Output() generateOutputAgGrid=new EventEmitter<any>();
  @Output() generateOutputExtended=new EventEmitter<any>();
  @Output() generateExternalOutput=new EventEmitter<any>();
  @Output() generateOutputObject=new EventEmitter<any>();
  @Output() refreshCols=new EventEmitter<any>();
  @Output() closeProperty=new EventEmitter<any>();
  @Output() openProps=new EventEmitter<any>();
  @Output() returnOutput=new EventEmitter<any>();
  @Output() extendProperties=new EventEmitter<any>();
  @Output() getNestedOutput=new EventEmitter<any>();
  @Output() removeField=new EventEmitter<any>();
  @Output() changeNestedAdvancedProp=new EventEmitter<any>();
  @Output() attachVariable=new EventEmitter<any>();
  @Output() getVariableBinding=new EventEmitter<any>();
  @Output() clearVariableBinding=new EventEmitter<any>();
  @Output() advancedPropChanged=new EventEmitter<any>();
  @Output() styleOutput = new EventEmitter<any>();

  constructor(
    private resolver: ComponentFactoryResolver,
    private container: ViewContainerRef,
    private styleService: StyleService,
    private expEvalService: ExpressionEvalService

  ) {}

  ngOnInit() {
  if(componentMapper[this.field?.type] !== undefined) {
    const factory = this.resolver.resolveComponentFactory(
      componentMapper[this.field.type]
    );
    this.componentRef = this.container.createComponent(factory);
    this.componentRef.instance.field = this.field;
    this.componentRef.instance.group = this.group;
    this.componentRef.instance.selectedViewport = this.selectedViewport;
    this.componentRef.instance.functions = this.functions;
    this.componentRef.instance.from = this.from;
    this.componentRef.instance.sizeViewport = this.sizeViewport;
    this.componentRef.instance.generateOutputTable = this.generateOutputTable;
    this.componentRef.instance.generateOutputAgGrid = this.generateOutputAgGrid;
    this.componentRef.instance.generateOutputExtended = this.generateOutputExtended;
    this.componentRef.instance.generateExternalOutput = this.generateExternalOutput;
    this.componentRef.instance.generateOutputObject = this.generateOutputObject;
    this.componentRef.instance.extendProperties = this.extendProperties;
    this.componentRef.instance.refreshCols = this.refreshCols;
    this.componentRef.instance.closeProperty = this.closeProperty;
    this.componentRef.instance.returnOutput = this.returnOutput;
    this.componentRef.instance.getNestedOutput = this.getNestedOutput;
    this.componentRef.instance.attachVariable = this.attachVariable;
    this.componentRef.instance.getVariableBinding = this.getVariableBinding;
    this.componentRef.instance.clearVariableBinding = this.clearVariableBinding;
    this.componentRef.instance.updateDraggedArray = this.updateDraggedArray;
    this.componentRef.instance.removeField = this.removeField;
    this.componentRef.instance.changeNestedAdvancedProp = this.changeNestedAdvancedProp;
    this.componentRef.instance.advancedPropChanged = this.advancedPropChanged;
    this.componentRef.instance.openProps = this.openProps;
    this.componentRef.instance.index = this.index;
    this.componentRef.instance.propsToAdd = this.propsToAdd;
    this.componentRef.instance.styleOutput = this.styleOutput;
    if(this.field.from!=='rightSideBar'){
      this.styleService.appendMargin(this.field);
    }
    if(this.componentRef.instance.setField) {
      this.componentRef.instance.setField(this.field);
    }
    if(this.componentRef.instance.setIndex) {
      this.componentRef.instance.setIndex(this.index);
    }
    
      if(this.componentRef.instance.setpropsToAdd) {
        this.componentRef.instance.setpropsToAdd(this.propsToAdd);
      }
    
      // if(this.componentRef.instance.changeEvent){
      //   this.componentRef.instance.setField(this.field);
      // }
      if(this.componentRef.instance.setGroup) {
        this.componentRef.instance.setGroup(this.group);
      }
      if(this.componentRef.instance.setSelectedViewport) {
        this.componentRef.instance.setSelectedViewport(this.selectedViewport);
      }
    }
  }
}
