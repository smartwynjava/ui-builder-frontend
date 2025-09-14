import { Injectable } from '@angular/core';
import { AccordionWidget } from './data/accordion/accordion';
import { agGridWidget } from './data/agGrid';
import { ButtonWidget } from './data/mat-button/button';
import { ButtonToggleWidget } from './data/button-toggle/buttonToggle';
import { ToolbarWidget } from './data/mat-toolbar/mat-toolbar';
import { ToolbarRowWidget } from './data/mat-toolbar/mat-toolbar-row';
import { CardWidget } from './data/mat-card/card';
import { checkboxWidget } from './data/mat-checkbox/checkbox';
import { ChipListWidget } from './data/mat-chip-list/mat-chiplist';
import { DatePickerWidget } from './data/mat-datepicker/datepicker';
import { FormWidget } from './data/form/form';
import { HeadingEnum, HeadingWidget } from './data/headings/headings';
import { ImageWidget } from './data/image/image';
import { InputWidget } from './data/input';
import { TreeWidget } from './data/mat-tree/tree';
import { MenuWidget } from './data/menu';
import { MatDividerWidget } from './data/mat-divider';
import { MatIconsWidget } from './data/mat-icon';
import { MatProgressSpinnerWidget } from './data/mat-progress-spinner/mat-progress-spinner';
import { MatRadioBtnWidget } from './data/mat-radio-button/mat-radio-button';
import { MatSelectWidget } from './data/mat-select/mat-select';
import { MatSlideToggleWidget } from './data/slide-toggle/mat-slide-toggle';
import { TabGroupWidget } from './data/mat-tabs/mat-tab-group';
import { MatExpansionPanelWidget } from './data/mat-expansion-panel/mat-expansion-panel';
import { PropertiesService } from './data/properties.service';
import { SideNavWidget } from './data/side-nav/sideNav';
import { StepWidget } from './data/mat-stepper/step';
import { StepperWidget } from './data/mat-stepper/stepper';
import { TabWidget } from './data/mat-tabs/tab';
import { TooltipWidget } from './data/mat-tooltip/tooltip';
import { tableWidget } from './data/table';
import { TextAreaWidget } from './data/text-area/textarea';
import { SliderWidget } from './data/mat-slider/slider';
import { ProgressBarWidget } from './data/progress-bar';
import { BadgeWidget } from './data/badge';
import { CodeGeneratorUtilsService } from './code-generator/code-generator-utils.service';
import { MatListWidget } from './data/mat-list/mat-list';
import { TableWidget } from './data/extTable/table';
import { ComponentMapperService } from './component-mapper';
import { MatAutoCompleteWidget } from './data/mat-autocomplete/mat-auto-complete';
import { NumberUtilService } from './utils/number-util.service';
import { FieldConfig } from '../angularMaterial/field.interface';
import { WidgetTag } from './data/tag';
import { FormControlCodeGeneratorService } from './code-generator/form-control-code-generator.service';
import { MatDialogWidget } from './data/dialog/mat-dialog';
import { MatBottomSheetWidget } from './data/bottom-sheet/mat-bottom-sheet';
import { SnackbarWidget } from './data/snackbar/snackbar';
import { DivWidget } from './data/containerComponent/div';
import { FileUploadWidget } from './data/file-upload/file-upload';
@Injectable({
  providedIn: 'root'
})
export class AngularMaterialData {
  componentMapper:any = {}

  constructor(
    public propService:PropertiesService,
    public inputWidget: InputWidget,
    public imageWidget: ImageWidget,
    public toolbarWidget: ToolbarWidget,
    private matIconsWidget : MatIconsWidget,
    public toolbarRowWidget: ToolbarRowWidget,
    private sliderWidget: SliderWidget,
    private progressBarWidget: ProgressBarWidget,
    public tooltipWidget: TooltipWidget,
    public badgeWidget: BadgeWidget,
    public buttonToggleWidget: ButtonToggleWidget,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private numberUtilService: NumberUtilService,
    public menuWidget: MenuWidget,
    public bottomSheetWidget: MatBottomSheetWidget,
    public snackbarWidget: SnackbarWidget,
    public treeWidget: TreeWidget,
    public matListWidget: MatListWidget,
    public tableWidget: TableWidget,
    public autocompleteWidget: MatAutoCompleteWidget,
    public selectWidget: MatSelectWidget,
    public buttonWidget: ButtonWidget,
    private componentMapperService: ComponentMapperService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public checkboxWidget: checkboxWidget,
    public chiplistWidget: ChipListWidget,
    public radioButtonWidget: MatRadioBtnWidget,
    public datepickerWidget: DatePickerWidget,
    public textAreaWidget: TextAreaWidget,
    public dividerWidget: MatDividerWidget,
    public slideToggleWidget: MatSlideToggleWidget,
    public cardWidget: CardWidget,
    public dialogWidget: MatDialogWidget,
    public tabGroupWidget: TabGroupWidget,
    public tabWidget: TabWidget,
    public panelWidget: MatExpansionPanelWidget,
    public accordionWidget: AccordionWidget,
    public sideNavWidget: SideNavWidget,
    public divWidget: DivWidget,
    public stepperWidget: StepperWidget,
    public stepWidget: StepWidget,
    public headingWidget: HeadingWidget,
    public fileUploaderWidget: FileUploadWidget,
    public spinnerWidget: MatProgressSpinnerWidget,
    public formWidget: FormWidget
  ){
    this.componentMapper = this.componentMapperService.componentMapper;
  }

  data: any = {};
  chipAutocompleteEventObj: any;
  getClassFromTag(type: any, tag: string) {
    let tags = this.getTagsArr(type);
    return tags?.find(t=>t.tagName===tag)?.cssClassName?.replace(/\./,'');
  }
  getTagsArr(widget){
    return (Object.values(this.componentMapper[widget].getTags()) as any[]);
  }
  getFieldCode(field,type,formGroup,stperType?,fcontrol?): string {
    switch (field.type) {
      case 'table':
        return this.tableWidget.getCode(field);
      case 'agGrid':
        return this.getAgGridCode(field,type,formGroup);
      case 'div':
        return this.divWidget.getCode(field);
      case 'select':
        return this.selectWidget.getCode(field,type,formGroup);
      case 'button':
        return this.buttonWidget.getCode(field,type,formGroup);
      case 'tree':
        const childrenData = this.markupGenerator(field);
        return this.treeWidget.getCode(field,type,formGroup, childrenData);
      case 'buttonToggle':
        return this.buttonToggleWidget.getCode(field,type,formGroup);
      case 'toolbar':
        //return this.toolbarWidget.getCode(field,type,formGroup);
        return this.generateToolbarMarkup(field);
        case 'toolbarRow':
          //return this.toolbarWidget.getCode(field,type,formGroup);
          return this.generateToolbarRowMarkup(field, type);
      case 'checkbox':
        return this.checkboxWidget.getCode(field,type,formGroup);
      case 'input':
        return this.inputWidget.getCode(field,type,formGroup);
      case 'dialog':
        return this.dialogWidget.getCode(field);
      case 'bottomSheet':
        return this.bottomSheetWidget.getCode(field,type,formGroup);
      case 'snackbar':
        return this.snackbarWidget.getCode(field,type,formGroup);
      case 'menu':
        return this.menuWidget.getCode(field,type,formGroup);
      case 'badge':
        return this.badgeWidget.getCode(field,type,formGroup);
      case 'tooltip':
          return this.tooltipWidget.getCode(field,type,formGroup);
      case 'slider':
        return this.sliderWidget.getCode(field,type,formGroup);
      case 'progressBar':
        return this.progressBarWidget.getCode(field,type,formGroup);
      case 'flexLayout':
        return this.getFlexCode(field, type, formGroup);
      case 'matList':
        const childrenCode = this.markupGenerator(field);
        return this.matListWidget.getCode(field, type, formGroup, childrenCode);
       //return this.getMatListCode(field,type,formGroup);
      case 'form':
        return this.formWidget.getCode(field,type,formGroup);
      case 'textArea':
        return this.textAreaWidget.getCode(field,type,formGroup);
      case 'radioButton':
        return this.radioButtonWidget.getCode(field,type,formGroup);
      case 'datePicker':
        return this.datepickerWidget.getCode(field,type,formGroup);
      case 'autoComplete':
        return this.autocompleteWidget.getCode(field,type,formGroup)
      case 'divider':
        return this.dividerWidget.getCode(field,type,formGroup);
      case 'img':
          return this.imageWidget.getCode(field,type,formGroup);
      case 'card':
        return this.cardWidget.getCode(field,type,formGroup);
      case 'spinner':
        return this.spinnerWidget.getCode(field, type, formGroup);
      case 'icon':
        return this.matIconsWidget.getCode(field,type,formGroup);
      case 'chiplist':
        return this.chiplistWidget.getchipListCode(field,type,formGroup);
      case 'toggle':
        return this.slideToggleWidget.getCode(field, type, formGroup);
      case 'h1':
        return this.headingWidget.getCode(field, HeadingEnum.H1);
      case 'h2':
        return this.headingWidget.getCode(field, HeadingEnum.H2);
      case 'h3':
        return this.headingWidget.getCode(field, HeadingEnum.H3);
      case 'h4':
        return this.headingWidget.getCode(field, HeadingEnum.H4);
      case 'h5':
        return this.headingWidget.getCode(field, HeadingEnum.H5);
      case 'h6':
        return this.headingWidget.getCode(field, HeadingEnum.H6);
      case 'span':
        return this.headingWidget.getCode(field, HeadingEnum.Span);
      case 'p':
        return this.headingWidget.getCode(field, HeadingEnum.P);
      case 'accordion':
        return this.accordionWidget.getCode(field);
      case 'matExpansionPanel':
        return this.panelWidget.getCode(field, type, formGroup);
      case 'stepper':
        return this.stepperWidget.getCode(field, type, formGroup);
      case 'step':
        return this.stepWidget.getCode(field, type, formGroup, stperType, fcontrol);
      case 'tabGroup':
        return this.tabGroupWidget.getCode(field, type, formGroup);
      case 'tab':
        return this.tabWidget.getCode(field,type,formGroup);
      case 'matTable':
        return this.getTableCode(field,type);
      case 'sideNav':
        return this.sideNavWidget.getCode(field, type);
      case 'page':
        return this.getPageData(field,type);
      case 'fileUploader':
        return this.fileUploaderWidget.getCode(field,type);
      default:
        break;
    }
  }
  
