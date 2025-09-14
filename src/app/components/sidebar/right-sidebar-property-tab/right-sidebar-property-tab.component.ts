import { type } from 'os';
import { Component, OnInit, OnDestroy, Input, ViewChild, Output, EventEmitter } from "@angular/core";
import { ServiceService } from "../../../provider/service.service";
import { FieldConfig } from "../../../angularMaterial/field.interface";
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, UntypedFormControl } from "@angular/forms";
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {MatAccordion} from '@angular/material/expansion';
import { EndPoints } from "src/app/provider/endPoints";
import { FieldModel, FunctionDeclaration, MethodModel } from "src/app/model/ts-structure";
import { NgxSpinnerService } from "ngx-spinner";
import { agGridWidget } from "src/app/provider/data/agGrid";
import { PropertiesService } from "src/app/provider/data/properties.service";
import { MatDialog, MatDialogConfig } from "@angular/material/dialog";
import { PropertiesRendererComponent } from "src/app/shared/components/properties-renderer/properties-renderer.component";
import { DatePickerWidget } from "src/app/provider/data/mat-datepicker/datepicker";
import { ButtonWidget } from "src/app/provider/data/mat-button/button";
import { MatIconsWidget } from "src/app/provider/data/mat-icon";
import { defaultVariableData } from "src/app/provider/data/attributes.service";
import { InputWidget } from 'src/app/provider/data/input';
import { MenuWidget } from 'src/app/provider/data/menu';
import { TooltipWidget } from 'src/app/provider/data/mat-tooltip/tooltip';
import { TextAreaWidget } from 'src/app/provider/data/text-area/textarea';
import { MatAutoCompleteWidget } from 'src/app/provider/data/mat-autocomplete/mat-auto-complete';
import { ChipListWidget } from 'src/app/provider/data/mat-chip-list/mat-chiplist';
import { CardWidget } from 'src/app/provider/data/mat-card/card';
import { ImageWidget } from 'src/app/provider/data/image/image';
import { StepWidget } from 'src/app/provider/data/mat-stepper/step';
import { MatSelectWidget } from 'src/app/provider/data/mat-select/mat-select';
import { MatListWidget } from 'src/app/provider/data/mat-list/mat-list';
import { TreeWidget } from 'src/app/provider/data/mat-tree/tree';
import { ButtonToggleWidget } from 'src/app/provider/data/button-toggle/buttonToggle';
import { ToolbarWidget } from 'src/app/provider/data/mat-toolbar/mat-toolbar';
import { ToolbarRowWidget } from 'src/app/provider/data/mat-toolbar/mat-toolbar-row';
import { SliderWidget } from 'src/app/provider/data/mat-slider/slider';
import { ProgressBarWidget } from 'src/app/provider/data/progress-bar';
import { BadgeWidget } from 'src/app/provider/data/badge';
import { TableWidget } from 'src/app/provider/data/extTable/table';
import { simpleFlexChildProps, simpleGlobalProps } from './props';
import { checkboxWidget } from 'src/app/provider/data/mat-checkbox/checkbox';
import { MatRadioBtnWidget } from 'src/app/provider/data/mat-radio-button/mat-radio-button';
import { MatSlideToggleWidget } from 'src/app/provider/data/slide-toggle/mat-slide-toggle';
import { MatDialogWidget } from 'src/app/provider/data/dialog/mat-dialog';
import { TabGroupWidget } from 'src/app/provider/data/mat-tabs/mat-tab-group';
import { TabWidget } from 'src/app/provider/data/mat-tabs/tab';
import { MatExpansionPanelWidget } from 'src/app/provider/data/mat-expansion-panel/mat-expansion-panel';
import { ComponentMapperService } from 'src/app/provider/component-mapper';
import { AccordionWidget } from 'src/app/provider/data/accordion/accordion';
import { StepperWidget } from 'src/app/provider/data/mat-stepper/stepper';
import { ActivatedRoute } from '@angular/router';
import { WidgetUtilsService } from 'src/app/provider/widget-utils.service';

@Component({
  selector: "app-right-sidebar-property-tab",
  templateUrl: "./right-sidebar-property-tab.component.html",
  styleUrls: ["./right-sidebar-property-tab.component.scss"]
})
export class RightSidebarPropertyTabComponent implements OnInit, OnDestroy {
  @ViewChild(MatAccordion, {static: false}) accordion: MatAccordion;
  selectedField: any = { properties: [] };
  @Input() fields: FieldConfig[] = [];
  
  form: UntypedFormGroup = new UntypedFormGroup({
    extField: new UntypedFormControl('')
  });
  mainDraggedArray=[];
  headings= ['h1','h2','h3','h4','h5','h6','span','p']
  propTypes=['properties','matFormFieldProperties','validation','accessibility','behavior'];
  searchValue:string="";
  matinputflag:boolean=true;
  items: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  selectedGridPanels=[];
  selectedPanels=[];
  panelsArray = [];
  gridPanels=[];
  panels=[];
  attributeArray = [];
  badgeattributeArray = [];
  styleArray = [];
  top = [];
  accessibilityChanger = [];
  flexTop = [];
  validationArray: any = [];
  behaviorArray: any = [];
  accessibilityArray: any = [];
  formFieldProperties: any = [];
  matCheckProps: any = [];
  matInputProps: any = [];
  matTableProps: any = [];
  paginationProps: any = [];
  additionalHeadersFooters:any = [];
  matNoDataRow: any = [];
  matFooterRowDef: any = [];
  matHeaderRowDef: any = [];
  basicchiplistProps: any = [];
  chipProps: any = [];
  chipInputProps: any = [];
  matSelectProps: any = [];
  headingProps: any = [];
  matRadioButtonProps: any = [];
  matRadioLayout:any=[];
  matAutoCompleteProps: any = [];
  flexProps:any = [];
  flexLeft:any = [];
  flexRight:any = [];
  matButtonProps: any = [];
  matStepperProps: any = [];
  matStepProps: any = [];
  matTabGroupProps: any = [];
  matTabProps: any = [];
  matNavGroupProps: any = [];
  matNavProps: any = [];
  matNavPanelProps: any = [];
  matStepPropsIcons: any = [];
  matExpansionPanelProps: any = [];
  textAreaProps: any = [];
  datePickerProps: any = [];
  matdatePickerProps: any = [];
  matToggleProps: any = [];
  actionButtonProps: any = [];
  cancelButtonProps: any = [];
  startDateProps: any = [];
  endDateProps: any = [];
  selectiveProperty:any=[];
  inputs:any=[];
  validValidationArray: any = ['number', 'date'];
  selectedmatCheckProps: any = [];
  selectedTextAreaProps: any = [];
  selectedDatePickerProps: any = [];
  selectedmatToggleProps: any = [];
  selectedactionButtonProps: any = [];
  selectedcancelButtonProps: any = [];
  selectedmatDatePickerProps: any = [];
  selectedmatSelectProps: any = [];
  selectedheadingProps: any = [];
  selectedbasicchiplistProps: any = [];
  selectedchipProps: any = [];
  selectedchipInputProps: any = [];
  selectedmatRadioButtonProps: any = [];
  selectedmatRadioLayout:any=[];
  selectedmatAutoCompleteProps: any = [];
  selectedmatInputProps: any = [];
  selectedTableProps: any = [];
  selectedPaginationProps: any = [];
  selectedadditionalHeadersFooters: any = [];
  selectedmatNoDataRow: any = [];
  selectedmatHeaderRowDef: any = [];
  selectedmatFooterRowDef: any = [];
  selectedstartDateProps: any = [];
  selectedendDateProps: any = [];
  selectedmatButtonProps: any = [];
  selectedmatStepperProps: any = [];
  selectedmatStepProps: any = [];
  selectedMatToolbarProps: any = [];
  selectedMatToolbarRowProps: any = [];
  selectedmatTabGroupProps: any = [];
  selectedmatTabProps: any = [];
  selectedmatNavGroupProps: any = [];
  selectedmatNavProps: any = [];
  selectedmatNavPanelProps: any = [];
  selectedmatStepPropsIcons: any = [];
  selectedmatExpansionPanelProps: any = [];
  selectedattributeArray: any = [];
  selectedMatListProps: any = [];
  selectedbadgeattributeArray:any = [];
  selectedInputs:any = [];
  selectedvalidationArray: any = [];
  selectedbehaviorArray: any = [];
  selectedaccessibilityArray: any = [];
  selectedformFieldProperties: any = [];
  matDividerProps: any = [];
  matToolbarProps: any = [];
  matToolbarRowProps: any = [];
  selectedMatDividerProps: any = [];
  matSlideToggleProps: any = [];
  selectedMatSlideToggleProps: any = [];
  selectedFlexProperties: any = [];
  selectedFlexLeft: any = [];
  selectedFlexRight: any = [];
  matSpinnerProps: any = [];
  matIconProps: any = [];
  selectedMatSpinnerProps: any = [];
  selectedMatIconProps: any = [];
  selectedMatCardProps: any = [];
  matCardProps: any = [];
  selectedFxFlexAlign:any = [];
  selectedFxFlexOffset:any = [];
  selectedFxFlexOrder:any = [];
  selectedFxFlex:any = [];
  selectedFxFlexFill:any = [];
  selectedFxLayoutGap:any = [];
  selectedFxLayoutDir:any = [];
  selectedFxLayoutWrapping:any = [];
  selectedFxLayoutAlignH:any = [];
  selectedFxLayoutAlignV:any = [];

  fxFlexAlign:any = [];
  fxFlex:any = [];
  fxFlexOrder:any = [];
  fxFlexOffset:any = [];
  fxFlexFill:any = [];
  fxLayoutGap:any = [];
  fxLayoutDir:any = [];
  fxLayoutWrapping:any = [];
  fxLayoutAlignH:any = [];
  fxLayoutAlignV:any = [];

  selectedFxFlexAlign1:any = [];
  selectedFxFlexOffset1:any = [];
  selectedFxFlexOrder1:any = [];
  selectedFxFlex1:any = [];
  selectedFxFlexFill1:any = [];
  selectedFxLayoutGap1:any = [];
  selectedFxLayoutDir1:any = [];
  selectedFxLayoutWrapping1:any = [];
  selectedFxLayoutAlignH1:any = [];
  selectedFxLayoutAlignV1:any = [];

