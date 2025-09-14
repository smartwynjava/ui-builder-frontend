import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, UntypedFormControl } from '@angular/forms';
import { FieldConfig, Viewport } from '../../../angularMaterial/field.interface';
import { ReplaySubject } from 'rxjs';
import { ServiceService } from '../../../provider/service.service';
import { filter, take, takeUntil } from 'rxjs/operators';
import { MatAccordion } from '@angular/material/expansion';
import { MonacoEditorConstructionOptions, MonacoEditorLoaderService } from '@materia-ui/ngx-monaco-editor';
import { ButtonWidget } from 'src/app/provider/data/mat-button/button';
import { StyleService } from 'src/app/provider/data/styles.service';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { simpleCssProps } from './style-props';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { FlexUtilService } from 'src/app/provider/containers/flex-util.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-right-sidebar-style-tab',
  templateUrl: './right-sidebar-style-tab.component.html',
  styleUrls: ['./right-sidebar-style-tab.component.scss']
})
export class RightSidebarStyleTabComponent implements OnInit {

  viewport$: any;
  @Input() set viewport(val: Viewport) {
    this.viewport$ = val;
    this.setStyleSectionsValues(this.service.selectedField, this.viewport);
  }
  get viewport() {
    return this.viewport$;
  }

  @ViewChild(MatAccordion) accordion: MatAccordion;
  editorOptionsCSS: MonacoEditorConstructionOptions = {
    theme: 'vs-dark',
    language: 'css',
    automaticLayout: true,
    fontSize: 10,
    suggestFontSize: 8,
    lineNumbers: 'off',
    glyphMargin: false,
    folding: false,
    minimap: {
      enabled: false
    },
    hideCursorInOverviewRuler: true
  };
  public excludedWidgetsFromStyle = ['step', 'tab']
  public excludedTagsFromStyle = ['MatTab'];
  cssData:string='';
  selectedField: any = { properties: [] };
  @Input() fields: FieldConfig[] = [];
  form: UntypedFormGroup = new UntypedFormGroup({
    extField: new UntypedFormControl('')
  });
  items: any;
  searchValue:string="";
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  styleArray = [];
  selectedstyleArray = [];
  styles: any = {
                top:[],
                 general: [],
                 text:[],
                 background: [], 
                 sizeStyle:[], 
                 border:[], 
                 margin:[], 
                 padding:[], 
                 position:[], 
                 flex:[],
                 style:[],
                 fxFlexFill:[],
                 fxFlex:[],
                 fxFlexOrder:[],
                 fxFlexOffset:[],
                 fxFlexAlign:[]
                };
  selectedstyles: any = {
                  top:[],
                  general: []
                  , text:[],
                  background: [], 
                  sizeStyle:[], 
                  border:[], 
                  margin:[], 
                  padding:[], 
                  position:[], 
                  flex:[],
                  style:[],
                  fxFlexFill:[],
                  fxFlex:[],
                  fxFlexOrder:[],
                  fxFlexAlign:[],
                  fxFlexOffset:[]
                };
  draggedArray: any[] = [];

  part1 = `
  .dummyStyle{
    /* Place the inline style
    in the class.
    Dont change the class. */`;

  part2 = `
    /* ends here */
  }`;