  generateToolbarMarkup(field: any): string {
    let str = '';
    if (field) {
       str += `<mat-toolbar
       class="${this.getClassFromTag('toolbar','')}${field.id} ${field.class ? field.class: ''}"
       ${this.addStyle(field,'')}
       ${this.generateGlobalAttrString(field, '', '')}
       ${this.returnExpressionAttribute(field, 'ariaLabel')}
       ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
       ${this.generateEventString(field,'','')}
       ${this.addTemplateRefAttr(field)}
       ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
       ${this.returnExpressionAttribute(field, 'buttonRow')}
       ${this.returnbindedAttribute(field,'dir','properties','dir')}
       ${this.returnbindedAttribute(field,'form','properties','form')}
       ${this.returnbindedAttribute(field,'lang','properties','lang')}
       ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}
       ${this.addDataAttr(field)}
       ${this.returnbindedAttribute(field,'displayMode',"properties","displayMode")}
       ${this.returnbindedAttribute(field,'hideToggle',"properties","hideToggle")}
       ${this.returnbindedAttribute(field,'togglePosition',"properties","togglePosition")}
       ${this.returnExpressionAttribute(field, 'role')}
       ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}
       ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}
       ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}
       ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
       >
       ${this.markupGenerator(field)}
       </mat-toolbar>`

    }
    return str.trim();
  }
  generateToolbarRowMarkup(field: any, type): string {
    let str = '';
    if (field) {
      str += `<mat-toolbar-row
      class="${this.getClassFromTag('toolbarRow','')}${field.id} ${field.class ? field.class: ''}"
      ${this.addTemplateRefAttr(field)}
      ${this.generateGlobalAttrString(field, '', '')}
      ${this.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
      ${this.addStyle(field,'')}
      ${this.returnbindedAttribute(field,'displayMode',"properties","displayMode")}
      ${this.returnbindedAttribute(field,'hideToggle',"properties","hideToggle")}
      ${this.returnbindedAttribute(field,'togglePosition',"properties","togglePosition")}
      ${this.returnExpressionAttribute(field, 'role')}
      ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}
      ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}
      ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}
      ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
      ${this.generateFormGroupStr(field,type)}
     >
     ${this.markupGenerator(field)}
      </mat-toolbar-row>`
    }
    return str.trim();
  }
  checkEnterpriseProp(gridObj,propsArr){
    let propNames :any = Object.keys(gridObj);
    let flag=false;
    let flagCol = false;
    if(gridObj.colDefs && gridObj.colDefs.length>0){
      for(let i=0;i<gridObj.colDefs.length;i++){
        let colPropName = Object.keys(gridObj.colDefs[i]);
        for (let j = 0; j < colPropName.length; j++) {
          const colprop = colPropName[j];
          if(this.isEnterprisePropCol(propsArr,colprop)){
            flagCol=true;
            break;
          }
          else{
            flagCol=false
          }
        }
      }
    }

    for(let i=0;i<propNames.length;i++){
      if(this.isEnterpriseProp(gridObj,propNames[i])){
        flag=true;
        break;
      }
      else{
        flag=false
      }
    }

    return flag || flagCol;
  }
  isEnterpriseProp(gridObj,prop){
    if(gridObj.properties?.find(p=>p.changeableKey===prop)?.type==='checkbox'
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.value===true
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
    else if(gridObj.properties?.find(p=>p.changeableKey===prop)?.type==='checkbox'
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.value===false
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return false;
    }
    else if(gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
  }
  isEnterprisePropCol(arr,prop){
   if(arr?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
  }
  addEnterpriseModules(field){
    let str='';
    let propsArr = [...this.propService.getColDefProps(field.id)]
    if(this.checkEnterpriseProp(field,propsArr)){
      str +=`[modules]="modules"`;
    }
    return str;
  }
  getAgGridCode(field: any, type: any, formGroup: any){
    let str = "";
    if(field){
      str+=`<ag-grid-angular
      #agGrid
      ${this.addIdAttr(field)} class="${field.type}-${field.id} ag-theme-alpine ${field.class ? field.class : ''}"
      ${this.addStyle(field,'')}
      ${this.addNgIf(field)}
      ${this.addfxLayoutCardRes(field,"")}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutAlignCardRes(field,"")}
      ${this.addFlexResponsivePropsCard(field,"fxFlex",'fxFlex')}
      ${this.addFlexResponsivePropsCard(field,"fxLayoutGap",'fxLayoutGap')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOrder",'fxFlexOrder')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOffset","fxFlexOffset")}
      ${this.returnExpressionAttribute(field, 'role')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexFill","fxFlexFill")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexAlign","fxFlexAlign")}
      ${this.returnbindedAttribute(field,'title',"properties","title")}
      ${this.returnbindedAttribute(field,'lang',"properties","lang")}
      ${this.returnbindedAttribute(field,'dirname',"properties","dirname")}
      ${this.returnbindedAttribute(field,'dir',"properties","dir")}
      ${this.returnbindedAttribute(field,'tabindex',"properties","tabindex")}
      ${this.returnbindedAttribute(field,'accesskey',"properties","accesskey")}
      ${this.returnbindedAttribute(field,'forForm',"properties","form")}
      ${this.generateEventString(field,null,'')}


      ${this.addEnterpriseModules(field)}

      ${this.returnbindedAttribute(field,'alignedGrids','properties','alignedGrids')}

      ${this.returnbindedAttribute(field,'rowData','properties','rowData')}
      ${this.returnbindedAttribute(field,'pagination','properties','pagination')}
      ${this.returnbindedAttribute(field,'paginateChildRows','properties','paginateChildRows')}
      ${this.returnbindedAttribute(field,'paginationAutoPageSize','properties','paginationAutoPageSize')}
      ${this.returnbindedAttribute(field,'suppressPaginationPanel','properties','suppressPaginationPanel')}
      ${this.returnbindedAttribute(field,'paginationPageSize','properties','paginationPageSize')}
      ${this.returnbindedAttribute(field,'copyHeadersToClipboard','properties','copyHeadersToClipboard')}
      ${this.returnbindedAttribute(field,'clipboardDeliminator','properties','clipboardDeliminator')}
      ${this.returnbindedAttribute(field,'suppressCopyRowsToClipboard','properties','suppressCopyRowsToClipboard')}
      ${this.returnbindedAttribute(field,'suppressLastEmptyLineOnPaste','properties','suppressLastEmptyLineOnPaste')}
      ${this.returnbindedAttribute(field,'suppressClipboardPaste','properties','suppressClipboardPaste')}
      ${this.returnbindedAttribute(field,'suppressClipboardApi','properties','suppressClipboardApi')}


      ${this.returnbindedAttribute(field,'suppressContextMenu','properties','suppressContextMenu')}
      ${this.returnbindedAttribute(field,'preventDefaultOnContextMenu','properties','preventDefaultOnContextMenu')}
      ${this.returnbindedAttribute(field,'allowContextMenuWithControlKey','properties','allowContextMenuWithControlKey')}
      ${this.returnbindedAttribute(field,'suppressMenuHide','properties','suppressMenuHide')}
      ${this.returnbindedAttribute(field,'enableBrowserTooltips','properties','enableBrowserTooltips')}
      ${this.returnbindedAttribute(field,'tooltipShowDelay','properties','tooltipShowDelay')}
      ${this.returnbindedAttribute(field,'tooltipMouseTrack','properties','tooltipMouseTrack')}
      ${this.returnbindedAttribute(field,'popupParent','properties','popupParent')}

      ${this.returnbindedAttribute(field,'defaultColDef','properties','defaultColDef')}
      ${this.returnbindedAttribute(field,'defaultColGroupDef','properties','defaultColGroupDef')}
      ${this.returnbindedAttribute(field,'columnTypes','properties','columnTypes')}
      ${this.returnbindedAttribute(field,'maintainColumnOrder','properties','maintainColumnOrder')}
      ${this.returnbindedAttribute(field,'suppressFieldDotNotation','properties','suppressFieldDotNotation')}

      ${this.returnbindedAttribute(field,'headerHeight','properties','headerHeight')}
      ${this.returnbindedAttribute(field,'groupHeaderHeight','properties','groupHeaderHeight')}
      ${this.returnbindedAttribute(field,'floatingFiltersHeight','properties','floatingFiltersHeight')}
      ${this.returnbindedAttribute(field,'pivotHeaderHeight','properties','pivotHeaderHeight')}
      ${this.returnbindedAttribute(field,'pivotGroupHeaderHeight','properties','pivotGroupHeaderHeight')}

      ${this.returnbindedAttribute(field,'allowDragFromColumnsToolPanel','properties','allowDragFromColumnsToolPanel')}
      ${this.returnbindedAttribute(field,'suppressMovableColumns','properties','suppressMovableColumns')}
      ${this.returnbindedAttribute(field,'suppressColumnMoveAnimation','properties','suppressColumnMoveAnimation')}
      ${this.returnbindedAttribute(field,'suppressDragLeaveHidesColumns','properties','suppressDragLeaveHidesColumns')}

      ${this.returnbindedAttribute(field,'colResizeDefault','properties','colResizeDefault')}
      ${this.returnbindedAttribute(field,'suppressAutoSize','properties','suppressAutoSize')}
      ${this.returnbindedAttribute(field,'autoSizePadding','properties','skipHeaderOnAutoSize')}

      ${this.returnbindedAttribute(field,'components','properties','components')}
      ${this.returnbindedAttribute(field,'frameworkComponents','properties','frameworkComponents')}

      ${this.returnbindedAttribute(field,'editType','properties','editType')}
      ${this.returnbindedAttribute(field,'singleClickEdit','properties','singleClickEdit')}
      ${this.returnbindedAttribute(field,'suppressClickEdit','properties','suppressClickEdit')}
      ${this.returnbindedAttribute(field,'stopEditingWhenCellsLoseFocus','properties','stopEditingWhenCellsLoseFocus')}
      ${this.returnbindedAttribute(field,'enterMovesDown','properties','enterMovesDown')}
      ${this.returnbindedAttribute(field,'enterMovesDownAfterEdit','properties','enterMovesDownAfterEdit')}
      ${this.returnbindedAttribute(field,'undoRedoCellEditing','properties','undoRedoCellEditing')}
      ${this.returnbindedAttribute(field,'undoRedoCellEditingLimit','properties','undoRedoCellEditingLimit')}

      ${this.returnbindedAttribute(field,'defaultCsvExportParams','properties','defaultCsvExportParams')}
      ${this.returnbindedAttribute(field,'suppressCsvExport','properties','suppressCsvExport')}
      ${this.returnbindedAttribute(field,'defaultExcelExportParams','properties','defaultExcelExportParams')}
      ${this.returnbindedAttribute(field,'suppressExcelExport','properties','suppressExcelExport')}
      ${this.returnbindedAttribute(field,'excelStyles','properties','excelStyles')}

      ${this.returnbindedAttribute(field,'quickFilterText','properties','quickFilterText')}
      ${this.returnbindedAttribute(field,'cacheQuickFilter','properties','cacheQuickFilter')}
      ${this.returnbindedAttribute(field,'excludeChildrenWhenTreeDataFiltering','properties','excludeChildrenWhenTreeDataFiltering')}

      ${this.returnbindedAttribute(field,'enableCharts','properties','enableCharts')}
      ${this.returnbindedAttribute(field,'chartThemes','properties','chartThemes')}
      ${this.returnbindedAttribute(field,'customChartThemes','properties','customChartThemes')}
      ${this.returnbindedAttribute(field,'chartThemeOverrides','properties','chartThemeOverrides')}

      ${this.returnbindedAttribute(field,'loadingCellRenderer','properties','loadingCellRenderer')}
      ${this.returnbindedAttribute(field,'loadingCellRendererFramework','properties','loadingCellRendererFramework')}
      ${this.returnbindedAttribute(field,'loadingCellRendererParams','properties','loadingCellRendererParams')}
      ${this.returnbindedAttribute(field,'loadingCellRendererSelector','properties','loadingCellRendererSelector')}

      ${this.returnbindedAttribute(field,'localeTextFunc','properties','localeTextFunc')}
      ${this.returnbindedAttribute(field,'localeText','properties','localeText')}

      ${this.returnbindedAttribute(field,'masterDetail','properties','masterDetail')}
      ${this.returnbindedAttribute(field,'detailCellRenderer','properties','detailCellRenderer')}
      ${this.returnbindedAttribute(field,'detailCellRendererFramework','properties','detailCellRendererFramework')}
      ${this.returnbindedAttribute(field,'detailCellRendererParams','properties','detailCellRendererParams')}
      ${this.returnbindedAttribute(field,'detailRowHeight','properties','detailRowHeight')}
      ${this.returnbindedAttribute(field,'detailRowAutoHeight','properties','detailRowAutoHeight')}
      ${this.returnbindedAttribute(field,'embedFullWidthRows','properties','embedFullWidthRows')}
      ${this.returnbindedAttribute(field,'keepDetailRows','properties','keepDetailRows')}
      ${this.returnbindedAttribute(field,'keepDetailRowsCount','properties','keepDetailRowsCount')}

      ${this.returnbindedAttribute(field,'context','properties','context')}
      ${this.returnbindedAttribute(field,'tabindex','properties','tabIndex')}
      ${this.returnbindedAttribute(field,'rowBuffer','properties','rowBuffer')}
      ${this.returnbindedAttribute(field,'valueCache','properties','valueCache')}
      ${this.returnbindedAttribute(field,'valueCacheNeverExpires','properties','valueCacheNeverExpires')}
      ${this.returnbindedAttribute(field,'enableCellExpressions','properties','enableCellExpressions')}
      ${this.returnbindedAttribute(field,'suppressParentsInRowNodes','properties','suppressParentsInRowNodes')}
      ${this.returnbindedAttribute(field,'suppressTouch','properties','suppressTouch')}
      ${this.returnbindedAttribute(field,'suppressFocusAfterRefresh','properties','suppressFocusAfterRefresh')}
      ${this.returnbindedAttribute(field,'suppressAsyncEvents','properties','suppressAsyncEvents')}
      ${this.returnbindedAttribute(field,'suppressBrowserResizeObserver','properties','suppressBrowserResizeObserver')}
      ${this.returnbindedAttribute(field,'suppressPropertyNamesCheck','properties','suppressPropertyNamesCheck')}
      ${this.returnbindedAttribute(field,'suppressChangeDetection','properties','suppressChangeDetection')}
      ${this.returnbindedAttribute(field,'debug','properties','debug')}

      ${this.returnbindedAttribute(field,'overlayLoadingTemplate','properties','overlayLoadingTemplate')}
      ${this.returnbindedAttribute(field,'loadingOverlayComponent','properties','loadingOverlayComponent')}
      ${this.returnbindedAttribute(field,'loadingOverlayComponentFramework','properties','loadingOverlayComponentFramework')}
      ${this.returnbindedAttribute(field,'loadingOverlayComponentParams','properties','loadingOverlayComponentParams')}
      ${this.returnbindedAttribute(field,'suppressLoadingOverlay','properties','suppressLoadingOverlay')}
      ${this.returnbindedAttribute(field,'overlayNoRowsTemplate','properties','overlayNoRowsTemplate')}
      ${this.returnbindedAttribute(field,'noRowsOverlayComponent','properties','noRowsOverlayComponent')}
      ${this.returnbindedAttribute(field,'noRowsOverlayComponentFramework','properties','noRowsOverlayComponentFramework')}
      ${this.returnbindedAttribute(field,'noRowsOverlayComponentParams','properties','noRowsOverlayComponentParams')}
      ${this.returnbindedAttribute(field,'suppressNoRowsOverlay','properties','suppressNoRowsOverlay')}

      ${this.returnbindedAttribute(field,'pivotMode','properties','pivotMode')}
      ${this.returnbindedAttribute(field,'pivotPanelShow','properties','pivotPanelShow')}
      ${this.returnbindedAttribute(field,'pivotColumnGroupTotals','properties','pivotColumnGroupTotals')}
      ${this.returnbindedAttribute(field,'pivotRowTotals','properties','pivotRowTotals')}
      ${this.returnbindedAttribute(field,'pivotSuppressAutoColumn','properties','pivotSuppressAutoColumn')}
      ${this.returnbindedAttribute(field,'suppressExpandablePivotGroups','properties','suppressExpandablePivotGroups')}
      ${this.returnbindedAttribute(field,'functionsReadOnly','properties','functionsReadOnly')}
      ${this.returnbindedAttribute(field,'aggFuncs','properties','aggFuncs')}
      ${this.returnbindedAttribute(field,'suppressAggFuncInHeader','properties','suppressAggFuncInHeader')}
      ${this.returnbindedAttribute(field,'suppressAggAtRootLevel','properties','suppressAggAtRootLevel')}
      ${this.returnbindedAttribute(field,'aggregateOnlyChangedColumns','properties','aggregateOnlyChangedColumns')}
      ${this.returnbindedAttribute(field,'suppressAggFilteredOnly','properties','suppressAggFilteredOnly')}

      ${this.returnbindedAttribute(field,'animateRows','properties','animateRows')}
      ${this.returnbindedAttribute(field,'enableCellChangeFlash','properties','enableCellChangeFlash')}
      ${this.returnbindedAttribute(field,'cellFlashDelay','properties','cellFlashDelay')}
      ${this.returnbindedAttribute(field,'cellFadeDelay','properties','cellFadeDelay')}
      ${this.returnbindedAttribute(field,'allowShowChangeAfterFilter','properties','allowShowChangeAfterFilter')}
      ${this.returnbindedAttribute(field,'domLayout','properties','domLayout')}
      ${this.returnbindedAttribute(field,'ensureDomOrder','properties','ensureDomOrder')}
      ${this.returnbindedAttribute(field,'enableRtl','properties','enableRtl')}
      ${this.returnbindedAttribute(field,'suppressColumnVirtualisation','properties','suppressColumnVirtualisation')}
      ${this.returnbindedAttribute(field,'suppressMaxRenderedRowRestriction','properties','suppressMaxRenderedRowRestriction')}

      ${this.returnbindedAttribute(field,'rowDragManaged','properties','rowDragManaged')}
      ${this.returnbindedAttribute(field,'rowDragEntireRow','properties','rowDragEntireRow')}
      ${this.returnbindedAttribute(field,'rowDragMultiRow','properties','rowDragMultiRow')}
      ${this.returnbindedAttribute(field,'suppressRowDrag','properties','suppressRowDrag')}
      ${this.returnbindedAttribute(field,'suppressMoveWhenRowDragging','properties','suppressMoveWhenRowDragging')}

      ${this.returnbindedAttribute(field,'fullWidthCellRenderer','properties','fullWidthCellRenderer')}
      ${this.returnbindedAttribute(field,'fullWidthCellRendererFramework','properties','fullWidthCellRendererFramework')}
      ${this.returnbindedAttribute(field,'fullWidthCellRendererParams','properties','fullWidthCellRendererParams')}

      ${this.returnbindedAttribute(field,'groupDisplayType','properties','groupDisplayType')}
      ${this.returnbindedAttribute(field,'groupDefaultExpanded','properties','groupDefaultExpanded')}
      ${this.returnbindedAttribute(field,'autoGroupColumnDef','properties','autoGroupColumnDef')}
      ${this.returnbindedAttribute(field,'groupMaintainOrder','properties','groupMaintainOrder')}
      ${this.returnbindedAttribute(field,'groupSelectsChildren','properties','groupSelectsChildren')}
      ${this.returnbindedAttribute(field,'groupIncludeFooter','properties','groupIncludeFooter')}
      ${this.returnbindedAttribute(field,'groupIncludeTotalFooter','properties','groupIncludeTotalFooter')}
      ${this.returnbindedAttribute(field,'groupSuppressBlankHeader','properties','groupSuppressBlankHeader')}
      ${this.returnbindedAttribute(field,'groupSelectsFiltered','properties','groupSelectsFiltered')}
      ${this.returnbindedAttribute(field,'showOpenedGroup','properties','showOpenedGroup')}
      ${this.returnbindedAttribute(field,'groupRemoveSingleChildren','properties','groupRemoveSingleChildren')}
      ${this.returnbindedAttribute(field,'groupRemoveLowestSingleChildren','properties','groupRemoveLowestSingleChildren')}
      ${this.returnbindedAttribute(field,'groupHideOpenParents','properties','groupHideOpenParents')}
      ${this.returnbindedAttribute(field,'rowGroupPanelShow','properties','rowGroupPanelShow')}
      ${this.returnbindedAttribute(field,'groupRowRenderer','properties','groupRowRenderer')}
      ${this.returnbindedAttribute(field,'groupRowRendererFramework','properties','groupRowRendererFramework')}
      ${this.returnbindedAttribute(field,'groupRowRendererParams','properties','groupRowRendererParams')}
      ${this.returnbindedAttribute(field,'suppressMakeColumnVisibleAfterUnGroup','properties','suppressMakeColumnVisibleAfterUnGroup')}
      ${this.returnbindedAttribute(field,'treeData','properties','treeData')}

      ${this.returnbindedAttribute(field,'pinnedTopRowData','properties','pinnedTopRowData')}
      ${this.returnbindedAttribute(field,'pinnedBottomRowData','properties','pinnedBottomRowData')}

      ${this.returnbindedAttribute(field,'rowModelType','properties','rowModelType')}

      ${this.returnbindedAttribute(field,'immutableData','properties','immutableData')}
      ${this.returnbindedAttribute(field,'asyncTransactionWaitMillis','properties','asyncTransactionWaitMillis')}
      ${this.returnbindedAttribute(field,'suppressModelUpdateAfterUpdateTransaction','properties','suppressModelUpdateAfterUpdateTransaction')}

      ${this.returnbindedAttribute(field,'datasource','properties','datasource')}
      ${this.returnbindedAttribute(field,'cacheOverflowSize','properties','cacheOverflowSize')}
      ${this.returnbindedAttribute(field,'maxConcurrentDatasourceRequests','properties','maxConcurrentDatasourceRequests')}
      ${this.returnbindedAttribute(field,'cacheBlockSize','properties','cacheBlockSize')}
      ${this.returnbindedAttribute(field,'maxBlocksInCache','properties','maxBlocksInCache')}
      ${this.returnbindedAttribute(field,'infiniteInitialRowCount','properties','infiniteInitialRowCount')}

      ${this.returnbindedAttribute(field,'serverSideStoreType','properties','serverSideStoreType')}
      ${this.returnbindedAttribute(field,'serverSideDatasource','properties','serverSideDatasource')}
      ${this.returnbindedAttribute(field,'blockLoadDebounceMillis','properties','blockLoadDebounceMillis')}
      ${this.returnbindedAttribute(field,'purgeClosedRowNodes','properties','purgeClosedRowNodes')}
      ${this.returnbindedAttribute(field,'serverSideSortingAlwaysResets','properties','serverSideSortingAlwaysResets')}
      ${this.returnbindedAttribute(field,'serverSideFilteringAlwaysResets','properties','serverSideFilteringAlwaysResets')}

      ${this.returnbindedAttribute(field,'viewportDatasource','properties','viewportDatasource')}
      ${this.returnbindedAttribute(field,'viewportRowModelPageSize','properties','viewportRowModelPageSize')}
      ${this.returnbindedAttribute(field,'viewportRowModelBufferSize','properties','viewportRowModelBufferSize')}

      ${this.returnbindedAttribute(field,'rowSelection','properties','rowSelection')}
      ${this.returnbindedAttribute(field,'rowMultiSelectWithClick','properties','rowMultiSelectWithClick')}
      ${this.returnbindedAttribute(field,'suppressRowDeselection','properties','suppressRowDeselection')}
      ${this.returnbindedAttribute(field,'suppressRowClickSelection','properties','suppressRowClickSelection')}
      ${this.returnbindedAttribute(field,'suppressCellFocus','properties','suppressCellFocus')}
      ${this.returnbindedAttribute(field,'suppressMultiRangeSelection','properties','suppressMultiRangeSelection')}
      ${this.returnbindedAttribute(field,'enableCellTextSelection','properties','enableCellTextSelection')}
      ${this.returnbindedAttribute(field,'enableRangeSelection','properties','enableRangeSelection')}
      ${this.returnbindedAttribute(field,'enableRangeHandle','properties','enableRangeHandle')}
      ${this.returnbindedAttribute(field,'enableFillHandle','properties','enableFillHandle')}
      ${this.returnbindedAttribute(field,'fillHandleDirection','properties','fillHandleDirection')}
      ${this.returnbindedAttribute(field,'suppressClearOnFillReduction','properties','suppressClearOnFillReduction')}

      ${this.returnbindedAttribute(field,'alwaysShowHorizontalScroll','properties','alwaysShowHorizontalScroll')}
      ${this.returnbindedAttribute(field,'alwaysShowVerticalScroll','properties','alwaysShowVerticalScroll')}
      ${this.returnbindedAttribute(field,'debounceVerticalScrollbar','properties','debounceVerticalScrollbar')}
      ${this.returnbindedAttribute(field,'suppressHorizontalScroll','properties','suppressHorizontalScroll')}
      ${this.returnbindedAttribute(field,'suppressScrollOnNewData','properties','suppressScrollOnNewData')}
      ${this.returnbindedAttribute(field,'suppressScrollWhenPopupsAreOpen','properties','suppressScrollWhenPopupsAreOpen')}
      ${this.returnbindedAttribute(field,'suppressAnimationFrame','properties','suppressAnimationFrame')}
      ${this.returnbindedAttribute(field,'suppressMiddleClickScrolls','properties','suppressMiddleClickScrolls')}
      ${this.returnbindedAttribute(field,'suppressPreventDefaultOnMouseWheel','properties','suppressPreventDefaultOnMouseWheel')}
      ${this.returnbindedAttribute(field,'scrollbarWidth','properties','scrollbarWidth')}

      ${this.returnbindedAttribute(field,'sortingOrder','properties','sortingOrder')}
      ${this.returnbindedAttribute(field,'accentedSort','properties','accentedSort')}
      ${this.returnbindedAttribute(field,'unSortIcon','properties','unSortIcon')}
      ${this.returnbindedAttribute(field,'suppressMultiSort','properties','suppressMultiSort')}
      ${this.returnbindedAttribute(field,'multiSortKey','properties','multiSortKey')}
      ${this.returnbindedAttribute(field,'suppressMaintainUnsortedOrder','properties','suppressMaintainUnsortedOrder')}

      ${this.returnbindedAttribute(field,'icons','properties','icons')}
      ${this.returnbindedAttribute(field,'rowHeight','properties','rowHeight')}
      ${this.returnbindedAttribute(field,'rowStyle','properties','rowStyle')}
      ${this.returnbindedAttribute(field,'rowClass','properties','rowClass')}
      ${this.returnbindedAttribute(field,'rowClassRules','properties','rowClassRules')}
      ${this.returnbindedAttribute(field,'suppressRowHoverHighlight','properties','suppressRowHoverHighlight')}
      ${this.returnbindedAttribute(field,'suppressRowTransform','properties','suppressRowTransform')}
      ${this.returnbindedAttribute(field,'columnHoverHighlight','properties','columnHoverHighlight')}

      ${this.returnbindedAttribute(field,'enableBrowserTooltips','properties','enableBrowserTooltips')}
      ${this.returnbindedAttribute(field,'tooltipShowDelay','properties','tooltipShowDelay')}
      ${this.returnbindedAttribute(field,'tooltipHideDelay','properties','tooltipHideDelay')}
      ${this.returnbindedAttribute(field,'tooltipMouseTrack','properties','tooltipMouseTrack')}

      ${this.returnbindedAttribute(field,'getContextMenuItems','properties','getContextMenuItems')}
      ${this.returnbindedAttribute(field,'postProcessPopup','properties','postProcessPopup')}
      ${this.returnbindedAttribute(field,'getMainMenuItems','properties','getMainMenuItems')}
      ${this.returnbindedAttribute(field,'processCellForClipboard','properties','processCellForClipboard')}
      ${this.returnbindedAttribute(field,'processHeaderForClipboard','properties','processHeaderForClipboard')}
      ${this.returnbindedAttribute(field,'processGroupHeaderForClipboard','properties','processGroupHeaderForClipboard')}
      ${this.returnbindedAttribute(field,'processCellFromClipboard','properties','processCellFromClipboard')}
      ${this.returnbindedAttribute(field,'sendToClipboard','properties','sendToClipboard')}
      ${this.returnbindedAttribute(field,'processDataFromClipboard','properties','processDataFromClipboard')}
      ${this.returnbindedAttribute(field,'isExternalFilterPresent','properties','isExternalFilterPresent')}
      ${this.returnbindedAttribute(field,'doesExternalFilterPass','properties','doesExternalFilterPass')}
      ${this.returnbindedAttribute(field,'getChartToolbarItems','properties','getChartToolbarItems')}
      ${this.returnbindedAttribute(field,'createChartContainer','properties','createChartContainer')}
      ${this.returnbindedAttribute(field,'navigateToNextHeader','properties','navigateToNextHeader')}
      ${this.returnbindedAttribute(field,'tabToNextHeader','properties','tabToNextHeader')}
      ${this.returnbindedAttribute(field,'navigateToNextCell','properties','navigateToNextCell')}
      ${this.returnbindedAttribute(field,'tabToNextCell','properties','tabToNextCell')}
      ${this.returnbindedAttribute(field,'localeTextFunc','properties','localeTextFunc')}
      ${this.returnbindedAttribute(field,'suppressKeyboardEvent','properties','suppressKeyboardEvent')}
      ${this.returnbindedAttribute(field,'getDocument','properties','getDocument')}
      ${this.returnbindedAttribute(field,'paginationNumberFormatter','properties','paginationNumberFormatter')}
      ${this.returnbindedAttribute(field,'groupRowAggNodes','properties','groupRowAggNodes')}
      ${this.returnbindedAttribute(field,'isGroupOpenByDefault','properties','isGroupOpenByDefault')}
      ${this.returnbindedAttribute(field,'defaultGroupOrderComparator','properties','defaultGroupOrderComparator')}
      ${this.returnbindedAttribute(field,'processSecondaryColDef','properties','processSecondaryColDef')}
      ${this.returnbindedAttribute(field,'processSecondaryColGroupDef','properties','processSecondaryColGroupDef')}
      ${this.returnbindedAttribute(field,'getDataPath','properties','getDataPath')}
      ${this.returnbindedAttribute(field,'getChildCount','properties','getChildCount')}
      ${this.returnbindedAttribute(field,'getServerSideStoreParams','properties','getServerSideStoreParams')}
      ${this.returnbindedAttribute(field,'isServerSideGroupOpenByDefault','properties','isServerSideGroupOpenByDefault')}
      ${this.returnbindedAttribute(field,'isApplyServerSideTransaction','properties','isApplyServerSideTransaction')}
      ${this.returnbindedAttribute(field,'isServerSideGroup','properties','isServerSideGroup')}
      ${this.returnbindedAttribute(field,'getServerSideGroupKey','properties','getServerSideGroupKey')}
      ${this.returnbindedAttribute(field,'getBusinessKeyForNode','properties','getBusinessKeyForNode')}
      ${this.returnbindedAttribute(field,'getRowId','properties','getRowId')}
      ${this.returnbindedAttribute(field,'processRowPostCreate','properties','processRowPostCreate')}
      ${this.returnbindedAttribute(field,'isRowSelectable','properties','isRowSelectable')}
      ${this.returnbindedAttribute(field,'isRowMaster','properties','isRowMaster')}
      ${this.returnbindedAttribute(field,'fillOperation','properties','fillOperation')}
      ${this.returnbindedAttribute(field,'postSort','properties','postSort')}
      ${this.returnbindedAttribute(field,'getRowClass','properties','getRowClass')}
      ${this.returnbindedAttribute(field,'getRowStyle','properties','getRowStyle')}
      ${this.returnbindedAttribute(field,'getRowHeight','properties','getRowHeight')}
      ${this.returnbindedAttribute(field,'isFullWidthCell','properties','isFullWidthCell')}

      ${this.returnbindedAttribute(field,'setPopupParent','properties','setPopupParent')}

      ${this.generateColDefs(field)}
      >
      </ag-grid-angular>`;

    }
    return str;
  }
  generateColDefs(field){
    let str='';
    if(field.colDefs?.length>0){
      str+=`[columnDefs]="colDefs${field.id}"`;
    }
    return str;
  }
  getGeneralProps(field,tag){
    let str="";
    if(field){
      str+=`${this.returnbindedAttribute(field,'title'+tag,"properties","title")}
      ${this.returnbindedAttribute(field,'dir'+tag,"properties","dir")}
      ${this.returnbindedAttribute(field,'accessKey'+tag,"properties","accessKey")}
      ${this.returnbindedAttribute(field,'tabindex'+tag,"properties","tabindex")}
      ${this.returnbindedAttribute(field,'lang'+tag,"properties","lang")}
      ${this.returnbindedAttribute(field,'translate'+tag,"properties","translate")}
      ${this.returnbindedAttribute(field,'hidden'+tag,"behavior","hidden")}
      ${this.returnbindedAttribute(field,'draggable'+tag,"behavior","draggable")}
      ${this.returnbindedAttribute(field,'contenteditable'+tag,"behavior","contenteditable")}
      ${this.returnbindedAttribute(field,'dirname'+tag,"properties","dirname")}
      ${this.returnbindedAttribute(field,'forForm'+tag,"properties","form")}
      ${this.returnbindedAttribute(field,'autofocus'+tag,"behavior","autofocus")}`
    }
    return str.trim();
  }
  getPageData(field: any, type: any): string {
    let str="";
    if(field){
      str+=`<app-${field.pageName}
      ${this.addIdAttr(field)} class="${field.type}-${field.id} ${field.class ? field.class : ''}"
      ${this.getPageProps(field)}
      ${this.generateOutputs(field)}
      ${this.addStyle(field,'')}
      ${this.addDataAttr(field)}
      ${this.generateFlexChildString(field,'','')}
      ${this.returnbindedAttribute(field,'title',"properties","title")}
      ${this.returnbindedAttribute(field,'dir',"properties","dir")}
      ${this.returnbindedAttribute(field,'accessKey',"properties","accessKey")}
      ${this.returnbindedAttribute(field,'tabindex',"properties","tabindex")}
      ${this.returnbindedAttribute(field,'lang',"properties","lang")}
      ${this.returnbindedAttribute(field,'translate',"properties","translate")}
      ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}
      ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}
      ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
      ${this.returnbindedAttribute(field,'dirname',"properties","dirname")}
      ${this.returnbindedAttribute(field,'forForm',"properties","form")}
      ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}
      ${this.generateEventString(field,'','')}
      ></app-${field.pageName}>`
    }
    return str;
  }
  getPageProps(field){
    let str="";
    if(field && field.inputs && field.inputs.length>0){
      field.inputs.forEach(element => {
        if(element && element.value){
          str+=`${this.returnPropsStr(element)}`;
        }
      });
    }
    return str;
  }
  returnPropsStr(element: any) {
    let str="";
    if(element){
      if(element.variable && element.variable.variableData){
        if(element.variable.variableType === 'expression'){
          let value = element.variable.variableData.trim();
          let flag = this.expToHTML(value);
          str= `[${element.name}]="${flag}"`;
        }
        else{
          if(element.variable.pipes !== undefined) {
            let pipedStr = this.parseVariableForBinding(element.value)
            let pipes = element.variable.pipes;
            pipes.forEach(pipe => {
              pipedStr += '|' + pipe.pipeName;

            });
            str= `[${element.name}]="${pipedStr}"`;
          }
          else{
            str= `[${element.name}]="${this.parseVariableForBinding(element.value)}"`;
          }

        }
      }
      else if(element.value!==null){
       str= `${element.name}="${element.value}"`;
      }
    }
    return str;
  }


  //    ${this.returnbindedAttribute(field,'dataSource',"properties","dataSource")}

  getTableCode(field: any, type: any): string {
    let str="";
    str = `
    ${this.addFilteringMarkup(field)}
    <mat-table
    ${this.addDataSource(field)}
    ${this.addTemplateRefAttr(field)}
    class="${this.getClassFromTag('matTable','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}
    ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}
    ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
    ${this.returnbindedAttribute(field,"fixedLayout","properties","fixedLayout")}
    ${this.returnbindedAttribute(field,"multiTemplateDataRows","properties","multiTemplateDataRows")}
    ${this.addTrackBy(field)}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field,'','')}
    ${this.addSorting(field)}
    ${this.addCdkStr(field)}
    >
    ${this.addNgContainerMainTable(field)}
    ${this.addMatNoDataRow(field)}
    ${this.addNgContainerAdditionalHeadersFooters(field)}
      </mat-table>
      ${this.addPaginationMarkup(field)}
      `;
      return str;
    }
  addNgContainerAdditionalHeadersFooters(field: any) {
    let str='';
    if(field && field.mainHeadersFooters.length>0){
      str+=`
      <ng-container *ngIf="mainHeadersFooters${field.id}">
        <ng-container *ngFor="let rows of mainHeadersFooters${field.id};let j = index">
          <ng-container *ngIf="rows?.headerColumn">
            <ng-container *ngFor="let header of rows?.headerColumn">
              <ng-container *ngIf="header.colDef" [matColumnDef]="header.colDef" [sticky]="header?.stickyHeaderCol || header?.stickyFooterCol" [stickyEnd]="header?.stickyEndHeaderCol || header?.stickyEndFooterCol">
                <ng-container *ngIf="header.headerText">
                  <mat-header-cell class="mat-header-cell" *matHeaderCellDef
                    >{{header.headerText}}
                  </mat-header-cell>
                </ng-container>
                <ng-container *ngIf="header.footerText">
                  <mat-footer-cell class="mat-header-cell" *matFooterCellDef
                    >{{header.footerText}}
                  </mat-footer-cell>
                </ng-container>
              </ng-container>
            </ng-container>
          </ng-container>
        </ng-container>
      </ng-container>
      ${this.addHeaderRowAdditional(field)}
      ${this.addFooterRowAdditional(field)}`
    }
    return str;
  }
  addNgContainerMainTable(field: any) {
    let str='';
    if(field && field.mainColumns.length>0){
      str+=`<ng-container
      [matColumnDef]="column.colDef"
      *ngFor="let column of columns${field.id};let j = index"
      ${this.addStickyAttr(field)}
      ${this.addStickyEndAttr(field)}
      >
      <mat-header-cell
      ${this.addSortHeader(field)}
      ${this.addCdkHeader(field)}
      class="${this.getClassFromTag('matTable','MatHeaderCell')}${field.id} ${field.classMatHeaderCell ? field.classMatHeaderCell : ''}"
       ${this.addStyle(field,'MatHeaderCell')}
       ${this.generateEventString(field,'','MatHeaderCell')}
       ${this.generateGlobalAttrString(field,'','MatHeaderCell')}
       ${this.generateFlexChildString(field,'','MatHeaderCell')}
      *matHeaderCellDef>{{column.headerText}}</mat-header-cell>
      <mat-cell class="${this.getClassFromTag('matTable','MatCell')}${field.id} ${field.classMatCell ? field.classMatCell : ''}"
      ${this.addStyle(field,'MatCell')}
      ${this.generateEventString(field,'','MatCell')}
      ${this.generateGlobalAttrString(field,'','MatCell')}
      ${this.generateFlexChildString(field,'','MatCell')}
      *matCellDef="let row; let i = index">{{row[column.cellDataSourceKey]}}</mat-cell>
      <ng-container *ngIf="column.footerText">
        <mat-footer-cell *matFooterCellDef
        class="${this.getClassFromTag('matTable','MatFooterCell')}${field.id} ${field.classMatFooterCell ? field.classMatFooterCell : ''}"
        ${this.addStyle(field,'MatFooterCell')}
        > {{column.footerText}} </mat-footer-cell>
      </ng-container>
      </ng-container>
      ${this.addHeaderRow1(field)}
      ${this.addMatRow1(field)}
      ${this.addFooterRow1(field)}`
    }
    return str;
  }
  addCdkHeader(field: any) {
    let str="";
    if(field.mainColumns){
      for(let i = 0; i<field.mainColumns.length; i++ ){
        if(field.mainColumns[i].draggable){
          str +=`cdkDrag [cdkDragDisabled]="!column.draggable"`;
          break;
        }
      }
    }
    return str;
  }
  addSortHeader(field: any) {
    let str="";
    if(field.mainColumns){

      for(let i = 0; i<field.mainColumns.length; i++ ){
        if(field.mainColumns[i].sort){
          str +=`mat-sort-header [disabled]="!column.sort"`;
          break;
        }
      }
    }
    return str;
  }
  addCdkStr(field: any) {
    let str="";
    if(field.mainColumns){
      for(let i = 0; i<field.mainColumns.length; i++ ){
        if(field.mainColumns[i].draggable){
          str +=`cdkDropList
          cdkDropListOrientation="horizontal"
          (cdkDropListDropped)="drop${field.id}($event)"`;
          break;
        }
      }
    }
    return str;
  }
    addSorting(field: any) {
      let str="";
      if(field.mainColumns){
        for(let i = 0; i<field.mainColumns.length; i++ ){
          if(field.mainColumns[i].sort){
            str +=`matSort #MatSort${field.id}="matSort"`;
            break;
          }
        }
      }
     return str;
    }
  addFilteringMarkup(field: any) {
    let str='';
    let classStr=`class="${this.getClassFromTag('matTable','Filter')}${field.id} ${field.classFilter ? field.classFilter : ''}" ${this.addStyle(field,'Filter')}`
    if(field && field.addFiltering){
      str+=`<mat-form-field appearance="standard" ${this.addIdAttr(field)} ${classStr}
      ${this.generateEventString(field,'','Filter')}
      ${this.generateGlobalAttrString(field,'','Filter')}
      ${this.generateFlexChildString(field,'','Filter')}
      >
      <mat-label>Filter</mat-label>
      <input matInput  (keyup)="applyFilter${field.id}($event)" #input>
      </mat-form-field>`;
    }
    return str;
  }
  addPaginationMarkup(field: any) {
    let str='';
    let classStr=`class="${this.getClassFromTag('matTable','MatPaginator')}${field.id} ${field.classMatPaginator ? field.classMatPaginator : ''}" ${this.addStyle(field,'MatPaginator')}`
    if(field && field.addPagination){
      str+=` <mat-paginator #MatPaginator${field.id} ${classStr}
      ${this.generateEventString(field,'','MatPaginator')}
      ${this.generateGlobalAttrString(field,'','MatPaginator')}
      ${this.generateFlexChildString(field,'','MatPaginator')}
      ${this.returnbindedAttribute(field,"pageSizeOptions","properties","pageSizeOptions")}
      ${this.returnbindedAttribute(field,"showFirstLastButtons","properties","showFirstLastButtons")}
      ${this.returnbindedAttribute(field,"paginatorAriaLabel","properties","aria-label")}
      ${this.returnbindedAttribute(field,"pageSize","properties","pageSize")}
      ${this.returnbindedAttribute(field,"pageIndex","properties","pageIndex")}
      ${this.returnbindedAttribute(field,"pageLength","properties","length")}
      ${this.returnbindedAttribute(field,"hidePageSize","properties","hidePageSize")}
      ${this.returnbindedAttribute(field,"pageDisabled","properties","disabled")}
      ${this.generateEventString(field,'matTable','')}
      ></mat-paginator>`;
    }
    return str;
  }
  addDataSource(field: any) {
    if(field.dataSource && field.dataSource.length>0){
      return `[dataSource]="dataSource${field.id}"`;
    }
    else return '';
  }
  addFooterRow(field: any) {
    if(field && field.columnArrayFooter && field.columnArrayFooter.length>0){
      return ` <mat-footer-row *matFooterRowDef="${this.getColumnArrayName(field,'columnArrayFooter')}; ${this.addStickyHeaderFooter(field,"matFooterRowDefSticky","properties","sticky")}"
      ></mat-footer-row>`;
    }
    else return '';
  }
  addFooterRow1(field: any) {
    if(field && field.mainFooters.length>0){
      return ` <mat-footer-row
      *matFooterRowDef="mainFooters${field.id}; ${this.addStickyHeaderFooter(field,"matFooterRowDefSticky","properties","sticky")}"
      ></mat-footer-row>`;
    }
    else return '';
  }
  addFooterRowAdditional(field: any) {
    if(field && field.mainFootersRow.length>0){
      return ` <ng-container *ngIf="mainFootersRow${field.id}?.length>0">
      <ng-container *ngFor="let footer of mainFootersRow${field.id}">
        <ng-container *ngIf="footer.footers.length>0">
          <mat-footer-row *matFooterRowDef="footer?.footers;sticky: footer?.stickyFooter"> </mat-footer-row>
        </ng-container>
      </ng-container>
    </ng-container>`;
    }
    else return '';
  }
  addMatRow(field: any) {
    if(field && field.columnArray && field.columnArray.length>0){
      return `<mat-row  class="${field.type}-${field.id} mat-row"  ${this.addWhen(field)}
      *matRowDef="let row; columns: ${this.getColumnArrayName(field,'columnArray')};">
     </mat-row>`
    }
    else return '';
  }
  addMatRow1(field: any) {
    if(field && field.mainHeaders.length>0){
      return `<mat-row
      ${this.addWhen(field)} ${this.addMatRipple(field)}
      *matRowDef="let row; columns: mainHeaders${field.id};">
     </mat-row>`
    }
    else return '';
  }
  addMatRipple(field: any) {
    if(field && field.matRipple===true){
      return 'matRipple';
    }
    else{
      return '';
    }
  }
  addHeaderRow(field: any) {
    if(field && field.columnArrayHeader && field.columnArrayHeader.length>0){
      return ` <mat-header-row class="${field.type}-${field.id} mat-header-row"
      *matHeaderRowDef="${this.getColumnArrayName(field,'columnArrayHeader')}; ${this.addStickyHeaderFooter(field,"matHeaderRowDefSticky","properties","sticky")}"
      ></mat-header-row>`
    }
    else return '';
  }
  addHeaderRow1(field: any) {
    if(field && field.mainHeaders.length>0){ // MatHeaderRow
      return ` <mat-header-row
        *matHeaderRowDef="mainHeaders${field.id}; ${this.addStickyHeaderFooter(field,"matHeaderRowDefSticky","properties","sticky")}"
      ></mat-header-row>`
    }
    else return '';
  }
  addHeaderRowAdditional(field: any) {
    if(field && field.mainHeadersRow.length>0){
      return ` <ng-container *ngIf="mainHeadersRow${field.id}?.length>0">
      <ng-container *ngFor="let header of mainHeadersRow${field.id}">
        <mat-header-row class="mat-header-row" *matHeaderRowDef="header.headers;sticky:header?.stickyHeader">
        </mat-header-row>
      </ng-container>
    </ng-container>`
    }
    else return '';
  }
  addMatNoDataRow(field: any) {
    let str="";
    if(field.matNoDataRowMessage){
      str=`<tr *matNoDataRow
      class="${this.getClassFromTag('matTable','MatNoDataRow')}${field.id} ${field.classMatNoDataRow ? field.classMatNoDataRow : ''}"
      ${this.addStyle(field,'MatNoDataRow')}
      >
      <td class="mat-cell">${this.addBindedLabels(field,"matNoDataRowMessage","properties")}</td>
      </tr>`;
    }
    return str;
  }
  addStickyHeaderFooter(element,property,proptype,display){
      let str = '';
      if (element && element[property] && element[property]!=="unset") {
        if(element[proptype] && element[proptype].find(prop => prop.name === property)){
          let prop = element[proptype].find(prop => prop.name === property);
          if (prop.variable && prop.variable.variableData) {
            if (prop.variable.variableType === 'expression') {
              this.exp = '';
              let value = prop.variable.variableData.trim();
              // if(this.checkExpressionOrNot(value)){
              let flag = this.expToHTML(value);
              str += display+`:'` + flag + `'`;

            }
            else {
              if (prop.variable.pipes !== undefined) {
                let pipedStr = this.parseVariableForBinding(prop.value)
                let pipes = prop.variable.pipes;
                pipes.forEach(pipe => {
                  pipedStr += '|' + pipe.pipeName;

                });
                str += display + `:'` + pipedStr + `'`;

              }
              else
                // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
                str +=  display + `:` + this.parseVariableForBinding(prop.value); + ``;

            }
              // let variableValue = this.getValueOfVariable(prop.variable.variableData,this.parseVariableForBinding(prop.value));

          }
          else{
            element[property] ? str += display + `:` + element[property] + `` : str = '';
          }
        }
      }
      return str;
  }
  addcssClass(field: any) {
    if(field){
      return `[cssClassFriendlyName]="column.cssClassFriendlyName"`;
    }
    else{
      return '';
    }
    }
  addStickyEndAttr(field: any) {
    if(field){
      return `[stickyEnd]="column.stickyEnd"`;
    }
    else{
      return '';
    }
  }
  addStickyAttr(field: any) {
    if(field){
      return `[sticky]="column.sticky"`;
    }
    else{
      return '';
    }
  }
  addTrackBy(field: any) {
    if(field && field.trackBy){
      return `[trackBy]="${field.trackBy}"`;
    }
    else return '';
  }
  addWhen(field: any) {
    if(field && field.when){
      return `[when]="${field.when}"`;
    }
    else return '';
  }
  
  listMatData(field, type, formGroup) {
    const childrenCode = this.markupGenerator(field);
    return this.matListWidget.getCode(field, type, formGroup, childrenCode);
  }
  
  matData(field,type,formGroup) {
    this.data = {
      button: this.buttonWidget.getCode(field,type,formGroup),
      buttonToggle: this.buttonToggleWidget.getCode(field,type,formGroup),
      toolbar: this.toolbarWidget.getCode(field, type, formGroup),
      ngContainer: `<ng-container>${field.value}</ng-container>`,
      input: this.inputWidget.getCode(field,type,formGroup),
      dialog: this.dialogWidget.getCode(field),
      tree: this.treeWidget.getCode(field,type,formGroup,''),
      bottomSheet: this.bottomSheetWidget.getCode(field,type,formGroup),
      menu: this.menuWidget.getCode(field,type,formGroup),
      checkbox: this.checkboxWidget.getCode(field,type,formGroup),
      select: this.selectWidget.getCode(field,type,formGroup),
      textArea: this.textAreaWidget.getCode(field,type,formGroup),
      radioButton: this.radioButtonWidget.getCode(field,type,formGroup),
      datePicker: this.datepickerWidget.getCode(field,type,formGroup),
      autocomplete: this.autocompleteWidget.getCode(field,type,formGroup),
      spinner: this.spinnerWidget.getCode(field, type, formGroup),
      icon: this.matIconsWidget.getCode(field,type,formGroup),
      toggle: this.slideToggleWidget.getCode(field, type, formGroup),
      // datePicker : `<mat-form-field>
      // <input matInput [matDatepicker]="dp3" placeholder="Input disabled" disabled>
      // <mat-datepicker-toggle matSuffix [for]="dp3"></mat-datepicker-toggle>
      // <mat-datepicker #dp3 disabled="false"></mat-datepicker>
      //               </mat-form-field>`,
      grid: `<mat-grid-list cols="${field.column}" rowHeight="${field.rowHeight}px">
                ${this.createTile(field)}
                </mat-grid-list>`,
      //list: this.getMatListCode(field,type,formGroup),
      //list: this.matListWidget.getCode(field, type, formGroup, listData),
      list: this.listMatData(field,type, formGroup),
      accordion: this.accordionWidget.getCode(field),
      slider: `<mat-slider [disabled]="disabled" [invert]="invert" [max]="max" [min]="min"
                  [step]="step" [thumbLabel]="thumbLabel" [tickInterval]="getSliderTickInterval()"
                  [(ngModel)]="value" [vertical]="vertical"></mat-slider>`,
      stapper: `<mat-horizontal-stepper [linear]="isLinear" #stepper>
      <mat-step [stepControl]="firstFormGroup">
                    <form [formGroup]="firstFormGroup">
                    <ng-template matStepLabel>Fill out your name</ng-template>
                      <mat-form-field>
                      <mat-label>Name</mat-label>
                      <input matInput placeholder="Last name, First name" formControlName="firstCtrl" required>
                      </mat-form-field>
                      <div>
                        <button mat-button matStepperNext>Next</button>
                        </div>
                        </form>
                  </mat-step>
                  <mat-step [stepControl]="secondFormGroup">
                  <form [formGroup]="secondFormGroup">
                      <ng-template matStepLabel>Fill out your address</ng-template>
                      <mat-form-field>
                        <mat-label>Address</mat-label>
                        <input matInput formControlName="secondCtrl" placeholder="Ex. 1 Main St, New York, NY"
                              required>
                      </mat-form-field>
                      <div>
                        <button mat-button matStepperPrevious>Back</button>
                        <button mat-button matStepperNext>Next</button>
                        </div>
                    </form>
                    </mat-step>
                  <mat-step>
                  <ng-template matStepLabel>Done</ng-template>
                    <p>You are now done.</p>
                    <div>
                    <button mat-button matStepperPrevious>Back</button>
                    <button mat-button (click)="stepper.reset()">Reset</button>
                    </div>
                  </mat-step>
                  </mat-horizontal-stepper>`,
      tab: `<mat-tab-group>
      <mat-tab label="First"> Content 1 </mat-tab>
              <mat-tab label="Second"> Content 2 </mat-tab>
              <mat-tab label="Third"> Content 3 </mat-tab>
            </mat-tab-group>`,
      matTable: `
      <mat-table [dataSource]="${this.setdataSourceVariable(field)}" matSort>
                    <!-- Columns -->
                    <ng-container [matColumnDef]="column" *ngFor="let column of ${this.getColumnArrayName(field, 'columnArrayHeader')};let j = index">
                      <mat-header-cell *matHeaderCellDef mat-sort-header> {{column}} </mat-header-cell>
                      <mat-cell *matCellDef="let row; let i = index"> {{row[${this.bindKeyStr(field)}]}} </mat-cell>
                    </ng-container>
                    <!-- header row -->
                    <mat-header-row *matHeaderRowDef="${this.getColumnArrayName(field, 'columnArray')}"></mat-header-row>
                    <mat-row *matRowDef="let row; columns: ${this.getColumnArrayName(field, 'columnArrayFooter')};">
                    </mat-row>
                    </mat-table>
                  `,
      progressBar: `<mat-progress-bar class="example-margin" [color]="color" [mode]="mode"
                      [value]="value" [bufferValue]="bufferValue">
                      </mat-progress-bar>`,
      // form: `<form [formGroup]="${field.name || (field.type + field.id)}">${this.markupGenerator(field)}</form>`,
      form: this.formWidget.getCode(field,type,formGroup),
      card: this.cardWidget.getCode(field,type,formGroup),
      img: this.imageWidget.getCode(field,type,formGroup),
      flexLayout: this.getFlexCode(field,type,formGroup)
    };
    return this.data;
  }

  getHTML(controlData) {
    let html = '';
    if (controlData.length > 0) {
      controlData.forEach(element => {
        // element= this.associateVariable(element);
        if(element.nodeName=='#comment'){
          html+=`\n<!--${element.nodeValue}-->`
        }
        else{

          html += this.getFieldCode(element,'',`${element.customName || (element.type + element.id)}`);
        }
      });
    }
    return html;
  }

  parseVariableForBinding(variable) {
    let startIndex = variable.indexOf("{{");
    let endIndex = variable.indexOf("}}", startIndex);
    return variable.slice(startIndex + 2, endIndex);

  }

  associateVariable(element) {
    if (element.properties) {
      element.properties.forEach(prop => {
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression") {
            // if(prop.changeableKey!=="optionDisplayKey"){
            if (prop.changeableKey !== "customName" && prop.changeableKey !== "optionDisplayKey" && prop.changeableKey !== "selectedValueKey") {
              element[prop.changeableKey] = prop.variable.variableData;
            }
            else {
              console.log("herer");
            }
          }
          else if (prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
            if (prop.changeableKey !== 'customName' || prop.changeableKey !== "optionDisplayKey" || prop.changeableKey !== "selectedValueKey") {
              if (prop.variable.pipes !== undefined) {
                let pipedStr = this.parseVariableForBinding(prop.value)
                let pipes = prop.variable.pipes;
                pipes.forEach(pipe => {
                  pipedStr += '|' + pipe.pipeName;

                });
                element[prop.changeableKey] = pipedStr;
                element.properties.find(prop1 => prop1.changeableKey === prop.changeableKey).variable.variableData.variableName = pipedStr;

              }
              else
                element[prop.changeableKey] = this.parseVariableForBinding(prop.value);

            }
          }
        }
      });
    }
    if (element.matFormFieldProperties) {
      element.matFormFieldProperties.forEach(prop => {

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression")
            element[prop.changeableKey] = prop.variable.variableData;
          else if (prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;
              });
              element[prop.changeableKey] = pipedStr;
              element.matFormFieldProperties.find(prop1 => prop1.changeableKey === prop.changeableKey).variable.variableData.variableName = pipedStr;
            }
            else
              element[prop.changeableKey] = this.parseVariableForBinding(prop.value);

          }
        }
      });
    }
    if (element.validation) {
      element.validation.forEach(prop => {

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression")
            element[prop.changeableKey] = prop.variable.variableData;
          else if (prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              element[prop.changeableKey] = pipedStr;
              element.validation.find(prop1 => prop1.changeableKey === prop.changeableKey).variable.variableData.variableName = pipedStr;

            }
            else
              element[prop.changeableKey] = this.parseVariableForBinding(prop.value);

          }
        }
      });
    }
    if (element.behavior) {
      element.behavior.forEach(prop => {
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression")
            element[prop.changeableKey] = prop.variable.variableData;
          else if (prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              element[prop.changeableKey] = pipedStr;
              element.behavior.find(prop1 => prop1.changeableKey === prop.changeableKey).variable.variableData.variableName = pipedStr;

            }
            else
              element[prop.changeableKey] = this.parseVariableForBinding(prop.value);

          }
        }
      });
    }
    return element;
  }

  getFlexCode(field,type,formGroup): string {
    let strr = `
    <div
    class="${field.type}-${field.id} ${field.class ? field.class : ''}"
    ${this.addfxLayout(field)}
    ${this.addfxLayoutAlign(field)}
    ${this.addTemplateRefAttr(field)}
    ${this.addFlexResponsiveProps(field,"fxFlex")}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
    ${this.addFlexResponsiveProps(field,"fxFlexFill")}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
    ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
    ${this.addStyle(field,'')}
    ${this.addNgIf(field)}
    ${this.addIdAttr(field)}
    ${this.returnbindedAttribute(field,'title','properties','title')}
    ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}
    ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}
    ${this.returnbindedAttribute(field,'dir','properties','dir')}
    ${this.returnbindedAttribute(field,'dirname','properties','dirname')}
    ${this.returnbindedAttribute(field,'form','properties','form')}
    ${this.returnbindedAttribute(field,'lang','properties','lang')}
    ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}
    ${this.addDataAttr(field)}
    ${this.generateEventString(field,'','')}
    >`;
    if (field.value.length > 0) {
      strr = strr + `${this.markupGenerator(field,type)}`;
    }
    strr = strr + `</div>`;
    return strr
  }
  //  <img [src]="field.src" [alt]="field.alt" #img1
    // [class.mat-card-image]="field?.directiveImg === true">
 
  addDirective(field: any) {
    let str="";
    if(field.directiveImg===true){
      str+="mat-card-image"
    }
    return str.trim();
  }