  fxFlexAlign1:any = [];
  fxFlex1:any = [];
  fxFlexOrder1:any = [];
  fxFlexOffset1:any = [];
  fxFlexFill1:any = [];
  fxLayoutGap1:any = [];
  fxLayoutDir1:any = [];
  fxLayoutWrapping1:any = [];
  fxLayoutAlignH1:any = [];
  fxLayoutAlignV1:any = [];
  props;
  selectedTooltipAttributeArray: any = [];
  tooltipAttributeArray = [];
  constructor(
    private activatedRoute: ActivatedRoute,
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private endPoints: EndPoints,
    private SpinnerService: NgxSpinnerService,
    public propService: PropertiesService,
    public matDialog: MatDialog,
    private inputWidget: InputWidget,
    private imageWidget: ImageWidget,
    private dialogWidget: MatDialogWidget,
    private matListWidget: MatListWidget,
    private treeWidget: TreeWidget,
    private menuWidget: MenuWidget,
    private toolbarWidget: ToolbarWidget,
    private toolbarRowWidget: ToolbarWidget,
    private buttonToggleWidget: ButtonToggleWidget,
    private badgeWidget: BadgeWidget,
    private tooltipWidget: TooltipWidget,
    private sliderWidget: SliderWidget,
    private progressBarWidget: ProgressBarWidget,
    private tableWidget: TableWidget,
    private autocompleteWidget: MatAutoCompleteWidget,
    private selectWidget: MatSelectWidget,
    private buttonWidget: ButtonWidget,
    private checkboxWidget: checkboxWidget,
    private chiplistWidget: ChipListWidget,
    private radioButtonWidget: MatRadioBtnWidget,
    private datePickerWidget: DatePickerWidget,
    private textareaWidget: TextAreaWidget,
    private slideToggleWidget: MatSlideToggleWidget,
    private cardWidget: CardWidget,
    private tabGroupWidget: TabGroupWidget,
    private tabWidget: TabWidget,
    private panelWidget: MatExpansionPanelWidget,
    private accordionWidget: AccordionWidget,
    private stepperWidget: StepperWidget,
    private stepWidget: StepWidget,
    private componentMapper: ComponentMapperService,
    public widgetUtilsService: WidgetUtilsService,
    private iconWidget: MatIconsWidget
    ) {}
  pageData:any;
  functionResp: any = null;
  functionArray: (MethodModel | FunctionDeclaration)[] = [];
  fieldArray: (FieldModel | FunctionDeclaration)[] = [];
  async ngOnInit() {

    this.matInputProps= this.selectedmatInputProps;
    this.matTableProps= this.selectedTableProps;
    this.paginationProps = this.selectedPaginationProps;
    this.additionalHeadersFooters = this.selectedadditionalHeadersFooters
    this.matNoDataRow = this.selectedmatNoDataRow;
    this.gridPanels = this.selectedGridPanels;
    this.panels = this.selectedPanels;
    this.panelsArray = this.selectedPanels;
    this.matHeaderRowDef= this.selectedmatHeaderRowDef;
    this.matFooterRowDef= this.selectedmatFooterRowDef;
    // this.textAreaProps= this.selectedTextAreaProps;
    this.datePickerProps= this.selectedDatePickerProps;
    this.matToggleProps= this.selectedmatToggleProps;
    this.actionButtonProps= this.selectedactionButtonProps;
    this.cancelButtonProps= this.selectedcancelButtonProps;
    this.matdatePickerProps= this.selectedmatDatePickerProps;
    this.matButtonProps= this.selectedmatButtonProps;
    this.matStepperProps= this.selectedmatStepperProps;
    this.matTabGroupProps= this.selectedmatTabGroupProps;
    this.matTabProps= this.selectedmatTabProps;
    this.matNavGroupProps= this.selectedmatNavGroupProps;
    this.matNavProps= this.selectedmatNavProps;
    this.matNavPanelProps= this.selectedmatNavPanelProps;
    this.matStepProps= this.selectedmatStepProps;
    this.matStepPropsIcons= this.selectedmatStepPropsIcons;
    this.matExpansionPanelProps = this.selectedmatExpansionPanelProps;
    this.attributeArray = this.selectedattributeArray;
    this.badgeattributeArray = this.selectedbadgeattributeArray;
    this.tooltipAttributeArray = this.selectedTooltipAttributeArray;
    this.inputs = this.selectedInputs;
    this.behaviorArray = this.selectedbehaviorArray;
    this.formFieldProperties = this.selectedformFieldProperties;
    this.matCheckProps= this.selectedmatCheckProps;
    this.matSelectProps= this.selectedmatSelectProps;
    this.headingProps= this.selectedheadingProps;
    this.matRadioButtonProps= this.selectedmatRadioButtonProps;
    this.matRadioLayout=this.selectedmatRadioLayout;
    this.matAutoCompleteProps= this.selectedmatAutoCompleteProps;
    this.validationArray = this.selectedvalidationArray;
    this.startDateProps = this.selectedstartDateProps;
    this.endDateProps = this.selectedendDateProps;
    this.matDividerProps = this.selectedMatDividerProps;
   // this.matToolbarProps = this.selectedMatToolbarProps;
    this.matSlideToggleProps = this.selectedMatSlideToggleProps;
    this.flexProps = this.selectedFlexProperties;
    this.flexLeft = this.selectedFlexLeft;
    this.flexRight = this.selectedFlexRight;
    this.matSpinnerProps = this.selectedMatSpinnerProps;
    this.matIconProps = this.selectedMatIconProps;
    this.matCardProps = this.selectedMatCardProps;
    this.basicchiplistProps = this.selectedbasicchiplistProps;
    this.chipProps = this.selectedchipProps;
    this.chipInputProps = this.selectedchipInputProps;
    this.fxFlexAlign = this.selectedFxFlexAlign;
    this.fxFlex = this.selectedFxFlex;
    this.fxFlexOrder = this.selectedFxFlexOrder;
    this.fxFlexOffset = this.selectedFxFlexOffset;
    this.fxFlexFill = this.selectedFxFlexFill;
    this.fxLayoutGap = this.selectedFxLayoutGap;
    this.fxLayoutDir = this.selectedFxLayoutDir;
    this.fxLayoutWrapping = this.selectedFxLayoutWrapping;
    this.fxLayoutAlignH = this.selectedFxLayoutAlignH;
    this.fxLayoutAlignV = this.selectedFxLayoutAlignV;
    this.accessibilityArray = this.selectedaccessibilityArray
    this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
      this.pageData = pageData.pageData;
      this.getScript();

    });
    this.service.draggedArray.pipe(takeUntil(this.destroyed$)).subscribe(arr => {
      this.mainDraggedArray=arr
    });
  }

  getCardProps(type) {
    if(this.selectedFlexProperties && this.selectedFlexProperties.length){
      this.selectedFxFlexAlign1=[];
      this.selectedFxFlex1=[];
      this.selectedFxFlexOrder1=[];
      this.selectedFxFlexOffset1=[];
      this.selectedFxFlexFill1=[];
      this.selectedFxLayoutGap1=[];
      this.selectedFxLayoutDir1=[];
      this.selectedFxLayoutWrapping1=[];
      this.selectedFxLayoutAlignH1=[];
      this.selectedFxLayoutAlignV1=[];
      this.flexprops1=[];
      this.fxlayoutgapprops1=[];
      this.fxlayoutdirprops1=[];
      this.fxlayoutalignhprops1=[];
      this.fxlayoutalignvprops1=[];
      this.fxlayoutwrappingprops1=[];
      this.fxflexprops1=[];
      this.fxflexorderprops1=[];
      this.fxflexoffsetprops1=[];
      this.fxflexalignprops1=[];

      for (let i = 0; i < this.selectedFlexProperties.length; i++) {

        const element = this.selectedFlexProperties[i];
        if( element.propType===type+'fxFlexAlignStyle') {
          this.selectedFxFlexAlign1.push(element);

          }
          else if( element.propType===type+'fxFlexStyle') {
          this.selectedFxFlex1.push(element);

          }
          else if( element.propType===type+'fxFlexOffsetStyle') {
          this.selectedFxFlexOffset1.push(element);

          }
          else if( element.propType===type+'fxFlexOrderStyle') {
          this.selectedFxFlexOrder1.push(element);

          }
          else if( element.propType===type+'fxFlexFillStyle') {
          this.selectedFxFlexFill1.push(element);

          }
          else if( element.propType===type+'fxLayoutGapStyle') {
          this.selectedFxLayoutGap1.push(element);

          }
          else if( element.propType===type+'fxLayoutDirStyle') {
          this.selectedFxLayoutDir1.push(element);

          }
          else if( element.propType===type+'fxLayoutWrapStyle') {
          this.selectedFxLayoutWrapping1.push(element);
          }
          else if( element.propType===type+'fxLayoutAlignHStyle') {
          this.selectedFxLayoutAlignH1.push(element);
          }
          else if( element.propType===type+'fxLayoutAlignVStyle') {
          this.selectedFxLayoutAlignV1.push(element);
          }
      }
    }
  }
  flexpropsLeft=[];
  addflexPropsLeft(){
    if(this.flexpropsLeft.length>0){
      this.flexpropsLeft=[];
    }
    else{

      for (let index = 1; index < this.selectedFlexLeft.length; index++) {
        this.flexpropsLeft.push(this.selectedFlexLeft[index]);
      }
    }
  }
  flexpropsRight=[];
  addflexPropsRight(){
    if(this.flexpropsRight.length>0){
      this.flexpropsRight=[];
    }
    else{

      for (let index = 1; index < this.selectedFlexRight.length; index++) {
        this.flexpropsRight.push(this.selectedFlexRight[index]);
      }
    }
  }
  //card props start
  flexprops1=[];
  addflexProps1(){
    if(this.flexprops1.length>0){
      this.flexprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexFill1.length; index++) {
        this.flexprops1.push(this.selectedFxFlexFill1[index]);
      }
    }
  }
  fxlayoutgapprops1=[];
  addfxlayoutgapProps1(){
    if(this.fxlayoutgapprops1.length>0){
      this.fxlayoutgapprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutGap1.length; index++) {
        this.fxlayoutgapprops1.push(this.selectedFxLayoutGap1[index]);
      }
    }
  }
  fxlayoutdirprops1=[];
  addfxlayoutdirProps1(){
    if(this.fxlayoutdirprops1.length>0){
      this.fxlayoutdirprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutDir1.length; index++) {
        this.fxlayoutdirprops1.push(this.selectedFxLayoutDir1[index]);
      }
    }
  }
  fxlayoutalignhprops1=[];
  addfxlayoutalignhProps1(){
    if(this.fxlayoutalignhprops1.length>0){
      this.fxlayoutalignhprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutAlignH1.length; index++) {
        this.fxlayoutalignhprops1.push(this.selectedFxLayoutAlignH1[index]);
      }
    }
  }
  fxlayoutalignvprops1=[];
  addfxlayoutalignvProps1(){
    if(this.fxlayoutalignvprops1.length>0){
      this.fxlayoutalignvprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutAlignV1.length; index++) {
        this.fxlayoutalignvprops1.push(this.selectedFxLayoutAlignV1[index]);
      }
    }
  }
  fxlayoutwrappingprops1=[];
  addfxlayoutwrappingProps1(){
    if(this.fxlayoutwrappingprops1.length>0){
      this.fxlayoutwrappingprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutWrapping1.length; index++) {
        this.fxlayoutwrappingprops1.push(this.selectedFxLayoutWrapping1[index]);
      }
    }
  }
  fxflexprops1=[];
  addfxflexProps1(){
    if(this.fxflexprops1.length>0){
      this.fxflexprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlex1.length; index++) {
        this.fxflexprops1.push(this.selectedFxFlex1[index]);
      }
    }
  }
  fxflexorderprops1=[];
  addfxflexorderProps1(){
    if(this.fxflexorderprops1.length>0){
      this.fxflexorderprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexOrder1.length; index++) {
        this.fxflexorderprops1.push(this.selectedFxFlexOrder1[index]);
      }
    }
  }
  fxflexoffsetprops1=[];
  addfxflexoffsetProps1(){
    if(this.fxflexoffsetprops1.length>0){
      this.fxflexoffsetprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexOffset1.length; index++) {
        this.fxflexoffsetprops1.push(this.selectedFxFlexOffset1[index]);
      }
    }
  }
  fxflexalignprops1=[];
  addfxflexalignProps1(){
    if(this.fxflexalignprops1.length>0){
      this.fxflexalignprops1=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexAlign1.length; index++) {
        this.fxflexalignprops1.push(this.selectedFxFlexAlign1[index]);
      }
    }
  }