  constructor(
    public service: ServiceService,
    public styleService: StyleService,
    public objectUtilService: ObjectUtilService,
    public button: ButtonWidget,
    private fb: UntypedFormBuilder,
    private monacoLoaderService: MonacoEditorLoaderService,
    private tableProcessor: TableProcessorService,
    private flexUtil: FlexUtilService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    this.monacoLoaderService.isMonacoLoaded$.pipe(
      filter(isLoaded => isLoaded),
      take(1),
    ).subscribe(() => {
      // here, we retrieve monaco-editor instance
      monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
        diagnosticCodesToIgnore: [1219, 2792]
      });
    });
    this.service.currentDraggedArray.pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.draggedArray = success;
    });
  }
  initializeStyleData(){
    this.styleArray=[...this.selectedstyleArray];
    this.styles.general= [...this.selectedstyles.general];
    this.styles.top= [...this.selectedstyles.top];
    this.styles.text= [...this.selectedstyles.text];
    this.styles.background= [...this.selectedstyles.background];
    this.styles.flex= [...this.selectedstyles.flex];
    this.styles.border= [...this.selectedstyles.border];
    this.styles.margin= [...this.selectedstyles.margin];
    this.styles.padding= [...this.selectedstyles.padding];
    this.styles.position= [...this.selectedstyles.position];
    this.styles.sizeStyle=[...this.selectedstyles.sizeStyle];
    this.styles.style=[...this.selectedstyles.style];
    this.styles.fxFlexFill=[...this.selectedstyles.fxFlexFill];
    this.styles.fxFlex=[...this.selectedstyles.fxFlex];
    this.styles.fxFlexOrder=[...this.selectedstyles.fxFlexOrder];
    this.styles.fxFlexOffset=[...this.selectedstyles.fxFlexOffset];
    this.styles.fxFlexAlign=[...this.selectedstyles.fxFlexAlign];
    let data;

    const node = this.objectUtilService.findObjID(this.draggedArray, Number((this.selectedstyles?.style[0]?.id + '').trim()), 'value');
    data = node?.properties.find(prop => prop.changeableKey === this.selectedstyles?.style[0]?.changeableKey).value;
    if (data) {
      data = data.replaceAll('; ', ';\n').trim();
    }

    this.cssData = `
      .dummyStyle{
        /* Place the inline style
        in the class.
        Dont change the class. */
        ${data?data:''}
        /* ends here */
      }`;
    // this.selectedstyles.style[0].value=this.cssData;

  }
  ngOnInit() {
    this.getFieldData();
  }
  flexprops=[];
  addflexProps(){
    if(this.flexprops.length>0){
      this.flexprops=[];
    }
    else{

      for (let index = 1; index < this.selectedstyles.fxFlexFill.length; index++) {
        this.flexprops.push(this.selectedstyles.fxFlexFill[index]);     
      }
    }
  }
  fxflexprops=[];
  addfxflexProps(){
    if(this.fxflexprops.length>0){
      this.fxflexprops=[];
    }
    else{

      for (let index = 1; index < this.selectedstyles.fxFlex.length; index++) {
        this.fxflexprops.push(this.selectedstyles.fxFlex[index]);     
      }
    }
  }
  fxflexorderprops=[];
  addfxflexorderProps(){
    if(this.fxflexorderprops.length>0){
      this.fxflexorderprops=[];
    }
    else{

      for (let index = 1; index < this.selectedstyles.fxFlexOrder.length; index++) {
        this.fxflexorderprops.push(this.selectedstyles.fxFlexOrder[index]);     
      }
    }
  }
  fxflexoffsetprops=[];
  addfxflexoffsetProps(){
    if(this.fxflexoffsetprops.length>0){
      this.fxflexoffsetprops=[];
    }
    else{

      for (let index = 1; index < this.selectedstyles.fxFlexOffset.length; index++) {
        this.fxflexoffsetprops.push(this.selectedstyles.fxFlexOffset[index]);     
      }
    }
  }
  fxflexalignprops=[];
  addfxflexalignProps(){
    if(this.fxflexalignprops.length>0){
      this.fxflexalignprops=[];
    }
    else{

      for (let index = 1; index < this.selectedstyles.fxFlexAlign.length; index++) {
        this.fxflexalignprops.push(this.selectedstyles.fxFlexAlign[index]);     
      }
    }
  }

  changes(event){
    // get the string and parse it
    const parsedStr = event.slice(event.indexOf('class. */') + 9, event.indexOf('/* ends')).replaceAll('\n','');
    console.log("data after being parsed>>", parsedStr);
    this.selectedstyles.style[0].value = parsedStr;
    this.service.changeValFromPropertyTab(this.draggedArray,parsedStr,this.selectedstyles?.style[0])
    this.service.draggedArray.next(this.draggedArray);
  }

  onSearch(value:string){
    this.searchValue=value;
    this.filterGeneralArray(this.searchValue);
    this.filterTextArray(this.searchValue);
    this.filterBackgroundArray(this.searchValue);
    this.filterBorderArray(this.searchValue);
    this.filterSizeArray(this.searchValue);
    this.filterFlexArray(this.searchValue);
    this.filterMarginArray(this.searchValue);
    this.filterPaddingArray(this.searchValue);
    this.filterStyleArray(this.searchValue);
    this.filterfxFlexFillArray(this.searchValue);
    this.filterfxFlexOrderArray(this.searchValue);
    this.filterfxFlexArray(this.searchValue);
    this.filterfxFlexOffsetArray(this.searchValue);
    this.filterfxFlexAlignArray(this.searchValue);

  }
  filterStyleArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.style=this.styles.style;
      
    }
    this.selectedstyles.style=this.styles.style.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

    }
  filterBorderArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.border=this.styles.border;
      
    }
    this.selectedstyles.border=this.styles.border.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

    }
  
  filterSizeArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.sizeStyle=this.styles.sizeStyle;
      
    }
    this.selectedstyles.sizeStyle=this.styles.sizeStyle.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

    }
    filterfxFlexFillArray(searchValue: string) {
      if(searchValue===""){
        this.selectedstyles.fxFlexFill=this.styles.fxFlexFill;
        
      }
      this.selectedstyles.fxFlexFill=this.styles.fxFlexFill.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  
      }
    filterfxFlexOrderArray(searchValue: string) {
      if(searchValue===""){
        this.selectedstyles.fxFlexOrder=this.styles.fxFlexOrder;
        
      }
      this.selectedstyles.fxFlexOrder=this.styles.fxFlexOrder.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  
      }
    filterfxFlexOffsetArray(searchValue: string) {
      if(searchValue===""){
        this.selectedstyles.fxFlexOffset=this.styles.fxFlexOffset;
        
      }
      this.selectedstyles.fxFlexOffset=this.styles.fxFlexOffset.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  
      }
    filterfxFlexAlignArray(searchValue: string) {
      if(searchValue===""){
        this.selectedstyles.fxFlexAlign=this.styles.fxFlexAlign;
        
      }
      this.selectedstyles.fxFlexAlign=this.styles.fxFlexAlign.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  
      }
    filterfxFlexArray(searchValue: string) {
      if(searchValue===""){
        this.selectedstyles.fxFlex=this.styles.fxFlex;
        
      }
      this.selectedstyles.fxFlex=this.styles.fxFlex.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  
      }
  filterMarginArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.margin=this.styles.margin;
      
    }
    this.selectedstyles.margin=this.styles.margin.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

    }
  filterPaddingArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.padding=this.styles.padding;
      
    }
    this.selectedstyles.padding=this.styles.padding.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }
  filterFlexArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.flex=this.styles.flex;
      
    }
    this.selectedstyles.flex=this.styles.flex.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));

  }
  
  filterBackgroundArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.background=this.styles.background;      
    }
    this.selectedstyles.background=this.styles.background.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterTextArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.text=this.styles.text;      
    }
    this.selectedstyles.text=this.styles.text.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
  filterGeneralArray(searchValue: string) {
    if(searchValue===""){
      this.selectedstyles.general=this.styles.general;      
    }
    this.selectedstyles.general=this.styles.general.filter(m=>m.label.toLowerCase().includes(searchValue.toLowerCase()));
  }
 
  getFieldData() {
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe(field => {
      this.selectedField = this.service.selectedField;
      if (this.selectedField) {
        if (this.selectedField?.properties.length) {
          for (let i = 0; i < this.selectedField.properties.length; i++) {
            if (this.selectedField.properties[i].propType === 'styleChangerProp') {
              this.selectedstyles.top[0] = []
              let tagName = this.getTagNamefromObject();
              if (!this.excludedWidgetsFromStyle.includes(this.service.selectedField.type)) {
                if (!this.excludedTagsFromStyle.includes(tagName)) {
                  this.selectedstyles.top[0] = this.service.updateTagsList(this.selectedField, i, 'tagStyle');
                }
              }
            }
          }
        }
        this.form = this.createControl(this.selectedField);
        this.initializeStyleData();
        this.setStyleSectionsValues(this.service.selectedField, this.viewport);
      }
    });
  }
    getTagNamefromObject() {
    let tagName = '';
    if (!(this.selectedField?.tagStyle)) {
      return '';
    }
    if (["MatTree",'AgGrid', 'Card', 'Image', 'MatButtonToggleGroup','ToolbarRow','Toolbar', 'Chiplist', 'MatMenuTrigger', 'ProgressSpinner', 'Input', 'AutoComplete','MatList','SimpleList','ActionList','NavigationList','SelectionList',
      'Button', 'Divider', 'Accordion', 'Icon', 'TextArea', 'MatToggle', 'RadioButton','BottomSheet','Dialog', 'Snackbar',
      'Select', 'DatePicker', 'MatExpansionPanel', 'Toggle', 'MatCheckbox', 'Step', 'table','Div',
      'MatStepper', 'Form', 'MatTable', 'NgContainer', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
      'Span', 'P', 'NgContainer', 'TabGroup', 'SideNav'].includes(this.selectedField['tagStyle'])) {
      tagName = '';
      if (this.selectedField['tagStyle'] == 'Input' && this.selectedField.type == 'autoComplete') {
        tagName = "Input"
      } 
      else if (['MatList', 'SimpleList', 'ActionList', 'NavigationList', 'SelectionList'].includes(this.selectedField['tagStyle'])) {
        tagName = "";
      }
      else if (['ToolbarRow', 'Toolbar','MatButtonToggleGroup'].includes(this.selectedField['tagStyle'])) {
        tagName = "";
      }
      else if (['Icon', 'Button'].includes(this.selectedField['tagStyle']) && this.selectedField.type == 'step') {
        tagName = this.selectedField['tagStyle'];
      }
      else if (['Divider'].includes(this.selectedField['tagStyle']) && this.selectedField.type == 'matList') {
        tagName = this.selectedField['tagStyle'];
      }
      else if (this.selectedField['tagStyle'] === 'MatTree') {
        tagName = "";
      }
      else if (this.selectedField['tagStyle'] === 'MatMenuTrigger') {
        tagName = "";
      }
      else if (['Icon', 'Input', 'Toggle'].includes(this.selectedField['tagStyle']) && this.selectedField.type == 'datePicker') {
        tagName = this.selectedField['tagStyle'];
      }
      else if (['Image'].includes(this.selectedField['tagStyle']) && this.selectedField.type == 'card') {
        tagName = this.selectedField['tagStyle'];
      }
      else if (['Span'].includes(this.selectedField['tagStyle']) && (this.selectedField.type == 'toggle' || this.selectedField.type == 'checkbox')) {
        tagName = this.selectedField['tagStyle'];
      }

    }
    else if (this.selectedField['tagStyle']) {
      tagName = this.selectedField['tagStyle'];

    }
    return tagName;
  }
  public sectionMap = {
    button: this.button.getStyleSection(),
  }
  public styleSections = [];
  setStyleSectionsValues(field, viewport: Viewport) {
    let sections = this.styleService.getCommonStyleSections();
    if (viewport?.width?.toString() !== "1440") {
      sections = sections.filter(sec => sec.name !== 'General');
    }
    let tagName = this.getTagNamefromObject();
    this.styleSections = [];
    if (this.excludedWidgetsFromStyle.includes(this.service.selectedField.type)) {
      if (tagName !== '' && tagName !== 'MatTab') {
        this.styleSections = this.getStyleSectionsList(field, sections, tagName, viewport);
      }
    }
    else {
      this.styleSections = this.getStyleSectionsList(field, sections, tagName, viewport);
    }
  }
  getStyleSectionsList(field: any, sections: any, tagName: string, viewport: Viewport) {
    let sectionArray = [];
    let stylesToLoad: any = this.breakpointStyleUtil.getStylesForTagAndBreakpointID(field, tagName, viewport?.width?.toString());
    sections.forEach((section: any) => {
      let obj;
      if(section.name === "General"){
        obj = this.styleService.setSectionPropertyValue(field, section, tagName);
      }
      else{
        obj = this.styleService.setSectionPropertyValue(stylesToLoad, section);
      }
      sectionArray.push({...obj});
    })
    this.checkForFlexChildSection(field, sectionArray);
    return sectionArray;
  }
  
  changeVal(properties) {
    let mainDraggedArray, id;
    let tag = this.getTagNamefromObject();
    this.service.currentDraggedArray.subscribe(draggedArray => {
      if (draggedArray && this.selectedField) {
        id = this.selectedField?.id;
        mainDraggedArray = draggedArray
      }
    });
    if (mainDraggedArray) {
      if (this.tableProcessor.checkParentIsTable(this.selectedField)) {
        mainDraggedArray = this.tableProcessor.changeStyle(mainDraggedArray, null, this.selectedField, properties, tag, this.viewport);
        this.service.draggedArray.next(mainDraggedArray);
      }
      else {
        this.service.changeValFromStyleTab(mainDraggedArray, properties, tag, id, this.viewport);
        this.service.draggedArray.next(mainDraggedArray);
      }
    }
  }
  checkForFlexChildSection(field, sectionArray) {
    this.service.currentDraggedArray.subscribe((draggedArray: FieldConfig[]) => {
      if (draggedArray) {
        let insideFlex: boolean = this.flexUtil.checkParentDisplayIsFlex(draggedArray, this.objectUtilService.copyObject(field), this.viewport);
        if (!insideFlex) {
          let searchFunction = (item) => item.type == 'flexChildStyles';
          const index = sectionArray.findIndex(searchFunction);
          sectionArray = sectionArray.splice(index, 1);
        }
      }
    });
  }
  //37
  escapeRegExp(string){
    return string.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");
  }
  ifEqual(word1:string,word2:string){
    var regex='\\b';
    regex += this.escapeRegExp(word1);
    regex+= '\\b';
    return new RegExp(regex, "i").test(word2)
  }
  changeStyleTag(property,styleArr,propType,tagName){
    // this.selectedstyles[styleArr]=[];
    if(tagName==='' && property.propType===propType && simpleCssProps[propType]?.includes(property.changeableKey)){
      this.selectedstyles[styleArr].push(property);
    }
    // else if(tagName=='' && property.propType===propType && this.simpleCssProps[propType]?.includes(property.changeableKey)){
    //   this.selectedstyles[styleArr].push(property);
    // }
    else if(tagName && property.propType===propType && property.cssType!=='' && property.cssType===tagName){
      this.selectedstyles[styleArr].push(property);
    }
    // else if(property.propType===propType && !property.changeableKey.includes(tagName)){
    //     this.selectedstyles[styleArr].push(property);
    // }
  }
  
  createControl(selectedField) {
    const group = this.fb.group({});
    selectedField.properties.forEach(field => {
      if (field.from !== 'rightSideBar') {
        if (selectedField.type === "button") {
          return;
        }
      }
      if (field.type === 'formArray'|| field.type === 'headerFormArray') {
        const formArray = this.fb.array([]);
        group.addControl(field.arrayName, formArray);
        setTimeout(() => {
          field.value.forEach(item => {
            this.addItem(field, item);
          });
        }, 150);
      } 
      else {
        let props = this.service.styleProptypes.map(prop=>prop.type);
        if(props.includes(field.propType)){
          const control = this.fb.control(field.value);
          group.addControl(field.changeableKey, control);
        }
        else{
          const control = this.fb.control(field.value);
          group.addControl(field.name, control);
        }
      }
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
}