addDividerStyle(){
  let str = '';
str +=  `style="height:25px;width:200px;"`
  return str.trim();
}


   getIconCodeNested(field,type,formGroup,tag,extraDirectives,otherTag,widget){
    let str="";
    if(field && field['iconType'+tag]==='fontLigature'){
      str += `<mat-icon
      class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag]  : ''}"
      ${this.addIdAttr(field)}
      ${this.getGeneralProps(field,tag).trim()}
      ${this.generateEventString(field,'',otherTag)}
      ${this.returnbindedAttribute(field,"fontSet"+tag,"properties","fontSet")}
      ${this.returnbindedAttribute(field,'inline'+tag,"properties","inline")}
      ${this.returnbindedAttribute(field,'matFormFieldColor'+tag,"properties","color")}
      ${this.returnbindedAttribute(field,'defaultColor'+tag,"properties","defaultColor")}
      ${this.returnbindedAttribute(field,'ariaHidden'+tag,"properties","aria-hidden")}
       ${this.addFlexResponsiveProps(field,"fxFlex"+tag,"fxFlex")}
       ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag,"fxFlexOrder")}
       ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag,"fxFlexOffset")}
       ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag,"fxFlexFill")}
       ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag,"fxFlexAlign")}
       ${this.addStyle(field,otherTag)}
       ${this.addExtraDirectives(field,extraDirectives)}
       >
      ${this.addBindedLabels(field,"icon"+tag,"properties")}
      </mat-icon>`
    }
    else if(field && field['iconType'+tag]==='fontGlyph'){
      str += `<mat-icon
      class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag]  : ''}"
      ${this.returnbindedAttribute(field,"fontSet"+tag,"properties","fontSet")}
      ${this.returnbindedAttribute(field,"fontIcon"+tag,"properties","fontIcon")}
      ${this.addIdAttr(field)}
      ${this.getGeneralProps(field,tag).trim()}
      ${this.generateEventString(field,'',otherTag)}
      ${this.returnbindedAttribute(field,'inline'+tag,"properties","inline")}
      ${this.returnbindedAttribute(field,'matFormFieldColor'+tag,"properties","color")}
      ${this.returnbindedAttribute(field,'defaultColor'+tag,"properties","defaultColor")}
      ${this.returnbindedAttribute(field,'ariaHidden'+tag,"properties","aria-hidden")}
      ${this.addFlexResponsiveProps(field,"fxFlex"+tag,"fxFlex")}
      ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag,"fxFlexOrder")}
      ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag,"fxFlexOffset")}
      ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag,"fxFlexFill")}
      ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag,"fxFlexAlign")}
       ${this.addStyle(field,otherTag)}
       ${this.addExtraDirectives(field,extraDirectives)}
       ></mat-icon>`
    }
    else if(field && field['iconType'+tag]==='svgIcon'){
      str += `<mat-icon
      class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag]  : ''}"
      ${this.returnbindedAttribute(field,"svgIcon"+tag,"properties","svgIcon")}
      ${this.addIdAttr(field)}
      ${this.getGeneralProps(field,tag).trim()}
      ${this.generateEventString(field,'',otherTag)}
      ${this.returnbindedAttribute(field,'inline'+tag,"properties","inline")}
      ${this.returnbindedAttribute(field,'matFormFieldColor'+tag,"properties","color")}
      ${this.returnbindedAttribute(field,'defaultColor'+tag,"properties","defaultColor")}
      ${this.returnbindedAttribute(field,'ariaHidden'+tag,"properties","aria-hidden")}
      ${this.addFlexResponsiveProps(field,"fxFlex"+tag,"fxFlex")}
      ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag,"fxFlexOrder")}
      ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag,"fxFlexOffset")}
      ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag,"fxFlexFill")}
      ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag,"fxFlexAlign")}
       ${this.addStyle(field,otherTag)}
       ${this.addExtraDirectives(field,extraDirectives)}
       ></mat-icon>`
    }
    return str;
  }
  getAdvImgCode(field,type,formGroup,tag,extraDirectives,otherTag,widget): string {
    return`
   <img
   id="${field.id}"
   class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag] : ''}"
   ${this.generateEventString(field,'',otherTag)}
   ${this.addNgIfTags(field,tag)}
   ${this.addIdAttr(field)}
   ${this.returnbindedAttribute(field,'title'+tag,'properties','title')}
   ${this.returnbindedAttribute(field,'spellcheck'+tag,'properties','spellcheck')}
   ${this.returnbindedAttribute(field,'tabindex'+tag,'properties','tabindex')}
   ${this.returnbindedAttribute(field,'dir'+tag,'properties','dir')}
   ${this.returnbindedAttribute(field,'dirname'+tag,'properties','dirname')}
   ${this.returnbindedAttribute(field,'form'+tag,'properties','form')}
   ${this.returnbindedAttribute(field,'lang'+tag,'properties','lang')}
   ${this.returnbindedAttribute(field,'accessKey'+tag,'properties','accessKey')}
   ${this.addAdvDataAttr(field,tag)}
   ${this.addStyle(field,''+tag)}
    ${this.addFlexResponsiveProps(field,"fxFlex"+tag)}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag)}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag)}
    ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag)}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag)}
    ${this.addFlexResponsiveProps(field,"fxLayoutGap"+tag)}
    ${this.returnbindedAttribute(field, 'role'+tag,'properties', 'role')}
    ${this.returnbindedAttribute(field, 'ariaLabel'+tag,'properties', 'ariaLabel')}
    ${this.returnbindedAttribute(field, 'ariaLabelledby'+tag,'properties', 'ariaLabelledby')}
    ${this.returnbindedAttribute(field, 'ariaDescribedby'+tag,'properties', 'ariaDescribedby')}
    ${this.returnbindedAttribute(field, 'draggable'+tag,'properties', 'draggable')}
    ${this.returnbindedAttribute(field, 'hidden'+tag,'properties', 'hidden')}
    ${this.returnbindedAttribute(field, 'autofocus'+tag,'properties', 'autofocus')}
   ${this.addExtraDirectives(field,extraDirectives)}
   ${this.returnbindedAttribute(field,'src'+tag,'properties','src')}
   ${this.returnbindedAttribute(field,'alt'+tag,'properties','alt')}
    >

    `;
  }
   
   getIconCode1(field,type,formGroup): string {
    const properties = ['iconval']
    let propertiesStr = ''

    properties.forEach(p => {
      if(field.hasOwnProperty(p)) {
        propertiesStr += `[${p}]="${field[p]}" `
      }
    });

    return  `
    ${this.getSpanCdkCode(field)}
      <mat-icon
        class="${this.getClassFromTag('icon','')}${field.id} ${field.class ? field.class : ''}"
        ${this.addFlexResponsiveProps(field,"fxFlex")}
        ${this.generateEventString(field,'','')}
        ${this.addNgIf(field)}
        ${this.addIdAttr(field)}
        ${this.returnbindedAttribute(field,'title','properties','title')}
        ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}
        ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}
        ${this.returnbindedAttribute(field,'dir','properties','dir')}
        ${this.returnbindedAttribute(field,'dirname','properties','dirname')}
        ${this.returnbindedAttribute(field,'form','properties','form')}
        ${this.returnbindedAttribute(field,'lang','properties','lang')}
        ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}
        ${this.addDataAttr(field)}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
    ${this.addFlexResponsiveProps(field,"fxFlexFill")}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
    ${ this.getAriaHidden(field)}
    ${this.returnbindedAttribute(field,'svgIcon',"properties","svgIcon")}
    ${this.returnbindedAttribute(field,'inline',"properties","inline")}
    ${this.returnbindedAttribute(field,'matFormFieldColor',"properties","color")}
    ${this.returnbindedAttribute(field,'fontSet',"properties","fontSet")}
    ${this.returnbindedAttribute(field,'fontIcon',"properties","fontIcon")}
        ${this.addStyle(field,'')}
      >
      ${field.iconval}
      </mat-icon>


     `;
   }
   getSpanCdkCode(field){
     let str = '';
     if(field.iconInformation){
       str += `<span class="cdk-visually-hidden">${field.iconInformation}</span>`
     }
     return str.trim();
   }
   getAriaHidden(field){
    let str = '';
    if(field.ariaHidden === true || field.ariaHidden === 'true'){
      str += 'aria-hidden="'+ field.ariaHidden+'"';
    }
    else if(field.ariaHidden === 'false' || field.ariaHidden === false){
      str += 'aria-hidden="'+ field.ariaHidden+'"';
    }
    return str;
   }


  addLabelActionButton(field) {
    let str = '';
    if (field && field.labelAction && field.properties.find(prop => prop.name === "labelAction").variable && field.properties.find(prop => prop.name === "labelAction").variable.variableData) {
      if (field.properties.find(prop => prop.name === "labelAction").variable.variableType === "expression") {
        if (field.properties.find(prop => prop.name === "labelAction").variable.variableData.indexOf('{{') >= 0
          && field.properties.find(prop => prop.name === "labelAction").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.expToHTML(field.properties.find(prop => prop.name === "labelAction").variable.variableData.trim());
          str += `{{${ans}}}`

        }
        else
          str += `{{${field.properties.find(prop => prop.name === "labelAction").variable.variableData}}}`
      }
      else str += `{{${field['labelAction']}}}`
    }
    else if (field.labelAction) {
      str += `${field.labelAction}`;
    }
    return str.trim();
  }


  addLabelCancelButton(field) {
    let str = '';
    if (field && field.labelCancel && field.properties.find(prop => prop.name === "labelCancel").variable && field.properties.find(prop => prop.name === "labelCancel").variable.variableData) {
      if (field.properties.find(prop => prop.name === "labelCancel").variable.variableType === "expression") {
        if (field.properties.find(prop => prop.name === "labelCancel").variable.variableData.indexOf('{{') >= 0
          && field.properties.find(prop => prop.name === "labelCancel").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.expToHTML(field.properties.find(prop => prop.name === "labelCancel").variable.variableData.trim());
          str += `{{${ans}}}`

        }
        else
          str += `{{${field.properties.find(prop => prop.name === "labelCancel").variable.variableData}}}`
      }
      else str += `{{${field['labelCancel']}}}`
    }
    else if (field.labelCancel) {
      str += `${field.labelCancel}`;
    }
    return str.trim();
  }
  
  getCardimg(field){
    if(field.src ){
      return `<img
      class="${this.getClassFromTag('card','Image')}${field.id} ${field.classImage ? field.classImage : ''}"
        ${this.addStyle(field,'Image')}
        ${this.generateEventString(field,'','Image')}
        ${this.generateGlobalAttrString(field,'','Image')}
        ${this.generateFlexChildString(field,'','Image')}
      ${this.addDirective(field)}   ${this.returnExpressionAttribute(field, 'src')}
      ${this.returnExpressionAttribute(field, 'alt')}>`
    }
    else{
      return ''
    }
  }

  addExtraDirectives(field: any, extraDirectives: any) {
    let str='';
    if(extraDirectives.length>0){
      extraDirectives.forEach(dir=>{
        str= str+' '+dir;
      })
    }
    return str;
  }
   getButtonCode(field,type,formGroup): string {
    return `
    <button
    type="${field.inputType}"
    class="${this.getClassFromTag('button','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field,'','')}
        ${this.addButtondirective(field)}
        ${this.addStepperDirectives(field)}
        ${this.addTemplateRefAttr(field)}
        ${this.returnExpressionAttribute(field, 'disableripple')}
        ${this.returnExpressionAttribute(field, 'disabled')}
        ${this.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.returnExpressionAttribute(field, 'ariaDisabled')}
        ${this.addColorAttribute(field)}
        ${this.returnExpressionAttribute(field, 'autofocus')}
        ${this.addFormAttr(field)}
        ${this.addFormActionAttr(field)}
        ${this.addFormenctypeAttr(field)}
        ${this.addFormmethodAttr(field)}
        ${this.addFormnovalidate(field)}
        ${this.addFormTargetAttr(field)}
        ${this.formCodeGenerator.generateFormControlStr(field, type)}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.addMatBadgeAttr(field)}
        ${this.addTooltipAttr(field)}
        >
        ${this.addIconButton(field)}
        ${this.addLabelButton(field)}
        </button>`;
  }
  addMatBadgeAttr(field) {
    let str = "";
    if (field.matBadge) {
      str += `matBadge="${field.matBadge}"`;
      str += `matBadgeDescription="${field.matBadgeDescription}"`;
      str += `matBadgeSize="${field.matBadgeSize}"`;
      str += `matBadgeColor="${field.matBadgeColor}"`;
      str += `matBadgePosition="${field.matBadgePosition}"`;
      if(field.matBadgeOverlap){
        str += `matBadgeOverlap="${field.matBadgeOverlap}"`;
      }
      if(field.matbadgehidden) {
        str += `matBadgeHidden="${field.matbadgehidden}"`;
        }
        if(field.matBadgeDisabled){
        str += `matBadgeDisabled="${field.matBadgeDisabled}"`;
      }
    }
    return str.trim();
  }
  addTooltipAttr(field: any) {
    let str = '';
    if (field.matTooltip) {
      str += `matTooltip="${field.matTooltip}"`;
      str += `matTooltipPosition="${field.matTooltipPosition}"`;
      str += `matTooltipHideDelay="${field.matTooltipHideDelay}"`;
      str += `matTooltipShowDelay="${field.matTooltipShowDelay}"`;
      if(field.matTooltipClass!=='') {
        str += `matTooltipClass="${field.matTooltipClass}"`;
      }
      str += `matTooltipTouchGestures="${field.matTooltipTouchGestures}"`;
      if(field.matTooltipDisabled) {
        str += `matTooltipDisabled="${field.matTooltipDisabled}"`;
      }
      if(field.matTooltipPositionAtOrigin) {
        str += `matTooltipPositionAtOrigin="${field.matTooltipPositionAtOrigin}"`;
      }
    }
    return str.trim();
  }
  addStepperDirectives(field: any) {
    let str="";
    if(field.matStepperNext){
      str+=`matStepperNext`;
    }
    else if(field.matStepperPrevious)
    {
      str+='matStepperPrevious';
    }
    return str.trim();
  }


  addCheckboxColor(field: any) {
    if(field.checkboxColor){
      return `[color]="${field.checkboxColor}"`;
    }
    else{
      return '';
    }
  }
  addToggleColor(field: any) {
    if(field.slidecolor){
      return `[color]="${field.slidecolor}"`;
    }
    else{
      return '';
    }
  }

