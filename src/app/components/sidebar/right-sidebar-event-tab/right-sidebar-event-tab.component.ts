import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, UntypedFormControl } from '@angular/forms';
import { ReplaySubject } from 'rxjs';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../../angularMaterial/field.interface';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { Module, MethodModel, FunctionDeclaration, ParameterModel } from 'src/app/model/ts-structure';
import { MatAccordion } from '@angular/material/expansion';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PropertiesRendererComponent } from 'src/app/shared/components/properties-renderer/properties-renderer.component';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { simpleEventProps } from './event-props';

@Component({
  selector: 'app-right-sidebar-event-tab',
  templateUrl: './right-sidebar-event-tab.component.html',
  styleUrls: ['./right-sidebar-event-tab.component.scss']
})
export class RightSidebarEventTabComponent implements OnInit {
  @ViewChild(MatAccordion) accordion: MatAccordion;
  selectedField: any = { properties: [] };
  @Input() fields: FieldConfig[] = [];
  searchValue: String = "";
  form: UntypedFormGroup = new UntypedFormGroup({ hiddenField: new UntypedFormControl('') });
  items: any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  pageData: any;
  functionResp: any = null;
  functionArray: (MethodModel)[] = [];
  selectedFunctionArray: any = [];
  selectedKeyFunctionArray: any = [];
  allFunctions: any[] = [];
  haveArguments: boolean = false;
  isFuncSelected: boolean = false;
  events: any = {
    top: [],
    generalOutputs: [],
    datePickerEvents: [],
    rangeDatePickerEvent: [],
    rangeDatePickerInputEvent: [],
    datePickerInputEvents: [],
    keyboardEvent: [],
    mouseEvent: [],
    generalEvent: [],
    sideNavLeftEvents: [],
    sideNavRightEvents: [],
    clipboardEvent: [],
    dragEvent: [],
    formEvent: [],
    toggleEvent: [],
    checkBoxEvent: [],
    selectEvent: [],
    selectionListEvent: [],
    autoComEvent: [],
    chipEvent: [],
    menuTriggerEvent: [],
    expansionEvent: [],
    radioEvent: [],
    sideNavEvent : [],
    tabGroupEvent : [],
    navGroupEvent : [],
    radioGroupEvent: [],
    chiplistEvent: [],
    chipInputEvent:[],
    chipAutoEvent:[],
    sliderEvent: [],
    progressBarEvent: [],
    tableEvents: [],
    fileUploaderEvent: [],
    calMonthEvents: [],
    calWeekEvents: [],
    calDayEvents: [],
  };

