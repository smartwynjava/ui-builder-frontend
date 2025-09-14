
import { ComponentFactoryResolver, Directive, EventEmitter, Input, OnInit, Output, ViewContainerRef } from "@angular/core";
import { Form, UntypedFormGroup } from "@angular/forms";
import { FieldConfig } from "../angularMaterial/field.interface";
import { InputComponent } from "../angularMaterial/mat-component/input/input.component";
import { ButtonComponent } from "../angularMaterial/mat-component/button/button.component";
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


const componentMapper = {
  input: InputComponent,
  button: ButtonComponent,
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
  list: ListComponent,
  accordion: AccordionComponent,
  // tab: TabComponent,
  tabGroup: TabGroupComponent,
  stepper: MatStepperComponent,
  slider: MatSliderComponent,
  spinner: MatSpinnerComponent,
  icon: MatIconsComponent,
  progressBar: MatProgressBarComponent,
  form: FormComponent,
  image: ImageUploaderComponent,
  radioButton: RadioComponent,
  card: MatCardComponent,
  ngContainer: NgContainerComponent,
  flexLayout: FlexLayoutComponent,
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
  // step:MatStepComponent,
  sideNav:SideNavComponent,
  events : EventsComponent,
  page: ComponentRendererComponent,
  agGrid: GridRendererComponent,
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
    this.field$ = val;
    if(this.componentRef && this.componentRef.instance.setField) {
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
  componentRef: any;
  // @Input() index: number;
  @Output() generateOutputTable=new EventEmitter<any>();
  @Output() generateOutputAgGrid=new EventEmitter<any>();
  @Output() generateOutputExtended=new EventEmitter<any>();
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

  constructor(
    private resolver: ComponentFactoryResolver,
    private container: ViewContainerRef
  ) {}

  ngOnInit() {
    if(componentMapper[this.field.type] !== undefined) {
    const factory = this.resolver.resolveComponentFactory(
      componentMapper[this.field.type]
    );
    this.componentRef = this.container.createComponent(factory);
    this.componentRef.instance.field = this.field;
    this.componentRef.instance.group = this.group;
    this.componentRef.instance.functions = this.functions;
    this.componentRef.instance.from = this.from;
    this.componentRef.instance.generateOutputTable = this.generateOutputTable;
    this.componentRef.instance.generateOutputAgGrid = this.generateOutputAgGrid;
    this.componentRef.instance.generateOutputExtended = this.generateOutputExtended;
    this.componentRef.instance.generateOutputObject = this.generateOutputObject;
    this.componentRef.instance.extendProperties = this.extendProperties;
    this.componentRef.instance.refreshCols = this.refreshCols;
    this.componentRef.instance.closeProperty = this.closeProperty;
    this.componentRef.instance.returnOutput = this.returnOutput;
    this.componentRef.instance.getNestedOutput = this.getNestedOutput;
    this.componentRef.instance.attachVariable = this.attachVariable;
    this.componentRef.instance.getVariableBinding = this.getVariableBinding;
    this.componentRef.instance.clearVariableBinding = this.clearVariableBinding;
    this.componentRef.instance.removeField = this.removeField;
    this.componentRef.instance.changeNestedAdvancedProp = this.changeNestedAdvancedProp;
    this.componentRef.instance.advancedPropChanged = this.advancedPropChanged;
    this.componentRef.instance.openProps = this.openProps;
    this.componentRef.instance.index = this.index;
    this.componentRef.instance.propsToAdd = this.propsToAdd;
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
  }
  }
}