//      [matAutocomplete]="auto" removed         ${this.returnExpressionAttribute(field,'customName')}

 
  addfxLayout(field:any) {
    let str='';
    if(field.fxLayoutDir || field.fxLayoutDir == ''){
      str += `fxLayout="${field.fxLayoutDir} ${field.wrapping && field.wrapping!=='normal'?field.wrapping:''}"`;
    }
    if(field.fxLayoutDirXs || field.fxLayoutDirXs == ''){
      str += `fxLayout.xs="${field.fxLayoutDirXs} ${field.wrappingXs && field.wrappingXs!=='normal'?field.wrappingXs:''}"`;
    }
    if(field.fxLayoutDirSm || field.fxLayoutDirSm == ''){
      str += `fxLayout.sm="${field.fxLayoutDirSm} ${field.wrappingSm && field.wrappingSm!=='normal'?field.wrappingSm:''}"`;
    }
    if(field.fxLayoutDirMd || field.fxLayoutDirMd == ''){
      str += `fxLayout.md="${field.fxLayoutDirMd} ${field.wrappingMd && field.wrappingMd!=='normal'?field.wrappingMd:''}"`;
    }
    if(field.fxLayoutDirLg || field.fxLayoutDirLg == ''){
      str += `fxLayout.lg="${field.fxLayoutDirLg} ${field.wrappingLg && field.wrappingLg!=='normal'?field.wrappingLg:''}"`;
    }
    if(field.fxLayoutDirXl || field.fxLayoutDirXl == ''){
      str += `fxLayout.xl="${field.fxLayoutDirXl} ${field.wrappingXl && field.wrappingXl!=='normal'?field.wrappingXl:''}"`;
    }
    if(field.fxLayoutDirLtSm || field.fxLayoutDirLtSm == ''){
      str += `fxLayout.lt-sm="${field.fxLayoutDirLtSm} ${field.wrappingLtSm && field.wrappingLtSm!=='normal'?field.wrappingLtSm:''}"`;
    }
    if(field.fxLayoutDirLtMd || field.fxLayoutDirLtMd == ''){
      str += `fxLayout.lt-md="${field.fxLayoutDirLtMd} ${field.wrappingLtMd  && field.wrappingLtMd!=='normal'?field.wrappingLtMd:''}"`;
    }
    if(field.fxLayoutDirLtLg || field.fxLayoutDirLtLg == ''){
      str += `fxLayout.lt-lg="${field.fxLayoutDirLtLg} ${field.wrappingLtLg  && field.wrappingLtLg!=='normal'?field.wrappingLtLg:''}"`;
    }
    if(field.fxLayoutDirLtXl || field.fxLayoutDirLtXl == ''){
      str += `fxLayout.lt-xl="${field.fxLayoutDirLtXl} ${field.wrappingLtXl && field.wrappingLtXl!=='normal'?field.wrappingLtXl:''}"`;
    }
    if(field.fxLayoutDirGtXs || field.fxLayoutDirGtXs == ''){
      str += `fxLayout.gt-xs="${field.fxLayoutDirGtXs} ${field.wrappingGtXs && field.wrappingGtXs!=='normal'? field.wrappingGtXs :''}"`;
    }
    if(field.fxLayoutDirGtSm || field.fxLayoutDirGtSm == ''){
      str += `fxLayout.gt-sm="${field.fxLayoutDirGtSm} ${field.wrappingGtSm && field.wrappingGtSm!=='normal'?field.wrappingGtSm:''}"`;
    }
    if(field.fxLayoutDirGtMd || field.fxLayoutDirGtMd == ''){
      str += `fxLayout.gt-md="${field.fxLayoutDirGtMd} ${field.wrappingGtMd && field.wrappingGtMd!=='normal'?field.wrappingGtMd:''}"`;
    }
    if(field.fxLayoutDirGtLg || field.fxLayoutDirGtLg == ''){
      str += `fxLayout.gt-lg="${field.fxLayoutDirGtLg} ${field.wrappingGtLg && field.wrappingGtLg!=='normal'?field.wrappingGtLg:''}"`;
    }
    return str.trim();
  }
  responiveSuffixesLabels=['','xs','sm','md','lg','xl','lt-sm','lt-md','lt-lg','lt-xl','gt-xs','gt-sm','gt-md','gt-lg'];
  responiveSuffixesName=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];

  addfxLayoutCardRes(field,type){
    let str='';
      for(let i=0;i<this.responiveSuffixesName.length;i++){
        if(this.responiveSuffixesName[i]===""){
          if(field['fxLayoutDir'+type]|| field['fxLayoutDir'+type]===''){
          str += `fxLayout="${field['fxLayoutDir'+type]} ${field['wrapping'+type]?field['wrapping'+type]:''}"`;
          }
        }
        else{
          if(field['fxLayoutDir'+type+this.responiveSuffixesName[i]] || field['fxLayoutDir'+type+this.responiveSuffixesName[i]]===''){
            str += `fxLayout.${this.responiveSuffixesLabels[i]}="${field['fxLayoutDir'+type+this.responiveSuffixesName[i]]} ${field['wrapping'+type+this.responiveSuffixesName[i]]?field['wrapping'+type+this.responiveSuffixesName[i]]:''}"`;
          }
        }
      }


    return str.trim();
  }
  addfxLayoutCard(field:any , type:string) {
    let str='';
    if(type==="header"){
      if(field.fxLayoutDirHeader || field.fxLayoutDirHeader == ''){
        str += `fxLayout="${field.fxLayoutDirHeader} ${field.wrappingHeader}"`;
      }
    }
    else if(type==="footer"){
      if(field.fxLayoutDirFooter || field.fxLayoutDirFooter == ''){
        str += `fxLayout="${field.fxLayoutDirFooter} ${field.wrappingFooter}"`;
      }
    }
    else if(type==="content"){
      if(field.fxLayoutDirContent || field.fxLayoutDirContent == ''){
        str += `fxLayout="${field.fxLayoutDirContent} ${field.wrappingContent}"`;
      }
    }
    else if(type==="action"){
      if(field.fxLayoutDirAction || field.fxLayoutDirAction == ''){
        str += `fxLayout="${field.fxLayoutDirAction} ${field.wrappingAction}"`;
      }
    }
    else if(type==="card"){
      if(field.fxLayoutDirCard || field.fxLayoutDirCard == ''){
        str += `fxLayout="${field.fxLayoutDirCard} ${field.wrappingCard}"`;
      }
    }
    return str.trim();
  }
  addfxLayoutAlignCardRes(field:any,type:string) {
    let str='';
    for(let i=0;i<this.responiveSuffixesName.length;i++){
      if(this.responiveSuffixesName[i]===""){
        if(field['fxLayoutAlignh'+type]|| field['fxLayoutAlignh'+type]===''){
        str += `fxLayoutAlign="${field['fxLayoutAlignh'+type]} ${field['fxLayoutAlignv'+type]?field['fxLayoutAlignv'+type]:''}"`;
        }
      }
      else{
        if(field['fxLayoutAlignh'+type+this.responiveSuffixesName[i]] || field['fxLayoutAlignh'+type+this.responiveSuffixesName[i]]===''){
          str += `fxLayoutAlign.${this.responiveSuffixesLabels[i]}="${field['fxLayoutAlignh'+type+this.responiveSuffixesName[i]]} ${field['fxLayoutAlignv'+type+this.responiveSuffixesName[i]]?field['fxLayoutAlignv'+type+this.responiveSuffixesName[i]]:''}"`;
        }
      }
    }
    return str.trim();
  }
  addfxLayoutAlignCard(field:any,type:string) {
    let str='';
    if(type==="header"){
      if(field.fxLayoutAlignvHeader || field.fxLayoutAlignvHeader == ''){
        str += `fxLayoutAlign = "${field.fxLayoutAlignhHeader} ${field.fxLayoutAlignvHeader}"`;
      }
    }
    else if(type==="content"){
      if(field.fxLayoutAlignvContent || field.fxLayoutAlignvContent == ''){
        str += `fxLayoutAlign = "${field.fxLayoutAlignhContent} ${field.fxLayoutAlignvContent}"`;
      }
    }
    else if(type==="action"){
      if(field.fxLayoutAlignvAction || field.fxLayoutAlignvAction == ''){
        str += `fxLayoutAlign = "${field.fxLayoutAlignhAction} ${field.fxLayoutAlignvAction}"`;
      }
    }
    else if(type==="footer"){
      if(field.fxLayoutAlignvFooter || field.fxLayoutvFooter == ''){
        str += `fxLayoutAlign = "${field.fxLayoutAlignhFooter} ${field.fxLayoutAlignvFooter}"`;
      }
    }
    else if(type==="card"){
      if(field.fxLayoutAlignvCard || field.fxLayoutvCard == ''){
        str += `fxLayoutAlign = "${field.fxLayoutAlignhCard} ${field.fxLayoutAlignvCard}"`;
      }
    }
    return str.trim();
  }

  addfxLayoutAlign(field:any) {
    let str='';
    if(field.fxLayoutAlignh || field.fxLayoutAlignh == '' || field.fxLayoutAlignv || field.fxLayoutAlignv ===''){
      str += `fxLayoutAlign = "${field.fxLayoutAlignh} ${field.fxLayoutAlignv}"`;
    }
    if(field.fxLayoutAlignhXs || field.fxLayoutAlignhXs == '' || field.fxLayoutAlignvXs || field.fxLayoutAlignvXs ===''){
      str += `fxLayoutAlign.xs = "${field.fxLayoutAlignhXs} ${field.fxLayoutAlignvXs}"`;
    }
    if(field.fxLayoutAlignhSm || field.fxLayoutAlignhSm == '' || field.fxLayoutAlignvSm || field.fxLayoutAlignvSm ===''){
      str += `fxLayoutAlign.sm = "${field.fxLayoutAlignhSm} ${field.fxLayoutAlignvSm}"`;
    }
    if(field.fxLayoutAlignhMd || field.fxLayoutAlignhMd == '' || field.fxLayoutAlignvMd || field.fxLayoutAlignvMd ===''){
      str += `fxLayoutAlign.md = "${field.fxLayoutAlignhMd} ${field.fxLayoutAlignvMd}"`;
    }
    if(field.fxLayoutAlignhLg || field.fxLayoutAlignhLg == '' || field.fxLayoutAlignvLg || field.fxLayoutAlignvLg ===''){
      str += `fxLayoutAlign.lg = "${field.fxLayoutAlignhLg} ${field.fxLayoutAlignvLg}"`;
    }
    if(field.fxLayoutAlignhXl || field.fxLayoutAlignhXl == '' || field.fxLayoutAlignvXl || field.fxLayoutAlignvXl ===''){
      str += `fxLayoutAlign.xl = "${field.fxLayoutAlignhXl} ${field.fxLayoutAlignvXl}"`;
    }
    if(field.fxLayoutAlignhGtXs || field.fxLayoutAlignhGtXs == '' || field.fxLayoutAlignvGtXs || field.fxLayoutAlignvGtXs ===''){
      str += `fxLayoutAlign.gt-xs = "${field.fxLayoutAlignhGtXs} ${field.fxLayoutAlignvGtXs}"`;
    }
    if(field.fxLayoutAlignhGtSm || field.fxLayoutAlignhGtSm == '' || field.fxLayoutAlignvGtSm || field.fxLayoutAlignvGtSm ===''){
      str += `fxLayoutAlign.gt-sm = "${field.fxLayoutAlignhGtSm} ${field.fxLayoutAlignvGtSm}"`;
    }
    if(field.fxLayoutAlignhGtMd || field.fxLayoutAlignhGtMd == '' || field.fxLayoutAlignvGtMd || field.fxLayoutAlignvGtMd ===''){
      str += `fxLayoutAlign.gt-md = "${field.fxLayoutAlignhGtMd} ${field.fxLayoutAlignvGtMd}"`;
    }
    if(field.fxLayoutAlignhGtLg || field.fxLayoutAlignhGtLg == '' || field.fxLayoutAlignvGtLg || field.fxLayoutAlignvGtLg ===''){
      str += `fxLayoutAlign.gt-lg = "${field.fxLayoutAlignhGtLg} ${field.fxLayoutAlignvGtLg}"`;
    }
    if(field.fxLayoutAlignhLtSm || field.fxLayoutAlignhLtSm == '' || field.fxLayoutAlignvLtSm || field.fxLayoutAlignvLtSm ===''){
      str += `fxLayoutAlign.lt-sm = "${field.fxLayoutAlignhLtSm} ${field.fxLayoutAlignvLtSm}"`;
    }
    if(field.fxLayoutAlignhLtMd || field.fxLayoutAlignhLtMd == '' || field.fxLayoutAlignvLtMd || field.fxLayoutAlignvLtMd ===''){
      str += `fxLayoutAlign.lt-md = "${field.fxLayoutAlignhLtMd} ${field.fxLayoutAlignvLtMd}"`;
    }
    if(field.fxLayoutAlignhLtLg || field.fxLayoutAlignhLtLg == '' || field.fxLayoutAlignvLtLg || field.fxLayoutAlignvLtLg ===''){
      str += `fxLayoutAlign.lt-lg = "${field.fxLayoutAlignhLtLg} ${field.fxLayoutAlignvLtLg}"`;
    }
    if(field.fxLayoutAlignhLtXl || field.fxLayoutAlignhLtXl == '' || field.fxLayoutAlignvLtXl || field.fxLayoutAlignvLtXl ===''){
      str += `fxLayoutAlign.lt-xl = "${field.fxLayoutAlignhLtXl} ${field.fxLayoutAlignvLtXl}"`;
    }

    return str.trim();
  }

  addStyle(field: any,tagName) {
    let str = '';
    let style = field['style' + tagName] ? field['style' + tagName].trim() : undefined;
    if (style && style.length > 0) {
      str += `style="${field['style'+tagName].trim()}"`;
      str = str.trim();
    }
    return str.trim();
  }
  addFxFlexOrder(field: any) {
    let str = '';
    if (field.fxFlexOrder) {
      str += `fxFlexOrder="${field.fxFlexOrder}"`;
    }
    return str.trim();
  }

  addFxFlexOrderCard(field: any,type:string) {
    let str='';
    if(type==="header"){
      if(field.fxFlexOrderHeader){
        str += `fxFlexOrder="${field.fxFlexOrderHeader}"`;
      }
    }
    else if(type==="content"){
      if(field.fxFlexOrderContent){
        str += `fxFlexOrder="${field.fxFlexOrderContent}"`;
      }
    }
    else if(type==="action"){
      if(field.fxFlexOrderAction){
        str += `fxFlexOrder="${field.fxFlexOrderAction}"`;
      }
    }
    else if( type==="footer"){
      if(field.fxFlexOrderFooter){
        str += `fxFlexOrder="${field.fxFlexOrderFooter}"`;
      }
    }

    return str.trim();
  }
  addFxFlexOffset(field: any) {
    let str = '';
    if (field.fxFlexOffset) {
      str += `fxFlexOffset="${field.fxFlexOffset}"`;
    }
    return str.trim();
  }
  // addFxFlexAlign(field: any) {
  //   let str = '';
  //   if (field.fxFlexAlign) {
  //     str += `fxFlexAlign="${field.fxFlexAlign}"`;
  //   }
  //   return str;
  // }
  // addFxFill(field: any) {
  //   let str = '';
  //   if (field.fxFlexFill) {
  //   return str;
  //  }
  // }
   fopyfaste(type){
    if(type==="header"){

    }
    else if(type==="content"){

    }
    else if(type==="action"){

    }
    else if( type==="footer"){

    }
   }
   addFxFlexOffsetCard(field: any,type:string) {
    let str='';
    if(type==="header"){
      if(field.fxFlexOffsetHeader){
        str += `fxFlexOffset="${field.fxFlexOffsetHeader}"`;
      }
    }
    else if(type==="content"){
      if(field.fxFlexOffsetContent){
        str += `fxFlexOffset="${field.fxFlexOffsetContent}"`;
      }
    }
    else if(type==="action"){
      if(field.fxFlexOffsetAction){
        str += `fxFlexOffset="${field.fxFlexOffsetAction}"`;
      }
    }
    else if( type==="footer"){
      if(field.fxFlexOffsetFooter){
        str += `fxFlexOffset="${field.fxFlexOffsetFooter}"`;
      }
    }
    return str;
   }
   addFxFlexAlign(field: any) {
    let str='';
    if(field.fxFlexAlign){
      str += `fxFlexAlign="${field.fxFlexAlign}"`;
    }
    return str;
   }
   addFxFlexAlignCard(field: any,type:any) {
    let str='';
    if(type==="header"){
      if(field.fxFlexAlignHeader){
        str += `fxFlexAlign="${field.fxFlexAlignHeader}"`;
      }
    }
    else if(type==="content"){
      if(field.fxFlexAlignContent){
        str += `fxFlexAlign="${field.fxFlexAlignContent}"`;
      }
    }
    else if(type==="action"){
      if(field.fxFlexAlignAction){
        str += `fxFlexAlign="${field.fxFlexAlignAction}"`;
      }
    }
    else if( type==="footer"){
      if(field.fxFlexAlignFooter){
        str += `fxFlexAlign="${field.fxFlexAlignFooter}"`;
      }
    }

    return str.trim();
   }
   addFxFill(field: any) {
    let str='';
    if(field.fxFlexFill){
      str += `fxFlexFill`;
    }
    return str.trim();
  }
  addFlexResponsiveProps(field:any,property,display?){
    let str="";
    for(let i = 0 ; i < this.responiveSuffixesLabels.length ; i++){
      if(this.responiveSuffixesName[i]===""){
        if(display){
          str+= this.returnbindedAttribute(field,property,"properties",display)
        }
        else{
          str+= this.returnbindedAttribute(field,property,"properties",property)
        }
      }
      else{
        if(display){
          str+= this.returnbindedAttribute(field,property+this.responiveSuffixesName[i],"properties",display+'.'+this.responiveSuffixesLabels[i]);
        }
        else{
          str+= this.returnbindedAttribute(field,property+this.responiveSuffixesName[i],"properties",property+'.'+this.responiveSuffixesLabels[i]);
        }
      }
    }
    return str.trim();
  }
  addFlexChildTagsCode(field:any,property,tagName){
    let fxFlexProps = ['fxFlexFill','fxFlex','fxFlexOrder','fxFlexOffset','fxFlexAlign']
   let responiveSuffixesLabels=['','xs','sm','md','lg','xl','lt-sm','lt-md','lt-lg','lt-xl','gt-xs','gt-sm','gt-md','gt-lg'];
  let responiveSuffixesName=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
    let displayProp;
    let str="";
    fxFlexProps.forEach(f => {
      if(f===property){
        str+= this.returnbindedAttributeTags(field,property,"properties",property,tagName);
      }
    })
    for(let i = 1;i<responiveSuffixesName.length;i++){
      if(property.includes(responiveSuffixesName[i])){
        let index = property.indexOf(responiveSuffixesName[i]);
        displayProp =  property.slice(0,index) + '.' + responiveSuffixesLabels[i];
        if(field[property + tagName]){
          str+= this.returnbindedAttributeTags(field,property,"properties",displayProp,tagName);
        }
      }
    }
    return str.trim();
  }
  addFlexResponsivePropsCard(field:any,property,label){
    let str="";
    for(let i = 0 ; i < this.responiveSuffixesLabels.length ; i++){
      if(this.responiveSuffixesName[i]===""){
        str+= this.returnbindedAttribute(field,property,"properties",label)
      }
      else{

      str+= this.returnbindedAttribute(field,property,"properties",label+'.'+this.responiveSuffixesLabels[i]);
      }
    }
    return str.trim();
  }
  addFxFlexFillProperties(field:any){
    let str="";
    if(field.fxFlexFill){
      str += this.returnbindedAttribute(field,"fxFlexFill","properties","fxFlexFill");
    }
    if(field.fxFlexFillXs){
      str += this.returnbindedAttribute(field,"fxFlexFillXs","properties","fxFlexFill.xs");
    }
    if(field.fxFlexFillSm){
      str += this.returnbindedAttribute(field,"fxFlexFillSm","properties","fxFlexFill.sm");
    }
    if(field.fxFlexFillMd){
      str += this.returnbindedAttribute(field,"fxFlexFillMd","properties","fxFlexFill.md");
    }
    if(field.fxFlexFillLg){
      str += this.returnbindedAttribute(field,"fxFlexFillLg","properties","fxFlexFill.lg");
    }
    if(field.fxFlexFillXl){
      str += this.returnbindedAttribute(field,"fxFlexFillXl","properties","fxFlexFill.xl");
    }
    if(field.fxFlexFillLtSm){
      str += this.returnbindedAttribute(field,"fxFlexFillLtSm","properties","fxFlexFill.lt-sm");
    }
    if(field.fxFlexFillLtMd){
      str += this.returnbindedAttribute(field,"fxFlexFillLtMd","properties","fxFlexFill.lt-md");
    }
    if(field.fxFlexFillLtLg){
      str += this.returnbindedAttribute(field,"fxFlexFillLtLg","properties","fxFlexFill.lt-lg");
    }
    if(field.fxFlexFillLtXl){
      str += this.returnbindedAttribute(field,"fxFlexFillLtXl","properties","fxFlexFill.lt-xl");
    }
    if(field.fxFlexFillGtXs){
      str += this.returnbindedAttribute(field,"fxFlexFillGtXs","properties","fxFlexFill.gt-xs");
    }
    if(field.fxFlexFillGtSm){
      str += this.returnbindedAttribute(field,"fxFlexFillGtSm","properties","fxFlexFill.gt-sm");
    }
    if(field.fxFlexFillGtMd){
      str += this.returnbindedAttribute(field,"fxFlexFillGtMd","properties","fxFlexFill.gt-md");
    }
    if(field.fxFlexFillGtLg){
      str += this.returnbindedAttribute(field,"fxFlexFillGtLg","properties","fxFlexFill.gt-lg");
    }

    return str.trim();
  }

  // addFxFlex(field: any) {
  //   let str = '';
  //   if (field.fxFlex) {
  //     str += `fxFlex="${field.fxFlex}"`;
  //   }
  //   return str;
  // }
   addFxFillCard(field: any, type:string) {
    let str='';
    if(field.fxFlexFill){
      str += `fxFlexFill`;
    }
    return str.trim();
  }
   addFxFlex(field: any) {
     let str='';
     if(field.fxFlex){
      str += `fxFlex="${field.fxFlex}"`;
    }
    return str.trim();
   }
   addFxFlexCard(field: any, type:string) {
     let str='';
     if(type==="header"){
     if(field.fxFlexHeader){
      str += `fxFlex="${field.fxFlexHeader}"`;
      }
    }
    else if( type==="content"){
      if(field.fxFlexContent){
        str += `fxFlex="${field.fxFlexContent}"`;
        }
    }
    else if ( type === "action"){
      if(field.fxFlexAction){
        str += `fxFlex="${field.fxFlexAction}"`;
      }
    }
    else if ( type === "footer"){
      if(field.fxFlexFooter){
        str += `fxFlex="${field.fxFlexFooter}"`;
      }
    }
    return str.trim();
   }
  addDataAttr(field: any) {
    let str = '';
    if (field.dataAttr) {
      str += `data-${field.dataAttr}="${field.dataValue}"`;
    }
    return str.trim();
  }
  addAdvDataAttr(field: any,tag?) {
    let str = '';
    if (field["dataAttr"+tag]) {
      str += `data-${field["dataAttr"+tag]}="${field['dataValue'+tag]}"`;
    }
    return str.trim();
  }