  selectedevents: any = {
    top: [],
    generalOutputs: [],
    datePickerEvents: [],
    rangeDatePickerEvent: [],
    rangeDatePickerInputEvent: [],
    datePickerInputEvents: [],
    keyboardEvent: [],
    mouseEvent: [],
    generalEvent: [],
    sideNavLeftEvents: [],
    sideNavRightEvents: [],
    clipboardEvent: [],
    dragEvent: [],
    formEvent: [],
    toggleEvent: [],
    checkBoxEvent: [],
    selectEvent: [],
    selectionListEvent: [],
    autoComEvent: [],
    chipEvent: [],
    menuTriggerEvent: [],
    expansionEvent: [],
    radioEvent: [],
    radioGroupEvent: [],
    sideNavEvent: [],
    tabGroupEvent: [],
    navGroupEvent: [],
    chiplistEvent:[],
    chipInputEvent:[],
    chipAutoEvent:[],
    sliderEvent: [],
    progressBarEvent: [],
    tableEvents: [],
    fileUploaderEvent: [],
    calMonthEvents: [],
    calWeekEvents: [],
    calDayEvents: [],
  };

  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private endPoints: EndPoints,
    private SpinnerService: NgxSpinnerService,
    public matDialog: MatDialog,
  ) { }

  ngOnInit() {
    this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
      this.pageData = pageData.pageData;
      this.getScript();

    });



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
  openPanel(){
    let panels = agGridWidget.getGridEventsPanels();
    let events = this.selectedField.properties.length>0?this.selectedField.properties:[];
    events = events.filter(event=>event.type==='events');
    events.forEach(event=>{
      event['options']=this.functionArray;
    })
    let dataToPass={
      name:'',
      props:events,
      value:[],
      panels:panels,
      functionArray:this.functionArray
    }
    this.openPropertiesRendererModal(dataToPass);
  }
  onSearch(value: string) {
    this.searchValue = value;
    this.filterdatePickerEvents(this.searchValue);
    this.filterdatePickerInputEvents(this.searchValue);
    this.filterKeyboardEvent(this.searchValue);
    this.filterMouseEvents(this.searchValue);
    this.filterGeneralEvents(this.searchValue);
    this.filterSideNavLeftEvents(this.searchValue);
    this.filterSideNavRightEvents(this.searchValue);
    this.filterClipboardEvents(this.searchValue);
    this.filterDragEvents(this.searchValue);
    this.filterFormEvents(this.searchValue);
    this.filterTableEvents(this.searchValue);
    this.filterOutputEvents(this.searchValue);
    this.filterSimpledatePickerEvents(this.searchValue);
    this.filterSimpledatePickerEvents(this.searchValue);
  }
  filterClipboardEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.clipboardEvent = this.events.clipboardEvent;
    }
    this.selectedevents.clipboardEvent = this.events.clipboardEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterOutputEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.generalOutputs = this.events.generalOutputs;
    }
    this.selectedevents.generalOutputs = this.events.generalOutputs.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterdatePickerEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.clipboardEvent = this.events.clipboardEvent;
    }
    this.selectedevents.clipboardEvent = this.events.clipboardEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterSimpledatePickerEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.datePickerEvents = this.events.datePickerEvents;
    }
    this.selectedevents.datePickerEvents = this.events.datePickerEvents.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterRangedatePickerEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.rangeDatePickerEvent = this.events.rangeDatePickerEvent;
    }
    this.selectedevents.rangeDatePickerEvent = this.events.rangeDatePickerEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterdatePickerInputEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.clipboardEvent = this.events.clipboardEvent;
    }
    this.selectedevents.clipboardEvent = this.events.clipboardEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterGeneralEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.generalEvent = this.events.generalEvent;

    }
    this.selectedevents.generalEvent = this.events.generalEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterSideNavLeftEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.sideNavLeftEvents = this.events.sideNavLeftEvents;

    }
    this.selectedevents.sideNavLeftEvents = this.events.sideNavLeftEvents.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterSideNavRightEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.sideNavRightEvents = this.events.sideNavRightEvents;

    }
    this.selectedevents.sideNavRightEvents = this.events.sideNavRightEvents.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }

  filterMouseEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.mouseEvent = this.events.mouseEvent;
    }
    this.selectedevents.mouseEvent = this.events.mouseEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterKeyboardEvent(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.keyboardEvent = this.events.keyboardEvent;

    }
    this.selectedevents.keyboardEvent = this.events.keyboardEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }
  filterDragEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.dragEvent = this.events.dragEvent;

    }
    this.selectedevents.dragEvent = this.events.dragEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }
  filterFormEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.formEvent = this.events.formEvent;

    }
    this.selectedevents.formEvent = this.events.formEvent.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }
  filterTableEvents(searchValue: String) {
    if (searchValue === "") {
      this.selectedevents.tableEvents = this.events.tableEvents;

    }
    this.selectedevents.tableEvents = this.events.tableEvents.filter(m => m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }


  getScript() {
    if (!this.pageData.pid) {
      this.service.openSnackBar('Please a page first!', 'close');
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
        // this.functionResp = {"functions":[],"classes":[{"name":"np2Component","methods":[{"returnType":null,"name":"ngOnInit","start":388,"end":407,"text":"\r\n\tngOnInit() {\r\n\t}","arguments":[]},{"returnType":null,"name":"fun","start":407,"end":425,"text":"\r\n\r\n\tfun() {\r\n\r\n\t}","arguments":[]}],"typeParameters":[],"typeParameterConstraint":[],"implements":[{"typeName":"OnInit","nameSpace":"","basicName":"OnInit","typeKind":0,"typeArguments":[],"modulePath":""}],"fields":[{"name":"itemForm","type":{"typeName":"FormGroup","nameSpace":"","basicName":"FormGroup","typeKind":0,"typeArguments":[],"modulePath":""},"annotations":[],"valueConstraint":null,"optional":false,"decorators":[]}],"isInterface":false,"decorators":[{"name":"Component","arguments":[{"selector":"app-np2","templateUrl":"./np2.component.html","styleUrls":["./np2.component.css"]}]}],"annotations":[],"extends":[],"moduleName":null,"annotationOverridings":{}}],"aliases":[],"enumDeclarations":[],"imports":{},"_imports":[{"clauses":["Component","OnInit"],"absPathNode":["@angular/core"],"isNodeModule":true}],"name":""};
        this.functionResp = success.body;
        this.functionArray = this.functionResp.functions;
        // adding class methods in functionArray
        this.functionArray = this.functionArray.concat(
          this.functionResp.classes.map((a) => a.methods).reduce((a, b) => a.concat(b)));
        this.getFieldData();

      } else {
        this.functionArray = null;
      }
    }, error => {
      this.functionArray = null;
    });
  }
  initializeStyleData() {
    this.events.generalEvent = [...this.selectedevents.generalEvent];
    this.events.top = [...this.selectedevents.top];
    this.events.keyboardEvent = [...this.selectedevents.keyboardEvent];
    this.events.mouseEvent = [...this.selectedevents.mouseEvent];
    this.events.clipboardEvent = [...this.selectedevents.clipboardEvent];
    this.events.dragEvent = [...this.selectedevents.dragEvent];
    this.events.formEvent = [...this.selectedevents.formEvent];
  }
  startEndDateEvents = ['dateChangeStart', 'dateChangeEnd', 'dateInputStart', 'dateInputEnd'];
  startDateEvents = ['dateChangeStart', 'dateInputStart'];
  EndDateEvents = ['dateChangeEnd', 'dateInputEnd'];
  datepickerEvents = ["closedStream", "openedStream", "monthSelected", "viewChanged", "yearSelected"];
  datepickerInputEvents = ['dateChangeInput', 'dateInputInput'];
  getFieldData() {
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe(field => {
      this.selectedevents = {
        top: [],
        generalOutputs: [],
        datePickerEvents: [],
        datePickerInputEvents: [],
        rangeDatePickerEvent: [],
        rangeDatePickerInputEvent: [],
        keyboardEvent: [],
        mouseEvent: [],
        generalEvent: [],
        sideNavLeftEvents: [],
        sideNavRightEvents: [],
        clipboardEvent: [],
        dragEvent: [],
        formEvent: [],
        toggleEvent: [],
        checkBoxEvent: [],
        selectEvent: [],
        selectionListEvent: [],
        autoComEvent: [],
        chipEvent: [],
        menuTriggerEvent: [],
        expansionEvent: [],
        radioEvent: [],
        radioGroupEvent: [],
        sideNavEvent: [],
        tabGroupEvent: [],
        navGroupEvent: [],
        chiplistEvent: [],
        chipInputEvent:[],
        chipAutoEvent:[],
        sliderEvent: [],
        progressBarEvent: [],
        tableEvents: [],
        fileUploaderEvent: [],
        calMonthEvents: [],
        calWeekEvents: [],
        calDayEvents: [],
      };
      this.selectedField = this.service.selectedField;
      if (this.selectedField?.outputs && this.selectedField?.outputs.length > 0) {
        this.selectedField?.outputs.forEach(element => {
          element.options = this.functionArray;
          const event = {
            ...element,
            optionDisplayKey: 'name',
            selectedValueKey: 'name'
          }
          if (element.propType === "generalEvent") {
            this.selectedevents.generalOutputs.push(event);
            this.events.generalOutputs.push(event);
          }
        });
      }
      if (this.selectedField?.properties.length) {
        for (let i = 0; i < this.selectedField.properties.length; i++) {
          if (this.selectedField.properties[i].propType === 'eventChangerProp') {
            this.selectedevents.top[0] = [];
            this.selectedevents.top[0] = this.service.updateTagsList(this.selectedField, i, 'tagEvent');
            // this.selectedevents.top.push(this.selectedField.properties[i]);
          }
        }
      }
      let tagName = '';
      const tagList = ['AgGrid','Card', 'Image', 'Chiplist', 'ProgressSpinner','Dialog','BottomSheet','Snackbar',
       'Input', 'AutoComplete', 'Button', 'Divider', 'Accordion', 'Icon','MatButtonToggleGroup','Toolbar','toolbar','ToolbarRow','MatList','SimpleList','ActionList','NavigationList','SelectionList',
        'TextArea','MatToggle', 'RadioButton', 'Select', 'Datepicker', 'Menu','MatMenuTrigger',"MatTree",
        'MatExpansionPanel', 'Toggle', 'MatCheckbox', 'Step','MatStepper','Form','SideNav','MatTable','TabGroup','MatSlider', 'MatProgressBar', 'table']

      if (this.selectedField && tagList.includes(this.selectedField['tagEvent'])) {
        tagName = '';
        if (this.selectedField['tagEvent'] == 'Input' && this.selectedField.type == 'autoComplete') {
          tagName = "Input"
        }
        else if (this.selectedField['tagEvent'] === 'MatMenuTrigger') {
          tagName = "";
        }
        else if (['MatButtonToggleGroup','toolbar','Toolbar'].includes(this.selectedField['tagEvent'])) {
          tagName = "";
        }
        else if (['Icon', 'Button'].includes(this.selectedField['tagEvent']) && this.selectedField.type == 'step') {
          tagName = this.selectedField['tagEvent'];
        }
        else if (this.selectedField['tagEvent'] === 'MatTree') {
          tagName = "";
        }
        else if (['Icon', 'Input', 'Toggle'].includes(this.selectedField['tagEvent']) && this.selectedField.type == 'datePicker') {
          tagName = this.selectedField['tagEvent'];
        }

      }
      else if (this.selectedField && this.selectedField['tagEvent']) {
        tagName = this.selectedField['tagEvent'];
      }

      if (this.selectedField?.properties.length) {
        for (let i = 0; i < this.selectedField.properties.length; i++) {
          if(this.selectedField.properties[i].type==="events"){
          }
          this.service.eventsProptypes.forEach(prop => {
            this.changeEventTag(this.selectedField.properties[i], prop.arrName, prop.type, tagName, this.selectedField);
          });
          if (this.selectedField?.properties[i].name === "dateFilter") {
            this.selectedField.properties[i].options = this.functionArray;
          }
          if (this.selectedField?.properties[i].name === "trackBy") {
            this.selectedField.properties[i].options = this.functionArray;
          }
          if (this.selectedField?.properties[i].propType.includes('Event')) {
            if (this.selectedField.properties[i].propType.includes('Event')) {
              this.selectedField.properties[i].options = this.functionArray;
            }
            const event = {
              ...this.selectedField.properties[i],
              optionDisplayKey: 'name',
              selectedValueKey: 'name'
            }
            if (this.selectedField.properties[i].propType === 'generalEvent') {
              if (this.selectedField.pickerOrRange === "datePicker" && !this.startEndDateEvents.includes(this.selectedField.properties[i].name) && this.datepickerInputEvents.includes(this.selectedField.properties[i].name)) {
               if(this.selectedField.tagEvent === 'Input'){
                 this.selectedevents.datePickerInputEvents.push(event);
                 this.events.datePickerInputEvents.push(event);
               }
              }
              else if (this.selectedField.pickerOrRange === "dateRangePicker" && !this.datepickerInputEvents.includes(this.selectedField.properties[i].name) && this.startEndDateEvents.includes(this.selectedField.properties[i].name)) {      
                if(this.selectedField.tagEvent === 'InputStart' && this.startDateEvents.includes(this.selectedField.properties[i].name)){
                  this.selectedevents.rangeDatePickerInputEvent.push(event);
                  this.events.rangeDatePickerInputEvent.push(event);
                }
                if(this.selectedField.tagEvent === 'InputEnd' && this.EndDateEvents.includes(this.selectedField.properties[i].name)){
                  this.selectedevents.rangeDatePickerInputEvent.push(event);
                  this.events.rangeDatePickerInputEvent.push(event);
                }
              }
              else if(this.selectedField.type === 'step'){
                if(this.selectedField.tagEvent === 'Step'){
                  this.selectedevents.generalEvent.push(event);
                  this.events.generalEvent.push(event);
                }
              }
              else if(this.selectedField.type === 'stepper'){
                if(this.selectedField.tagEvent === 'MatStepper'){
                  this.selectedevents.generalEvent.push(event);
                  this.events.generalEvent.push(event);
                }
              }
              else if(this.selectedField.type === 'agGrid'){
                if(this.selectedField.tagEvent === 'AgGrid'){
                  this.selectedevents.generalEvent.push(event);
                  this.events.generalEvent.push(event);
                }
              }
              else if(this.selectedField.type === 'matTable'){
                if(this.selectedField.tagEvent === 'MatTable'){
                  this.selectedevents.generalEvent.push(event);
                  this.events.generalEvent.push(event);
                }
              }
              else {
                if(this.selectedField.tagEvent === 'Datepicker' && this.datepickerEvents.includes(this.selectedField.properties[i].name) && !this.selectedField.properties[i].changeableKey.includes('DateRangePicker')){
                  this.selectedevents.datePickerEvents.push(event);
                  this.events.datePickerEvents.push(event);
                }
                if(this.selectedField.tagEvent === 'DateRangePicker' && this.datepickerEvents.includes(this.selectedField.properties[i].name) && this.selectedField.properties[i].changeableKey.includes('DateRangePicker')){
                  this.selectedevents.rangeDatePickerEvent.push(event);
                  this.events.rangeDatePickerEvent.push(event);
                }
              }
            }
            else if (this.selectedField.properties[i].propType === 'generalEventRight' && this.selectedField.addSideNavRight === true) {
              if(this.selectedField.tagEvent === 'SideNavRight' || this.selectedField.tagEvent === 'DrawerRight'){
                this.selectedevents.sideNavRightEvents.push(event);
                this.events.sideNavRightEvents.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'generalEventLeft' && this.selectedField.addSideNavLeft === true) {
             if(this.selectedField.tagEvent === 'SideNavLeft' || this.selectedField.tagEvent === 'DrawerLeft'){
               this.selectedevents.sideNavLeftEvents.push(event);
               this.events.sideNavLeftEvents.push(event);
             }
            }
            else if (this.selectedField.properties[i].propType === 'toggleEvent') {
              if(this.selectedField.tagEvent === 'Toggle'){
                this.selectedevents.toggleEvent.push(event);
                this.events.toggleEvent.push(event);
              }
            }
      
            else if (this.selectedField.properties[i].propType === 'checkBoxEvent') {
              if(this.selectedField.tagEvent == 'MatCheckbox'){
                this.selectedevents.checkBoxEvent.push(event);
                this.events.checkBoxEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'selectEvent') {
              if(this.selectedField.tagEvent === 'Select'){
                this.selectedevents.selectEvent.push(event);
                this.events.selectEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'selectionListEvent') {
              if(this.selectedField.tagEvent === 'MatSelectionList'){
                this.selectedevents.selectionListEvent.push(event);
                this.events.selectionListEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'autoComEvent') {
              if(this.selectedField.tagEvent === 'AutoComplete'){
                this.selectedevents.autoComEvent.push(event);
                this.events.autoComEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'menuTriggerEvent') {
              if(this.selectedField.tagEvent === 'MatMenuTrigger'){
                this.selectedevents.menuTriggerEvent.push(event);
                this.events.menuTriggerEvent.push(event);
              }
              else{
                this.selectedevents.menuTriggerEvent=[];
                this.events.menuTriggerEvent=[];
              }
            }
            else if (this.selectedField.properties[i].propType === 'chipEvent') {
              if(this.selectedField.tagEvent === 'Chip'){
                this.selectedevents.chipEvent.push(event);
                this.events.chipEvent.push(event);
              }
              else{
                this.selectedevents.chipEvent=[];
                this.events.chipEvent=[];
              }
            }
            else if (this.selectedField.properties[i].propType === 'expansionEvent') {
              if(this.selectedField.tagEvent === 'MatExpansionPanel'){
                this.selectedevents.expansionEvent.push(event);
                this.events.expansionEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'radioEvent') {
              if(this.selectedField.tagEvent === 'RadioButton'){
                this.selectedevents.radioEvent.push(event);
                this.events.radioEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'radioGroupEvent') {
              if(this.selectedField.tagEvent === 'RadioGroup'){
                this.selectedevents.radioGroupEvent.push(event);
                this.events.radioGroupEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'sideNavEvent') {
              if(this.selectedField.tagEvent === 'SideNav' || this.selectedField.tagEvent === 'Drawer'){
                this.selectedevents.sideNavEvent.push(event);
                this.events.sideNavEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'chiplistEvent') {
              if(this.selectedField.tagEvent == 'Chiplist'){
                this.selectedevents.chiplistEvent.push(event);
                this.events.chiplistEvent.push(event);
              }
              else{
                this.selectedevents.chiplistEvent=[];
                this.events.chiplistEvent=[];
              }
            }
            else if (this.selectedField.properties[i].propType === 'chipAutoEvent') {
              if(this.selectedField.tagEvent == 'ChipAutocomplete'){
                this.selectedevents.chipAutoEvent.push(event);
                this.events.chipAutoEvent.push(event);
              }

            }
            else if (this.selectedField.properties[i].propType === 'tabGroupEvent') {
              if(this.selectedField.tagEvent === 'TabGroup' && this.selectedField.tabOrNav === 'tabGroup'){
                this.selectedevents.tabGroupEvent.push(event);
                this.events.tabGroupEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'navGroupEvent') {
              if(this.selectedField.tagEvent === 'TabNav' && this.selectedField.tabOrNav === 'tabNav')
              this.selectedevents.navGroupEvent.push(event);
              this.events.navGroupEvent.push(event);
            }
            else if (this.selectedField.properties[i].propType === 'chipInputEvent') {
              if(this.selectedField.tagEvent === 'ChipInput')
              this.selectedevents.chipInputEvent.push(event);
              this.events.chipInputEvent.push(event);
            }
            else if (this.selectedField.properties[i].propType === 'sliderEvent') {
              if(this.selectedField.tagEvent === 'MatSlider') {
                this.selectedevents.sliderEvent.push(event);
                this.events.sliderEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'progressBarEvent') {
              if(this.selectedField.tagEvent === 'MatProgressBar') {
                this.selectedevents.progressBarEvent.push(event);
                this.events.progressBarEvent.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'tableEvent') {
              if(this.selectedField.tagEvent === 'table') {
                this.selectedevents.tableEvents.push(event);
                this.events.tableEvents.push(event);
              }
            }
            else if (this.selectedField.properties[i].propType === 'fileUploaderEvent') {
              this.selectedevents.fileUploaderEvent.push(event);
              this.events.fileUploaderEvent.push(event);
            }
          }
        }
        this.form = this.createControl(this.selectedField);
        console.log('form in events rightsidebar', this.form)
      }
    });
  }

  createControl(selectedField) {
    const group = this.fb.group({});
    ['properties', 'outputs'].forEach(prop => {
      selectedField[prop]?.forEach(field => {
        if (field.from !== 'rightSideBar') {
          if (selectedField.type === "button") {
            return;
          }
        }
        if (field.type === 'formArray' || field.type === 'headerFormArray') {
          const formArray = this.fb.array([]);
          group.addControl(field.arrayName, formArray);
          setTimeout(() => {
            field.value.forEach(item => {
              this.addItem(field, item);
            });
          }, 150);
        } else {
          let props = this.service.eventsProptypes.map(prop => prop.type);
          if (props.includes(field.propType)) {
            const control = this.fb.control(field.value);
            group.addControl(field.changeableKey, control);
          }
          else {
            const control = this.fb.control(field.value);
            group.addControl(field.name, control);
          }
        }
      });
    });
    return group;
  }

  createItem(field, item): UntypedFormGroup {
    const obj = {};
    obj[field.name] = item;
    return this.fb.group(obj);
  }

  addItem(field, item): void {
    this.items = this.form.get(field.arrayName) as UntypedFormArray;
    this.items.push(this.createItem(field, item));
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
  changeEventTag(property, eventArr, propType, tagName,field) {
    if ((tagName == '' || tagName === null || tagName === undefined) && property.propType === propType && simpleEventProps[propType]?.includes(property.changeableKey)) {
      if(field.name !== 'chiplist' &&  field.name !== 'radioButton' && field.name !== 'checkbox' && field.name !== 'toggle'){
        this.selectedevents[eventArr].push(property);
      }
      else if((field.name == 'chiplist' || field.name == 'radioButton' || field.name == 'checkbox' || field.name == 'toggle') && property.name !== 'onInputChange'){
        this.selectedevents[eventArr].push(property);
      }
    }
    else if (tagName && property.propType === propType && property.eventType !== '' && property.eventType === tagName) {
      if(tagName !== 'RadioGroup'){
        this.selectedevents[eventArr].push(property);
      }
      else if((tagName == 'RadioGroup') && property.name !== 'onInputChange'){
        this.selectedevents[eventArr].push(property);
      }
    }
  }
}
