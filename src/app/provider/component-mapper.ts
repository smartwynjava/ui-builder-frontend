import { Injectable } from "@angular/core";
import { AccordionWidget } from "./data/accordion/accordion";
import { agGridWidget } from "./data/agGrid";
import { BadgeWidget } from "./data/badge";
import { ButtonWidget } from "./data/mat-button/button";
import { ButtonToggleWidget } from "./data/button-toggle/buttonToggle";
import { CardWidget } from "./data/mat-card/card";
import { checkboxWidget } from "./data/mat-checkbox/checkbox";
import { ChipListWidget } from "./data/mat-chip-list/mat-chiplist";
import { ContainerWidget } from "./data/container";
import { DatePickerWidget } from "./data/mat-datepicker/datepicker";
import { FormWidget } from "./data/form/form";
import { HeadingWidget } from "./data/headings/headings";
import { ImageWidget } from "./data/image/image";
import { InputWidget } from "./data/input";
import { MatAutoCompleteWidget } from "./data/mat-autocomplete/mat-auto-complete";
import { MatDividerWidget } from "./data/mat-divider";
import { MatIconsWidget } from "./data/mat-icon";
import { MatListWidget } from "./data/mat-list/mat-list";
import { MatProgressSpinnerWidget } from "./data/mat-progress-spinner/mat-progress-spinner";
import { MatRadioBtnWidget } from "./data/mat-radio-button/mat-radio-button";
import { MatSelectWidget } from "./data/mat-select/mat-select";
import { MatSlideToggleWidget } from "./data/slide-toggle/mat-slide-toggle";
import { TabGroupWidget } from "./data/mat-tabs/mat-tab-group";
import { MenuWidget } from "./data/menu";
import { MatExpansionPanelWidget } from "./data/mat-expansion-panel/mat-expansion-panel";
import { ProgressBarWidget } from "./data/progress-bar";
import { SideNavWidget } from "./data/side-nav/sideNav";
import { SliderWidget } from "./data/mat-slider/slider";
import { StepWidget } from "./data/mat-stepper/step";
import { StepperWidget } from "./data/mat-stepper/stepper";
import { TabWidget } from "./data/mat-tabs/tab";
import { tableWidget } from "./data/table";
import { TextAreaWidget } from "./data/text-area/textarea";
import { ToolbarWidget } from "./data/mat-toolbar/mat-toolbar";
import { ToolbarRowWidget } from "./data/mat-toolbar/mat-toolbar-row";
import { TooltipWidget } from "./data/mat-tooltip/tooltip";
import { TreeWidget } from "./data/mat-tree/tree";
import { TableWidget } from "./data/extTable/table";
import { MatDialogWidget } from "./data/dialog/mat-dialog";
import { MatBottomSheetWidget } from "./data/bottom-sheet/mat-bottom-sheet";
import { SnackbarWidget } from "./data/snackbar/snackbar";
import { DivWidget } from "./data/containerComponent/div";
import { FileUploadWidget } from "./data/file-upload/file-upload";

@Injectable({
  providedIn: 'root'
})
export class ComponentMapperService {
  constructor(
    private inputWidget: InputWidget,
    private matListWidget: MatListWidget,
    private treeWidget: TreeWidget,
    private bottomSheetWidget: MatBottomSheetWidget,
    private menuWidget: MenuWidget,
    public buttonToggleWidget: ButtonToggleWidget,
    public toolbarWidget: ToolbarWidget,
    public toolbarRowWidget: ToolbarRowWidget,
    private badgeWidget: BadgeWidget,
    private tooltipWidget: TooltipWidget,
    private sliderWidget: SliderWidget,
    private progressBarWidget: ProgressBarWidget,
    private dialogWidget: MatDialogWidget,
    private tableWidget: TableWidget,
    private autocompleteWidget: MatAutoCompleteWidget,
    private selectWidget: MatSelectWidget,
    private buttonWidget: ButtonWidget,
    private checkboxWidget :checkboxWidget,
    private chiplistWidget: ChipListWidget,
    private radioButtonWidget: MatRadioBtnWidget,
    private datePikerWidget: DatePickerWidget,
    private textAreaWidget: TextAreaWidget,
    private dividerWidget: MatDividerWidget,
    private slideToggleWidget: MatSlideToggleWidget,
    private iconWidget: MatIconsWidget,
    private cardWidget: CardWidget,
    public datepickerWidget: DatePickerWidget,
    public tabGroupWidget: TabGroupWidget,
    public tabWidget: TabWidget,
    private snackbarWidget: SnackbarWidget,
    public panelWidget: MatExpansionPanelWidget,
    public accordionWidget: AccordionWidget,
    public sideNavWidget: SideNavWidget,
    private divWidget: DivWidget,
    private stepperWidget: StepperWidget,
    private stepWidget: StepWidget,
    private imageWidget: ImageWidget,
    private headingWidget: HeadingWidget,
    private fileUploaderWidget: FileUploadWidget,
    private spinnerWidget: MatProgressSpinnerWidget,
    private formWidget: FormWidget,
  ) { }

  public componentMapper: { [key: string]: any } = {
    input: this.inputWidget,
    tree: this.treeWidget,
    bottomSheet: this.bottomSheetWidget,
    menu: this.menuWidget,
    tooltip: this.tooltipWidget,
    slider: this.sliderWidget,
    progressBar: this.progressBarWidget,
    button: this.buttonWidget,
    buttonToggle: this.buttonToggleWidget,
    toolbar: this.toolbarWidget,
    toolbarRow: this.toolbarRowWidget,
    badge: this.badgeWidget,
    dialog: this.dialogWidget,
    select: this.selectWidget,
    checkbox: this.checkboxWidget,
    textArea: this.textAreaWidget,
    autoComplete: this.autocompleteWidget,
    toggle: this.slideToggleWidget,
    datePicker: this.datepickerWidget,
    agGrid: agGridWidget,
    // matTable: tableWidget,
    matList: this.matListWidget,
    accordion: this.accordionWidget,
    tab: this.tabWidget,
    tabGroup: this.tabGroupWidget,
    stepper: this.stepperWidget,
    spinner: this.spinnerWidget,
    icon: this.iconWidget,
    form: this.formWidget,
    image: ImageWidget,
    radioButton: this.radioButtonWidget,
    card: this.cardWidget,
    divider: this.dividerWidget,
    img: this.imageWidget,
    h1: this.headingWidget,
    h2: this.headingWidget,
    h3: this.headingWidget,
    h4: this.headingWidget,
    h5: this.headingWidget,
    h6: this.headingWidget,
    span: this.headingWidget,
    p: this.headingWidget,
    chiplist: this.chiplistWidget,
    matExpansionPanel: this.panelWidget,
    step: this.stepWidget,
    sideNav: this.sideNavWidget,
    flexLayout: ContainerWidget,
    table:this.tableWidget,
    snackbar: this.snackbarWidget,
    div: this.divWidget,
    fileUploader: this.fileUploaderWidget
  };
}