/*
 field.value.forEach(exPanelField => {
          str += `<mat-expansion-panel>
          <mat-expansion-panel-header>
                      <mat-panel-title>
                      ${exPanelField.matPanelTitle}
                      </mat-panel-title>
                      <mat-panel-description>
                        ${exPanelField.matPanelDescription}
                        </mat-panel-description>
                    </mat-expansion-panel-header>
                    ${this.markupGenerator(exPanelField)}
                    </mat-expansion-panel>`
        });
 */
  addBindedLabels(element:any,property:string,proptype:string){
    let str = '';
    if (element && element[property]) {
      if(element[proptype] && element[proptype].find(prop => prop.name === property)){
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            str += '{{'+value+'}}';

          }
          else {
            str +=  '{{' +  this.parseVariableForBinding(prop.value) + '}}';
         }
        }
        else{
          element[property] ? str += element[property]:'';
        }

      }

    }
    return str.trim();
  }

  addStepControl(field: any,parentGroup: any) {
    let str="";
    if(field.stepControl && !field.formGroup){
      str += `[stepControl]="${field.stepControl?field.stepControl:field.formGroup}"`
    }
    else if(field.formGroup){
      str+=`[formGroup]="${field.formGroup}"  [stepControl]='$any(${parentGroup}.get('${field.formGroup}'))'`
    }
    return str.trim();

  }

  addIconButton(field: any) {
    let str = '';
    if(field.iconIconButton || field.svgIconIconButton || field.fontSetIconButton || field.fontIconIconButton){
      str+=`${this.getIconCodeNested(field,'','','IconButton',[],'IconButton','button')}`
    }
    // let str="";
    // if(field && field.icon){
    //   str +=`<mat-icon
    //   class="${this.getClassFromTag('button','BtnIcon')}${field.id} ${field.classBtnIcon ? field.classBtnIcon : ''}"
    //   ${this.addStyle(field,'BtnIcon')}
    //   ${this.generateEventString(field,'','BtnIcon')}
    //   ${this.generateGlobalAttrString(field,'','BtnIcon')}
    //   ${this.generateFlexChildString(field,'','BtnIcon')}
    //   ${this.returnbindedAttribute(field,'iconFont',"properties","iconFont")}
    //   ${this.returnbindedAttribute(field,'svgIcon',"properties","svgIcon")}
    //   >${this.addBindedLabels(field,"icon","properties")}</mat-icon>`;
    // }
    return str.trim();
  }
  addIdAttr(field) {
    let str = '';
    if (field.customId || field.id) {
      str += `id="${field.customId ? field.customId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }
  addTemplateRefAttr(field) {
    if (field.templateRef) {
      return `#${field.templateRef}`;
    }
    return '';
  }
  addButtondirective(field) {
    let str = '';
    if (field.btnDirective) {
      switch (field.btnDirective) {
        case 'mat-button': str += 'mat-button';
          break;
        case 'mat-raised-button': str += 'mat-raised-button';
          break;
        case 'mat-flat-button': str += 'mat-flat-button';
          break;
        case 'mat-stroked-button': str += 'mat-stroked-button';
          break;
        case 'mat-icon-button': str += 'mat-icon-button';
          break;
        case 'mat-fab': str += 'mat-fab';
          break;
        case 'mat-mini-fab': str += 'mat-mini-fab';
          break;
      }
    }
    return str.trim();
  }
  addButtondirectiveActionButton(field) {
    let str = '';
    if (field.directiveAction) {
      switch (field.directiveAction) {
        case 'mat-button': str += 'mat-button';
          break;
        case 'mat-raised-button': str += 'mat-raised-button';
          break;
        case 'mat-flat-button': str += 'mat-flat-button';
          break;
        case 'mat-stroked-button': str += 'mat-stroked-button';
          break;
        case 'mat-icon-button': str += 'mat-icon-button';
          break;
        case 'mat-fab': str += 'mat-fab';
          break;
        case 'mat-mini-fab': str += 'mat-mini-fab';
          break;
      }
    }

    return str.trim();
  }
  addButtondirectiveCancelButton(field) {
    let str = '';
    if (field.directiveCancel) {
      switch (field.directiveCancel) {
        case 'mat-button': str += 'mat-button';
          break;
        case 'mat-raised-button': str += 'mat-raised-button';
          break;
        case 'mat-flat-button': str += 'mat-flat-button';
          break;
        case 'mat-stroked-button': str += 'mat-stroked-button';
          break;
        case 'mat-icon-button': str += 'mat-icon-button';
          break;
        case 'mat-fab': str += 'mat-fab';
          break;
        case 'mat-mini-fab': str += 'mat-mini-fab';
          break;
      }
    }

    return str.trim();
  }
  addDisableRipple(field) {
    let str = '';
    if (field.disableripple) {
      str += `[disableRipple]="${field.disableripple}"`;
    }
    return str.trim();
  }
  addDisabledAttr(field) {
    let str = '';
    if (field.disabled) {
      str += `[disabled]="${field.disabled}"`;
    }
    return str.trim();
  }
  addBtnColorAttribute(field) {
    let str = '';
    if (field.color) {
      str += `color="${field.color}"`;
    }
    return str.trim();
  }
  addFormAttrButton(field,tag) {
    let str = '';
    if (field['forForm'+tag]) {
      str += this.returnbindedAttribute(field,'forForm'+tag,'properties','form');
    }
    return str.trim();
  }
  addFormAttr(field) {
    let str = '';
    if (field.forForm) {
      str += this.returnbindedAttribute(field,'forForm','properties','form');
    }
    return str.trim();
  }
  addFormActionAttr(field) {
    let str = '';
    if (field.formaction) {
      str += `formaction="${field.formaction}"`;
    }
    return str.trim();
  }
  addFormenctypeAttr(field) {
    let str = '';
    if (field.formenctype) {
      str += `formenctype="${field.formenctype}"`;
    }
    return str.trim();
  }
  addFormmethodAttr(field) {
    let str = '';
    if (field.formmethod) {
      str += `formmethod="${field.formmethod}"`;
    }
    return str.trim();
  }
  addFormnovalidate(field) {
    let str = '';
    if (field.formnovalidate) {
      str += `formnovalidate="${field.formnovalidate}"`;
    }
    return str.trim();
  }
  addFormTargetAttr(field) {
    let str = "";
    if (field.formtarget) {
      str += `formtarget="${field.formtarget}"`;
    }
    return str.trim();
  }
  errorArray: any = ['required', 'minLength', 'maxLength', 'pattern'];
  addErrorMarkup(field,type,formGroup) {
    let str = '';
    if (field.validation) {
      let classStr=`${this.addStyle(field,'Error')} class="${this.getClassFromTag(field.type,'Error')}${field.id} ${field.classError ? field.classError : ''}"`
      for (let i = 0; i < field.validation.length; i++) {
        if (this.errorArray.includes(field.validation[i].name)) {
          if (field.validation[i].value) {
            if (field.validation[i + 1].variable && field.validation[i + 1].variable.variableData) {
              if (field.validation[i + 1].variable.variableType === "expression") {
                if (field[field.validation[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.validation[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.expToHTML(field[field.validation[i + 1].changeableKey]);
                  if(type==="form" && formGroup){
                    str += `<mat-error ${classStr}  ${this.generateEventString(field,'','Error')}
                    ${this.generateGlobalAttrString(field,'','Error')}
                    ${this.generateFlexChildString(field,'','Error')}
                    *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }
                  else{
                    str += `<mat-error ${classStr}
                    ${this.generateEventString(field,'','Error')}
                    ${this.generateFlexChildString(field,'','Error')}
                     ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    ${ans}
                    </mat-error>`;
                  }

                }
                else{
                  if(type==="form" && formGroup){
                    str += `<mat-error ${classStr}
                    ${this.generateEventString(field,'','Error')}
                    ${this.generateFlexChildString(field,'','Error')}
                    ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }
                  else{
                    str += `<mat-error ${classStr}
                    ${this.generateEventString(field,'','Error')}
                    ${this.generateFlexChildString(field,'','Error')}
                    ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                    {{${field[field.validation[i + 1].changeableKey]}}}
                    </mat-error>`;
                  }

                }

              }
              else {
                if(type==="form" && formGroup){
                  str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}
                  ${this.generateGlobalAttrString(field,'','Error')}
                  ${this.generateFlexChildString(field,'','Error')}
                  *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
                else{
                  str += `<mat-error  ${classStr}
                  ${this.generateEventString(field,'','Error')}
                  ${this.generateFlexChildString(field,'','Error')}
                  ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  {{${field[field.validation[i + 1].changeableKey]}}}
                  </mat-error>`;
                }
              }


              i++;
            }
            else {
              if (field.validation[i].value && field.validation[i + 1].value) {
                if(type==="form" && formGroup){
                  str += `<mat-error ${classStr}
                  ${this.generateEventString(field,'','Error')}
                  ${this.generateFlexChildString(field,'','Error')}
                  ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${formGroup}.controls.${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
                else{
                  str += `<mat-error ${classStr}
                  ${this.generateEventString(field,'','Error')}
                  ${this.generateFlexChildString(field,'','Error')}
                  ${this.generateGlobalAttrString(field,'','Error')} *ngIf="${(field.formControl || (field.type + field.id))}.hasError('${field.validation[i].name.toLowerCase()}')">
                  ${field.validation[i + 1].value}
                  </mat-error>`;
                }
                i++;
              }
            }
          }
        }
      }
    }
    // console.log('str ==>>', str);

    return str.trim();
  }

  validArray = ['max', 'min'];
  addValidationAttribute(field) {
    let str = '';
    if (field.inputType === 'number' || field.inputType === 'date') {
      for (let i = 0; i < field.validation.length; i++) {
        if (this.validArray.includes(field.validation[i].changeableKey)) {
          str += field.validation[i].changeableKey + '="' + field[field.validation[i].changeableKey] + '"'
        }
      }
    }
    return str.trim();
  }
  addFloatLabel(field) {
    let str = '';
    if (field.floatLabel) {
      str += `floatLabel="${field.floatLabel}"`;
    }
    return str.trim();
  }
  addRequiredValidation(field) {
    let str = '';
    if (field.required) {
      str += 'required';
    }
    return str.trim();
  }
  addStepAttribute(field) {
    let str = '';
    if (field.step) {
      str += `step="${field.step}"`;
    }
    return str.trim();
  }
  addColorAttribute(field) {
    let str = '';
    if (field.matFormFieldColor) {
      str += this.returnbindedAttribute(field,"matFormFieldColor","properties","color");
      // str += `color="${field.matFormFieldColor}"`;
    }
    return str.trim();
  }
  ariaHidden(field) {
    let str = '';
    if (field.ariaHidden) {
      str += `aria-hidden="${field.ariaHidden}"`;
    }
    return str.trim();
  }
  ariaLabel(field) {
    let str = '';
    if (field.ariaHidden) {
      str += `aria-label="${field.ariaLabel}"`;
    }
    return str.trim();
  }
  addMatcherAttr(field) {
    let str = '';
    if (field.errorMatcher) {
      str += `[errorStateMatcher]="${field.errorMatcher}"`;
    }
    return str.trim();
  }
  addDirAttribute(field) {
    let str = '';
    if (field.dir) {
      str += 'dir="' + field.dir + '"';
    }
    return str.trim();
  }
  addHiddenAttribute(field) {
    let str = '';
    if (field.hidden) {
      str += 'hidden="' + field.hidden + '"';
    }
    return str.trim();
  }
  addHideRequireMarkerAtteribute(field) {
    let str = '';
    if (field.requireMarker)
      str += `hideRequiredMarker="${field.requireMarker}"`
    return str.trim();
  }
  addAutoFocusAttribute(field) {
    let str = '';
    if (field.autofocus) {
      str += 'autofocus="' + field.autofocus + '"';
    }
    return str.trim();
  }
  addAutocompleteAttribute(field) {
    let str = '';
    if (field.autocomplete) {
      str += 'autocomplete="' + field.autocomplete + '"';
    }
    return str.trim();
  }
  addMatHintLabel(field) {
    let str = '';
    if (field.hintLabel) {
      str += `hintLabel="${field.hintLabel}"`;
    }
    return str.trim();
  }
  addDraggableAttribute(field) {
    let str = '';
    if (field.draggable) {
      str += 'draggable="' + field.draggable + '"';
    }
    return str.trim();
  }
  addTitleAttribute(field) {
    let str = '';
    if (field.title) {
      str += 'title="' + field.title + '"';
    }
    return str.trim();
  }
  expVarList: any[] = [{
    name: '',
    index: 0
  }];
  exp: any = '';
  expressionCharactors = ['+', '-', '/', '%', '*', '"', `'`, '||', '?', '&&', '!', ':', '===', '==', '>=', '<=', '>', '<', '!=', '(', ')', '[', ']'];

  checkExpressionOrNot(value) {
    let flag;

    for (let i = 0; i < this.expressionCharactors.length; i++) {
      if (value.includes(this.expressionCharactors[i])) {
        flag = true;
        break;
      }
      else if (this.numberUtilService.isNumber(value)) {
        //it is an expression
        flag = true;
        break;
      }
      else {
        flag = false;
      }
    }
    return flag;

  }
  singleVariableExpressionOrnot(value) {
    let flag = true;
    for (let i = 0; i < this.expressionCharactors.length; i++) {
      if (value.indexOf(this.expressionCharactors[i]) >= 0) {
        flag = false;
      }
    }
    return flag;
  }
  isString(value) {
    if (typeof value === 'string' || value instanceof String)
      return true;
    else
      return false;
  }
  //pass trimmed value
  regularExpBrackets = /{{[a-zA-Z_]+}}/g;
  regularExpObject = new RegExp(`{[a-zA-Z_]+:+{+[a-zA-Z_]+:+['a-zA-Z0-9']+}+}`);
  regularExpBrackets1 = /{{(([a-z|A-Z|0-9|_]*)*)}}/g;

  expToHTML(value: string): string {
    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{([\w.]+)}}/g, "$1");
  }
  
  objectOrList(value){
    value=value.trim();
    let regexForlist= /\[[0-9]\]/;
    let simpleObject1=/(\['+[a-zA-Z0-9]+'\])/;
    let simpleObject2=/[.]+[a-zA-Z_-]+\d{0,}/;
    let listObject1 = /\[[0-9]\]+\.+[a-zA-Z_-]+\d{0,}/
    let listObject2=/(\[[0-9]\])(\['+[a-zA-Z0-9]+'\])/;
    if(listObject1.test(value) ){
      //list objet case 1 var[0].key
      let key=value.slice(value.indexOf(`.`)+1, value.length);//key
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf(`[`));
      return {index:index,key:key,type:'objectList',value:val};
    }
    else if(listObject2.test(value) ){
      //list object case 2 var[0]['key']
      let key=value.slice(value.indexOf(`['`)+2, value.indexOf(`']`));//key
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf(`[`));
      return {index:index,key:key,type:'objectList',value:val};

    }
    else if(simpleObject1.test(value)){
      //object case 1
      let index=value.slice(value.indexOf(`['`)+2, value.indexOf(`']`));
      let val= value.slice(0, value.indexOf(`['`));
      return {index:index,type:'object',value:val};
    }

    else if( simpleObject2.test(value)){
      //object case 2
      let index=value.slice(value.indexOf(`.`)+1, value.length);
      let val= value.slice(0, value.indexOf(`.`));
      return {index:index,type:'object',value:val};
    }
    else if(regexForlist.test(value)){
      //list simple
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf('['));
      if(!Number.isNaN(Number(index))){
        return {index:Number(index),type:'list', value:val};
      }
    }


    else{
      return {index:'',type:'simple', value:value};
    }
  }
  returnbindedAttribute(element,property,proptype,display){
    let str = '';
    let prop = element[proptype]?.find(prop => prop.name === property)
    if(element && element[proptype] && element[proptype]?.find(prop => prop.name === property) && element[proptype]?.find(prop => prop.name === property).value!==null && element[proptype].find(prop => prop.name === property).functype){
      let prop = element[proptype]?.find(prop => prop.name === property);
      str += '['+display+']="' + prop.value + '"';
    }
    else if(element && element[property]=="" && element[proptype] && element[proptype].find(prop => prop.name === property)){
      let prop = element[proptype]?.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '['+display+']="' + flag + '"';
          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
        }
      }
    else if ((element && element[property] && element[property]!=="unset") || (prop && prop.value && !element[property])) {
      if(element[proptype] && element[proptype].find(prop => prop.name === property)){
        let prop = element[proptype].find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '['+display+']="' + flag + '"';

          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
            // let variableValue = this.getValueOfVariable(prop.variable.variableData,this.parseVariableForBinding(prop.value));

        }
        else{
          if(property==="required"){
            str += 'required'
          }
          else{
            element[property] ? str += display + '="' + element[property] + '"' : str = '';
          }
        }
      }

    }
    return str.trim();
  }
  returnbindedAttributeTags(element,property,proptype,display,tagName){
   let str = '';
   let key = property+tagName;
    if(element && element[key]=="" && element[proptype] && element[proptype].find(prop => prop.changeableKey === key)){
      let prop = element[proptype].find(prop => prop.changeableKey === key);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '['+display+']="' + flag + '"';
          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
        }
      }
    else if (element && element[key] && element[key]!=="unset" ) {
      if(element[proptype] && element[proptype].find(prop => prop.changeableKey === key)){
        let prop = element[proptype].find(prop => prop.changeableKey === key);
        if (prop.variable && prop.variable.variableData) {
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            str += '['+display+']="' + flag + '"';

          }
          else {
            if (prop.variable.pipes !== undefined) {
              let pipedStr = this.parseVariableForBinding(prop.value)
              let pipes = prop.variable.pipes;
              pipes.forEach(pipe => {
                pipedStr += '|' + pipe.pipeName;

              });
              str += '[' + display + ']="' + pipedStr + '"';

            }
            else
              // element[prop.changeableKey] = this.parseVariableForBinding(prop.value);
              str += '[' + display + ']="' + this.parseVariableForBinding(prop.value); + '"';

          }
            // let variableValue = this.getValueOfVariable(prop.variable.variableData,this.parseVariableForBinding(prop.value));

        }
        else{
          if(property==="required"){
            str += 'required'
          }
          else{
            element[key] ? str += display + '="' + element[key] + '"' : str = '';
          }
        }

      }

    }
    return str.trim();
  }
  returnExpressionAttribute(element, property) {
    let str = '';
    if (element && element[property]) {
      if (
        element.properties && element.properties.find(prop => prop.name === property)
      ) {

        let prop = element.properties.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            console.log('type of variable data >> >>',typeof(prop.variable.variableData))
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
           // console.log('expression or not >', flag);
            if (property === "customName") {
              str += '[' + 'name' + ']="' + flag + '"'
            }
            else if (property === "placeholderStart" || property === "placeholderEnd") {
              str += '[' + 'placeholder' + ']="' + flag + '"'
            }
            else if (property === "requiredStart" || property === "requiredEnd") {
              str += '[' + 'required' + ']="' + flag + '"'
            }
            else if (property === "disableOptionCentering") {
              str += '[disableOptionCentering]="' + flag + '"';

            }
            else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
              str += '[' + 'color' + ']="' + flag + '"'
            }
            else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
              str += '[' + 'disabled' + ']="' + flag + '"'
            }
            else if (property === "svgToggle") {
              str += '[' + 'md-svg-src' + ']="' + flag + '"'
            }
            else {

              property === "multiple" ?
                str += '[multiple]="' + flag + '"' :
                str += '[' + prop.name + ']="' + flag + '"'

            }
            // }
            // else
            // console.log('expression not');
          }
          else {
            if (property === "customName") {
              str += '[' + 'name' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "placeholderStart" || property === "placeholderEnd") {
              str += '[' + 'placeholder' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "requiredStart" || property === "requiredEnd") {
              str += '[' + 'required' + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
            else if (property === "disableOptionCentering") {
              str += '[disableOptionCentering]="' + element[property] + '"';

            }
            else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
              str += '[' + 'color' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
              str += '[' + 'disabled' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "svgToggle") {
              str += '[' + 'md-svg-src' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "errorStateMatcherStart") {
              str += '[' + 'errorStateMatcher' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else if (property === "errorStateMatcher") {
              str += '[' + 'errorStateMatcher' + ']="' + this.parseVariableForBinding(prop.value) + '"';

            }
            else {
              property === "multiple" ?
                str += '[multiple]="' + element[property] + '"' :
                str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
            }
          }

        }
        else {
          //simple no variable
          if (property === "customName") {
            element['name'] ? str += 'name' + '="' + element['customName'] + '"' : str = '';

          }
          if (property === "requiredStart" || property === "requiredEnd") {
            element[property] ? str += 'required' + '="' + element[property] + '"' : str = '';

          }
          else if (property === "placeholderStart" || property === "placeholderEnd") {
            element[property] ? str += 'placeholder' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "disableOptionCentering") {
            (element[property] ? str += 'disableOptionCentering' : str = '');

          }
          else if (property === "matFormFieldColor" || property === "datePickerColor" || property === "colorAction" || property === "colorCancel") {
            element[property] ? str += 'color' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "disabledToggle" || property === "disabledPicker" || property === "disabledStart" || property === "disabledEnd") {
            element[property] ? str += 'disabled' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "svgToggle") {
            element[property] ? str += 'md-svg-src' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "matListIcon") {
            element[property] ? str += 'matListIcon' : str = '';
          }
          else if (property === "matListAvatar") {
            element[property] ? str += 'matListAvatar' : str = '';
          }
          else if (property === "matLine") {
            element[property] ? str += 'matLine' : str = '';
          }
          else if (property === "matSubheader") {
            element[property] ? str += 'matSubheader' : str = '';
          }
          else if (property === "dateClass") {
            element[property] ? str += '[dateClass]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "calenderClass") {
            element[property] ? str += '[calendarClass]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcherStart") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
          }
          else if (property === "errorStateMatcher") {
            element[property] ? str += '[errorStateMatcher]' + '="' + element[property] + '"' : str = '';
          }
          else {
            property === "multiple" ?
              (element[property] ? str += 'multiple' : str = '') :
              element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
          }
        }

      } else if (
        element.matFormFieldProperties &&
        element.matFormFieldProperties.find(prop => prop.name === property)
      ) {
        let prop = element.matFormFieldProperties.find(prop => prop.name === property);

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            console.log('expression or not >', flag);
            if (property === "requireMarker") {
              str += '[' + 'hideRequiredMarker' + ']=" ' + flag + ' "'
            }
            if (property === "matFormFieldColor") {
              str += '[' + 'color' + ']=" ' + flag + ' "'
            }
            else {
              str += '[' + prop.name + ']=" ' + flag + ' "'

            }
            // }
            // else
            // console.log('expression not');
          }
          else {
            if (property === "requireMarker") {
              str += '[' + 'hideRequiredMarker' + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

            }
            if (property === "matFormFieldColor") {
              str += '[' + 'color' + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

            }
            else
              str += '[' + prop.name + ']=" ' + this.parseVariableForBinding(prop.value) + ' "';

          }
        }
        else {
          if (property === "requireMarker") {
            element[property] ? str += 'hideRequiredMarker' + '="' + element[property] + '"' : str = '';
          }
          if (property === "matFormFieldColor") {
            element[property] ? str += 'color' + '="' + element[property] + '"' : str = '';
          }
          else
            element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      } else if (
        element.validation &&
        element.validation.find(prop => prop.name === property)
      ) {
        let prop = element.validation.find(prop => prop.name === property);
        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === "expression") {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);

         //   console.log('expression or not >', flag);

            property === "required" ?
              str += '[required]="' + flag + '"' :
              str += '[' + prop.name + ']="' + flag + '"';
            // }

          }
          else {
            property === "required" ?
              str += '[required]="' + element[property] + '"' :
              str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
          }
        }
        else {
          property === "required" ?
            (element[property] ? str += 'required' : str = '') :
            element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      } else if (
        element.behavior &&
        element.behavior.find(prop => prop.name === property)
      ) {
        let prop = element.behavior.find(prop => prop.name === property);

        if (prop.variable && prop.variable.variableData) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
         //   console.log('expression or not >', flag);

            str += '[' + prop.name + ']=" ' + flag + ' "'

            // }
            // else
            // console.log('expression not');
          }
          else {

            str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';

          }
        }
        else {
          element[property] ? str += prop.name + '="' + element[property] + '"' : str = '';
        }
      }

      else if (
        element.accessibility &&
        element.accessibility.find(prop => prop.name === property)
      ) {
        let prop = element.accessibility.find(prop => prop.name === property);

        if (prop.variable && prop.variable.variableData && prop.value) {
          //yes the property is bound with a variable
          if (prop.variable.variableType === 'expression') {
            this.exp = '';
            console.log('type of variable data >> >>',typeof(prop.variable.variableData))
            let value = prop.variable.variableData.trim();
            // if(this.checkExpressionOrNot(value)){
            let flag = this.expToHTML(value);
            console.log('expression or not >', flag);

           // str += '[' + prop.name + ']=" ' + flag + ' "'

           if (property === "ariaLabelRadio") {
            str += '[ariaLabel]="' + flag + '"'
          }
           else if (property === "ariaLabel") {
            str += '[aria-label]="' + flag + '"'
          }
           else if (property === "arialabel") {
            str += '[aria-label]="' + flag + '"'
          }
          else if (property === "ariaLabelledby") {
            str += '[aria-labelledby]="' + flag + '"'
          }
          else if (property === "arialabelledby") {
            str += '[aria-labelledby]="' + flag + '"'
          }
          else if (property === "ariaLabelledbyRadio") {
            str += '[ariaLabelledby]="' + flag + '"'
          }
          else if (property === "ariaDescribedby") {
            str += '[aria-describedby]="' + flag + '"'
          }
          else if (property === "ariadescribedby") {
            str += '[aria-describedby]="' + flag + '"'
          }
          else if (property === "ariaDescribedbyRadio") {
            str += '[ariaDescribedby]="' + flag + '"'
          }
          else if (property === "ariaControls") {
            str += '[aria-controls]="' + flag + '"'
          }
          else if (property === "ariaDisabled") {
            str += '[aria-disabled]="' + flag + '"'
          }


           else{
            str += '[' + prop.name + ']="' + flag + '"';
           }

            // }
            // else
            // console.log('expression not');
          }
          else {
            console.log('type of variable data >> >>',typeof(prop.variable.variableData));

            if (property === "ariaLabel") {
              str += '[aria-label]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "arialabel") {
              str += '[aria-label]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelRadio") {
              str += '[ariaLabel]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelledby") {
              str += '[aria-labelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "arialabelledby") {
              str += '[aria-labelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaLabelledbyRadio") {
              str += '[ariaLabelledby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaDescribedby") {
              str += '[aria-describedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariadescribedby") {
              str += '[aria-describedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }

            else if (property === "ariaDescribedbyRadio") {
              str += '[ariaDescribedby]="' + this.parseVariableForBinding(prop.value) + '"'
            }

            else if (property === "ariaHidden") {
              str += '[aria-hidden]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaControls") {
              str += '[aria-controls]="' + this.parseVariableForBinding(prop.value) + '"'
            }
            else if (property === "ariaDisabled") {
              str += '[aria-disabled]="' + this.parseVariableForBinding(prop.value) + '"'
            }

           else{
            str += '[' + prop.name + ']="' + this.parseVariableForBinding(prop.value) + '"';
           }

          }
        }
        else {
          // simple value, no var/exp
          if (property === "ariaLabel") {
            element[property] ? str += 'aria-label="' + element[property] + '"' : str = '';
          }
          else if (property === "arialabel") {
            element[property] ? str += 'aria-label="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelRadio") {
            element[property] ? str += 'ariaLabel="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelledby") {
            element[property] ? str += 'aria-labelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "arialabelledby") {
            element[property] ? str += 'aria-labelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaLabelledbyRadio") {
            element[property] ? str += 'ariaLabelledby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDescribedby") {
            element[property] ? str += 'aria-describedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariadescribedby") {
            element[property] ? str += 'aria-describedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDescribedbyRadio") {
            element[property] ? str += 'ariaDescribedby="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaControls") {
            element[property] ? str += 'aria-controls="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaHidden") {
            element[property] ? str += 'aria-hidden="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaControls") {
            element[property] ? str += 'aria-controls="' + element[property] + '"' : str = '';
          }
          else if (property === "ariaDisabled") {
            element[property] ? str += 'aria-disabled="' + element[property] + '"' : str = '';
          }
          else{
            element[property] ?  str += prop.name + '="' + element[property] + '"' : str = '';
          }


        }
      }


      else {
        // not found in properties
        element[property] ? str += property + '="' + element[property] + '"' : str = '';
      }
    }

    return str.trim();
  }
  addFormControl(field) {
    let str = '';
    if (field.formControl)
      str += `[formControl]="${field.formControl}"`;
    return str.trim();
  }
  addReadonlyAttribute(field) {
    let str = '';
    if (field.readonly) {
      str += 'readonly="' + field.readonly + '"';
    }
    return str.trim();
  }
  addNgIf(field) {
    let str = '';

      let prop=field.properties.find(prop=>prop.name==="ngIF");
      if (field && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"  && prop.variable.variableData!=='' ){
        this.exp = '';
        let value = prop.variable.variableData.trim();
        // if(this.checkExpressionOrNot(value)){
        let flag = this.expToHTML(value);
        str += '*ngIf="' + flag+ '"';
      }
      else if (field && field.ngIF && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable"  && prop.variable.variableData!==null){
        str += '*ngIf="' + prop.variable.variableData.variableName + '"';
      }
      else if(field && field.ngIF){
        str += '*ngIf="' + field.ngIF + '"';
      }

    return str.trim();
  }
  addNgIfTags(field,tagName) {
    let str = '';
      let prop=field.properties.find(prop=>prop.changeableKey === 'ngIF'+tagName);
      if (field && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"  && prop.variable.variableData!=='' ){
        this.exp = '';
        let value = prop.variable.variableData.trim();
        let flag = this.expToHTML(value);
        str += '*ngIf="' + flag+ '"';
      }
      else if (field && field['ngIF'+tagName] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable"  && prop.variable.variableData!==null){
        str += '*ngIf="' + prop.variable.variableData.variableName + '"';
      }
      else if(field && field['ngIF'+tagName]){
        str += '*ngIf="' + field['ngIF'+tagName] + '"';
      }

    return str.trim();
  }
  addSelectTrigger(field) {

    let str = '';
    if (field && field.matSelectTrigger && field.properties.find(prop => prop.name === "matSelectTrigger") &&
      field.properties.find(prop => prop.name === "matSelectTrigger").variable
      && field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData) {
      if (field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableType === "expression") {
        if (field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.indexOf('{{') >= 0
          && field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.expToHTML(field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.trim());
          str += `<mat-select-trigger
          ${this.addStyle(field, 'Trigger')}
          class="${this.getClassFromTag(field.type,'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}"
          ${this.generateEventString(field,'','Trigger')}
          ${this.generateGlobalAttrString(field,'','Trigger')}
          ${this.generateFlexChildString(field,'','Trigger')}
          >{{${ans}}}</mat-select-trigger>`

        }
        else
          str += `<mat-select-trigger
           ${this.generateGlobalAttrString(field,'','Trigger')}
           ${this.generateFlexChildString(field,'','Trigger')}
               ${this.generateEventString(field,'','Trigger')}  ${this.addStyle(field, 'Trigger')}  class="${this.getClassFromTag(field.type,'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">{{${field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData}}}</mat-select-trigger>`
      }
      else str += `<mat-select-trigger
        ${this.generateGlobalAttrString(field,'','Trigger')}
        ${this.generateFlexChildString(field,'','Trigger')}
          ${this.generateEventString(field,'','Trigger')}  ${this.addStyle(field, 'Trigger')}  class="${this.getClassFromTag(field.type,'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">{{${field['matSelectTrigger']}}}</mat-select-trigger>`
    }
    else if (field.matSelectTrigger) {
      str += `<mat-select-trigger
       ${this.generateGlobalAttrString(field,'','Trigger')}
       ${this.generateFlexChildString(field,'','Trigger')}
           ${this.generateEventString(field,'','Trigger')}   ${this.addStyle(field, 'Trigger')}  class="${this.getClassFromTag(field.type,'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">${field.matSelectTrigger}</mat-select-trigger>`;
    }
    return str.trim();
  }
  addLabel(field){
    let str="";
    if(field && field.customLabel){
      str+=`<mat-label ${this.addStyle(field,'Label')}
      class="${this.getClassFromTag(field.type,'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.generateEventString(field,'','Label')}
      ${this.generateGlobalAttrString(field,'','Label')}
      ${this.generateFlexChildString(field,'','Label')}
      >
      ${this.addBindedLabels(field,'customLabel','matFormFieldProperties')}
      </mat-label>`
    }
    return str.trim();
  }
  addLabel1(field) {
    let str = '';
    if (field && field.customLabel && field.matFormFieldProperties.find(prop => prop.name === "customLabel") &&
      field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable
      && field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableType === "expression") {
        if (field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableData.indexOf('{{') >= 0
          && field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.expToHTML(field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableData.trim());
          str += `<mat-label>{{${ans}}}</mat-label>`

        }
        else
          str += `<mat-label>{{${field.matFormFieldProperties.find(prop => prop.name === "customLabel").variable.variableData}}}</mat-label>`
      }
      else str += `<mat-label>{{${field['customLabel']}}}</mat-label>`
    }
    else if (field.customLabel) {
      str += `<mat-label>${field.customLabel}</mat-label>`;
    }
    return str.trim();
  }
  addLabelSelect(field) {
    let str = '';
    if (field.label) {
      str += `<mat-label
      class="${this.getClassFromTag(field.type,'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.addStyle(field,'Label')}
      ${this.generateEventString(field,'','Label')}
      ${this.generateGlobalAttrString(field,'','Label')}
      ${this.generateFlexChildString(field,'','Label')}
      >${this.addBindedLabels(field,"label","matFormFieldProperties")}</mat-label>`;
    }
    return str.trim();
  }
  addCustomeNameAttr(field) {
    //name="${field.customName}"
    let str = "";

    if (field.customName) {
      str += `name="${field.customName}"`;
    }
    return str.trim();
  }
  addAppearanceAttribute(field) {
    let str = '';
    if (field.appearance) {
      str += `appearance="${field.appearance}"`;
    }
    return str.trim();
  }

  addAdvSuffix(field) {
    let str = '';
    let classStrSpan=`${this.addStyle(field,'SpanSuffix')} class="${this.getClassFromTag(field.type,'SpanSuffix')}${field.id} ${field.classSpanSuffix ? field.classSpanSuffix : ''}"`
    if (field.suffixType === 'span') {
    if (field && field.suffixMessage && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableType === "expression") {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}
           ${this.generateGlobalAttrString(field,'','SpanSuffix')}
           ${this.generateFlexChildString(field,'','SpanSuffix')}
           ${this.generateEventString(field,'','SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</span>`
        }
      }
      else {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}
          ${this.generateGlobalAttrString(field,'','SpanSuffix')}
          ${this.generateFlexChildString(field,'','SpanSuffix')}
          ${this.generateEventString(field,'','SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData.variableName} }}</span>`
        }
      }
    }
    else if (field.suffixMessage) {
      if (field.suffixType === 'span') {
        str += `<span matSuffix ${classStrSpan}
          ${this.generateGlobalAttrString(field,'','SpanSuffix')}
          ${this.generateFlexChildString(field,'','SpanSuffix')}
           ${this.generateEventString(field,'','SpanSuffix')}>${field.suffixMessage}</span>`;
      }
    }}
    else if(field.suffixType=='mat-icon'){
      if(field.iconIconSuffix || field.svgIconIconSuffix || field.fontSetIconSuffix || field.fontIconIconSuffix){
        str+=`${this.getIconCodeNested(field,'','','IconSuffix',['matSuffix'],'IconSuffix','input')}`
      }
    }
    return str.trim();
  }


  addAdvPrefix(field) {
    let str = '';
    let classStrIcon=`${this.addStyle(field,'IconPrefix')} class="${this.getClassFromTag(field.type,'IconPrefix')}${field.id} ${field.classIconPrefix ? field.classIconPrefix : ''}"`
    let classStrSpan=`${this.addStyle(field,'SpanPrefix')} class="${this.getClassFromTag(field.type,'SpanPrefix')}${field.id} ${field.classSpanPrefix ? field.classSpanPrefix : ''}"`
    if(field.prefixType=='span'){
    if (field && field.prefixMessage && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableType === "expression") {
          str += `<span matPrefix  ${classStrSpan}
           ${this.generateGlobalAttrString(field,'','SpanPrefix')}
           ${this.generateFlexChildString(field,'','SpanPrefix')}
            ${this.generateEventString(field,'','SpanPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</span>`
      }
    }
    else if (field.prefixMessage) {
      if (field.prefixType === 'span') {
        str += `<span matPrefix  ${classStrSpan}
         ${this.generateGlobalAttrString(field,'','SpanPrefix')}
         ${this.generateFlexChildString(field,'','SpanPrefix')}
         ${this.generateEventString(field,'','SpanPrefix')}>${field.prefixMessage}</span>`;
      } else {
        str += `<mat-icon matPrefix  ${classStrIcon}
        ${this.generateGlobalAttrString(field,'','IconPrefix')}
        ${this.generateFlexChildString(field,'','IconPrefix')}
        ${this.generateEventString(field,'','IconPrefix')}>${field.prefixMessage}</mat-icon>`;
      }
    }}
    else if(field.prefixType=='mat-icon'){
      if(field.iconIconPrefix || field.svgIconIconPrefix || field.fontSetIconPrefix || field.fontIconIconPrefix){
        str+=`${this.getIconCodeNested(field,'','','IconPrefix',['matPrefix'],'IconPrefix','input')}`
      }
    }
    return str.trim();

  }
  addSuffix(field) {
    let str = '';
    let classStrIcon=`${this.addStyle(field,'IconSuffix')} class=" ${this.getClassFromTag(field.type,'IconSuffix')}${field.id} ${field.classIconSuffix ? field.classIconSuffix : ''}"`
    let classStrSpan=`${this.addStyle(field,'SpanSuffix')} class="${this.getClassFromTag(field.type,'SpanSuffix')}${field.id} ${field.classSpanSuffix ? field.classSpanSuffix : ''}"`

    if (field && field.suffixMessage && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableType === "expression") {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}
           ${this.generateGlobalAttrString(field,'','SpanSuffix')}
           ${this.generateFlexChildString(field,'','SpanSuffix')}
           ${this.generateEventString(field,'','SpanSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</span>`
        }
        else {
          str += `<mat-icon matSuffix ${classStrIcon}
          ${this.generateGlobalAttrString(field,'','IconSuffix')}
          ${this.generateFlexChildString(field,'','IconSuffix')}
          ${this.generateEventString(field,'','IconSuffix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "suffixMessage").variable.variableData} }}</mat-icon>`;
        }
      }
      else {
        if (field.suffixType === 'span') {
          str += `<span matSuffix ${classStrSpan}
          ${this.generateGlobalAttrString(field,'','SpanSuffix')}
          ${this.generateFlexChildString(field,'','SpanSuffix')}
          ${this.generateEventString(field,'','SpanSuffix')}>{{ ${field['suffixMessage']} }}</span>`
        }
        else {
          str += `<mat-icon matSuffix ${classStrIcon}
          ${this.generateGlobalAttrString(field,'','IconSuffix')}
          ${this.generateFlexChildString(field,'','IconSuffix')}
          ${this.generateEventString(field,'','IconSuffix')}>{{ ${field['suffixMessage']} }}</mat-icon>`;
        }
      }
    }
    else if (field.suffixMessage) {
      if (field.suffixType === 'span') {
        str += `<span matSuffix ${classStrSpan}
          ${this.generateGlobalAttrString(field,'','SpanSuffix')}
          ${this.generateFlexChildString(field,'','SpanSuffix')}
           ${this.generateEventString(field,'','SpanSuffix')}>${field.suffixMessage}</span>`;
      } else {
        str += `<mat-icon matSuffix ${classStrIcon}
         ${this.generateGlobalAttrString(field,'','IconSuffix')}
         ${this.generateFlexChildString(field,'','IconSuffix')}
          ${this.generateEventString(field,'','IconSuffix')}>${field.suffixMessage}</mat-icon>`;
      }
    }
    return str.trim();
  }
  addPrefix(field) {
    let str = '';
    let classStrIcon=`${this.addStyle(field,'IconPrefix')} class="${this.getClassFromTag(field.type,'IconPrefix')}${field.id} ${field.classIconPrefix ? field.classIconPrefix : ''}"`
    let classStrSpan=`${this.addStyle(field,'SpanPrefix')} class="${this.getClassFromTag(field.type,'SpanPrefix')}${field.id} ${field.classSpanPrefix ? field.classSpanPrefix : ''}"`
    if (field && field.prefixMessage && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableType === "expression") {
        if (field.prefixType === 'span') {
          str += `<span matPrefix  ${classStrSpan}
           ${this.generateGlobalAttrString(field,'','SpanPrefix')}
           ${this.generateFlexChildString(field,'','SpanPrefix')}
            ${this.generateEventString(field,'','SpanPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</span>`
        }
        else {
          str += `<mat-icon matPrefix ${classStrIcon}
             ${this.generateGlobalAttrString(field,'','IconPrefix')}
             ${this.generateFlexChildString(field,'','IconPrefix')}
             ${this.generateEventString(field,'','IconPrefix')}>{{ ${field.matFormFieldProperties.find(prop => prop.name === "prefixMessage").variable.variableData} }}</mat-icon>`;
        }
      }
      else {
        if (field.prefixType === 'span') {
          str += `<span matPrefix  ${classStrSpan}
           ${this.generateGlobalAttrString(field,'','SpanPrefix')}
           ${this.generateFlexChildString(field,'','SpanPrefix')}
           ${this.generateEventString(field,'','SpanPrefix')}>{{ ${field['prefixMessage']} }}</span>`
        }
        else {
          str += `<mat-icon matPrefix  ${classStrIcon}
              ${this.generateGlobalAttrString(field,'','IconPrefix')}
              ${this.generateFlexChildString(field,'','IconPrefix')}
              ${this.generateEventString(field,'','IconPrefix')}>{{ ${field['prefixMessage']} }}</mat-icon>`;
        }
      }
    }
    else if (field.prefixMessage) {
      if (field.prefixType === 'span') {
        str += `<span matPrefix  ${classStrSpan}
         ${this.generateGlobalAttrString(field,'','SpanPrefix')}
         ${this.generateFlexChildString(field,'','SpanPrefix')}
         ${this.generateEventString(field,'','SpanPrefix')}>${field.prefixMessage}</span>`;
      } else {
        str += `<mat-icon matPrefix  ${classStrIcon}
        ${this.generateGlobalAttrString(field,'','IconPrefix')}
        ${this.generateFlexChildString(field,'','IconPrefix')}
        ${this.generateEventString(field,'','IconPrefix')}>${field.prefixMessage}</mat-icon>`;
      }
    }
    return str.trim();

  }
  markupGenerator(field,type?) {
    console.log('markupGenerator ===>>', field);
    if(field && field.value){
      if (["tree","flexLayout", "grid", "panelContent", "panelActions", "panelHeader", "panelTitle","panelDescription","card","cardContent",
      "cardAction","cardFooter","cardHeader","cardGroup","accordion","toolbar","toolbarRow","matExpansionPanel",
      "stepper","step", ,"sideNav","sideNavContainer","sideNavLeft","sideNavRight","tabGroup","tab", "matList", "dialog","matDialogActions","matDialogTitle","matDialogContent",
        "tabContent", "tabLabel", "nav", "calendar"].includes(field.type)){
      var str = '';
      for(let i = 0; i < field.value.length; i++) {
        console.log('markup genrator',field);

      if(field.value[i].nodeName=='#comment'){

       str+=`\n<!--${field.value[i].nodeValue}-->`
       }
       else if(field.type=='stepper' && type==="stepperFormControl"){
          str += this.getFieldCode(field.value[i],'form',`${field.formControl || (field.type + field.id)}`,type,field.formControl);
        }
        else if((field.type=='step' && field.stepControl && (type=='form' || type=='stepperFormControl')) || (field.type=="step" && field.formControl)){
          str += this.getFieldCode(field.value[i],'form',`${field.formControl || (field.type + field.id)}`,type,field.formControl);
        }
        else if(field.type=='step'){
          str += this.getFieldCode(field.value[i],'',`${field.customName || (field.type + field.id)}`);
        }
        else if(field.type=='tabGroup' || field.type=='toolbar'){
          str += this.getFieldCode(field.value[i],type,`${field.formControl || (field.type + field.id)}`);
      }

        else
        str += this.getFieldCode(field.value[i],type,`${field.customName || (field.type + field.id)}`);

      }
      return str.trim();
    }
    else if(field.type==="form"){
      var str = '';
      for(let i = 0; i < field.value.length; i++) {
        console.log('markup genrator',field);
        if(field.value[i].nodeName=='#comment'){
          str+=`\n<!--${field.value[i].nodeValue}-->`
        }
        else{
        str += this.getFieldCode(field.value[i],'form',`${field.customName || (field.type + field.id)}`);
        // if(str==="undefined"){
        //   return '';
        // }
      }}
      return str.trim();
    }
    }
    else{
    return '';
    }
  }
  addMatHint(field) {
    let str = '';
    let classStr=`class="${this.getClassFromTag(field.type,'MatHint')}${field.id} ${field.classMatHint ? field.classMatHint : ''}" ${this.addStyle(field,'MatHint')}    `
    if (field && field.hintMessage && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData) {
      if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableType === "expression") {
        if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('{{') >= 0
          && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('}}') >= 0) {
          let ans = this.expToHTML(field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.trim());
          str += `<mat-hint ${classStr}
              ${this.generateGlobalAttrString(field,'','MatHint')}
              ${this.generateFlexChildString(field,'','MatHint')}
              ${this.generateEventString(field,'','MatHint')}>{{${ans}}}</mat-hint>`

        }
        else
          str += `<mat-hint ${classStr}
             ${this.generateGlobalAttrString(field,'','MatHint')}
             ${this.generateFlexChildString(field,'','MatHint')}
              ${this.generateEventString(field,'','MatHint')}>{{${field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData}}}</mat-hint>`
      }
      else str += `<mat-hint ${classStr}
       ${this.generateGlobalAttrString(field,'','MatHint')}
       ${this.generateFlexChildString(field,'','MatHint')}
         ${this.generateEventString(field,'','MatHint')}>{{${field['hintMessage']}}}</mat-label>`

    }
    else if (field.hintMessage) {
      str += `<mat-hint ${classStr}
        ${this.generateGlobalAttrString(field,'','MatHint')}
        ${this.generateFlexChildString(field,'','MatHint')}
         ${this.generateEventString(field,'','MatHint')}> ${field.hintMessage}</mat-hint>`;
    }
    return str.trim();

  }


  generateFormGroupStr(field,type) {
    var str = '';
    if (field.formControl && type===''){
      str += `[formGroup]= "${field.formControl || (field.type + field.id)}"`;
    }
    if(field.formControl && (type === 'form' || type === 'step') ){
      str += `formGroupName = "${field.formControl || (field.type + field.id)}"`;

    }
    return str.trim();
  }

  generateNgModel(field) {
    var str = '';
    if (field.variable) {
      if (field.variable.variableType === 'exVariable') {
        str += ` [(ngModel)]="${field.variable.variableData.variableName}" name="${field.variable.variableData.variableName}"`;
      }
    }
    return str.trim();
  }
  getColumnArrayName(field, property) {
    var str = '';
    let prop = field.properties.find(p=>p.name===property)
    if (field[property] && prop) {
      if(prop && prop.variable && prop.variable.variableData!=='' &&
      prop.variable.variableType==="expression"){
        let value = this.expToHTML(prop.value);
        return value;
      }
      else if(prop && prop.variable && prop.variable.variableData &&
        prop.variable.variableType==="exVariable"){
          let value = this.expToHTML(prop.value);
          return value;
        } else{
          return field[property];
        }

    }
    return str.trim();
  }
  bindKeyStr(field) {
    var str = '';
    if (field.variable) {
      if (field.variable.variableType === 'dbVariable') {
        str += field.variable.variableName + 'bindIds' + "[j]['keyValue']";
      } else {
        if (field.variable.variableType === 'exVariable') {
          if (field.variable.variableData && field.variable.variableData.variableName)
            str += field.variable.variableData.variableName + 'bindIds' + "[j]['keyValue']";
        } else if (field.variable.variableType === 'serviceVariable') {
          str += "column";
        }
      }
    }
    return str.trim();
  }
  setdataSourceVariable(field) {
    var str = '';
     // let prop= field.properties.find(p=>p.name==="dataSource")
    if(field.dataSource){
      str=this.returnbindedAttribute(field,"dataSource","properties","dataSource")
  }

    return str.trim();
}
  getStrDisplay(data,property){
    let str="";
    let options = data.properties.find(prop=>prop.name=== 'options');
    let prop = data.properties.find(prop=>prop.name===property);
    if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable" && prop.variable.variableData.variableName){
      //binded
      str = `item[${data[property]}]`;
    }
    else if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable" && prop.variable.variableData.variableName){
      //binded with expression
      let flag=this.expToHTML(prop.variable.variableData)
      if(flag.includes('item')){
        str = flag;
      }
      else{
        str = `item[${flag}]`;
      }
    }
    else if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"){
      //binded
      str = data[property];
    }
    // else if(data && data[property]){
    //   str = `item['${data[property]}']`
    // }
    else if(data && (data[property]===null || data[property]==='' || !data[property])){

      str = `item`
    }
    else if(data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')){

      str = data[property]
    }
    return str.trim();
  }
  getStrValue(data,property){
    let str="";
    let options = data.properties.find(prop=>prop.name=== 'options');
    let prop = data.properties.find(prop=>prop.name===property);
    if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable" && prop.variable.variableData.variableName){
      //binded
      str = `[value]="item[${data[property]}]"`;
    }
    else if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable" && prop.variable.variableData.variableName){
      //binded with expression
      let flag=this.expToHTML(prop.variable.variableData)
      if(flag.includes('item')){
        str = `[value]=${flag}`
      }
      else{
        str = `[value]="item[${flag}]"`;
      }
    }
    else if(data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"){
      str = `[value]="${data[property]}"`
    }
    else if(data && (data[property] !== null || data[property] !=='' || data[property] ) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')){
      str = `[value]="${data[property]}"`
    }
    else if(data && (data[property]===null || data[property]==='' || !data[property] )){
      str = `[value]="item"`
    }
    return str.trim();
  }
  getStrProp(data, property, display) {
    let str = "";
    let options = data.properties.find(prop => prop.name === 'options');
    let prop = data.properties.find(prop => prop.name === property);
    if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded
      str = `[${display}]="item[${data[property]}]"`;
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable" && prop.variable.variableData.variableName) {
      //binded with expression
      let flag = this.expToHTML(prop.variable.variableData)
      if (flag.includes('item')) {
        str = `[${display}]=${flag}`
      }
      else {
        str = `[${display}]="item[${flag}]"`;
      }
    }
    else if (data && data[property] && prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression") {
      str = `[${display}]="${data[property]}"`
    }
    else if (data && (data[property] !== null || data[property] !== '' || data[property]) && (options.variable.variableData.variableType == 'objectStructured' || options.variable.variableData.variableType == 'objectJson')) {
      str = `[${display}]="${data[property]}"`
    }
    return str.trim();
  }
  createOptGroupOROptionsStr(data,type){
    let html="";
    if(data.matOptGroup && data.matOptGroup.length>0){
      let index=data.properties.findIndex(prop => prop.changeableKey==='matOptGroup')
      let index2=data.properties.findIndex(prop => prop.changeableKey==='optGroupLabel')
      let index3=data.properties.findIndex(prop => prop.changeableKey==='optGroupDisable')

      html=`<mat-optgroup
      class="${this.getClassFromTag(data.type,'OptGroup')}${data.id} ${data.classOptGroup ? data.classOptGroup : ''}"
      ${this.addStyle(data,'OptGroup')}
      ${this.generateEventString(data,'','OptGroup')}
      ${this.generateGlobalAttrString(data,'','OptGroup')}
      ${this.generateFlexChildString(data,'','OptGroup')}
      *ngFor="let group of ${data.properties[index].variable.variableData.variableName}"
        ${data.optGroupLabel ? (`[label]="${data.optGroupLabel}"`):''}
        ${data.optGroupDisable ? `[disabled]="${data.optGroupDisable}"`:''}>
      ${this.getGroupOptions(data,type)}
      </mat-optgroup>`    }
    if(!data.matOptGroup){
      let variableData = data.properties.find(prop => prop.changeableKey === 'options')?.variable?.variableData;
      if( type==='select' && data.name !=='radioButton' &&
          ( variableData?.targetAction === "serviceVariable" || variableData?.targetAction === "restApi" )){
        html = `<mat-option
        class="${this.getClassFromTag(data.type,'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.addStyle(data,'Options')}
        ${this.generateEventString(data, '', 'Options')}
        ${this.generateGlobalAttrString(data, '', 'Options')}
        ${this.generateFlexChildString(data, '', 'Options')}
        ${this.getStrValue(data, 'selectedValueKey')}
        *ngFor="let item of ${variableData.variableName}"
        ${this.getStrProp(data, 'customIdOptions', 'id')}
        ${this.getStrProp(data, 'disabledOptions', 'disabled')}
        >{{${this.getStrDisplay(data, 'optionDisplayKey')}}}</mat-option>`;
    }
    if(type==='radio'&& data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction==="serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction==="restApi")){
      let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      html = `<mat-radio-button
      ${this.returnExpressionAttribute(data, 'ariaLabelRadio')}
      ${this.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
      ${this.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
      ${this.generateEventString(data,'','')}
      ${this.generateGlobalAttrString(data,'','')}
      ${this.generateFlexChildString(data,'','')}
      class="${this.getClassFromTag('radioButton','')}${data.id} ${data.class ? data.class : ''}"
      ${this.addStyle(data,'')}
      ${this.getStrValue(data,'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.generateEventString(data,'RadioButton','')} >{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-radio-button>`;
    }
    else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
      let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      if (type == 'select') {
        html = `<mat-option
        class="${this.getClassFromTag(data.type,'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.addStyle(data,'Options')}
        *ngFor="let item of ${optionss}"
        ${this.generateEventString(data,'','Options')}
        ${this.generateGlobalAttrString(data,'','Options')}
        ${this.generateFlexChildString(data,'','Options')}
        ${this.getStrProp(data, 'customIdOptions', 'id')}
        ${this.getStrProp(data, 'disabledOptions', 'disabled')}
        ${this.getStrValue(data, 'selectedValueKey')} >{{${this.getStrDisplay(data, 'optionDisplayKey')}}}</mat-option>`;
      }
     else if (type == 'radio') {
        html = `<mat-radio-button
        ${this.returnExpressionAttribute(data, 'ariaLabelRadio')}
        ${this.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
        ${this.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
        ${this.generateEventString(data,'','')}
        ${this.generateGlobalAttrString(data,'','')}
        ${this.generateFlexChildString(data,'','')}
        class="${this.getClassFromTag('radioButton','')}${data.id} ${data.class ? data.class : ''}"
        ${this.addStyle(data,'')}
        ${this.getStrValue(data,'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.generateEventString(data, 'RadioButton','')} >{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-radio-button>`;
      }
    }}
    return html;
  }
  getGroupOptions(data,type){
    let html='';
      if(type==='select'&& data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction==="serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction==="restApi")){
        let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
        let opt=data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
        html = `<mat-option
        class="${this.getClassFromTag(data.type,'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.addStyle(data,'Options')}
        ${this.generateEventString(data,'','Options')}
        ${this.generateGlobalAttrString(data,'','Options')}
        ${this.generateFlexChildString(data,'','Options')}
        ${this.getStrValue(data,'selectedValueKey')}  *ngFor="let item of group[${optionss?optionss:"'"+opt+"'"}]">{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-option>`;
      }
      else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
        let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      let opt=data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
        if (type == 'select') {
          html = `<mat-option
          class="${this.getClassFromTag(data.type,'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
          ${this.addStyle(data,'Options')}
          ${this.generateEventString(data,'','Options')}
          ${this.generateGlobalAttrString(data,'','Options')}
          ${this.generateFlexChildString(data,'','Options')}
          ${this.getStrValue(data,'selectedValueKey')} *ngFor="let item of group[${optionss?optionss:"'"+opt+"'"}]">{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-option>`;
        }

      }
      return html;
    }


  addLabelButton(field) {
    let str = '';
    if(field && field.label){
     str+=` ${this.addBindedLabels(field,"label","properties")}`;
    }
    return str.trim();
  }
  createTile(gridControl) {
    if (gridControl.type !== 'grid') {
      return '';
    }
    let gridTile = '';
    gridControl.value.forEach(tile => {
      gridTile += `
                    <mat-grid-tile colspan="${tile.cols}" rowspan="${tile.rows}">
                      ${this.createControl(tile)}
                    </mat-grid-tile>
                  `;
    });
    return gridTile;
  }

  createControl(tileData) {
    let controlHTML = '';
    tileData.value.forEach(control => {
    controlHTML += this.matData(control,'','')[control.type];
    });
    return controlHTML;
  }

  eventObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown','onKeyDownMatFormField', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll',
    'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'dateInput', 'dateChange','compareWith','onSubmit','contentChanged','backdropClick',
    'openedChange', 'selectionChange', 'closed', 'optionSelected',
    'optionActivated', 'changeR','changeC','changeChip','interacted', 'changeT','toggleChange',"menuOpened", 'menuClosed'
   
  ];
  chipAutoEventObj = ['optionSelectedChip']
  tabGroupEventObj = ['focusChange','selectedIndexChange','selectedTabChange','animationDone',];
  navGroupEventObj = [ 'indexFocused','selectFocusedIndex']
  paginationEventObj = ['page']
  leftSideNavObj = ['closedStartLeft','onPositionChangedLeft','openedChangeLeft','openedStartLeft']
  rightSideNavObj = ['closedStartRight','onPositionChangedRight','openedChangeRight','openedStartRight']
  pickerEventObj = ['closedStream', 'openedStream', 'monthSelected', 'yearSelected', 'viewChanged'];
  rangePickerEventObj = ['closedStreamDateRangePicker', 'openedStreamDateRangePicker', 'monthSelectedDateRangePicker', 'yearSelectedDateRangePicker', 'viewChangedDateRangePicker'];
  startDateEventObj = [
    'dateInputStart', 'dateChangeStart'
  ]
  datePickerInputEventObj = [
    'dateInputInput', 'dateChangeInput'
  ]
  radioEventObj = ['changeRadio',]
  groupEventObj = ['changeRadioG',]
  toggleEventObj = ['changeT','toggleChange']
  endDateEventObj = [
    'dateInputEnd', 'dateChangeEnd'
  ]
  matChipObj = [
    'destroyed','removed','selectionChangeChip'
  ]
  matMenuObj = [
    'menuClosed','menuOpened'
  ]
  matchipInputObj = [
    'matChipInputTokenEnd'
  ]
  expansionObj = ['afterCollapse','afterExpand','closedE','destroyed','openedE'
  ];
  stepperObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange','animationDone', "menuOpened", 'menuClosed'
  ];
  stepObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange','animationDone','interacted', "menuOpened", 'menuClosed'
  ];
  globalObj = ['customName','customLabel','forForm','accessKey','dirname','lang','translate']
  generateOutputs(field){
    let str="";
    if(field.outputs && field.outputs.length>0){
      field.outputs.forEach(output => {
        if(output.value && field[output.name])
        str+=`(${output.name})="${field[output.name].name}(${this.getParamValues(output.value)})" `
      });
    }
    return str.trim();
  }
  generateGlobalAttrString(field,subType,tagName){
    let str = '';
    let globalProp = [];
    field.properties.forEach(prop => {
      if (prop.propType == 'globalProp' || (prop.propType==='attribute' && field?.type=='icon')) {
        globalProp.push(prop);
      }
    })
    for (let i = 0; i < globalProp.length; i++) {
      if (tagName !== '') {
        let key = globalProp[i].name + tagName
        if (field[key] && globalProp[i].globalType) {
          if (key === globalProp[i].changeableKey){
            if (this.globalObj.includes(globalProp[i].name)) {
              if (field[key] && this.globalTags(globalProp[i].name)) {
                str += " " + (this.globalTags(globalProp[i].name) + '= "' + field[key] + '"');
              }
            }
            else if(globalProp[i].name === 'dataAttr'){

              str += `data-${field['dataAttr' + tagName]}="${field['dataValue'+ tagName]}"`;
            }
            else if(globalProp[i].name === 'customId'){
              str += `id="${field['customId' + tagName] ? field['customId' + tagName] : field.id ? field.id : ''}"`;
            }
            else if(globalProp[i].name === 'ngIF'){
             str += this.addNgIfTags(field,tagName)
            }
            else if(globalProp[i].name === 'title'){
              str +=   this.returnbindedAttributeTags(field,"title","properties","title",tagName);
            }
            else if(globalProp[i].name === 'tabindex'){
              str +=   this.returnbindedAttributeTags(field,"tabindex","properties","tabindex",tagName);
            }
            else if(globalProp[i].name === 'dirname'){
              str +=   this.returnbindedAttributeTags(field,"dirname","properties","dirname",tagName);
            }
            else if(globalProp[i].name === 'spellcheck'){
              str +=   this.returnbindedAttributeTags(field,"spellcheck","properties","spellcheck",tagName);
            }
          }
        }
      }
      else {
        let key = globalProp[i].name
        if (field[key]) {
          if (key === globalProp[i].changeableKey) {
            if (this.globalObj.includes(globalProp[i].name)) {
              if (field[key] && this.globalTags(globalProp[i].name)) {
                str += " " + (this.globalTags(globalProp[i].name) + '= "' + field[key] + '"');
              }
            }
            else if(globalProp[i].name === 'dataAttr'){

              str += `data-${field.dataAttr}="${field.dataValue}"`;
            }
            else if(globalProp[i].name === 'customId'){
              str += `id="${field.customId ? field.customId : field.id ? field.id : ''}"`;
            }
            else if(globalProp[i].name === 'ngIF'){
              str += this.addNgIfTags(field,tagName)
             }
             else if(globalProp[i].name === 'title'){
              str +=  this.returnbindedAttribute(field,"title","properties","title");
            }
            else if(globalProp[i].name === 'tabindex'){
              str +=   this.returnbindedAttribute(field,"tabindex","properties","tabindex");
            }
            else if(globalProp[i].name === 'dirname'){
              str +=  this.returnbindedAttribute(field,"dirname","properties","dirname");
            }
            else if(globalProp[i].name === 'spellcheck'){
              str +=  this.returnbindedAttribute(field,"spellcheck","properties","spellcheck");
            }
          }
        }
      }
    }
    return str.trim();
  }
  generateFlexChildString(field,subType,tagName){
    let str = '';
    let flexProp = [];
    field.properties.forEach(prop => {
      if (prop.propType.includes('containerfxFlex') && prop.flexType !== undefined) {
        flexProp.push(prop);
      }
    })
    console.log('flex props for all tags', flexProp)
    for (let i = 0; i < flexProp.length; i++) {
      if (tagName !== '') {
        let key = flexProp[i].name + tagName
        if (field[key] && flexProp[i].flexType) {
          if (key === flexProp[i].changeableKey){
            str += this.addFlexChildTagsCode(field,flexProp[i].name,tagName);
          }
        }
      }
      else {
        let key = flexProp[i].name
        if (field[key]) {
          if (key === flexProp[i].changeableKey) {
            str += this.addFlexChildTagsCode(field,flexProp[i].name,tagName);
          }
        }
      }
    }
    return str.trim();
  }
  generateEventString(field, subtype, tagName) {

    let str = '';
    if (subtype === '' || subtype === null) {
      let eventProp = [];
      field.properties.forEach(prop => {
        if (prop.type == 'events') {
          eventProp.push(prop);
        }
      })
      for (let i = 0; i < eventProp.length; i++) {
        if (tagName !== '') {
          let key = eventProp[i].name + tagName
          if (field[key]) {
            if (key === eventProp[i].changeableKey){
              let eventKeys = Object.keys(this.events(''));
              if (eventKeys.includes(eventProp[i].name)) {
                if (field[key] && this.events(eventProp[i].name)) {
                  str += " " + (this.events(eventProp[i].name) + '= "' + field[key].name) + `(${this.getParamValues(field[key])})"`;
                }
              }
            }
          }
          else if(eventProp[i].eventType === 'Anchor' && eventProp[i].value.name !== null){
            if (eventProp[i].changeableKey && eventProp[i].value.name !== null){
            if (this.eventObj.includes(eventProp[i].name)) {
              if (eventProp[i].value && this.events(eventProp[i].name)) {
                str += " " + (this.events(eventProp[i].name) + '= "' + eventProp[i].value.name) + `(${this.getParamValues(eventProp[i].value)})"`;
              }
            }
          }
        }
        }
        else {
          let key = eventProp[i].name
          if (field[key]) {
            if (key === eventProp[i].changeableKey) {
              let eventKeys = Object.keys(this.events(''));
              if (eventKeys.includes(eventProp[i].name)) {
                if (field[key] && this.events(eventProp[i].name)) {

                  str += " " + (this.events(eventProp[i].name) + '= "' + field[key].name) + `(${this.getParamValues(field[key])})"`;
                }
              }
            }
          }
        }
      }
    }
    else {
      var objKeys = Object.keys(field)
      for (let i = 0; i < objKeys.length; i++) {
        if (subtype === "expansion") {
          if (this.expansionObj.includes(objKeys[i])) {

            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "datePicker") {
          if (this.pickerEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "dateRangePicker") {
          if (this.rangePickerEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "datePickerInput") {
          if (this.datePickerInputEventObj.includes(objKeys[i]) || this.eventObj.includes(objKeys[i]) ) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "matTable") {
          if (this.paginationEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "sideNavLeft") {
          if (this.leftSideNavObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "sideNavRight") {
          if (this.rightSideNavObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chip") {
          if (this.matChipObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "menu") {
          if (this.matMenuObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chipInput") {
          if (this.matchipInputObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "stepper") {
          if (this.stepperObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "step") {
          if (this.stepObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "chipInput") {
          if (this.matchipInputObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "startDate") {
          if (this.startDateEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "endDate") {
          if (this.endDateEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "RadioGroup") {
          if (this.groupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "RadioButton") {
          if (this.radioEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "TabGroup") {
          if (this.tabGroupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "NavGroup") {
          if (this.navGroupEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
        else if (subtype === "ChipAutocomplete") {
          if (this.chipAutoEventObj.includes(objKeys[i])) {
            if (field[objKeys[i]] && this.events(objKeys[i])) {
              str += " " + (this.events(objKeys[i]) + '= "' + field[objKeys[i]].name) + `(${this.getParamValues(field[objKeys[i]])})"`;
            }
          }
        }
      }
    }
    return str.trim();
  }
  getParamValues(field){
    return field?.parameters?.join(',') || '';
  }
  events(data, tagName?) {
    var eventObj = {
      onClick: '(click)',
      onDbClick: '(dbclick)',
      onMouseDown: '(mousedown)',
      onMouseUp: '(mouseup)',
      onMouseOver: '(mouseover)',
      onMouseOut: '(mouseout)',
      onMouseMove: '(mousemove)',
      onKeyDown: '(keydown)',
      onKeyDownMatFormField:'(keydown)',
      onKeyUp: '(keyup)',
      onChange: '(selectionchange)',
      onInputChange: '(change)',
      onCheckboxChange: '(change)',
      onKeyPress: '(keypress)',
      onMouseWheel: '(mousewheel)',
      onIndeterminateChange: '(indeterminatechange)',
      toggleChange: '(togglechange)',
      onBlur: '(blur)',
      onFocus: '(focus)',
      onInput: '(input)',
      onCopy: '(copy)',
      onCut: '(cut)',
      onPaste: '(paste)',
      onDrag: '(drag)',
      compareWith:'(compareWith)',
      onDragEnd: '(dragend)',
      onDragEnter: '(dragenter)',
      onDragLeave: '(dragleave)',
      onDragOver: '(dragover)',
      onDragStart: '(dragstart)',
      onDragDrop: '(drop)',
      onScroll: '(scroll)',
      oncontextmenu: '(contextmenu)',
      oninvalid: '(invalid)',
      menuOpened: '(menuOpened)',
      menuClosed: '(menuClosed)',
      onSearch: '(search)',
      onSelect: '(select)',
      dateChange: '(dateChange)',
      dateInputInput: '(dateInput)',
      dateInput: '(dateInput)',
      dateChangeInput: '(dateChange)',
      dateChangeStart: '(dateChange)',
      dateChangeEnd: '(dateChange)',
      dateInputStart: '(dateInput)',
      dateInputEnd: '(dateInput)',
      viewChanged: '(viewChanged)',
      openedStream: '(openedStream)',
      closedStream: '(closedStream)',
      monthSelected: "(monthSelected)",
      yearSelected: "(yearSelected)",
      viewChangedDateRangePicker: '(viewChanged)',
      openedStreamDateRangePicker: '(openedStream)',
      closedStreamDateRangePicker: '(closedStream)',
      monthSelectedDateRangePicker: "(monthSelected)",
      yearSelectedDateRangePicker: "(yearSelected)",
      destroyed:"(destroyed)",
      removed:"(removed)",
      selectionChange:"(selectionChange)",
      selectionChangeChip:"(selectionChange)",
      matChipInputTokenEnd:'(matChipInputTokenEnd)',
      afterCollapse: "(afterCollapse)",
      afterExpand:"(afterExpand)",
      closed:"(closed)",
      closedE:"(closed)",
      opened:"(opened)",
      openedE : '(opened)',
      openedEx : '(opened)',
      changeRadio: '(change)',
      changeRadioG: '(change)',
      animationDone:"(animationDone)",
      interacted:"(interacted)",
      onSubmit:"(ngSubmit)",
      contentChanged:"(contentChanged)",
      backdropClick:"(backdropClick)",
      closedStartLeft:"(closedStart)",
      openedStartLeft:"(openedStart)",
      onPositionChangedLeft:"(onPositionChanged)",
      openedChangeLeft:"(openedChange)",
      openedChange : '(openedChange)',
      optionActivated: '(optionActivated)',
      changeR : '(change)',
      optionSelected : '(optionSelected)',
      optionSelectedChip : '(optionSelected)',
      closedStartRight:"(closedStart)",
      openedStartRight:"(openedStart)",
      onPositionChangedRight:"(onPositionChanged)",
      openedChangeRight:"(openedChange)",
      page:"(page)",
      changeC: "(change)",
      changeT:"(change)",
      changeChip: "(change)",
      focusChange:"(focusChange)",
      selectedIndexChange:"(selectedIndexChange)",
      selectedTabChange:"(selectedTabChange)",
      indexFocused:"(indexFocused)",
      selectFocusedIndex:"(selectFocusedIndex)",
      toolPanelVisibleChanged:"(toolPanelVisibleChanged)",
      pasteStart:"(pasteStart)",
      pasteEnd:"(pasteEnd)",
      columnVisible:"(columnVisible)",
      columnPinned:"(columnPinned)",
      columnResized:"(columnResized)",
      columnMoved:"(columnMoved)",
      columnValueChanged:"(columnValueChanged)",
      columnPivotModeChanged:"(columnPivotModeChanged)",
      columnPivotChanged:"(columnPivotChanged)",
      columnGroupOpened:"(columnGroupOpened)",
      newColumnsLoaded:"(newColumnsLoaded)",
      gridColumnsChanged:"(gridColumnsChanged)",
      displayedColumnsChanged:"(displayedColumnsChanged)",
      virtualColumnsChanged:"(virtualColumnsChanged)",
      columnEverythingChanged:"(columnEverythingChanged)",
      componentStateChanged:"(componentStateChanged)",
      cellValueChanged:"(cellValueChanged)",
      cellEditRequest:"(cellEditRequest)",
      rowValueChanged:"(rowValueChanged)",
      cellEditingStarted:"(cellEditingStarted)",
      cellEditingStopped:"(cellEditingStopped)",
      rowEditingStarted:"(rowEditingStarted)",
      rowEditingStopped:"(rowEditingStopped)",
      filterOpened:"(filterOpened)",
      filterChanged:"(filterChanged)",
      filterModified:"(filterModified)",
      chartCreated:"(chartCreated)",
      chartRangeSelectionChanged:"(chartRangeSelectionChanged)",
      chartOptionsChanged:"(chartOptionsChanged)",
      chartDestroyed:"(chartDestroyed)",
      cellKeyDown:"(cellKeyDown)",
      cellKeyPress:"(cellKeyPress)",
      gridReady:"(gridReady)",
      firstDataRendered:"(firstDataRendered)",
      gridSizeChanged:"(gridSizeChanged)",
      modelUpdated:"(modelUpdated)",
      virtualRowRemoved:"(virtualRowRemoved)",
      viewportChanged:"(viewportChanged)",
      bodyScroll:"(bodyScroll)",
      bodyScrollEnd:"(bodyScrollEnd)",
      dragStarted:"(dragStarted)",
      dragStopped:"(dragStopped)",
      paginationChanged:"(paginationChanged)",
      rowDragEnter:"(rowDragEnter)",
      rowDragMove:"(rowDragMove)",
      rowDragLeave:"(rowDragLeave)",
      rowDragEnd:"(rowDragEnd)",
      columnRowGroupChanged:"(columnRowGroupChanged)",
      rowGroupOpened:"(rowGroupOpened)",
      pinnedRowDataChanged:"(pinnedRowDataChanged)",
      expandOrCollapseAll:"(expandOrCollapseAll)",
      rowDataChanged:"(rowDataChanged)",
      rowDataUpdated:"(rowDataUpdated)",
      asyncTransactionsFlushed:"(asyncTransactionsFlushed)",
      cellClicked:"(cellClicked)",
      cellDoubleClicked:"(cellDoubleClicked)",
      cellFocused:"(cellFocused)",
      cellMouseOver:"(cellMouseOver)",
      cellMouseOut:"(cellMouseOut)",
      cellMouseDown:"(cellMouseDown)",
      rowClicked:"(rowClicked)",
      rowDoubleClicked:"(rowDoubleClicked)",
      rowSelected:"(rowSelected)",
      selectionChanged:"(selectionChanged)",
      cellContextMenu:"(cellContextMenu)",
      rangeSelectionChanged:"(rangeSelectionChanged)",
      sortChanged:"(sortChanged)"
    }
    if(data===''){
      return eventObj;
    }
    return eventObj[data];
  }
  globalTags(data){
    var globalObj = {
      dir: 'dir',
      // title: 'title',
      // spellcheck:'spellcheck',
      // tabindex:'tabindex',
      // dirname:'dirname',
      lang:'lang',
      translate:'tarnslate',
      forForm:'form',
      accessKey:'accessKey',
      customName:'name',
    }
    return globalObj[data];
  }
  getMatListCode(field, type, formGroup): string {
    let ObjType = field.objectType;
    if (ObjType == 'simple') {
      return this.getSimepleListCode(field, type, formGroup);
    }
    else if (ObjType == 'selection') {
      return this.getSelectionListCode(field, type, formGroup);
    }
    else if (ObjType == 'action') {
      return this.getActionListCode(field, type, formGroup);
    }
    else if (ObjType == 'navigation') {
      return this.getNavListCode(field, type, formGroup);
    }
  }
  getSimepleListCode(field, type, formGroup) {
    let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
    let html;
    let tag = {
      parent: '',
      child: 'MatListItem',
    }
    debugger;
    if (field.options && field.options.length > 0) {

      html = `
       <mat-list 
       class="${this.getClassFromTag('matList', '')}${field.id} ${field.class ? field.class : ''}"
       ${this.addStyle(field, '')}
       ${this.generateEventString(field, '', '')}
       ${this.generateGlobalAttrString(field, '', '')}
       ${this.generateFlexChildString(field, '', '')}
       ${this.addfxLayoutCardRes(field,"")}
       ${this.addfxLayoutAlignCardRes(field,"")}
       ${this.addTemplateRefAttr(field)}
       ${this.returnbindedAttribute(field, 'disableRipple', 'properties', 'disableRipple')}
       ${this.returnbindedAttribute(field, 'dense', 'properties', 'dense')}
       ${this.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
       ${this.addHideRequireMarkerAtteribute(field)}
       >
      <mat-list-item
       class="${this.getClassFromTag('matList', 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
       ${this.addStyle(field, 'MatListItem')}
       *ngFor="let item of ${optionss}"
       ${this.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
       ${this.returnbindedAttribute(field, 'roleMatListItem', 'accessibility', 'role')}
       
 
 >${this.getListOption(field, tag)}
 ${this.markupGenerator(field)}
 </mat-list-item>

</mat-list>
       `
    }
    else {
      html = `
        <mat-list 
        class="${this.getClassFromTag('matList', '')}${field.id} ${field.class ? field.class : ''}"
        ${this.addStyle(field, '')}
        ${this.generateEventString(field, '', '')}
        ${this.generateGlobalAttrString(field, '', '')}
        ${this.generateFlexChildString(field, '', '')}
        ${this.addTemplateRefAttr(field)}
        ${this.addfxLayoutCardRes(field,"")}
        ${this.addfxLayoutAlignCardRes(field,"")}
        ${this.returnbindedAttribute(field, 'disableRipple', 'properties', 'disableRipple')}
        ${this.returnbindedAttribute(field, 'dense', 'properties', 'dense')}
        ${this.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
        ${this.addHideRequireMarkerAtteribute(field)}
        >
        <mat-list-item 
        class="${this.getClassFromTag('matList', 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
        ${this.addStyle(field, 'MatListItem')}
        ${this.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
        ${this.returnbindedAttribute(field, 'roleMatListItem', 'accessibility', 'role')}
        >Item 1</mat-list-item>
        <mat-list-item class="${this.getClassFromTag('matList', 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
        ${this.addStyle(field, 'MatListItem')}
        ${this.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
        ${this.returnbindedAttribute(field, 'roleMatListItem', 'accessibility', 'role')} >Item 2</mat-list-item>
        <mat-list-item 
        class="${this.getClassFromTag('matList', 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
        ${this.addStyle(field, 'MatListItem')}
        ${this.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
        ${this.returnbindedAttribute(field, 'roleMatListItem', 'accessibility', 'role')}
        >Item 3</mat-list-item>
      </mat-list>
        `
    }
    return html.trim();
  }
  getSelectionListCode(field, type, formGroup) {
    let html=''
    let tag = {
      parent: 'MatSelectionList',
      child: 'MatSelectionListOption',
    }
    if (field.optionsMatSelectionList && field.optionsMatSelectionList) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatSelectionList').variable.variableData.variableName;
      html= `
      <mat-selection-list 
      class="${this.getClassFromTag('matList', 'MatSelectionList')}${field.id} ${field.classMatSelectionList ? field.classMatSelectionList : ''}"
      ${this.addStyle(field, 'MatSelectionList')}
      ${this.generateEventString(field, '', 'MatSelectionList')}
      ${this.generateGlobalAttrString(field, '', 'MatSelectionList')}
      ${this.generateFlexChildString(field, '', 'MatSelectionList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatSelectionList")}
      ${this.addfxLayoutAlignCardRes(field,"MatSelectionList")}
      ${this.returnbindedAttribute(field, 'checkboxPosition', 'properties', 'checkboxPosition')}
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatSelectionList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionList', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'ariaLabelMatSelectionList', 'accessibility', 'aria-label')}
      ${this.returnbindedAttribute(field, 'ariaLabelledbyMatSelectionList', 'accessibility', 'aria-labelledby')}
      ${this.addHideRequireMarkerAtteribute(field)}
      >
  <mat-list-option
      class="${this.getClassFromTag('matList', 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
      ${this.addStyle(field, 'MatSelectionListOption')}
      *ngFor="let item of ${optionss}"
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionListOption', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionListOption', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'valueMatSelectionListOption', 'properties', 'value')}

      
  
  >${this.getListOption(field, tag)}</mat-list-option>
  
  </mat-selection-list>
      `
      
    }
    else {
      html=`<mat-selection-list 
      class="${this.getClassFromTag('matList', 'MatSelectionList')}${field.id} ${field.classMatSelectionList ? field.classMatSelectionList : ''}"
      ${this.addStyle(field, 'MatSelectionList')}
      ${this.generateEventString(field, '', 'MatSelectionList')}
      ${this.generateGlobalAttrString(field, '', 'MatSelectionList')}
      ${this.generateFlexChildString(field, '', 'MatSelectionList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatSelectionList")}
      ${this.addfxLayoutAlignCardRes(field,"MatSelectionList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatSelectionList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionList', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'ariaLabelMatSelectionList', 'accessibility', 'aria-label')}
      ${this.returnbindedAttribute(field, 'ariaLabelledbyMatSelectionList', 'accessibility', 'aria-labelledby')}
      ${this.addHideRequireMarkerAtteribute(field)}
      >
  <mat-list-option
      class="${this.getClassFromTag('matList', 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
      ${this.addStyle(field, 'MatSelectionListOption')}
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionListOption', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionListOption', 'accessibility', 'role')}
  >Item 1</mat-list-option>
  <mat-list-option
      class="${this.getClassFromTag('matList', 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
      ${this.addStyle(field, 'MatSelectionListOption')}
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionListOption', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionListOption', 'accessibility', 'role')}
  >Item 2</mat-list-option>
  <mat-list-option
      class="${this.getClassFromTag('matList', 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
      ${this.addStyle(field, 'MatSelectionListOption')}
      ${this.returnbindedAttribute(field, 'disableRippleMatSelectionListOption', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatSelectionListOption', 'accessibility', 'role')}
  >Item 3</mat-list-option>
  
  </mat-selection-list>`
    }
    return html;
  }
  getActionListCode(field, type, formGroup) {
    let tag = {
      parent: 'MatActionList',
      child: 'MatActionListItem',
    }
    let html = '';
    let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatActionList').variable.variableData.variableName;
    if (field.advancedMatActionListItem) {
      html = `
      <mat-action-list 
      class="${this.getClassFromTag('matList', 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
      ${this.addStyle(field, 'MatActionList')}
      ${this.generateEventString(field, '', 'MatActionList')}
      ${this.generateGlobalAttrString(field, '', 'MatActionList')}
      ${this.generateFlexChildString(field, '', 'MatActionList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatActionList")}
      ${this.addfxLayoutAlignCardRes(field,"MatActionList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatActionList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatActionList', 'accessibility', 'role')}
      >
  <mat-list-item
      class="${this.getClassFromTag('matList', 'MatActionListItem')}${field.id} ${field.classMatActionListItem ? field.classMatActionListItem : ''}"
      ${this.addStyle(field, 'MatActionListItem')}
      *ngFor="let item of ${optionss}"
      ${this.returnbindedAttribute(field, 'disableRippleMatActionListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatActionListItem', 'accessibility', 'role')}
      
  
  >${this.getListOption(field, tag)}</mat-list-item>
  
  </mat-action-list>
      `;    
    }
    else if (!field.advancedMatActionListItem && field.optionsMatActionList) {
      html=`      <mat-action-list 
      class="${this.getClassFromTag('matList', 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
      ${this.addStyle(field, 'MatActionList')}
      ${this.generateEventString(field, '', 'MatActionList')}
      ${this.generateGlobalAttrString(field, '', 'MatActionList')}
      ${this.generateFlexChildString(field, '', 'MatActionList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatActionList")}
      ${this.addfxLayoutAlignCardRes(field,"MatActionList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatActionList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatActionList', 'accessibility', 'role')}
      >
  <button
      class="${this.getClassFromTag('matList', 'MatActionListItem')}${field.id} ${field.classMatActionListItem ? field.classMatActionListItem : ''}"
      ${this.addStyle(field, 'MatActionListItem')}
      *ngFor="let item of ${optionss}"
      ${this.returnbindedAttribute(field, 'disableRippleMatActionListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatActionListItem', 'accessibility', 'role')}
      
  
  >{{item}}</button>
  
  </mat-action-list>`
    }
    else if (!field.advancedMatActionListItem && !(field.optionsMatActionList)) {
      html =`<mat-action-list
      class="${this.getClassFromTag('matList', 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
      ${this.addStyle(field, 'MatActionList')}
      ${this.generateEventString(field, '', 'MatActionList')}
      ${this.generateGlobalAttrString(field, '', 'MatActionList')}
      ${this.generateFlexChildString(field, '', 'MatActionList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatActionList")}
      ${this.addfxLayoutAlignCardRes(field,"MatActionList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatActionList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatActionList', 'accessibility', 'role')}
      >
      <button mat-list-item > Action 1 </button>
      <button mat-list-item > Action 2 </button>
      <button mat-list-item > Action 3 </button>
    </mat-action-list>`
    }
    return html;
  }
  getNavListCode(field, type, formGroup) {
    let html = '';
    let tag = {
      parent: 'MatNavList',
      child: 'MatNavListItem',
    }
    let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatNavList').variable.variableData.variableName;
    if (field.advancedMatNavListItem) {
      html= `
      <mat-nav-list 
      class="${this.getClassFromTag('matList', 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
      ${this.addStyle(field, 'MatNavList')}
      ${this.generateEventString(field, '', 'MatNavList')}
      ${this.generateGlobalAttrString(field, '', 'MatNavList')}
      ${this.generateFlexChildString(field, '', 'MatNavList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatNavList")}
      ${this.addfxLayoutAlignCardRes(field,"MatNavList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatNavList', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
      ${this.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
      >
  <a mat-list-item
      ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
      ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
      class="${this.getClassFromTag('matList', 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
      ${this.addStyle(field, 'MatNavListItem')}
      *ngFor="let item of ${optionss}"
      ${this.returnbindedAttribute(field, 'disableRippleMatNavListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatNavListItem', 'accessibility', 'role')}
      
  
  >${this.getListOption(field, tag)}</a>
  
  </mat-nav-list>
      `
    }
    else if (!field.advancedMatNavListItem && field.optionsMatNavList) {
      html= `
      <mat-nav-list 
      class="${this.getClassFromTag('matList', 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
      ${this.addStyle(field, 'MatNavList')}
      ${this.generateEventString(field, '', 'MatNavList')}
      ${this.generateGlobalAttrString(field, '', 'MatNavList')}
      ${this.generateFlexChildString(field, '', 'MatNavList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatNavList")}
      ${this.addfxLayoutAlignCardRes(field,"MatNavList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatNavList', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
      ${this.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
      >
  <a mat-list-item
      ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
      ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
      class="${this.getClassFromTag('matList', 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
      ${this.addStyle(field, 'MatNavListItem')}
      *ngFor="let item of ${optionss}"
      ${this.returnbindedAttribute(field, 'disableRippleMatNavListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatNavListItem', 'accessibility', 'role')}
      
  
  >{{item}}</a>
  
  </mat-nav-list>`
    }
    else if (!field.advancedMatNavListItem && !(field.optionsMatNavList)) {
      html= `
      <mat-nav-list 
      class="${this.getClassFromTag('matList', 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
      ${this.addStyle(field, 'MatNavList')}
      ${this.generateEventString(field, '', 'MatNavList')}
      ${this.generateGlobalAttrString(field, '', 'MatNavList')}
      ${this.generateFlexChildString(field, '', 'MatNavList')}
      ${this.addTemplateRefAttr(field)}
      ${this.addfxLayoutCardRes(field,"MatNavList")}
      ${this.addfxLayoutAlignCardRes(field,"MatNavList")}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavList', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
      ${this.returnbindedAttribute(field, 'roleMatNavList', 'accessibility', 'role')}
      ${this.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
      ${this.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
      >
  <a mat-list-item
      ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
      ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
      class="${this.getClassFromTag('matList', 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
      ${this.addStyle(field, 'MatNavListItem')}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatNavListItem', 'accessibility', 'role')}
      
  
  >Link 1</a>
  <a mat-list-item
      ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
      ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
      class="${this.getClassFromTag('matList', 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
      ${this.addStyle(field, 'MatNavListItem')}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatNavListItem', 'accessibility', 'role')}
      
  
  >Link 2</a>
  <a mat-list-item
      ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
      ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
      class="${this.getClassFromTag('matList', 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
      ${this.addStyle(field, 'MatNavListItem')}
      ${this.returnbindedAttribute(field, 'disableRippleMatNavListItem', 'properties', 'disableRipple')}
      ${this.returnbindedAttribute(field, 'roleMatNavListItem', 'accessibility', 'role')}
      
  
  >Link 3</a>
  
  </mat-nav-list>` 
    }
    return html;
  }
  getListOption(field, tag) {
    let html = '';
    let advName = 'advanced' + tag.child;
    if (field[advName]) {
      let cIndex = field.value.findIndex(el => el.type == field.objectType + 'List');
      let child = field.value[cIndex];
      let str = '';
      str = str + `${this.markupGenerator(child)}`

      html = str
    }
    else {
      if (field['optionsDisplayKey']) {
        html = `{{${field['optionsDisplayKey']}}}`
      }
      else {
        html = `{{${field['listItemKey']}}}`
      }
    }
    return html;
  }
}