//card props ends


  flexprops=[];
  addflexProps(){
    if(this.flexprops.length>0){
      this.flexprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexFill.length; index++) {
        this.flexprops.push(this.selectedFxFlexFill[index]);
      }
    }
  }
  fxlayoutgapprops=[];
  addfxlayoutgapProps(){
    if(this.fxlayoutgapprops.length>0){
      this.fxlayoutgapprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutGap.length; index++) {
        this.fxlayoutgapprops.push(this.selectedFxLayoutGap[index]);
      }
    }
  }
  fxlayoutdirprops=[];
  addfxlayoutdirProps(){
    if(this.fxlayoutdirprops.length>0){
      this.fxlayoutdirprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutDir.length; index++) {
        this.fxlayoutdirprops.push(this.selectedFxLayoutDir[index]);
      }
    }
  }
  fxlayoutalignhprops=[];
  addfxlayoutalignhProps(){
    if(this.fxlayoutalignhprops.length>0){
      this.fxlayoutalignhprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutAlignH.length; index++) {
        this.fxlayoutalignhprops.push(this.selectedFxLayoutAlignH[index]);
      }
    }
  }
  fxlayoutalignvprops=[];
  addfxlayoutalignvProps(){
    if(this.fxlayoutalignvprops.length>0){
      this.fxlayoutalignvprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutAlignV.length; index++) {
        this.fxlayoutalignvprops.push(this.selectedFxLayoutAlignV[index]);
      }
    }
  }
  fxlayoutwrappingprops=[];
  addfxlayoutwrappingProps(){
    if(this.fxlayoutwrappingprops.length>0){
      this.fxlayoutwrappingprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxLayoutWrapping.length; index++) {
        this.fxlayoutwrappingprops.push(this.selectedFxLayoutWrapping[index]);
      }
    }
  }
  fxflexprops=[];
  addfxflexProps(){
    if(this.fxflexprops.length>0){
      this.fxflexprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlex.length; index++) {
        this.fxflexprops.push(this.selectedFxFlex[index]);
      }
    }
  }
  fxflexorderprops=[];
  addfxflexorderProps(){
    if(this.fxflexorderprops.length>0){
      this.fxflexorderprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexOrder.length; index++) {
        this.fxflexorderprops.push(this.selectedFxFlexOrder[index]);
      }
    }
  }
  fxflexoffsetprops=[];
  addfxflexoffsetProps(){
    if(this.fxflexoffsetprops.length>0){
      this.fxflexoffsetprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexOffset.length; index++) {
        this.fxflexoffsetprops.push(this.selectedFxFlexOffset[index]);
      }
    }
  }
  fxflexalignprops=[];
  addfxflexalignProps(){
    if(this.fxflexalignprops.length>0){
      this.fxflexalignprops=[];
    }
    else{

      for (let index = 1; index < this.selectedFxFlexAlign.length; index++) {
        this.fxflexalignprops.push(this.selectedFxFlexAlign[index]);
      }
    }
  }
  getScript() {
    if (this.pageData===null) {
      this.service.openSnackBar('Please add a page first!', 'close');
      return;
    }

    this.service.getApi(this.endPoints.endPointObj.getScriptString + `?pageId=${this.pageData.pid}`, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.getmethods(success.body.data);
      }
    });
  }
  getmethods(string) {
    this.service.postApi(this.endPoints.endPointObj.returnMethod, string, {}).pipe(takeUntil(this.destroyed$)).subscribe(success => {

      if (success.status === 200) {
        // // this.functionResp = {"functions":[],"classes":[{"name":"np2Component","methods":[{"returnType":null,"name":"ngOnInit","start":388,"end":407,"text":"\r\n\tngOnInit() {\r\n\t}","arguments":[]},{"returnType":null,"name":"fun","start":407,"end":425,"text":"\r\n\r\n\tfun() {\r\n\r\n\t}","arguments":[]}],"typeParameters":[],"typeParameterConstraint":[],"implements":[{"typeName":"OnInit","nameSpace":"","basicName":"OnInit","typeKind":0,"typeArguments":[],"modulePath":""}],"fields":[{"name":"itemForm","type":{"typeName":"FormGroup","nameSpace":"","basicName":"FormGroup","typeKind":0,"typeArguments":[],"modulePath":""},"annotations":[],"valueConstraint":null,"optional":false,"decorators":[]}],"isInterface":false,"decorators":[{"name":"Component","arguments":[{"selector":"app-np2","templateUrl":"./np2.component.html","styleUrls":["./np2.component.css"]}]}],"annotations":[],"extends":[],"moduleName":null,"annotationOverridings":{}}],"aliases":[],"enumDeclarations":[],"imports":{},"_imports":[{"clauses":["Component","OnInit"],"absPathNode":["@angular/core"],"isNodeModule":true}],"name":""};
        this.functionResp = success.body;
        this.functionArray = this.functionResp.functions;
        console.log('functions>>', this.functionResp)
        // adding class methods in functionArray
        this.functionArray = this.functionArray.concat(
          this.functionResp.classes.map((a) => a.methods).reduce((a,b) => a.concat(b)));
          this.getFieldData();

      } else {
        this.functionArray = null;
      }
    }, error => {
      this.functionArray = null;
    })
  }
  onSearch(value:string){
    this.searchValue=value;
    this.searchMap[this.selectedField.type]();
  }

  filterButtonProps = () => {
    this.selectedmatButtonProps = this.filterPropsArray(this.matButtonProps, this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }

  filterCardProps = () => {
    this.selectedMatCardProps = this.filterPropsArray(this.matCardProps, this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue)
    //flex-container props
    this.selectedFxLayoutDir = this.filterPropsArray(this.fxLayoutDir, this.searchValue);
    this.selectedFxLayoutDir1 = this.filterPropsArray(this.fxLayoutDir1, this.searchValue);
    this.selectedFxLayoutWrapping = this.filterPropsArray(this.fxLayoutWrapping, this.searchValue);
    this.selectedFxLayoutWrapping1 = this.filterPropsArray(this.fxLayoutWrapping1, this.searchValue);
    this.selectedFxLayoutAlignH1 = this.filterPropsArray(this.fxLayoutAlignH1, this.searchValue);
    this.selectedFxLayoutAlignH = this.filterPropsArray(this.fxLayoutAlignH, this.searchValue);
    this.selectedFxLayoutAlignV1 = this.filterPropsArray(this.fxLayoutAlignV1, this.searchValue);
    this.selectedFxLayoutAlignV = this.filterPropsArray(this.fxLayoutAlignV, this.searchValue);
    this.selectedFxLayoutGap = this.filterPropsArray(this.fxLayoutGap, this.searchValue);
    this.selectedFxLayoutGap1 = this.filterPropsArray(this.fxLayoutGap1, this.searchValue);

    //flex-child props
    this.selectedFxFlexFill1=this.filterPropsArray(this.fxFlexFill1,this.searchValue);
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlex1=this.filterPropsArray(this.fxFlex1,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOrder1=this.filterPropsArray(this.fxFlexOrder1,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexOffset1=this.filterPropsArray(this.fxFlexOffset1,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);
    this.selectedFxFlexAlign1=this.filterPropsArray(this.fxFlexAlign1,this.searchValue);

  }
  filterCheckboxProps = () => {
    this.selectedmatCheckProps=this.filterPropsArray(this.matCheckProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);
  }
  filterChipListProps = () => {
    this.selectedbasicchiplistProps=this.filterPropsArray(this.basicchiplistProps,this.searchValue);
    this.selectedchipProps=this.filterPropsArray(this.chipProps,this.searchValue);
    this.selectedchipInputProps=this.filterPropsArray(this.chipInputProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedformFieldProperties = this.filterPropsArray(this.formFieldProperties, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);


    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);
  }
  filterDatePickerProps = () => {
    this.selectedDatePickerProps=this.filterPropsArray(this.datePickerProps,this.searchValue);
    this.selectedstartDateProps=this.filterPropsArray(this.startDateProps,this.searchValue);
    this.selectedendDateProps=this.filterPropsArray(this.endDateProps,this.searchValue);
    this.selectedmatDatePickerProps=this.filterPropsArray(this.matdatePickerProps,this.searchValue);
    this.selectedmatToggleProps=this.filterPropsArray(this.matToggleProps,this.searchValue);
    this.selectedactionButtonProps=this.filterPropsArray(this.actionButtonProps,this.searchValue);
    this.selectedcancelButtonProps=this.filterPropsArray(this.cancelButtonProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedformFieldProperties = this.filterPropsArray(this.formFieldProperties, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);


    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterDividerProps = () => {
    this.selectedMatDividerProps=this.filterPropsArray(this.matDividerProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }

  filterExpansionPanelProps = () => {
    this.selectedmatExpansionPanelProps=this.filterPropsArray(this.matExpansionPanelProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterFormProps = () => {
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue)
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterIconProps = () => {
    this.selectedMatIconProps = this.filterPropsArray(this.matIconProps, this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterImageProps = () => {
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterInputProps = () => {
    this.selectedmatInputProps=this.filterPropsArray(this.matInputProps,this.searchValue);
    this.selectedformFieldProperties = this.filterPropsArray(this.formFieldProperties, this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterSpinnerProps = () => {
    this.selectedMatSpinnerProps=this.filterPropsArray(this.matSpinnerProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);


    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterRadioProps = () => {
    this.selectedmatRadioButtonProps=this.filterPropsArray(this.matRadioButtonProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

//flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

    //flex-container props
    this.selectedFxLayoutDir = this.filterPropsArray(this.fxLayoutDir, this.searchValue);
    this.selectedFxLayoutDir1 = this.filterPropsArray(this.fxLayoutDir1, this.searchValue);
    this.selectedFxLayoutWrapping = this.filterPropsArray(this.fxLayoutWrapping, this.searchValue);
    this.selectedFxLayoutWrapping1 = this.filterPropsArray(this.fxLayoutWrapping1, this.searchValue);
    this.selectedFxLayoutAlignH1 = this.filterPropsArray(this.fxLayoutAlignH1, this.searchValue);
    this.selectedFxLayoutAlignH = this.filterPropsArray(this.fxLayoutAlignH, this.searchValue);
    this.selectedFxLayoutAlignV1 = this.filterPropsArray(this.fxLayoutAlignV1, this.searchValue);
    this.selectedFxLayoutAlignV = this.filterPropsArray(this.fxLayoutAlignV, this.searchValue);
    this.selectedFxLayoutGap = this.filterPropsArray(this.fxLayoutGap, this.searchValue);
    this.selectedFxLayoutGap1 = this.filterPropsArray(this.fxLayoutGap1, this.searchValue);

  }

  filterSelectProps = () => {
    this.selectedmatSelectProps=this.filterPropsArray(this.matSelectProps,this.searchValue)
    this.selectedformFieldProperties=this.filterPropsArray(this.formFieldProperties,this.searchValue)
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign = this.filterPropsArray(this.fxFlexAlign, this.searchValue);
  }
  filterStepperProps = () => {
    this.selectedmatStepperProps=this.filterPropsArray(this.matStepperProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

    //flex-container props
    this.selectedFxLayoutDir = this.filterPropsArray(this.fxLayoutDir, this.searchValue);
    this.selectedFxLayoutDir1 = this.filterPropsArray(this.fxLayoutDir1, this.searchValue);
    this.selectedFxLayoutWrapping = this.filterPropsArray(this.fxLayoutWrapping, this.searchValue);
    this.selectedFxLayoutWrapping1 = this.filterPropsArray(this.fxLayoutWrapping1, this.searchValue);
    this.selectedFxLayoutAlignH1 = this.filterPropsArray(this.fxLayoutAlignH1, this.searchValue);
    this.selectedFxLayoutAlignH = this.filterPropsArray(this.fxLayoutAlignH, this.searchValue);
    this.selectedFxLayoutAlignV1 = this.filterPropsArray(this.fxLayoutAlignV1, this.searchValue);
    this.selectedFxLayoutAlignV = this.filterPropsArray(this.fxLayoutAlignV, this.searchValue);
    this.selectedFxLayoutGap = this.filterPropsArray(this.fxLayoutGap, this.searchValue);
    this.selectedFxLayoutGap1 = this.filterPropsArray(this.fxLayoutGap1, this.searchValue);

  }
  filterStepProps = () => {
    this.selectedmatStepProps=this.filterPropsArray(this.matStepProps,this.searchValue);
    this.selectedmatStepPropsIcons=this.filterPropsArray(this.matStepPropsIcons,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);
  }
  filterTabGroupProps = () => {
    this.selectedmatTabGroupProps=this.filterPropsArray(this.matTabGroupProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterTabProps = () => {
    this.selectedmatTabProps=this.filterPropsArray(this.matTabProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue)

  }

  filterTableProps = () => {
    this.selectedTableProps=this.filterPropsArray(this.matTableProps,this.searchValue);
    this.selectedPaginationProps=this.filterPropsArray(this.paginationProps,this.searchValue);
    this.selectedadditionalHeadersFooters=this.filterPropsArray(this.additionalHeadersFooters,this.searchValue);
    this.selectedmatNoDataRow=this.filterPropsArray(this.matNoDataRow,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterTextAreaProps = () => {
    this.selectedTextAreaProps=this.filterPropsArray(this.textAreaProps,this.searchValue);
    this.selectedformFieldProperties=this.filterPropsArray(this.formFieldProperties,this.searchValue)
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

  }
  filterToggleProps = () => {
    this.selectedMatSlideToggleProps=this.filterPropsArray(this.matSlideToggleProps,this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbehaviorArray = this.filterPropsArray(this.behaviorArray, this.searchValue);
    this.selectedaccessibilityArray=this.filterPropsArray(this.accessibilityArray,this.searchValue);
    this.selectedvalidationArray = this.filterPropsArray(this.validationArray, this.searchValue);
    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);


  }
  filterflexLayoutProps = () => {
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);

    //flex-child props
    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);

    //flex-container props
    this.selectedFxLayoutDir = this.filterPropsArray(this.fxLayoutDir, this.searchValue);
    this.selectedFxLayoutDir1 = this.filterPropsArray(this.fxLayoutDir1, this.searchValue);
    this.selectedFxLayoutWrapping = this.filterPropsArray(this.fxLayoutWrapping, this.searchValue);
    this.selectedFxLayoutWrapping1 = this.filterPropsArray(this.fxLayoutWrapping1, this.searchValue);
    this.selectedFxLayoutAlignH1 = this.filterPropsArray(this.fxLayoutAlignH1, this.searchValue);
    this.selectedFxLayoutAlignH = this.filterPropsArray(this.fxLayoutAlignH, this.searchValue);
    this.selectedFxLayoutAlignV1 = this.filterPropsArray(this.fxLayoutAlignV1, this.searchValue);
    this.selectedFxLayoutAlignV = this.filterPropsArray(this.fxLayoutAlignV, this.searchValue);
    this.selectedFxLayoutGap = this.filterPropsArray(this.fxLayoutGap, this.searchValue);
    this.selectedFxLayoutGap1 = this.filterPropsArray(this.fxLayoutGap1, this.searchValue);


  }
  filterTextProps = () => {
    this.selectedheadingProps = this.filterPropsArray(this.headingProps, this.searchValue);
    this.selectedattributeArray = this.filterPropsArray(this.attributeArray, this.searchValue);
    this.selectedbadgeattributeArray = this.filterPropsArray(this.badgeattributeArray, this.searchValue);
    this.selectedTooltipAttributeArray = this.filterPropsArray(this.tooltipAttributeArray,this.searchValue);

    this.selectedFxFlexFill=this.filterPropsArray(this.fxFlexFill,this.searchValue);
    this.selectedFxFlex=this.filterPropsArray(this.fxFlex,this.searchValue);
    this.selectedFxFlexOrder=this.filterPropsArray(this.fxFlexOrder,this.searchValue);
    this.selectedFxFlexOffset=this.filterPropsArray(this.fxFlexOffset,this.searchValue);
    this.selectedFxFlexAlign=this.filterPropsArray(this.fxFlexAlign,this.searchValue);
  }


  filterPropsArray(propsArray, searchValue) {
    if(!searchValue) {
      return propsArray;
    } else {
      return propsArray.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
    }
  }
  filterPanels(panel, value) {
    let p = JSON.parse(JSON.stringify(panel))
    if (!this.searchValue) {
      return JSON.parse(JSON.stringify(panel))
    }
    else {
      p.forEach((element, i) => {
        if (element.flexPanel) {
          for (let val of element?.propTypes) {
            element.value[val] = element.value[val].filter(prop => prop.label.toLowerCase().includes(value));
          }
        }
        else if (element.propType == 'nested') {
          element.nestedPanels = this.filterPanels(panel[i].nestedPanels, this.searchValue)
        }
        else if (!element.flexPanel)
          element.value = element.value.filter(prop => prop.label.toLowerCase().includes(value));
      });
      return p
    }
  }
  filterPanelProps = () => {
    this.selectedPanels = this.filterPanels(this.panelsArray, this.searchValue);
  }
  searchMap = {
    accordion: this.filterPanelProps,
    autoComplete: this.filterPanelProps,
    button: this.filterPanelProps,
    card: this.filterPanelProps,
    checkbox:this.filterCheckboxProps,
    chiplist: this.filterPanelProps,
    datePicker: this.filterPanelProps,
    divider: this.filterDividerProps,
    toolbar: this.filterPanelProps,
    toolbarRow: this.filterPanelProps,
    matExpansionPanel: this.filterPanelProps,
    form:this.filterFormProps,
    icon: this.filterPanelProps,
    img: this.filterPanelProps,
    input: this.filterPanelProps,
    tree: this.filterPanelProps,
    menu: this.filterPanelProps,
    spinner:this.filterSpinnerProps,
    radioButton:this.filterRadioProps,
    select: this.filterPanelProps,
    sideNav: this.filterPanelProps,
    stepper: this.filterPanelProps,
    step: this.filterPanelProps,
    tabGroup:this.filterTabGroupProps,
    tab:this.filterTabProps,
    matTable:this.filterTableProps,
    textArea: this.filterPanelProps,
    agGrid: this.filterPanelProps,
    toggle: this.filterPanelProps,
    flexLayout:this.filterflexLayoutProps,
    h1:this.filterTextProps,
    h2:this.filterTextProps,
    h3:this.filterTextProps,
    h4:this.filterTextProps,
    h5:this.filterTextProps,
    h6:this.filterTextProps,
    p:this.filterTextProps,
    span:this.filterTextProps,
  }

  fillWidgetSpecificPanels(widget) {
    let panels = this.componentMapper.componentMapper[widget].getPanels();
    let props = [];
    this.propTypes.forEach(element => {
      if (this.selectedField[element]) {
        props = props.concat(this.selectedField[element])
      }
    });
    this.selectedPanels = this.fillPanels(panels, props, this.selectedField, widget);
    this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
    this.form = this.createControl(this.selectedField);
  }

  getFieldData() {
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
      this.styleArray = [];
      this.selectedattributeArray = [];
      this.selectedbadgeattributeArray = [];
      this.selectedTooltipAttributeArray = [];
      this.selectedInputs = [];
      this.selectedmatInputProps = [];
      this.selectedTableProps = [];
      this.selectedPaginationProps = [];
      this.selectedadditionalHeadersFooters = [];
      this.selectedmatNoDataRow = [];
      this.selectedGridPanels=[];
      this.selectedPanels = [];
      this.selectedmatFooterRowDef = [];
      this.selectedmatHeaderRowDef = [];
      this.selectedmatButtonProps = [];
      this.selectedmatStepperProps = [];
      this.selectedmatTabGroupProps = [];
      this.selectedmatTabProps = [];
      this.selectedmatNavGroupProps = [];
      this.selectedmatNavProps = [];
      this.selectedmatNavPanelProps = [];
      this.selectedmatStepProps = [];
      this.selectedmatStepPropsIcons = [];
      this.selectedmatExpansionPanelProps = [];
      this.selectedmatCheckProps = [];
      this.selectedmatSelectProps = [];
      this.selectedheadingProps = [];
      this.selectedTextAreaProps = [];
      this.selectedDatePickerProps = [];
      this.selectedmatDatePickerProps = [];
      this.selectedmatToggleProps=[];
      this.selectedactionButtonProps=[];
      this.selectedcancelButtonProps=[];
      this.selectedmatRadioButtonProps=[];
      this.selectedmatRadioLayout=[];
      this.selectiveProperty=[];
      this.selectedendDateProps=[];
      this.selectedstartDateProps=[];
      this.selectedmatAutoCompleteProps=[];
      this.selectedMatDividerProps = [];
      this.selectedMatToolbarProps = [];
      this.selectedMatToolbarRowProps = [];
      this.selectedMatSlideToggleProps =[];
      this.selectedFlexProperties=[];
      this.selectedFlexLeft=[];
      this.selectedFlexRight=[];
      this.selectedMatSpinnerProps = [];
      this.selectedMatIconProps = [];
      this.selectedMatCardProps = [];
      this.selectedbasicchiplistProps=[];
      this.selectedchipProps=[];
      this.selectedchipInputProps=[];
      this.selectedFxFlexAlign=[];
      this.selectedFxFlexOffset=[];
      this.selectedFxFlexOrder=[];
      this.selectedFxFlex=[];
      this.selectedFxFlexFill=[];
      this.selectedFxLayoutGap=[];
      this.selectedFxLayoutWrapping=[];
      this.selectedFxLayoutDir=[];
      this.selectedFxLayoutAlignH=[];
      this.selectedFxLayoutAlignV=[];
      this.selectedaccessibilityArray= [];
      this.selectedField = this.service.selectedField;
      this.panelsArray = [];
      this.matDialog.closeAll();
      console.log('selectedField >>', this.selectedField);
      if(this.selectedField?.type=="datePicker"){
        let panels = this.datePickerWidget.getPanels();
        let datepickerOrRangePicker = this.selectedField.pickerOrRange==='datePicker'?true:false;
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillDatePickerPanels(panels,props,this.selectedField,datepickerOrRangePicker);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="agGrid"){
        let panels = agGridWidget.getPanels();
        let enterpriseOrNot = this.selectedField.enterpriseOrNot==='Enterprise'?true:false;
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedGridPanels=this.fillGridPanels(panels,props,this.selectedField,enterpriseOrNot);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);

      }
      else if(this.selectedField?.type=="table"){
        let panels = this.tableWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'table');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="icon"){
        let panels = this.iconWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillIconPanels(panels,props,this.selectedField);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="button"){
        let panels = this.buttonWidget.getPanels();
        let menuList = this.getMenuList();
        let props = [];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillButtonPanels(panels,props,this.selectedField, menuList);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="radioButton"){
        let panels = this.radioButtonWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField, "RadioButton");
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type === "buttonToggle"){
        let panels = this.buttonToggleWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'MatButtonToggleGroup');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="badge"){
        let panels = this.badgeWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillButtonPanels(panels,props,this.selectedField);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="input"){
        let panels = this.inputWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'Input');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if (['dialog', 'bottomSheet', 'snackbar', 'div'].includes(this.selectedField?.type)) {
        this.fillWidgetSpecificPanels(this.selectedField?.type);
      }
      else if(this.selectedField?.type=="tree"){
        let panels = this.treeWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'MatTree');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="menu"){
        let panels = this.menuWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField, "MatMenuTrigger");
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="toolbar"){
        let panels = this.toolbarWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'Toolbar');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="toolbarRow"){
        let panels = this.toolbarWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'ToolbarRow');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="tooltip"){
        let panels = this.tooltipWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillButtonPanels(panels,props,this.selectedField);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="textArea"){
        let panels = this.textareaWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'TextArea');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="autoComplete"){
        let panels = this.autocompleteWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        props.forEach(prop=>{
          if(prop.functype){
            prop.options=this.functionArray;
          }
        })
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'AutoComplete');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="checkbox"){
        let panels = this.checkboxWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        props.forEach(prop=>{
          if(prop.functype){
            prop.options=this.functionArray;
          }
        })
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'Checkbox');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="chiplist"){
        let panels = this.chiplistWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'Chiplist');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="select"){
        let panels = this.selectWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'Select');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="checkbox"){
        let panels = this.checkboxWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'Checkbox');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if(this.selectedField?.type=="card"){
        let panels = this.cardWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillCardPanels(panels,props,this.selectedField,'Card');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="img"){
        let panels = this.imageWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if (this.selectedField?.type == "stepper") {
        let panels = this.stepperWidget.getPanels();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillSingleTagPanels(panels, props, this.selectedField, 'MatStepper');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="step"){
        let panels = this.stepWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'Icon');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if (this.selectedField?.type == "matList") {
        let panels = this.matListWidget.getPanels(this.selectedField.objectType);
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillPanels(panels,props,this.selectedField,'MatList');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="slider"){
        let panels = this.sliderWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if(this.selectedField?.type=="progressBar"){
        let panels = this.progressBarWidget.getPanels();
        let props=[];
        this.propTypes.forEach(element => {
          if(this.selectedField[element]){
            props=props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels=this.fillSingleTagPanels(panels,props,this.selectedField,'');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if (this.selectedField?.type == "toggle") {
        let panels = this.slideToggleWidget.getPanels();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillPanels(panels, props, this.selectedField, 'Toggle');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "tab") {
        let panels = this.tabWidget.getPanels(this.selectedField?.childType);
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        let tag = this.selectedField?.childType == 'tab' ? '' : 'Anchor'
        this.selectedPanels = this.fillTabPanels(panels, props, tag);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "tabGroup") {
        let panels = this.tabGroupWidget.getPanels(this.selectedField?.tabOrNav);
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        let tag = this.selectedField?.tabOrNav == 'tabNav' ? 'TabNav' : ''
        this.selectedPanels = this.fillTabGroupPanels(panels, props, tag);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "matExpansionPanel") {
        let panels = this.panelWidget.getPanels();
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillPanels(panels, props, this.selectedField, 'MatExpansionPanel');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "accordion") {
        let panels = this.accordionWidget.getPanels();
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillSingleTagPanels(panels, props, this.selectedField, '');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "sideNav") {
        let panels = this.componentMapper.componentMapper['sideNav'].getPanels(this.selectedField?.sideNavOrDrawer);
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        let tag = this.selectedField?.sideNavOrDrawer == 'sideNav' ? 'SideNav' : 'Drawer';
        this.selectedPanels = this.fillSideNavPanels(panels, props, this.selectedField, tag);
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "fileUploader") {
        let panels = this.componentMapper.componentMapper['fileUploader'].getPanels(this.selectedField?.sideNavOrDrawer);
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillSingleTagPanels(panels, props, this.selectedField, "");
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (this.selectedField?.type == "spinner") {
        let panels = this.componentMapper.componentMapper['spinner'].getPanels();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillSingleTagPanels(panels, props, this.selectedField, "");
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }  
      else if (["h1", "h2", "h3", "h4", "h5", "h6", "span", "p"].includes(this.selectedField?.type)) {
        let panels = this.componentMapper.componentMapper[this.selectedField?.type].getPanels(this.selectedField?.type);
        this.updateGlobalPropertiesTagList();
        let props = [];
        this.propTypes.forEach(element => {
          if (this.selectedField[element]) {
            props = props.concat(this.selectedField[element])
          }
        });
        this.selectedPanels = this.fillSingleTagPanels(panels, props, this.selectedField, '');
        this.panelsArray = JSON.parse(JSON.stringify(this.selectedPanels));
        this.form = this.createControl(this.selectedField);
      }
      else if (this.selectedField?.properties.length) {
        for (let i = 0; i < this.selectedField.properties.length; i++) {
          if (this.selectedField.properties[i].propType === 'globalChangerProp'){
            this.top = [];
            this.top[0]=this.service.updateTagsList(this.selectedField,i,'tagGlobal');
            console.log('globalChangerProp >> >>', this.top)
          }
          if (this.selectedField.properties[i].propType === 'accessChangerProp'){
            this.accessibilityChanger = [];
            this.accessibilityChanger.push(this.selectedField.properties[i]);
          }
          if(!['input'].includes(this.selectedField.type) && this.selectedField.properties[i].propType === 'flexChangerProp'){
            this.flexTop = [];
            this.flexTop[0] = this.service.updateTagsListFlex(this.selectedField,i);
            //this.flexTop.push(this.selectedField.properties[i]);

          }
        
      }
    }
      let tagName = '';
      let tagNameAccess = '';
      const tagList = ['Card', 'Image', 'Chiplist', 'ProgressSpinner', 'Dialog','BottomSheet', 'Snackbar',
       'Input', 'AutoComplete', 'Button', 'Divider', 'Accordion', 'Icon','MatButtonToggleGroup', 'MatButtonToggle','Toolbar','ToolbarRow',
        'TextArea','MatToggle', 'RadioButton', 'Select', 'Datepicker', 'MatTab',
        'MatExpansionPanel', 'Toggle', 'MatCheckbox', 'Step','MatStepper','Form','SideNav','MatTable','TabGroup','MatList','SimpleList','ActionList','NavigationList','SelectionList']

      if (this.selectedField && tagList.includes(this.selectedField['tagGlobal'])) {
        tagName = '';
        if (this.selectedField['tagGlobal'] == 'Input' && this.selectedField.type == 'autoComplete') {
          tagName = "Input"
        }
        else if (['MatButtonToggle', 'MatButtonToggleGroup','Toolbar','ToolbarRow','MatList','SimpleList','ActionList','NavigationList','SelectionList'].includes(this.selectedField['tagGlobal'])) {
          tagName = this.selectedField['tagGlobal'];
        }
        if (this.selectedField['tagAccess']) {
          tagNameAccess = '';
          tagNameAccess = this.selectedField['tagAccess'];
        }
        else if (['Icon', 'Input', 'Toggle'].includes(this.selectedField['tagGlobal']) && this.selectedField.type == 'datePicker') {
          tagName = this.selectedField['tagGlobal'];
        }

      }
      else if (this.selectedField &&  this.selectedField['tagGlobal']) {
        tagName = this.selectedField['tagGlobal'];
      }
      if (this.selectedField &&  this.selectedField['tagAccess']) {
        tagNameAccess = '';
        tagNameAccess = this.selectedField['tagAccess'];
      }
        let tagNameFlex = '';
        const tagListFlex = ['Card', 'Image', 'Chiplist', 'ProgressSpinner','MatButtonToggleGroup', 'MatButtonToggle','Toolbar','ToolbarRow',
         'Input', 'AutoComplete', 'Button', 'Divider', 'Accordion', 'Icon',
          'TextArea','MatToggle', 'RadioButton', 'Select', 'Datepicker', 'MatTab','MatList','SimpleList','ActionList','NavigationList','SelectionList',
          'MatExpansionPanel', 'Toggle', 'MatCheckbox', 'Step','MatStepper','Form','SideNav','MatTable','TabGroup']
  
        if (this.selectedField && tagListFlex.includes(this.selectedField['tagFlex'])) {
          tagNameFlex = '';
          if (this.selectedField['tagFlex'] == 'Input' && this.selectedField.type == 'autoComplete') {
            tagNameFlex = "Input"
          }
          else if (['Icon', 'Button'].includes(this.selectedField['tagFlex']) && this.selectedField.type == 'step') {
            tagNameFlex = this.selectedField['tagFlex'];
          }
          else if (['Icon', 'Input', 'Toggle'].includes(this.selectedField['tagFlex']) && this.selectedField.type == 'datePicker') {
            tagNameFlex = this.selectedField['tagFlex'];
          }
        }
        else if (this.selectedField && this.selectedField['tagFlex']) {
          tagNameFlex = this.selectedField['tagFlex'];
        }
        if (this.selectedField) {
          if (this.selectedField.properties) {
            if (this.selectedField.properties.length) {
              for (let i = 0; i < this.selectedField.properties.length; i++) {
                if (!['tree',"h1", "h2", "h3", "h4", "h5", "h6", "span", "p",'matList', 'checkbox', 'radioButton', "button", "icon", "datePicker", "input", 'textArea', 'autoComplete', 'chiplist', 'card', 'img', 'step', 'select',
                  'MatButtonToggleGroup', 'toolbar', 'toolbarRow', 'MatButtonToggle', 'MatList', 'SimpleList', 'ActionList', 'NavigationList', 'SelectionList', 'toggle',
                  'tabGroup', 'tab', 'matExpansionPanel', 'accordion', 'sideNav', 'stepper', 'spinner'].includes(this.selectedField.type)) {
                  this.service.globalProptypes.forEach(prop => {
                    this.changeGlobalTag(this.selectedField.properties[i], prop.type, tagName, this.selectedField);
                  });
                  this.service.flexProptypes.forEach(prop => {
                    this.changeFlexChildTag(this.selectedField.properties[i], prop.arrName, prop.type, tagNameFlex, this.selectedField);
                    this.fxflexorderprops = [];
                    this.fxflexprops = [];
                    this.flexprops = [];
                    this.fxflexoffsetprops = [];
                    this.fxflexalignprops = [];
                  });

                  if (this.selectedField.properties[i].propType === 'matBadgeProp') {
                    if (this.headings.includes(this.selectedField.type)) {
                      this.selectedbadgeattributeArray.push(this.selectedField.properties[i]);
                    }
                  }

                  if (this.selectedField.properties[i].propType === 'matTooltipProp') {
                    if (this.headings.includes(this.selectedField.type)) {
                      this.selectedTooltipAttributeArray.push(this.selectedField.properties[i]);
                    }
                  }
                  if (this.selectedField.properties[i].propType === 'attribute') {
                    // if (this.selectedField.properties[i].name === 'disabled' && this.selectedField.type === "datePicker" && this.selectedField.pickerOrRange === "dateRangePicker") {
                    //   this.selectedDatePickerProps.push(this.selectedField.properties[i]);
                    // }
                    if ((this.selectedField.properties[i].name === 'readonly' || this.selectedField.properties[i].name === 'disabled' || this.selectedField.properties[i].name === "formControl") && this.selectedField.type === "datePicker" && this.selectedField.pickerOrRange === "dateRangePicker") {
                      // const index = this.selectedattributeArray.indexOf(this.selectedField.properties[i], 0);
                      // if (index > -1) {
                      //   this.selectedattributeArray.splice(index, 1);
                      // }
                    }
                    else {
                      if (['addSideNavLeft', 'addSideNavRight', 'addSideNavContent'].includes(this.selectedField.properties[i].changeableKey) && this.selectedField.sideNavOrDrawer === "drawer") {
                        this.selectedField.properties[i].label = this.selectedField.properties[i].label.replace('sideNav', 'Drawer');
                        this.selectedattributeArray.push(this.selectedField.properties[i]);
                      }
                      else if (['addSideNavLeft', 'addSideNavRight', 'addSideNavContent'].includes(this.selectedField.properties[i].changeableKey) && this.selectedField.sideNavOrDrawer === "sideNav") {
                        this.selectedField.properties[i].label = this.selectedField.properties[i].label.replace('Drawer', 'sideNav');
                        this.selectedattributeArray.push(this.selectedField.properties[i]);
                      }
                      else {
                        // if ((this.selectedField.type === "datePicker") && this.selectedField.tagGlobal === 'MatFormField') {
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        // else if(this.selectedField.type === "autoComplete" && this.selectedField.tagGlobal === 'Input'){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        // else if(this.selectedField.type === "step" && this.selectedField.tagGlobal === 'Step'){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        if (this.selectedField.type === "sideNav") {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        // else if(this.selectedField.properties[i].name === "inputValue" && this.selectedField.type == 'input' && this.selectedField.tagGlobal === "Input"){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        // else if(this.selectedField.type == 'select' && this.selectedField.tagGlobal === "Select"){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        else if(this.selectedField.type === 'flexLayout'){
                          if (this.selectedField.properties[i].name == 'matLine') {
                            if (this.selectedField.properties[i].insideList) {
                              this.selectedattributeArray.push(this.selectedField.properties[i]);
                            }
                          }
                          else {
                            this.selectedattributeArray.push(this.selectedField.properties[i]);
                          }
                        }
                        else if (this.selectedField.type === 'accordion') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        else if (this.selectedField.type === 'form') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        // else if(this.selectedField.type === 'img'){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        else if (this.selectedField.type === 'divider') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        else if (this.selectedField.type === 'toolbar') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        else if (this.selectedField.type === 'spinner') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        // else if(this.selectedField.type === 'icon'){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // // }
                        // // else if(this.selectedField.type === 'textArea' &&  this.selectedField.tagGlobal === "MatFormField" && this.selectedField.properties[i].name === "formControl"){
                        // //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        else if (this.selectedField.type === 'toggle' && this.selectedField.tagGlobal === "Toggle" && this.selectedField.properties[i].name === "formControl") {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        // else if(this.selectedField.type === 'chiplist' &&  this.selectedField.tagGlobal === "MatFormField" && this.selectedField.properties[i].name === "formControl"){
                        //   this.selectedattributeArray.push(this.selectedField.properties[i]);
                        // }
                        else if (this.selectedField.type == 'page' && this.selectedField.properties[i].propType == 'attribute') {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                        else if (this.headings.includes(this.selectedField.type)) {
                          this.selectedattributeArray.push(this.selectedField.properties[i]);
                        }
                      }
                    }

                  }
                  // if (this.selectedField.properties[i].propType === 'cardProps') {
                  //   this.selectedattributeArray.push(this.selectedField.properties[i]);

                  // }

                  else if (this.selectedField.properties[i].propType === 'containerfxFlexAlignStyle') {
                    if (
                      this.selectedField.type === 'icon' || this.selectedField.type === 'accordion' || this.selectedField.type === 'flexLayout'
                      || this.selectedField.type === 'form' || this.selectedField.type === 'divider' || this.selectedField.type === 'page'
                      || this.selectedField.type === 'spinner' || this.selectedField.type === 'toolbar' || this.headings.includes(this.selectedField.type)
                    ) {
                      this.selectedFxFlexAlign.push(this.selectedField.properties[i]);
                    }

                  }
                  else if (this.selectedField.properties[i].propType === 'containerfxFlexStyle') {
                    if (this.selectedField.type === 'icon' || this.selectedField.type === 'accordion' || this.selectedField.type === 'flexLayout'
                      || this.selectedField.type === 'form' || this.selectedField.type === 'toolbar' || this.selectedField.type === 'divider' || this.selectedField.type === 'page'
                      || this.selectedField.type === 'spinner' || this.headings.includes(this.selectedField.type)) {
                      this.selectedFxFlex.push(this.selectedField.properties[i]);
                    }

                  }
                  else if (this.selectedField.properties[i].propType === 'containerfxFlexOffsetStyle') {
                    if (this.selectedField.type === 'icon' || this.selectedField.type === 'accordion' || this.selectedField.type === 'flexLayout'
                      || this.selectedField.type === 'form' || this.selectedField.type === 'toolbar' || this.selectedField.type === 'divider' || this.selectedField.type === 'page'
                      || this.selectedField.type === 'spinner' || this.headings.includes(this.selectedField.type)) {
                      this.selectedFxFlexOffset.push(this.selectedField.properties[i]);
                    }

                  }
                  else if (this.selectedField.properties[i].propType === 'containerfxFlexOrderStyle') {
                    if (this.selectedField.type === 'icon' || this.selectedField.type === 'accordion' || this.selectedField.type === 'flexLayout'
                      || this.selectedField.type === 'form' || this.selectedField.type === 'toolbar' || this.selectedField.type === 'divider' || this.selectedField.type === 'page'
                      || this.selectedField.type === 'spinner' || this.headings.includes(this.selectedField.type)) {
                      this.selectedFxFlexOrder.push(this.selectedField.properties[i]);
                    }

                  }
                  else if (this.selectedField.properties[i].propType === 'containerfxFlexFillStyle') {
                    if (this.selectedField.type === 'icon' || this.selectedField.type === 'accordion' || this.selectedField.type === 'flexLayout'
                      || this.selectedField.type === 'form' || this.selectedField.type === 'toolbar' || this.selectedField.type === 'divider' || this.selectedField.type === 'page'
                      || this.selectedField.type === 'spinner' || this.headings.includes(this.selectedField.type)) {
                      this.selectedFxFlexFill.push(this.selectedField.properties[i]);
                    }

                  }
                  else if (this.selectedField.properties[i].propType === 'containerfxLayoutGapStyle') {
                    this.selectedFxLayoutGap.push(this.selectedField.properties[i]);

                  }
                  if (this.selectedField.properties[i].propType === 'containerfxLayoutDirStyle') {
                    this.selectedFxLayoutDir.push(this.selectedField.properties[i]);

                  }
                  if (this.selectedField.properties[i].propType === 'containerfxLayoutWrapStyle') {
                    this.selectedFxLayoutWrapping.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'containerfxLayoutAlignHStyle') {
                    this.selectedFxLayoutAlignH.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'containerfxLayoutAlignVStyle') {
                    this.selectedFxLayoutAlignV.push(this.selectedField.properties[i]);
                  }
                  // if (this.selectedField.type === "autoComplete" && this.selectedField.properties[i].propType === 'matInputProp') {
                  //   this.selectedmatInputProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'matTableProps') {
                    if (this.selectedField.properties[i].name === "trackBy" || this.selectedField.properties[i].name === "when") {
                      this.selectedField.properties[i].options = this.functionArray;
                    }

                    this.selectedTableProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'matTablePaginationProps') {
                    if (this.selectedField.properties[i].name === "page") {
                      this.selectedField.properties[i].options = this.functionArray;
                    }
                    this.selectedPaginationProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'additionalHeadersFooters') {
                    this.selectedadditionalHeadersFooters.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'matNoDataRow') {
                    this.selectedmatNoDataRow.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'matFooterRowDef') {
                    this.selectedmatFooterRowDef.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "matTable" && this.selectedField.properties[i].propType === 'matHeaderRowDef') {
                    this.selectedmatHeaderRowDef.push(this.selectedField.properties[i]);
                  }
                  // else if (this.selectedField.properties[i].propType === 'matButtonProp') {
                  //   this.selectedmatButtonProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'matStepperProps') {
                    this.selectedmatStepperProps.push(this.selectedField.properties[i]);
                  }
                  // if (this.selectedField.properties[i].propType === 'matStepProps') {
                  //   this.selectedmatStepProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'tabGroupProps' || this.selectedField.properties[i].propType === 'selectedProps' && this.selectedField.tabOrNav == "tabGroup") {
                    this.selectedmatTabGroupProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'navGroupProps' || this.selectedField.properties[i].propType === 'selectedProps' && this.selectedField.tabOrNav == "tabNav") {
                    this.selectedmatNavGroupProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'matNavProps' || this.selectedField.properties[i].propType === 'selectedProps' && this.selectedField.childType == "nav") {
                    this.selectedmatNavProps.push(this.selectedField.properties[i]);
                  } 
                  if (this.selectedField.properties[i].propType === 'matNavPanelProps') {
                    this.selectedmatNavPanelProps.push(this.selectedField.properties[i]);
                  } 
                  if (this.selectedField.properties[i].propType === 'matTabProps' || this.selectedField.properties[i].propType === 'selectedProps' && this.selectedField.childType == "tab") {
                    this.selectedmatTabProps.push(this.selectedField.properties[i]);
                  }
                  // if (this.selectedField.properties[i].propType === 'matStepPropsIcon' && ['state', 'iconType'].includes(this.selectedField.properties[i].changeableKey)) {
                  //   this.selectedmatStepPropsIcons.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.iconType === 'fontLigature' && this.selectedField.properties[i].propType === 'matStepPropsIcon' && this.selectedField.properties[i].changeableKey === "icon") {
                  //   this.selectedmatStepPropsIcons.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.iconType === 'svgIcon' && this.selectedField.properties[i].propType === 'matStepPropsIcon' && this.selectedField.properties[i].changeableKey === "svgIcon") {
                  //   this.selectedmatStepPropsIcons.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.iconType === 'fontGlyph' && this.selectedField.properties[i].propType === 'matStepPropsIcon' && ['iconFont', 'fontSet'].includes(this.selectedField.properties[i].changeableKey)) {
                  //   this.selectedmatStepPropsIcons.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'matExpansionPanelProps') {
                    this.selectedmatExpansionPanelProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'matToolbarProps') {
                    this.selectedMatToolbarProps.push(this.selectedField.properties[i]);
                  }
                  //if (this.selectedField.properties[i].propType === 'matCheckProp') {
                  //  this.selectedmatCheckProps.push(this.selectedField.properties[i]);
                  //}
                  // if (this.selectedField.type === "select" && this.selectedField.properties[i].propType === 'selectedProps') {
                  //   if (this.selectedField.properties[i].name === "compareWith" || this.selectedField.properties[i].name === "sortComparator") {
                  //     this.selectedField.properties[i].options = this.functionArray;
                  //   }
                  //   this.selectedmatSelectProps.push(this.selectedField.properties[i]);
                  // // }
                  // // if (this.selectedField.type === "textArea" && this.selectedField.properties[i].propType === 'selectedProps') {
                  // //   this.selectedTextAreaProps.push(this.selectedField.properties[i]);
                  // }
                  else if (this.headings.includes(this.selectedField.type) && this.selectedField.properties[i].propType === 'headingProps') {
                    this.selectedheadingProps.push(this.selectedField.properties[i]);
                  }
                  else if (['matSubheader', 'matLine'].includes(this.selectedField.properties[i].changeableKey) && this.selectedField.properties[i].insideList) {
                    this.selectedheadingProps.push(this.selectedField.properties[i]);
                  }
                  else if (this.selectedField.properties[i].propType === 'matRadioButtonProp') {
                    this.selectedmatRadioButtonProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.properties[i].propType === 'matRadioLayout') {
                    this.selectedmatRadioLayout.push(this.selectedField.properties[i]);
                  }
                  // else if ((this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'selectedProps')
                  //   || (this.selectedField.type === "datePicker" && this.selectedField.pickerOrRange === "dateRangePicker" && this.selectedField.properties[i].propType === 'rangeInputProp')) {
                  //   if ((this.selectedField.properties[i].name === 'matDatepicker' || this.selectedField.properties[i].name === 'dateValue' || this.selectedField.properties[i].name === 'placeholder') && this.selectedField.pickerOrRange === "dateRangePicker") {
                  //     const index = this.selectedDatePickerProps.indexOf(this.selectedField.properties[i], 0);
                  //     if (index > -1) {
                  //       this.selectedDatePickerProps.splice(index, 1);
                  //     }
                  //   }
                  //   else {
                  //     if (this.selectedField.properties[i].name === "dateFilter") {
                  //       this.selectedField.properties[i].options = this.functionArray;
                  //     }
                  //     this.selectedDatePickerProps.push(this.selectedField.properties[i]);
                  //   }
                  // }
                  // else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'matDatePickerProps') {
                  //   if (this.selectedField.properties[i].name === "dateClass" || this.selectedField.properties[i].name === "calendarClass") {
                  //     this.selectedField.properties[i].options = this.functionArray;
                  //   }
                  //   this.selectedmatDatePickerProps.push(this.selectedField.properties[i]);
                  // } else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'matToggleProps') {
                  //   this.selectedmatToggleProps.push(this.selectedField.properties[i]);
                  // } else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'actionButtonProps') {
                  //   this.selectedactionButtonProps.push(this.selectedField.properties[i]);
                  // } else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'cancelButtonProps') {
                  //   this.selectedcancelButtonProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'selectiveProperty') {
                    this.selectiveProperty.push(this.selectedField.properties[i]);
                  }
                  // else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'startDateProp') {
                  //   this.selectedstartDateProps.push(this.selectedField.properties[i]);
                  // } else if (this.selectedField.type === "datePicker" && this.selectedField.properties[i].propType === 'endDateProp') {
                  //   this.selectedendDateProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'matAutoCompleteProp' || (this.selectedField.properties[i].propType === 'chipAutoProp' && this.selectedField.objectType === "autocomplete")) {
                    if (this.selectedField.properties[i].name === "filterFunc") {
                      this.selectedField.properties[i].options = this.functionArray;
                    }
                    else if (this.selectedField.properties[i].name === "displayWith") {
                      this.selectedField.properties[i].options = this.functionArray;
                    }
                    if (!(this.selectedField.properties[i].propType === 'matAutoCompleteProp')) {

                      this.selectedmatAutoCompleteProps.push(this.selectedField.properties[i]);
                    }
                  }
                  //  if (this.selectedField.properties[i].propType === 'chipProp' || (this.selectedField.properties[i].propType === 'chipPropI' && (this.selectedField.objectType === 'input' || this.selectedField.objectType === 'autocomplete'))) {
                  //     this.selectedchipProps.push(this.selectedField.properties[i]);
                  //   }
                  // if (this.selectedField.properties[i].propType === 'chipInputProp' && (this.selectedField.objectType === 'input' || this.selectedField.objectType === 'autocomplete')) {
                  //   this.selectedchipInputProps.push(this.selectedField.properties[i]);
                  // }
                  if (this.selectedField.properties[i].propType === 'chiplistProp' || (this.selectedField.properties[i].propType === 'chiplistPropI' && (this.selectedField.objectType === "input" || this.selectedField.objectType === "autocomplete"))) {
                    if (this.selectedField.properties[i].name === "compareWith") {
                      this.selectedField.properties[i].options = this.functionArray;
                    }
                    // if (!this.selectedField.properties[i].name.includes('ariaOrientation'))
                    //   this.selectedbasicchiplistProps.push(this.selectedField.properties[i]);
                  }

                  if (this.selectedField.type === "divider" && this.selectedField.properties[i].propType === 'matDividerProp') {
                    this.selectedMatDividerProps.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "toggle" && this.selectedField.properties[i].propType === 'matSlideToggleProps') {
                    this.selectedMatSlideToggleProps.push(this.selectedField.properties[i]);
                  }
                  else if (this.selectedField.type === "sideNav" && (this.selectedField.properties[i].propType === "flexProps")) {
                    this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  }
                  if (this.selectedField.type === "sideNav" && this.selectedField.container === "container" && this.selectedField.properties[i].propType.includes("sideNavcontainer")) {
                    if (this.selectedField.sideNavOrDrawer === 'drawer') {
                      this.selectedField.properties[i].label = this.selectedField.properties[i].label.replace('SideNav', 'Drawer');
                      this.selectedFlexProperties.push(this.selectedField.properties[i]);
                    }
                    else if (this.selectedField.sideNavOrDrawer === 'sideNav') {
                      this.selectedField.properties[i].label = this.selectedField.properties[i].label.replace('Drawer', 'SideNav');
                      this.selectedFlexProperties.push(this.selectedField.properties[i]);
                    }
                  }
                  if (this.selectedField.type === "sideNav" && this.selectedField.container === "content" && this.selectedField.properties[i].propType.includes("content")) {
                    this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  }

                  // if (this.selectedField.type === "card" && this.selectedField.properties[i].propType === 'flexProps') {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);

                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "header" && this.selectedField.properties[i].propType.includes("header")) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "footer" && this.selectedField.properties[i].propType.includes("footer")) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "action" && this.selectedField.properties[i].propType.includes("action")) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "content" && this.selectedField.properties[i].propType.includes("content")) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "group" && this.selectedField.properties[i].propType.includes("group")) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.container === "card" && this.selectedField.properties[i].propType.includes("card") && this.selectedField.properties[i].propType.includes('fx')) {
                  //   this.selectedFlexProperties.push(this.selectedField.properties[i]);
                  // }

                  if (this.selectedField.type === "spinner" && this.selectedField.properties[i].propType === 'matSpinnerProp') {
                    this.selectedMatSpinnerProps.push(this.selectedField.properties[i]);
                  }
                  // if (this.selectedField.type === "icon" && this.selectedField.properties[i].propType === 'matIconProp') {
                  //   this.selectedMatIconProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.type === "card" && this.selectedField.properties[i].propType === 'cardProps') {
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsHH' && this.selectedField.headerOrGroup === 'header') {
                  //   this.selectedField.addTitleGroup = false;
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsGG' && this.selectedField.headerOrGroup === 'group') {
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);

                  //   this.selectedField.addHeader = false;
                  //   this.selectedField.directiveImg = false;
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsH' && this.selectedField.addHeader === true && this.selectedField.headerOrGroup === "header") {
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsA' && this.selectedField.addActions === true) {
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsG' && this.selectedField.addTitleGroup === true && this.selectedField.headerOrGroup === "group") {
                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'cardPropsImg' && this.selectedField.directiveImg === true && this.selectedField.headerOrGroup === "header") {

                  //   this.selectedMatCardProps.push(this.selectedField.properties[i]);
                  // }
                  // if (this.selectedField.properties[i].propType === 'chiplistProp') {
                  //   if (this.selectedField.properties[i].name.includes('ariaOrientation') && this.selectedField.matChipListStacked === true) {
                  //     this.selectedbasicchiplistProps.push(this.selectedField.properties[i]);
                  //   }
                  // }
                }
              }
            }
            if (this.selectedField.inputs) {
              if (this.selectedField.inputs.length) {
                for (let i = 0; i < this.selectedField.inputs.length; i++) {
                  if (this.selectedField.inputs[i].propType === 'pageInputs') {
                    this.selectedInputs.push(this.selectedField.inputs[i]);
                  }
                }
              }

            }
            if (this.selectedField.behavior) {
              if (this.selectedField.behavior.length) {
                for (let i = 0; i < this.selectedField.behavior.length; i++) {
                  if (this.selectedField.behavior[i].propType === 'matCheckProp') {
                    this.selectedmatCheckProps.push(this.selectedField.behavior[i]);
                  }
                  else if (this.selectedField.behavior[i].propType === 'matRadioButtonProp') {
                    this.selectedmatRadioButtonProps.push(this.selectedField.behavior[i]);
                  }
                }
              }

            }
            if (this.selectedField.validation) {
              if (this.selectedField.validation.length) {
                for (let i = 0; i < this.selectedField.validation.length; i++) {
                  if (this.selectedField.validation[i].propType === 'matCheckProp') {
                    this.selectedmatCheckProps.push(this.selectedField.validation[i]);
                  }
                  else if (this.selectedField.validation[i].propType === 'matRadioButtonProp') {
                    this.selectedmatRadioButtonProps.push(this.selectedField.validation[i]);
                  }
                }
              }
            }
          }
          if (!['tree',"h1", "h2", "h3", "h4", "h5", "h6", "span", "p",'stepper','matList', "button", "icon", 'input', 'textArea', 'autoComplete', 'chiplist', 'card', 'img', 'step', 'datePicker',
            'select', 'toolbar', 'toolbarRow', 'checkbox', 'radioButton', 'toggle', 'tabGroup', 'matExpansionPanel', 'tab', 'sideNav', 'spinner'].includes(this.selectedField.type) && this.selectedField.accessibility) {
            if (this.selectedField.accessibility.length) {
              for (let i = 0; i < this.selectedField.accessibility.length; i++) {
                if ((this.selectedField.accessibility[i].propType === 'ariaFrom' || this.selectedField.accessibility[i].propType === 'accessibility') && this.selectedField.type!=="radioButton") {
                  this.selectedaccessibilityArray.push(this.selectedField.accessibility[i])
                }
               if(this.selectedField.type=="radioButton") {
                this.changeAccessTag(this.selectedField.accessibility[i], '', 'accessibility', tagNameAccess, this.selectedField);
               }
              }
            }
          }
  
          if (!['tree',"h1", "h2", "h3", "h4", "h5", "h6", "span", "p",'stepper', 'matList', "button", "icon", 'input', 'textArea', 'autoComplete', 'chiplist', 'card', 'img', 'step', 'datePicker',
            'select', 'toolbar', 'toolbarRow', 'checkbox', 'radioButton', 'toggle', 'tabGroup', 'tab', 'matExpansionPanel', 'sideNav', 'spinner'].includes(this.selectedField.type) && this.selectedField.accessibility) {
            if (this.selectedField.accessibility.length) {
              for (let i = 0; i < this.selectedField.accessibility.length; i++) {
                if (this.selectedField.accessibility[i].propType === 'accessibilityNav' && this.selectedField.accessibility[i].label.includes('Left') && this.selectedField.addSideNavLeft === true) {
                  this.selectedaccessibilityArray.push(this.selectedField.accessibility[i])
                }
                if (this.selectedField.accessibility[i].propType === 'accessibilityNav' && this.selectedField.accessibility[i].label.includes('Right') && this.selectedField.addSideNavRight === true) {
                  this.selectedaccessibilityArray.push(this.selectedField.accessibility[i])
                }
                if (this.selectedField.accessibility[i].propType === 'accessibilityNav' && this.selectedField.accessibility[i].label.includes('Content') && this.selectedField.addSideNavContent === true) {
                  this.selectedaccessibilityArray.push(this.selectedField.accessibility[i])
                }
              }
            }
          }
  
          if (!['tree',"h1", "h2", "h3", "h4", "h5", "h6", "span", "p",'stepper', 'matList', "button", "icon", 'input', 'textArea', 'autoComplete', 'chiplist', 'card', 'img', 'step', 'datePicker',
            'select', 'toolbar', 'toolbarRow', 'checkbox', 'radioButton', 'toggle', 'tabGroup', 'tab', 'matExpansionPanel', 'sideNav', 'spinner'].includes(this.selectedField.type) && this.selectedField.accessibility) {
            if (this.selectedField.accessibility.length) {
              for (let i = 0; i < this.selectedField.accessibility.length; i++) {
                if (this.selectedField.accessibility[i].propType === 'accessBtn' && (this.selectedField.btnDirective == 'mat-mini-fab' || this.selectedField.btnDirective == 'mat-fab' || this.selectedField.btnDirective == 'mat-icon-button')) {
                  this.selectedaccessibilityArray.push(this.selectedField.accessibility[i])
                }
              }
            }

            if (this.selectedField.type === "sideNav" && this.selectedField.container === "content") {
              this.getCardProps('content');
            }
            if (this.selectedField.type === "sideNav" && this.selectedField.container === "container") {
              this.getCardProps('sideNavcontainer');
            }
          }
          this.form = this.createControl(this.selectedField);
          if (this.selectedField) {
            if (!['tree',"h1", "h2", "h3", "h4", "h5", "h6", "span", "p",'stepper', 'matList', 'input', 'textArea', 'autoComplete', 'chiplist', 'card', 'img', 'step', 'datePicker', 'select',
              'toolbar', 'toolbarRow', 'checkbox', 'radioButton', 'toggle', 'tabGroup', 'tab', 'matExpansionPanel', 'sideNav', 'spinner'].includes(this.selectedField.type)) {
              this.selectedvalidationArray = this.selectedField.validation;
              this.selectedformFieldProperties = this.selectedField.matFormFieldProperties;
            }
            this.matInputProps = this.selectedmatInputProps;
            this.matTableProps = this.selectedTableProps;
            this.paginationProps = this.selectedPaginationProps;
            this.additionalHeadersFooters = this.selectedadditionalHeadersFooters
            this.matNoDataRow = this.selectedmatNoDataRow;
            this.gridPanels = this.selectedGridPanels;
            this.panels = this.selectedPanels;
            this.matHeaderRowDef = this.selectedmatHeaderRowDef;
            this.matFooterRowDef = this.selectedmatFooterRowDef;
            this.datePickerProps = this.selectedDatePickerProps;
            this.matToggleProps = this.selectedmatToggleProps;
            this.actionButtonProps = this.selectedactionButtonProps;
            this.cancelButtonProps = this.selectedcancelButtonProps;
            this.matdatePickerProps = this.selectedmatDatePickerProps;
            this.matButtonProps = this.selectedmatButtonProps;
            this.matStepperProps = this.selectedmatStepperProps;
            this.matTabGroupProps = this.selectedmatTabGroupProps;
            this.matTabProps = this.selectedmatTabProps;
            this.matNavGroupProps = this.selectedmatNavGroupProps;
            this.matNavProps = this.selectedmatNavProps;
            this.matNavPanelProps = this.selectedmatNavPanelProps;
            this.matStepProps = this.selectedmatStepProps;
            this.matStepPropsIcons = this.selectedmatStepPropsIcons;
            this.matExpansionPanelProps = this.selectedmatExpansionPanelProps;
            this.attributeArray = this.selectedattributeArray;
            this.behaviorArray = this.selectedbehaviorArray;
            this.formFieldProperties = this.selectedformFieldProperties;
            this.matRadioLayout = this.selectedmatRadioLayout;
            this.matAutoCompleteProps = this.selectedmatAutoCompleteProps;
            this.inputs = this.selectedInputs;
            this.matCheckProps = this.selectedmatCheckProps;
            this.matSelectProps = this.selectedmatSelectProps;
            this.matRadioButtonProps = this.selectedmatRadioButtonProps;
            this.startDateProps = this.selectedstartDateProps;
            this.endDateProps = this.selectedendDateProps;
            this.flexProps = this.selectedFlexProperties;
            this.flexLeft = this.selectedFlexLeft;
            this.flexRight = this.selectedFlexRight;
            this.basicchiplistProps = this.selectedbasicchiplistProps;
            this.chipProps = this.selectedchipProps;
            this.chipInputProps = this.selectedchipInputProps;
            this.fxFlexAlign = this.selectedFxFlexAlign;
            this.fxFlexOrder = this.selectedFxFlexOrder;
            this.fxFlexOffset = this.selectedFxFlexOffset;
            this.fxFlex = this.selectedFxFlex;
            this.fxFlexFill = this.selectedFxFlexFill;
            this.fxLayoutGap = this.selectedFxLayoutGap;
            this.matAutoCompleteProps = this.selectedmatAutoCompleteProps;
            this.validationArray = this.selectedvalidationArray;
            this.startDateProps = this.selectedstartDateProps;
            this.endDateProps = this.selectedendDateProps;
            this.matDividerProps = this.selectedMatDividerProps;
            this.matToolbarProps = this.selectedMatToolbarProps;
            this.matSlideToggleProps = this.selectedMatSlideToggleProps;
            this.flexProps = this.selectedFlexProperties;
            this.flexLeft = this.selectedFlexLeft;
            this.flexRight = this.selectedFlexRight;
            this.matSpinnerProps = this.selectedMatSpinnerProps;
            this.matIconProps = this.selectedMatIconProps;
            this.matCardProps = this.selectedMatCardProps;
            this.basicchiplistProps = this.selectedbasicchiplistProps;
            this.chipProps = this.selectedchipProps;
            this.chipInputProps = this.selectedchipInputProps;
            this.fxFlexAlign = this.selectedFxFlexAlign;
            this.fxFlex = this.selectedFxFlex;
            this.fxFlexOrder = this.selectedFxFlexOrder;
            this.fxFlexOffset = this.selectedFxFlexOffset;
            this.fxFlexFill = this.selectedFxFlexFill;
            this.fxLayoutGap = this.selectedFxLayoutGap;
            this.fxLayoutDir = this.selectedFxLayoutDir;
            this.fxLayoutWrapping = this.selectedFxLayoutWrapping;
            this.fxLayoutAlignH = this.selectedFxLayoutAlignH;
            this.fxLayoutAlignV = this.selectedFxLayoutAlignV;
            this.fxLayoutGap1 = this.selectedFxLayoutGap1;
            this.fxLayoutDir1 = this.selectedFxLayoutDir1;
            this.fxLayoutWrapping1 = this.selectedFxLayoutWrapping1;
            this.fxLayoutAlignH1 = this.selectedFxLayoutAlignH1;
            this.fxLayoutAlignV1 = this.selectedFxLayoutAlignV1;
            this.accessibilityArray = this.selectedaccessibilityArray;
          } else {
            this.selectedvalidationArray = [];
            this.selectedbehaviorArray = [];
            this.selectedformFieldProperties = [];
            this.selectedaccessibilityArray = [];
          }
          this.matInputProps = this.selectedmatInputProps;
          this.matTableProps = this.selectedTableProps;
          this.paginationProps = this.selectedPaginationProps;
          this.additionalHeadersFooters = this.selectedadditionalHeadersFooters
          this.matNoDataRow = this.selectedmatNoDataRow;
          this.gridPanels = this.selectedGridPanels;
          this.panels = this.selectedPanels;
          this.matHeaderRowDef = this.selectedmatHeaderRowDef;
          this.matFooterRowDef = this.selectedmatFooterRowDef;
          this.datePickerProps = this.selectedDatePickerProps;
          this.matToggleProps = this.selectedmatToggleProps;
          this.actionButtonProps = this.selectedactionButtonProps;
          this.cancelButtonProps = this.selectedcancelButtonProps;
          this.matdatePickerProps = this.selectedmatDatePickerProps;
          this.matButtonProps = this.selectedmatButtonProps;
          this.matStepperProps = this.selectedmatStepperProps;
          this.matTabGroupProps = this.selectedmatTabGroupProps;
          this.matTabProps = this.selectedmatTabProps;
          this.matNavGroupProps = this.selectedmatNavGroupProps;
          this.matNavProps = this.selectedmatNavProps;
          this.matNavPanelProps = this.selectedmatNavPanelProps;
          this.matStepProps = this.selectedmatStepProps;
          this.matStepPropsIcons = this.selectedmatStepPropsIcons;
          this.matExpansionPanelProps = this.selectedmatExpansionPanelProps;
          this.attributeArray = this.selectedattributeArray;
          this.behaviorArray = this.selectedbehaviorArray;
          this.formFieldProperties = this.selectedformFieldProperties;
          this.matRadioLayout = this.selectedmatRadioLayout;
          this.matAutoCompleteProps = this.selectedmatAutoCompleteProps;
          this.inputs = this.selectedInputs;
          this.matCheckProps = this.selectedmatCheckProps;
          this.matSelectProps = this.selectedmatSelectProps;
          this.matRadioButtonProps = this.selectedmatRadioButtonProps;
          this.startDateProps = this.selectedstartDateProps;
          this.endDateProps = this.selectedendDateProps;
          this.flexProps = this.selectedFlexProperties;
          this.flexLeft = this.selectedFlexLeft;
          this.flexRight = this.selectedFlexRight;
          this.basicchiplistProps = this.selectedbasicchiplistProps;
          this.chipProps = this.selectedchipProps;
          this.chipInputProps = this.selectedchipInputProps;
          this.fxFlexAlign = this.selectedFxFlexAlign;
          this.fxFlexOrder = this.selectedFxFlexOrder;
          this.fxFlexOffset = this.selectedFxFlexOffset;
          this.fxFlex = this.selectedFxFlex;
          this.fxFlexFill = this.selectedFxFlexFill;
          this.fxLayoutGap = this.selectedFxLayoutGap;
          this.matAutoCompleteProps = this.selectedmatAutoCompleteProps;
          this.validationArray = this.selectedvalidationArray;
          this.startDateProps = this.selectedstartDateProps;
          this.endDateProps = this.selectedendDateProps;
          this.matDividerProps = this.selectedMatDividerProps;
          this.matToolbarProps = this.selectedMatToolbarProps;
          this.matSlideToggleProps = this.selectedMatSlideToggleProps;
          this.flexProps = this.selectedFlexProperties;
          this.flexLeft = this.selectedFlexLeft;
          this.flexRight = this.selectedFlexRight;
          this.matSpinnerProps = this.selectedMatSpinnerProps;
          this.matIconProps = this.selectedMatIconProps;
          this.matCardProps = this.selectedMatCardProps;
          this.basicchiplistProps = this.selectedbasicchiplistProps;
          this.chipProps = this.selectedchipProps;
          this.chipInputProps = this.selectedchipInputProps;
          this.fxFlexAlign = this.selectedFxFlexAlign;
          this.fxFlex = this.selectedFxFlex;
          this.fxFlexOrder = this.selectedFxFlexOrder;
          this.fxFlexOffset = this.selectedFxFlexOffset;
          this.fxFlexFill = this.selectedFxFlexFill;
          this.fxLayoutGap = this.selectedFxLayoutGap;
          this.fxLayoutDir = this.selectedFxLayoutDir;
          this.fxLayoutWrapping = this.selectedFxLayoutWrapping;
          this.fxLayoutAlignH = this.selectedFxLayoutAlignH;
          this.fxLayoutAlignV = this.selectedFxLayoutAlignV;
          this.fxLayoutGap1 = this.selectedFxLayoutGap1;
          this.fxLayoutDir1 = this.selectedFxLayoutDir1;
          this.fxLayoutWrapping1 = this.selectedFxLayoutWrapping1;
          this.fxLayoutAlignH1 = this.selectedFxLayoutAlignH1;
          this.fxLayoutAlignV1 = this.selectedFxLayoutAlignV1;
          this.accessibilityArray = this.selectedaccessibilityArray;
          this.headingProps = this.selectedheadingProps;
        } else {
          this.selectedvalidationArray = [];
          this.selectedbehaviorArray = [];
          this.selectedformFieldProperties = [];
          this.selectedaccessibilityArray = [];
        }
     })
  }
  openPropertiesRendererModal(dataToPass) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.data = dataToPass;
    dialogConfig.hasBackdrop = false;
    dialogConfig.width = "19%";
    dialogConfig.height = "85%";
    dialogConfig.panelClass = 'custom-dialog-container';
    const dialogRef = this.matDialog.open(PropertiesRendererComponent, dialogConfig);
    if(this.matDialog.openDialogs.length>1){
      let lastIndex = this.matDialog.openDialogs.length-1;
      this.matDialog.openDialogs.forEach((dialog,i)=>{
        if(lastIndex!==i){
          dialog.addPanelClass(['cdk-visually-hidden','hide']);
        }
      })
    }
  }
  getNestedPanelValues(panel){
    let props=[];
    panel.nestedPanels.forEach(nPanel => {
      nPanel?.value?.forEach(prop => {
        props.push(prop);
      });
    });
    return props;
  }
  openPanel(panel){
    let panels = agGridWidget.getGridNestedPanels();
    let props = this.getNestedPanelValues(panel);
    let dataToPass={
      name:'',
      props:props,
      value:[],
      panels:panels,
    }
    this.openPropertiesRendererModal(dataToPass);
  }
  openPanelNested(field,tag){
    if(field.type==='datePicker' && ['Apply','Cancel'].includes(tag)){
      this.openWidgetPanel(field,tag,'button');
    }
    if(field.type=="datePicker" && ['IconToggle','IconPrefix','IconSuffix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="button" && ['IconButton','PostIconButton'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="menu" && ['IconButton','PostIconButton'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="input" && ['IconSuffix','IconPrefix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if (field.type == "matList" && ['ListItemIcon'].includes(tag)){
      this.openWidgetPanel(field,'ListItemIcon','icon');
    }
    if(field.type=="matList" && ['ListAvatar'].includes(tag)){
      this.openWidgetPanel(field,'ListAvatar','image');
    }
    if(field.type=="select" && ['IconSuffix','IconPrefix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="textArea" && ['IconSuffix','IconPrefix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="autoComplete" && ['IconSuffix','IconPrefix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="chiplist" && ['IconSuffix','IconPrefix'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
    if(field.type=="card" && ['CardImage','GroupImage','Avatar'].includes(tag)){
      this.openWidgetPanel(field,tag,'image');
    }
    if(field.type=="step" && ['IconStep'].includes(tag)){
      this.openWidgetPanel(field,tag,'icon');
    }
  }

  openWidgetPanel(field,tag,widget){
    let props=field.properties.concat(field.accessibility);
    if(field.behavior){
      props=props.concat(field.behavior)
    }
    let panels;
    if(widget=='button'){
      panels = this.buttonWidget.getPanels();
    }
    else if(widget==='icon'){
      panels = this.iconWidget.getPanels();
    }
    else if(widget==='image'){
      panels = this.imageWidget.getPanels();
    }
    panels.map(p => {
      p.propType=p.propType+tag;
      return p;
    });
    let proptypes = panels.map(panel=>{
      return panel.propType
    });
    if(widget=="icon"){
      let newProps=[]
      props.forEach(prop => {
        if(prop.propType=='selectiveProperty'+tag){
          newProps.push(prop);
        }
        if(proptypes.includes(prop.propType)){
          newProps.push(prop);
        }
      });
      props = newProps;
    }
    else{
      props = props.filter((prop:any)=>{
        return proptypes.includes(prop.propType)?prop:null
        }
      );
    }
    let data={
      name:'',
      props:props,
      value:[],
      panels: panels,
      advpanelType:tag
    }
    this.openPropertiesRendererModal(data);

  }
  getParamData() {
    let params = {};
    let unsubscriber = this.activatedRoute.params.subscribe(param => {
      params = param;
    });
    unsubscriber.unsubscribe();
    return params;
  }
  checkEmpty(panel){
    if(panel.propTypes.length<0){
      return true;
    }
    for(let i=0;i<panel.propTypes.length;i++){
      let proptype = panel.propTypes[i];
      if(panel.value[proptype].length>0){
        return false;
      }
    }
    return true;
  }
  fillIconPanels(panels, properties, field) {
    let tagName = '';
    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if(prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach((panel,i)=>{
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillIconPanels(panel.nestedPanels,properties,field)
        }
        else{
          if(panel.name==="General" && panel.propType===prop.propType){
            if(prop.globalType === tagName ){
              panel.value.push(prop);
            }
          }
          else{
            if(['fontSet','fontIcon'].includes(prop.changeableKey) && field.iconType==='fontGlyph' && panel.propType===prop.propType){
              panel.value.push(prop);
            }
            else if(['fontSet','icon'].includes(prop.changeableKey) && field.iconType==='fontLigature' && panel.propType===prop.propType){
              panel.value.push(prop);
            }
            else if(['svgIcon'].includes(prop.changeableKey) && field.iconType==='svgIcon' && panel.propType===prop.propType){
              panel.value.push(prop);
            }
            else if(!['fontSet','fontIcon','icon','svgIcon'].includes(prop.changeableKey) && panel.propType===prop.propType){
              panel.value.push(prop);
            }
          }
        }
      })
    })
    return panels;
  }
  fillButtonPanels(panels, properties, field, menuList?){
    let tagName='';
    // let valueFlex = 'Button';
    // let tagNameFlex=valueFlex==='Button'?'':valueFlex;
    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if (prop.name == 'matMenu') {
        prop.options = menuList;
      }
      if(prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach((panel, i) => {
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillButtonPanels(panel.nestedPanels,properties,field)
        }
        else{
          if(panel.name==="General" && prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
            panel.value.push(prop);
            tagName = prop.value==="Button"?'':prop.value;
          }
          if(panel.name==="General" && panel.propType===prop.propType){
            if(prop.globalType === tagName ){
              panel.value.push(prop);
            }
          }
          else{
            if(((prop.changeableKey === 'matStepperNext' || prop.changeableKey === 'matStepperPrevious')
             && prop.insideStep) && (panel.propType===prop.propType)){
              panel.value.push(prop);
            }
            else if((prop.changeableKey !== 'matStepperNext' && prop.changeableKey !== 'matStepperPrevious')
             && (panel.propType===prop.propType)){
              panel.value.push(prop);
            }
          }
        }
      })
    })
    return panels;
  }
  fillPanels(panels, properties, field,tag){
    let listPanels = ['Mat List', 'Mat Action List', 'Mat Selection List', 'Mat Navigation List'];
    let listItemPanels = ["Mat List Item", 'Mat Nav List Item', 'Mat List Option'];
    let value = this.selectedField.properties.find(prop=>prop.changeableKey==="tagGlobal")?.value;
    let tagName = value.toLowerCase() === tag.toLowerCase() ? '' : value;
    let valueAccessibility = this.selectedField.properties.find(prop=>prop.changeableKey==="tagAccess")?.value;
    let tagNameAccessibility = value.toLowerCase() === tag.toLowerCase() ? '' : valueAccessibility;
    let valueBehavior = this.selectedField.properties.find(prop=>prop.changeableKey==="tagBehavior")?.value;
    let tagNameBehavior = value.toLowerCase() === tag.toLowerCase() ? '' : valueBehavior;
    // let valueFlex = this.selectedField.properties.find(prop=>prop.changeableKey==="tagFlex").value;
    // let tagNameFlex=valueFlex===tag?'':valueFlex;
   
    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if(prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      if (prop.type == 'imgSource') {
        prop = this.setParamData(prop);
      }
      panels.forEach((panel,i)=>{
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillPanels(panel.nestedPanels,properties,field,tag)
        }
        
        else {
          if (panel.name === "General") {
            if(prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
              panel.value.push(prop);
              tagName = tagName = prop.value.toLowerCase() === tag.toLowerCase() ? '' : prop.value;
            }
            if(panel.propType===prop.propType){
              if(prop.globalType === tagName ){
                panel.value.push(prop);
              }
            }
          }
          else if (panel.name === "Accessibility") {
            if(prop.changeableKey==="tagAccess" && prop.propType==="accessChangerProp"){
              panel.value.push(prop);
              tagNameAccessibility = tagNameAccessibility = prop.value.toLowerCase() === tag.toLowerCase() ? '' : prop.value;
            }
            if(panel.propType===prop.propType){
              if( prop.globalType === tagNameAccessibility ){
                panel.value.push(prop);
              }
            }
          }
          else if (panel.name === "Behavior") {
            if(prop.changeableKey==="tagBehavior" && prop.propType==="behaviorChangerProp"){
              panel.value.push(prop);
              tagNameBehavior = tagNameBehavior = prop.value.toLowerCase() === tag.toLowerCase() ? '' : prop.value;
            }
            if(panel.propType===prop.propType){
              if( prop.globalType === tagNameBehavior ){
                panel.value.push(prop);
              }
            }
          }
          else if (listPanels.includes(panel.name) && field.object + 'ListProp' === prop.propType && prop.globalType == field.objectType) {
            panel.value.push(prop);
        }
        else if (listPanels.includes(panel.name) && prop.propType == "commonListProp") {
            panel.value.push(prop);
          }
          else if (listItemPanels.includes(panel.name) && prop.propType == "commonListItemProp") {
            panel.value.push(prop);
        }
        else if (["Mat List Item","Mat List Option"].includes(panel.name)) {
            if (prop.propType == panel.propType) {
                panel.value.push(prop);
            }
        }
        else if (panel.propType === prop.propType && prop.globalType == field.objectType) {
            panel.value.push(prop);
        }
          else if (['matLine','matListIcon'].includes(prop.changeableKey)){
            if (prop.insideList && panel.name == 'mat Icon'){
              panel.value.push(prop);
            }
          }
          else if (panel.propType === prop.propType && prop.globalType == field.objectType) {
            panel.value.push(prop);
        }  
          else if(panel.name==="Mat Autocomplete" && panel.propType===prop.propType){
            if(field.type=='chiplist' && field.objectType=='autocomplete' ){
                panel.value.push(prop);
            }
            else if(field.type!='chiplist'){
              panel.value.push(prop);
            }
          }
          else if(panel.propType===prop.propType){
              panel.value.push(prop);
          }
        }
      })
    })
    if (this.selectiveProperty.length > 0) {
      panels['selectiveProperty'] = this.selectiveProperty;
  }
    return panels;
  }
 
  fillSideNavPanels(panels, properties, field, tag) {
    let value = this.selectedField.properties.find(prop => prop.changeableKey === "tagGlobal")?.value;
    let tagName = value.toLowerCase() === tag.toLowerCase() ? '' : value;
    properties.forEach((prop, index) => {
      if (prop.functype) {
        prop.options = this.functionArray;
      }
      if (prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach((panel, i) => {
        if (panel.name === "General" && prop.changeableKey === "tagGlobal" && prop.propType === "globalChangerProp") {
          panel.value.push(prop);
          tagName = tagName = prop.value.toLowerCase() === tag.toLowerCase() ? '' : prop.value;
        }
        if (panel.name === "General" && ['sideNavOrDrawer', 'addSideNavLeft', 'addSideNavRight', 'addSideNavContent'].includes(prop.changeableKey)) {
          panel.value.push(prop);
        }
        if (panel.name === "General" && panel.propType === prop.propType) {
          if (prop.globalType === tag) {
            panel.value.push(prop);
          }
        }
        else if (['Mat Sidenav Left', 'Mat Drawer Left'].includes(panel.name) && panel.propType === prop.propType) {
          if (field.addSideNavLeft) {
            if (panel.name == 'Mat Drawer Left') {
              if (prop.changeableKey != 'fixedInViewportLeft') {
                panel.value.push(prop);
              }
            }
            else {
              panel.value.push(prop);
            }
          }
        }
        else if (['Mat Sidenav Right', 'Mat Drawer Right'].includes(panel.name) && panel.propType === prop.propType) {
          if (field.addSideNavRight) {
            if (panel.name == 'Mat Drawer Right') {
              if (prop.changeableKey != 'fixedInViewportRight') {
                panel.value.push(prop);
              }
            }
            else {
              panel.value.push(prop);
            }
          }
        }
        else if (panel.name === 'Accessibility' && panel.propType === prop.propType) {
          if (field.addSideNavRight || field.addSideNavLeft) {
            panel.value.push(prop);
          }
        }
        else if (panel.propType === prop.propType) {
          panel.value.push(prop);
        }

      })
    })
    if (this.selectiveProperty.length > 0) {
      panels['selectiveProperty'] = this.selectiveProperty;
    }
    return panels;
  }
  fillTabPanels(panels, properties, tag) {
    properties.forEach((prop, index) => {
      if (prop.functype) {
        prop.options = this.functionArray;
      }
      if (prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach((panel, i) => {
        if (panel.name === "General" && prop.changeableKey === "tagGlobal" && prop.propType === "globalChangerProp") {
          panel.value.push(prop);
        }
        if (panel.name === "General" && panel.propType === prop.propType) {
          if (prop.globalType === tag) {
            panel.value.push(prop);
          }
        }
        else if (["Tab", 'Mat Tab Link'].includes(panel.name) && prop.propType == "commonProperty") {
          panel.value.push(prop);

        }
        else if (panel.name === "Accessibility" && panel.propType === prop.propType) {
          panel.value.push(prop);
        }
        else if (panel.propType === prop.propType) {
          panel.value.push(prop);
        }
      })
    })
    if (this.selectiveProperty.length > 0) {
      panels['selectiveProperty'] = this.selectiveProperty;
    }
    return panels;
  }
  fillTabGroupPanels(panels, properties, tag) {
    properties.forEach((prop, index) => {
      if (prop.functype) {
        prop.options = this.functionArray;
      }
      if (prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach((panel, i) => {
        if (panel.name === "General" && prop.changeableKey === "tagGlobal" && prop.propType === "globalChangerProp") {
          panel.value.push(prop);
        }
        if (panel.name === "General" && panel.propType === prop.propType) {
          if (prop.globalType === tag) {
            panel.value.push(prop);
          }
        }
        else if (["Tab Group", 'Tab Nav'].includes(panel.name) && prop.propType == "commonTabProps") {
          panel.value.push(prop);

        }
        else if (panel.propType === prop.propType) {
          panel.value.push(prop);
        }
      })
    })
    if (this.selectiveProperty.length > 0) {
      panels['selectiveProperty'] = this.selectiveProperty;
    }
    return panels;
  }
  //pickerOrRange ==true means it is datepicker simple
  fillDatePickerPanels(panels: any, properties: any, field: any, pickerOrRange: any){
    let value = field.properties.find(prop=>prop.changeableKey==="tagGlobal").value;
    let tagName=value==='Datepicker'?'':value;
    // let valueFlex = field.properties.find(prop=>prop.changeableKey==="tagFlex").value;
    // let tagNameFlex=valueFlex==='Datepicker'?'':valueFlex;
    let rangePickerPanels=['Start Date', 'End Date'];
    for (let i = 0; i < properties.length; i++) {
      const prop = properties[i];
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if(prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach(panel => {
        if(panel.propType==='nested'){
          if(panel.nestedPanels && panel.nestedPanels.length>0){
            panel.nestedPanels.forEach(nPanel => {
              if(!pickerOrRange && nPanel.altPropType && nPanel.altPropType == prop.propType){
                nPanel.name = nPanel.altName;
                nPanel.value.push(prop);
              }
              if(!pickerOrRange && nPanel.altName && nPanel.propType == prop.propType){
                nPanel.name = nPanel.altName;
              }
              if(!pickerOrRange && rangePickerPanels.includes(nPanel.name)){
                  nPanel.hidden=false;
              }
              if(pickerOrRange && rangePickerPanels.includes(nPanel.name)){
                nPanel.hidden=true;
              }
              if(nPanel.advanced && prop.frequent && (nPanel.propType == prop.propType && pickerOrRange) || (nPanel.propType == prop.propType && !pickerOrRange)){
                nPanel.value.push(prop);
              }
              else if((nPanel.propType == prop.propType && pickerOrRange) || (nPanel.propType == prop.propType && !pickerOrRange)){
                nPanel.value.push(prop);
              }
            });
          }
        }
        if(!pickerOrRange && panel.altName && panel.propType == 'nested'){
          panel.name = panel.altName;
        }
        // if(prop.propType === "flexChangerProp" && panel.flexPanel){
        //   panel.value[prop.propType].push(prop);
        //   tagNameFlex=valueFlex==='Datepicker'?'':valueFlex;
        // }
        // if(panel.flexPanel && prop.propType !== "flexChangerProp"){
        //   if(prop.flexType === tagNameFlex && panel.propTypes.includes(prop.propType)){
        //     panel.value[prop.propType].push(prop);
        //   }
          // if(panel.propTypes.includes(prop.propType)){
          //   panel.value[prop.propType].push(prop);
          // }
        // }
        else{
          if(panel.propType!=='nested'){
            if(panel.name==="General" && prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
              panel.value.push(prop);
              tagName = prop.value==="Datepicker"?'':prop.value;
            }
            if(panel.name==="General" && panel.propType===prop.propType){
              if(prop.globalType === tagName ){
                panel.value.push(prop);
              }
            }
            else{
              if((panel.propType == prop.propType && pickerOrRange)
             || (panel.propType == prop.propType && !pickerOrRange)){
              panel.value.push(prop);
            }
            }
          }
        }
      });
    }
    return panels;
  }
  fillImageTagPanels(panels, properties, field, tag) {
    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if ( prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      } 
      panels.forEach((panel,i)=>{
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillPanels(panel.nestedPanels,properties,field,tag)
        }
        if(prop.propType === "flexChangerProp" && panel.flexPanel){
          panel.value[prop.propType].push(prop);
        }
        if(panel.flexPanel && prop.propType !== "flexChangerProp"){
          if(panel.propTypes.includes(prop.propType)){
            panel.value[prop.propType].push(prop);
          }
        }
        else{
          if(panel.name==="General" && prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
            panel.value.push(prop);
          }
          if (panel.name === "General" && panel.propType === prop.propType) {
            if (['matListAvatar'].includes(prop.changeableKey)) {
              if (prop.insideList) {
                panel.value.push(prop);
              }
            }
            else {
              panel.value.push(prop);
            }  
          }
          else if(panel.propType===prop.propType){
              panel.value.push(prop);
          }
        }
      })
    })
    return panels;
  }
  fillSingleTagPanels(panels, properties, field,tag){
    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if ( prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      if (prop.type == 'imgSource') {
        prop = this.setParamData(prop);
      }
      panels.forEach((panel,i)=>{
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillPanels(panel.nestedPanels,properties,field,tag)
        }
        // if(prop.propType === "flexChangerProp" && panel.flexPanel){
        //   panel.value[prop.propType].push(prop);
        // }
        // if(panel.flexPanel && prop.propType !== "flexChangerProp"){
        //   if(panel.propTypes.includes(prop.propType)){
        //     panel.value[prop.propType].push(prop);
        //   }
        // }
        else{
          if(panel.name==="General" && prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
            panel.value.push(prop);
          }
          if(panel.name==="General" && panel.propType===prop.propType){
              panel.value.push(prop);
          }
          else if(panel.name==="Mat Autocomplete" && panel.propType===prop.propType){
            if(field.type=='chiplist' && field.objectType=='autocomplete' ){
                panel.value.push(prop);
            }
            else if(field.type!='chiplist'){
              panel.value.push(prop);
            }
          }
          else if(panel.propType===prop.propType){
              panel.value.push(prop);
          }
        }
      })
    })
    return panels;
  }
  fillCardPanels(panels, properties, field,tag){
    let value = this.selectedField.properties.find(prop=>prop.changeableKey==="tagGlobal").value;
    let tagName=value===tag?'':value;
    // let valueFlex = this.selectedField.properties.find(prop=>prop.changeableKey==="tagFlex").value;
    // let tagNameFlex=valueFlex===tag?'':valueFlex;
     let valueCFlex = this.selectedField.properties.find(prop=>prop.changeableKey==="container").value;
     let tagNameCFlex=valueCFlex===tag?'':valueCFlex;

    properties.forEach((prop,index) =>{
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if(prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      if (prop.type == 'imgSource') {
        prop = this.setParamData(prop);
      }
      panels.forEach((panel,i)=>{
        if(panel.propType==='nested'){
          panel.nestedPanels = this.fillCardPanels(panel.nestedPanels,properties,field,tag)
        }
        // if(prop.propType === "flexChangerProp" && panel.flexPanel && panel.name=='Flex Child'){
        //   panel.value[prop.propType].push(prop);
        //   tagNameFlex=valueFlex===tag?'':valueFlex;
        // }
        // if(panel.flexPanel && prop.propType !== "flexChangerProp" && panel.name=='Flex Child' ){
        //   if(prop.flexType === tagNameFlex && panel.propTypes.includes(prop.propType)){
        //     panel.value[prop.propType].push(prop);
        //   }
        // }
        // if(panel.flexPanel && prop.propType == "flexProps" && panel.name=='Flex Container'){
        //     panel.value[prop.propType].push(prop);
        //     tagNameCFlex=valueCFlex===tag?'':valueCFlex;
        // }
        // if(panel.flexPanel && prop.propType !== "flexProps" && panel.name=='Flex Container'){
        //   if(prop.flexType === tagNameCFlex && !['flexChangerProp','containerfxFlexFillStyle','containerfxFlexStyle',
        //   'containerfxFlexOrderStyle','containerfxFlexOffsetStyle',
        //   'containerfxFlexAlignStyle'].includes(prop.propType)){
        //     if(panel.propTypes.includes(prop.propType)){
        //       panel.value[prop.propType].push(prop);
        //     }
        //     else{
        //       panel.value[prop.propType]=[];
        //       panel.propTypes.push(prop.propType);
        //       panel.value[prop.propType].push(prop);
        //     }
        //   }
        // }
        else{
          if(panel.name==="General" && prop.changeableKey==="tagGlobal" && prop.propType==="globalChangerProp"){
            panel.value.push(prop);
            tagName = prop.value===tag?'':prop.value;
          }
          if(panel.name==="General" && panel.propType===prop.propType){
            if(prop.globalType === tagName ){
              panel['value'].push(prop);
            }
          }
          else if (panel.name === "Mat Card" && ['cardProps', 'cardPropsHH', 'cardPropsH', 'cardPropsGG', 'cardPropsG', 'cardPropsImg', 'cardPropsA', 'cardPropsHG'].includes(prop.propType)) {
            if (prop.propType == 'cardPropsHG' && (field.addHeader || field.addTitleGroup)) {
              panel['value'].push(prop);
            }
            else if (prop.propType == 'cardPropsHH' && field.headerOrGroup == 'header') {
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardPropsH' && field.headerOrGroup=='header' && field.addHeader){
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardPropsGG' && field.headerOrGroup=='group'){
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardPropsG' && field.headerOrGroup=='group' && field.addTitleGroup){
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardPropsA' && field.addActions){
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardPropsImg' && field.directiveImg && field.headerOrGroup=='header'){
              panel['value'].push(prop);
            }
            else if(prop.propType=='cardProps'){
              panel['value'].push(prop);
            }
          }
          else if(panel.propType===prop.propType && panel.propType!=="flexProps"){
              panel['value'].push(prop);
          }
        }
      })
    })
    return panels;
  }
  fillGridPanels(panels:any, properties: any,field,enterpriseOrNot) {
    properties.forEach(prop => {
      if(prop.functype){
        prop.options=this.functionArray;
      }
      if ( prop.propType === 'selectiveProperty') {
        this.selectiveProperty.push(prop);
      }
      panels.forEach(panel=>{
        if(panel.propType==='nested' && panel.name==='Row Modal'){
          // if(prop.propType ==='rowModalProps'){
          //   panel.nestedPanels.find(p=>p.propType === 'rowModalProps').value.push(prop);
          // }
          if(panel.nestedPanels && panel.nestedPanels.length>0){
            if(field.rowModelType==='clientSide'){
              panel.nestedPanels.find(p=>p.propType === 'rowModalClientSideProps').hidden=false;
            }
            if(field.rowModelType==='infinite'){
              panel.nestedPanels.find(p=>p.propType === 'rowModalIniniteProps').hidden=false;
            }
            if(field.rowModelType==='viewport'){
              panel.nestedPanels.find(p=>p.propType === 'rowModalViewPortProps').hidden=false;
            }
            if(field.rowModelType==='serverSide'){
              panel.nestedPanels.find(p=>p.propType === 'rowModalServerSideProps').hidden=false;
            }
          }
        }
        if(panel.propType==='nested'){
          if(panel.nestedPanels && panel.nestedPanels.length>0){
            if(panel.nestedPanels.find(p=>p.propType === prop.propType) &&
              ( (enterpriseOrNot) || (!prop.enterprise && !enterpriseOrNot))){
              panel.nestedPanels.find(p=>p.propType === prop.propType).value.push(prop);
            }
          }
        }
        else if(panel.propType == prop.propType &&
               ( (enterpriseOrNot) || (!prop.enterprise && !enterpriseOrNot))){
              panel.value.push(prop);
        }
      })
    });
    return panels;
  }

  createControl(selectedField) {
    const group = this.fb.group({});
    if(selectedField && selectedField?.properties.length>0) {
      selectedField.properties.forEach(field => {
        if (field.from !== 'rightSideBar') {
          if (selectedField.type === "button") {
            return;
          }
        }
        if (field.type === 'formArray') {
          const formArray = this.fb.array([]);
          group.addControl(field.arrayName, formArray);
          setTimeout(() => {
            field.value.forEach(item => {
              this.addItem(field, item);
            });
          }, 150);
        }
        else if (field.type === 'headerFormArray') {
          const formArray = this.fb.array([]);
          group.addControl(field.arrayName, formArray);
          setTimeout(() => {
            field.value.forEach(item => {
              this.addItemHeader(field, item);
            });
          }, 150);
        }
        else {
          let props = this.service.globalProptypes.map(prop=>prop.type);
          if(props.includes(field.propType)){
            const control = this.fb.control(field.value);
            group.addControl(field.changeableKey, control);
          }
          else if(( field.propType !== undefined && (field.propType.includes('fxFlex') || field.propType.includes('fxLayout') || field.propType.includes('wrapping')) )){
            const control = this.fb.control(field.value);
            group.addControl(field.changeableKey, control);

          }
          else if (field.type == "imgSource") {
            const control = this.fb.control(this.widgetUtilsService.getImgSourceFormCtrlValue(field));
            group.addControl(field.name, control);
          }
          else{
            const control = this.fb.control(field.value);
            group.addControl(field.name, control);
          }
        }
      });
    }
    if (selectedField.inputs) {
      if (selectedField.inputs.length) {
        selectedField.inputs.forEach(input => {
          const control = this.fb.control(input.value);
          group.addControl(input.name, control);
        });
      }
    }
    if (selectedField.validation) {
      if (selectedField.validation.length) {
        selectedField.validation.forEach(validation => {
          const control = this.fb.control(validation.value);
          group.addControl(validation.name, control);
        });
      }
    }
    if (selectedField.behavior) {
      if (selectedField.behavior.length) {
        selectedField.behavior.forEach(behavior => {
          const control = this.fb.control(behavior.value);
          group.addControl(behavior.name, control);
        });
      }
    }
    if (selectedField.matFormFieldProperties) {
      if (selectedField.matFormFieldProperties.length) {
        selectedField.matFormFieldProperties.forEach(formFieldProperty => {
          const control = this.fb.control(formFieldProperty.value);
          group.addControl(formFieldProperty.name, control);
          //console.log('matFieldValue', control)
        });
      }
    }
    if (selectedField.accessibility) {
      if (selectedField.accessibility.length) {
        selectedField.accessibility.forEach(data => {
          const control = this.fb.control(data.value);
          group.addControl(data.name, control)

        });
      }

    }
    console.log('formgroup >> >>', group)
    return group;
  }

  createItem(field, item): UntypedFormGroup {
    const obj = {};
    obj['keyName'] = item.keyName;
    obj['keyValue'] = item.keyValue;
    obj['footerKeyValue'] = item.footerKeyValue;
    obj['cssClassFriendlyName'] = item.cssClassFriendlyName;
    obj['sticky'] = item.sticky;
    obj['stickyEnd'] = item.stickyEnd;
    obj['sort'] = item.sort;
    obj['draggable'] = item.draggable;
    return this.fb.group(obj);
  }
  createItemHeader(field, item): UntypedFormGroup {
    const obj = {};
    obj['columnArrayHeader'] = item.columnArrayHeader;
    obj['matHeaderRowDefSticky'] = item.matHeaderRowDefSticky;
    return this.fb.group(obj);
  }

  addItem(field, item): void {
    this.items = this.form.get(field.arrayName) as UntypedFormArray;
    this.items.push(this.createItem(field, item));
  }
  addItemHeader(field, item): void {
    this.items = this.form.get(field.arrayName) as UntypedFormArray;
    this.items.push(this.createItemHeader(field, item));
  }


  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
  changeGlobalTag(property, propType, tagName,field) {
    if ((tagName == '' || tagName === null || tagName === undefined) && property.propType === propType && simpleGlobalProps[propType]?.includes(property.changeableKey)) {
      if(field.type !== 'autoComplete'){
        this.selectedattributeArray.push(property);
      }
      else if(field.type === 'autoComplete'){
        if(property.name !== 'ngIF'){
          this.selectedattributeArray.push(property);
        }
      }
    }
    else if (tagName && property.propType === propType && property.globalType !== '' && property.globalType === tagName) {
      if(tagName !== 'Error' && tagName !== 'Options' && tagName !== 'OptGroup' && tagName !== 'RadioButton' && tagName !== 'Chip'){
        this.selectedattributeArray.push(property);
      }
      else if(tagName == 'Error' || tagName == 'OptGroup' || tagName == 'RadioButton'|| tagName == 'Chip'){
        if(property.name !== 'ngIF'){
          this.selectedattributeArray.push(property);
        }

      }
      else if(tagName == 'Options'){
        let id =   property.name === 'customId'  ? property:null;
        if(property.name !== 'customId' && property.name !== 'ngIF'){
        this.selectedattributeArray.push(property);
        }
        if(id !== null){
          id.linkVariable = true;
          id.variable = { ...defaultVariableData }
          this.selectedattributeArray.push(id);
        }
      }
    }
  }
  changeAccessTag(property, eventArr, propType, tagName,field) {
    if ((tagName == '' || tagName === null || tagName === undefined) && property.propType === propType && simpleGlobalProps[propType]?.includes(property.changeableKey)) {
      if(field.type !== 'autoComplete'){
        this.selectedaccessibilityArray.push(property);
      }
      else if(field.type === 'autoComplete'){
        if(property.name !== 'ngIF'){
          this.selectedaccessibilityArray.push(property);
        }
      }
    }
    else if (tagName && property.propType === propType && property.globalType !== '' && property.globalType === tagName) {
      if(tagName !== 'Error' && tagName !== 'Options' && tagName !== 'OptGroup' && tagName !== 'Chip'){
        this.selectedaccessibilityArray.push(property);
      }
      else if(tagName == 'Error' || tagName == 'Options' || tagName == 'OptGroup' || tagName == 'RadioButton'|| tagName == 'Chip'){
        if(property.name !== 'ngIF'){
          this.selectedaccessibilityArray.push(property);
        }
      }
    }
  }

  changeFlexChildTag(property, flexPropType, propType, tagName, field){
    let f = simpleFlexChildProps[flexPropType]
    if ((tagName == '' || tagName === null || tagName === undefined) && property.propType === flexPropType && f?.includes(property.changeableKey)) {
     if(property.propType === 'containerfxFlexFillStyle'){
       this.selectedFxFlexFill.push(property);
     }
     else if (property.propType === 'containerfxFlexStyle'){
      this.selectedFxFlex.push(property)
     }
     else if (property.propType === 'containerfxFlexOrderStyle'){
      this.selectedFxFlexOrder.push(property)
     }
     else if (property.propType === 'containerfxFlexOffsetStyle'){
      this.selectedFxFlexOffset.push(property)
     }
     else if (property.propType === 'containerfxFlexAlignStyle'){
      this.selectedFxFlexAlign.push(property)
     }

    }
    else if (tagName && property.propType === flexPropType && property.flexType !== '' && property.flexType === tagName) {
      if(property.propType === 'containerfxFlexFillStyle'){
        this.selectedFxFlexFill.push(property);
      }
      else if (property.propType === 'containerfxFlexStyle'){
       this.selectedFxFlex.push(property)
      }
      else if (property.propType === 'containerfxFlexOrderStyle'){
       this.selectedFxFlexOrder.push(property)
      }
      else if (property.propType === 'containerfxFlexOffsetStyle'){
       this.selectedFxFlexOffset.push(property)
      }
      else if (property.propType === 'containerfxFlexAlignStyle'){
       this.selectedFxFlexAlign.push(property)
      }
    }
  }
  flexChildWiidgets(selectedField){
    if(selectedField.type=='tabGroup' || selectedField.type=='flexLayout' || selectedField.type=='stepper' || selectedField.type=='accordion'
    ||  selectedField.type=='checkbox'||  selectedField.type=='divider' || selectedField.type === 'toolbar' ||    selectedField.type=='form' ||  selectedField.type=='radioButton' ||  selectedField.type=='spinner' ||  selectedField.type=='matExpansionPanel'
   ||  selectedField.type=='toggle' ||  selectedField.type=='matTable'||selectedField.type=='page' || selectedField.type=='p' || selectedField.type=='h1' || selectedField.type=='h2'
    || selectedField.type=='h3' || selectedField.type=='h4' || selectedField.type=='h5' || selectedField.type=='h6' || selectedField.type=='span'
    || selectedField.type=='agGrid' || selectedField.type=='sideNav' || selectedField.type=='tab'){
      return true;
    }
  }
  checkSpanOrIcon(prop){
    if(prop.changeableKey=='prefixMessage'){
      if(this.selectedField.prefixType=='span'){
            return true;
      }
      else {return false};
    }
    else if(prop.changeableKey=='suffixMessage' ){
      if(this.selectedField.suffixType=='span'){
            return true;
      }
      else {return false};
    }
    else if(prop.changeableKey=='iconSuffix'){
      if(this.selectedField.suffixType=='mat-icon'){
            return true;
      }
      else {return false};
    }
    else if(prop.changeableKey=='iconPrefix'){
      if(this.selectedField.prefixType=='mat-icon'){
            return true;
      }
      else {return false};
    }
    else{
      return true;
    }

  }
  displayAdv(prop){
    if(prop.changeableKey=='iconSuffix'){
      if(this.selectedField.suffixType=='mat-icon')
      {
          return true;
      }
    else return false;
    }
    else if(prop.changeableKey=='iconPrefix'){
      if(this.selectedField.prefixType=='mat-icon')
      {
           return true;
      }
      else return false;
    }
    else if(prop.changeableKey=='listItemImage'){
           return true;
    }
    else if(prop.changeableKey=='iconListItemIcon'){
      {
           return true;
      }
    }
    else if (prop.changeableKey == 'postIconButton') {
      return true;
    }
    else if (prop.changeableKey == 'iconButton') {
      return true;
    }
    else if(prop.changeableKey=='srcGroup' && this.selectedField.type=='card' && prop.propType=='cardPropsG'){
      return true;
    }
    else if(prop.changeableKey=='src' && this.selectedField.type=='card' && prop.propType=='cardPropsImg'){
      return true;
    }
    else if(prop.changeableKey=='cardAvatar' && this.selectedField.type=='card' && prop.propType=='cardPropsH'){
      return true;
    }
    else{
      return false;
    }
  }
  updateGlobalPropertiesTagList() {
    for (let i = 0; i < this.selectedField.properties.length; i++) {
      if (this.selectedField.properties[i].propType === 'globalChangerProp') {
        this.selectedField.properties[i] = this.service.updateTagsList(this.selectedField, i, 'tagGlobal');
      }
    }
  }
  setParamData(prop) {
    if (prop.type == 'imgSource') {
      prop['params'] = this.getParamData();
    }
    return prop;
  }
  getMenuList() {
    let menuList = [];
    this.mainDraggedArray.forEach(node=> {
      if (node.type == "menu") {
        menuList.push(`Menu-${node.id}`);
      }
    })
    return menuList;
  }
}
