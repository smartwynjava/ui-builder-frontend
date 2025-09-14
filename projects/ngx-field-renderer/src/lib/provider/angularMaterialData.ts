import { FormGroup } from '@angular/forms';
import { htmlAstToRender3Ast } from '@angular/compiler/src/render3/r3_template_transform';
import { Injectable } from '@angular/core';
import { debounceTime, filter } from 'rxjs/operators';
import { ToggleComponent } from '../angularMaterial/mat-component/toggle/toggle.component';
import { AccordionWidget } from './data/accordion';
import { agGridWidget } from './data/agGrid';
import { buttonWidget } from './data/button';
import { CardWidget } from './data/card';
import { checkboxWidget } from './data/checkbox';
import { ChipListWidget } from './data/chiplist';
import { DatePickerWidget } from './data/datepicker';
import { formWidget } from './data/form';
import { HeadingEnum, HeadingWidget } from './data/headings';
import { ImageWidget } from './data/image';
import { InputWidget } from './data/input';
import { MatAutoCompleteWidget } from './data/mat-auto-complete';
import { MatDividerWidget } from './data/mat-divider';
import { MatIconsWidget } from './data/mat-icon';
import { MatProgressSpinnerWidget } from './data/mat-progress-spinner';
import { MatRadioBtnWidget } from './data/mat-radio-button';
import { MatSelectWidget } from './data/mat-select';
import { MatSlideToggleWidget } from './data/mat-slide-toggle';
import { tabGroupWidget } from './data/mat-tab-group';
import { PanelWidget } from './data/panel';
import { PropertiesService } from './data/properties.service';
import { sideNavWidget } from './data/sideNav';
import { StepWidget } from './data/step';
import { StepperWidget } from './data/stepper';
import { tabWidget } from './data/tab';
import { tableWidget } from './data/table';
import { TextAreaWidget } from './data/textarea';
import { ServiceService } from './service.service';

@Injectable()
export class AngularMaterialData {
  constructor(public propService:PropertiesService, public inputWidget: InputWidget){

  }
  componentMapper:any = {
    input: this.inputWidget,
    button: buttonWidget,
    select: MatSelectWidget,
    checkbox: checkboxWidget,
    textArea : TextAreaWidget,
    autoComplete : MatAutoCompleteWidget,
    toggle: MatSlideToggleWidget,
    datePicker: DatePickerWidget,
    agGrid: agGridWidget,
    // toolbar: ToolbarWidget,
    matTable: tableWidget,
    // list: ListWidget,
    accordion: AccordionWidget,
     tab: tabWidget,
     tabGroup: tabGroupWidget,
    stepper: StepperWidget,
    // slider: sliderwidget,
    spinner: MatProgressSpinnerWidget,
    icon: MatIconsWidget,
    // progressBar: progressBarWidget,
    form: formWidget,
    image: ImageWidget,
    radioButton: MatRadioBtnWidget,
    card: CardWidget,
    // ngContainer: ContainerWidget,
    // flexLayout: flexLayoutWidget,
    divider: MatDividerWidget,
    img:ImageWidget,
    h1: HeadingWidget,
    h2: HeadingWidget,
    h3: HeadingWidget,
    h4: HeadingWidget,
    h5: HeadingWidget,
    h6: HeadingWidget,
    span: HeadingWidget,
    p: HeadingWidget,
    chiplist:ChipListWidget,
    matExpansionPanel:PanelWidget,
    step:StepWidget,
    sideNav:sideNavWidget
  };
  data: any = {};
  chipAutocompleteEventObj: any;
  getClassFromTag(type: any, tag: string) {
    let tags = this.getTagsArr(type);
    return tags.find(t=>t.tagName===tag).cssClassName.replace(/\./,'');
  }
  getTagsArr(widget){
    return (Object.values(this.componentMapper[widget].getTags()) as any[]);
  }
  getFieldCode(field,type,formGroup,stperType?,fcontrol?): string {
    switch (field.type) {
      case 'agGrid':
        return this.getAgGridCode(field,type,formGroup);
      case 'select':
        return this.getSelectCode(field,type,formGroup);
      case 'button':
        return this.getButtonCode(field,type,formGroup);
      case 'checkbox':
        return this.getCheckboxCode(field,type,formGroup);
      case 'input':
        return this.inputWidget.getCode(field,type,formGroup);
      case 'flexLayout':
        return this.getFlexCode(field,type,formGroup);
      case 'form':
        return this.getFormCode(field,type,formGroup);
      case 'textArea':
        return this.getTextAreaCode(field,type,formGroup);
      case 'radioButton':
        return this.getRadioButtonCode(field,type,formGroup);
      case 'datePicker':
        return this.getDateOrRangePickerCode(field,type,formGroup);
      case 'autoComplete':
        return this.getAutoCompleteCode(field,type,formGroup);
      case 'divider':
          return this.getDividerCode(field,type,formGroup);
      case 'img':
          return this.getImgCode(field,type,formGroup);
      case 'card':
        return this.getCardCode(field,type,formGroup);
      case 'spinner':
          return this.getSpinnerCode(field,type,formGroup);
      case 'icon':
          return this.getIconCode(field,type,formGroup,'',[],'','icon');
      case 'chiplist':
        return this.getchipListCode(field,type,formGroup);
      case 'toggle':
        return this.getToggleCode(field,type,formGroup);
      case 'h1':
        return this.getHeadingCode(field, HeadingEnum.H1);
      case 'h2':
        return this.getHeadingCode(field, HeadingEnum.H2);
      case 'h3':
        return this.getHeadingCode(field, HeadingEnum.H3);
      case 'h4':
        return this.getHeadingCode(field, HeadingEnum.H4);
      case 'h5':
        return this.getHeadingCode(field, HeadingEnum.H5);
      case 'h6':
        return this.getHeadingCode(field, HeadingEnum.H6);
      case 'span':
        return this.getHeadingCode(field, HeadingEnum.Span);
      case 'p':
        return this.getHeadingCode(field, HeadingEnum.P);
      case 'accordion':
        return this.generateAccordionMarkup(field);
      case 'matExpansionPanel':
        return this.getExpPanelCode(field,type,formGroup);
      case 'stepper':
        return this.getStepperCode(field,type,formGroup);
      case 'step':
        return this.getStepCode(field,type,formGroup,stperType,fcontrol);
      case 'tabGroup':
        return this.getTabOrNavGroupCode(field,type,formGroup);
      case 'tab':
        return this.getTabOrNavCode(field,type,formGroup);
        case 'matTable':
        
        return this.getTableCode(field,type);
      case 'sideNav':
        return this.getSideNavCode(field,type);
      case 'page':
        return this.getPageData(field,type);
      default:
        break;
    }
  }
  obj =`<ag-grid-angular
  #agGrid
  [ngCustomStyle]="customStyles"
  [existingStyles]="field?.style"
  class="ag-theme-alpine"
  [pagination]="field.pagination"
  [paginationPageSize]="field.paginationPageSize"
  [paginationAutoPageSize]="field.paginationAutoPageSize"
  [paginateChildRows]="field.paginateChildRows"
  [suppressPaginationPanel]="field.suppressPaginationPanel"
  [frameworkComponents]="frameworkComponents"
  [icons]="icons"
  [rowData]="field.rowData"
  [columnDefs]="field.colDefs"
  (gridReady)="onGridReady($event)"
  [gridOptions]="gridOptions"
  [defaultColDef]="defaultColDef"
  [modules]="modules"
  > 
  </ag-grid-angular>`;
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
      ${this.returnbindedAttribute(field,'getMainMenuItems','properties','getMainMenuItems')}
      ${this.returnbindedAttribute(field,'setPopupParent','properties','setPopupParent')}

      [columnDefs]="colDefs${field.id}"
      > 
      </ag-grid-angular>`;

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
  getSideNavCode(field: any, type: any): string {
    let str='';
    if(field && field.sideNavOrDrawer==='sideNav'){
      str+=`<mat-sidenav-container
      class="${this.getClassFromTag('sideNav','')}${field.id} ${field.class ? field.class : ''}"
      ${this.addStyle(field, '')}
      ${this.addTemplateRefAttr(field)}
      ${this.generateEventString(field,'','')}
      ${this.generateFlexChildString(field,'','')}
      ${this.generateGlobalAttrString(field,'','')}
      ${this.returnbindedAttribute(field,'autosize',"properties","autosize")}
      ${this.returnbindedAttribute(field,'hasBackdrop',"properties","hasBackdrop")}
      ${this.returnbindedAttribute(field,'position',"properties","position")}     
      ${this.addfxLayoutCardRes(field,"")}
      ${this.addfxLayoutAlignCardRes(field,"")}
      >
      ${this.addSideNavLeft(field)}
      ${this.addSideNavRight(field)}
      ${this.addContainerItems(field)}
      ${this.addContentItems(field)}

      </mat-sidenav-container>`
    }
    else if(field && field.sideNavOrDrawer==='drawer'){
      str+=`<mat-drawer-container
      class="${this.getClassFromTag('sideNav','Drawer')}${field.id} ${field.classDrawer ? field.classDrawer : ''}"
      ${this.addStyle(field, 'Drawer')}
      ${this.addTemplateRefAttr(field)}
      ${this.generateEventString(field,'','Drawer')}
      ${this.generateFlexChildString(field,'','Drawer')}
      ${this.generateGlobalAttrString(field,'','Drawer')}
      ${this.returnbindedAttribute(field,'autosize',"properties","autosize")}
      ${this.returnbindedAttribute(field,'hasBackdrop',"properties","hasBackdrop")}     
      ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}       
      ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}       
      ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
      ${this.addfxLayoutCardRes(field,"")}
      ${this.addfxLayoutAlignCardRes(field,"")}
      >
      ${this.addSideNavLeft(field)}
      ${this.addSideNavRight(field)}
      ${this.addContainerItems(field)}
      ${this.addContentItems(field)}

      </mat-drawer-container>`
    }
    return str;
  }
  addContentItems(field: any) {
    let str ='';
    if (field.addSideNavContent===true && field.sideNavOrDrawer==="sideNav") {
      str += `<mat-sidenav-content
      class="${this.getClassFromTag('sideNav','SideNavContent')}${field.id} ${field.classSideNavContent ? field.classSideNavContent : ''}"
      ${this.addStyle(field,'SideNavContent')}
      ${this.generateEventString(field,'','SideNavContent')}
      ${this.generateFlexChildString(field,'','SideNavContent')}
      ${this.generateGlobalAttrString(field,'','SideNavContent')}
      ${this.addfxLayoutCardRes(field,"Content")}
      ${this.addfxLayoutAlignCardRes(field,"Content")}
      ${this.returnbindedAttribute(field,'role',"accessibility","role")}
      >`;
      str += `${this.markupGenerator(field.value[0])}`
      str += `</mat-sidenav-content>`;
    }
    else if (field.addSideNavContent===true && field.sideNavOrDrawer==="drawer") {
      str += `<mat-drawer-content
      class="${this.getClassFromTag('sideNav','DrawerContent')}${field.id} ${field.classDrawerContent ? field.classDrawerContent : ''}"
      ${this.addStyle(field,'DrawerContent')}
      ${this.generateEventString(field,'','DrawerContent')}
      ${this.generateFlexChildString(field,'','DrawerContent')}
      ${this.generateGlobalAttrString(field,'','DrawerContent')}
      ${this.addfxLayoutCardRes(field,"Content")}
      ${this.addfxLayoutAlignCardRes(field,"Content")}
      ${this.returnbindedAttribute(field,'role',"accessibility","role")}
      >`;
      str += `${this.markupGenerator(field.value[0])}`
      str += `</mat-drawer-content>`;
    }
    return str;
  }
  addSideNavLeft(field: any) {
    let str='';
    if (field.addSideNavLeft===true && field.sideNavOrDrawer==="sideNav") {
    str += `<mat-sidenav position="start"
    class="${this.getClassFromTag('sideNav','SideNavLeft')}${field.id} ${field.classSideNavLeft ? field.classSideNavLeft : ''}"
      ${this.addStyle(field,'SideNavLeft')}
      ${this.addTemplateRefAttrSideNav(field, 'left')}
    ${this.addFlexResponsivePropsCard(field,"fxFlexLeft",'fxFlex')}
    ${this.returnbindedAttribute(field,'modeLeft',"properties","mode")}
    ${this.returnbindedAttribute(field,'openedLeft',"properties","opened")}
    ${this.returnbindedAttribute(field,'autoFocusLeft',"properties","autofocus")}
    ${this.returnbindedAttribute(field,'disableCloseLeft',"properties","disableClose")}
    ${this.returnbindedAttribute(field,'roleLeft',"accessibility","role")}
    ${this.returnbindedAttribute(field,'fixedBottomGapLeft',"properties","fixedBottomGap")}
    ${this.returnbindedAttribute(field,'fixedInViewportLeft',"properties","fixedInViewport")}
    ${this.returnbindedAttribute(field,'fixedTopGapLeft',"properties","fixedTopGap")}
    ${this.generateEventString(field,'sideNavLeft','')}
    ${this.generateEventString(field,'','SideNavLeft')}
    ${this.generateGlobalAttrString(field,'','SideNavLeft')}
    ${this.generateFlexChildString(field,'','SideNavLeft')}
    >`;
      str += `${this.markupGenerator(field.value[1])}`
      str += `</mat-sidenav>`;
    }
    else if (field.addSideNavLeft===true && field.sideNavOrDrawer==="drawer") {
    str += `<mat-drawer position="start"
    class="${this.getClassFromTag('sideNav','DrawerLeft')}${field.id} ${field.classDrawerLeft ? field.classDrawerLeft : ''}"
      ${this.addStyle(field, 'DrawerLeft')}
      ${this.addTemplateRefAttrSideNav(field, 'left')}
    ${this.addFlexResponsivePropsCard(field,"fxFlexLeft",'fxFlex')}
    ${this.returnbindedAttribute(field,'modeLeft',"properties","mode")}
    ${this.returnbindedAttribute(field,'roleLeft',"accessibility","role")}
    ${this.returnbindedAttribute(field,'openedLeft',"properties","opened")}
    ${this.returnbindedAttribute(field,'autoFocusLeft',"properties","autofocus")}
    ${this.returnbindedAttribute(field,'disableCloseLeft',"properties","disableClose")}
    ${this.generateEventString(field,'sideNavLeft','')}
    ${this.generateEventString(field,'','DrawerLeft')}
    ${this.generateGlobalAttrString(field,'','DrawerLeft')}
    ${this.generateFlexChildString(field,'','DrawerLeft')}
    >`;
      str += `${this.markupGenerator(field.value[1])}`
      str += `</mat-drawer>`;
    }
    return str;
  }
  addSideNavRight(field: any) {
    let str = '';
    if (field.addSideNavRight===true && field.sideNavOrDrawer==="sideNav") {
    str += `<mat-sidenav position="end"
    class="${this.getClassFromTag('sideNav','SideNavRight')}${field.id} ${field.classSideNavRight ? field.classSideNavRight : ''}"
      ${this.addStyle(field,'SideNavRight')}
      ${this.addTemplateRefAttrSideNav(field, 'right')}
    ${this.addFlexResponsivePropsCard(field,"fxFlexRight",'fxFlex')}
    ${this.returnbindedAttribute(field,'modeRight',"properties","mode")}
    ${this.returnbindedAttribute(field,'openedRight',"properties","opened")}
    ${this.returnbindedAttribute(field,'roleRight',"accessibility","role")}
    ${this.returnbindedAttribute(field,'autoFocusRight',"properties","autofocus")}
    ${this.returnbindedAttribute(field,'disableCloseRight',"properties","disableClose")}
    ${this.returnbindedAttribute(field,'fixedBottomGapRight',"properties","fixedBottomGap")}
    ${this.returnbindedAttribute(field,'fixedInViewportRight',"properties","fixedInViewport")}
    ${this.returnbindedAttribute(field,'fixedTopGapRight',"properties","fixedTopGap")}
    ${this.generateEventString(field,'sideNavRight','')}
    ${this.generateEventString(field,'','SideNavRight')}
    ${this.generateGlobalAttrString(field,'','SideNavRight')}
    ${this.generateFlexChildString(field,'','SideNavRight')}

    >`;
      str += `${this.markupGenerator(field.value[2])}`
      str += `</mat-sidenav>`;
    }
    else if (field.addSideNavRight===true && field.sideNavOrDrawer==="drawer") {
    str += `<mat-drawer position="end"
    class="${this.getClassFromTag('sideNav','DrawerRight')}${field.id} ${field.classDrawerRight ? field.classDrawerRight : ''}"
      ${this.addStyle(field, 'DrawerRight')}
      ${this.addTemplateRefAttrSideNav(field, 'right')}
    ${this.addFlexResponsivePropsCard(field,"fxFlexRight",'fxFlex')}
    ${this.returnbindedAttribute(field,'modeRight',"properties","mode")}
    ${this.returnbindedAttribute(field,'openedRight',"properties","opened")}
    ${this.returnbindedAttribute(field,'roleRight',"accessibility","role")}
    ${this.returnbindedAttribute(field,'autoFocusRight',"properties","autofocus")}
    ${this.returnbindedAttribute(field,'disableCloseRight',"properties","disableClose")}
    ${this.returnbindedAttribute(field,'fixedBottomGapRight',"properties","fixedBottomGap")}
    ${this.returnbindedAttribute(field,'fixedInViewportRight',"properties","fixedInViewport")}
    ${this.returnbindedAttribute(field,'fixedTopGapRight',"properties","fixedTopGap")}
    ${this.generateEventString(field,'sideNavRight','')}
    ${this.generateEventString(field,'','DrawerRight')}
    ${this.generateGlobalAttrString(field,'','DrawerRight')}

    >`;
      str += `${this.markupGenerator(field.value[2])}`
      str += `</mat-drawer>`;
    }
    return str;
  }
  addContainerItems(field) {
    let str = '';
    if (field.addSideNavContent===false) {
      str += `${this.markupGenerator(field.value[0])}`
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

  matData(field,type,formGroup) {
    this.data = {
      button: this.getButtonCode(field,type,formGroup),
      ngContainer: `<ng-container>${field.value}</ng-container>`,
      input: this.inputWidget.getCode(field,type,formGroup),
      checkbox: this.getCheckboxCode(field,type,formGroup),
      select: this.getSelectCode(field,type,formGroup),
      textArea: this.getTextAreaCode(field,type,formGroup),
      radioButton: this.getRadioButtonCode(field,type,formGroup),
      datePicker: this.getDateOrRangePickerCode(field,type,formGroup),
      autocomplete: this.getAutoCompleteCode(field,type,formGroup),
      spinner: this.getSpinnerCode(field,type,formGroup),
      icon: this.getIconCode(field,type,formGroup,'',[],'','icon'),
      toggle: this.getToggleCode(field,type,formGroup),
      // datePicker : `<mat-form-field>
      // <input matInput [matDatepicker]="dp3" placeholder="Input disabled" disabled>
      // <mat-datepicker-toggle matSuffix [for]="dp3"></mat-datepicker-toggle>
      // <mat-datepicker #dp3 disabled="false"></mat-datepicker>
      //               </mat-form-field>`,
      grid: `<mat-grid-list cols="${field.column}" rowHeight="${field.rowHeight}px">
                ${this.createTile(field)}
                </mat-grid-list>`,
      list: `<mat-list role="list" class="${field.type}-${field.id}">
      <mat-list-item role="listitem">Item 1</mat-list-item>
                <mat-list-item role="listitem">Item 2</mat-list-item>
                <mat-list-item role="listitem">Item 3</mat-list-item>
              </mat-list>`,
      accordion: `  <mat-accordion>
                      ${this.generateAccordionMarkup(field)}
                      </mat-accordion>`,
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
      form: this.getFormCode(field,type,formGroup),
      card: this.getCardCode(field,type,formGroup),
      img: this.getImgCode(field,type,formGroup),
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

  getHeadingCode(field, heading: HeadingEnum): string {
    if(field.iconInformation && HeadingEnum.Span){
     return `<span class="cdk-visually-hidden">${field.iconInformation}</span>`
    }
    else{
      return `<${heading}
      class="${field.type}-${field.id} ${field.class ? field.class : ''} "
      ${this.addFlexResponsiveProps(field,"fxFlex")}
      ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
      ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
      ${this.addFlexResponsiveProps(field,"fxFlexFill")}
      ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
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
      ${this.addTemplateRefAttr(field)}
        ${this.addStyle(field,'')}>${field.text}
        </${heading}>`
    }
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
  getImgCode(field: any,type,formGroup): string {
    return`
   <img
   id="${field.id}"
   class="${this.getClassFromTag('image','')}${field.id} ${field.class ? field.class : ''}"
   ${this.generateEventString(field,'','')}
   ${this.addNgIf(field)} 
   ${this.addIdAttr(field)}
   ${this.addTemplateRefAttr(field)}
   ${this.returnbindedAttribute(field,'title','properties','title')}     
   ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}     
   ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}     
   ${this.returnbindedAttribute(field,'dir','properties','dir')}     
   ${this.returnbindedAttribute(field,'dirname','properties','dirname')}     
   ${this.returnbindedAttribute(field,'form','properties','form')}     
   ${this.returnbindedAttribute(field,'lang','properties','lang')}     
   ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}   
   ${this.addDataAttr(field)}  
   ${this.addStyle(field,'')}
    ${this.addFlexResponsiveProps(field,"fxFlex")}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
    ${this.addFlexResponsiveProps(field,"fxFlexFill")}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
    ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
    ${this.returnExpressionAttribute(field, 'role')}
    ${this.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.returnExpressionAttribute(field, 'ariaDescribedby')}
    ${this.returnExpressionAttribute(field, 'draggable')}
    ${this.returnExpressionAttribute(field, 'hidden')}
    ${this.returnExpressionAttribute(field, 'autofocus')}
   ${this.addDirective(field)}
   ${this.returnExpressionAttribute(field,'src')}
   ${this.returnExpressionAttribute(field,'alt')}
    >
   
    `;
  }
  addDirective(field: any) {
    let str="";
    if(field.directiveImg===true){
      str+="mat-card-image"
    }
    return str.trim();
  }
  
  getFormCode(field,type,formGroup): string {
    // `<form [formGroup]="${field.name || (field.type + field.id)}">${this.markupGenerator(field)}</form>`
    let strr = `
    <form 
    class="${this.getClassFromTag('form','')}${field.id} ${field.class ? field.class : ''}"
    ${this.generateEventString(field,'','')}
    ${this.addStyle(field,'')}
    ${this.generateFormGroupStrForm(field, type)}
    ${this.addTemplateRefAttr(field)}
    ${this.addfxLayout(field)}
    ${this.addfxLayoutAlign(field)}
    ${this.addFlexResponsiveProps(field,"fxFlex")}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
    ${this.addFlexResponsiveProps(field,"fxFlexFill")}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
    ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
    ${this.returnExpressionAttribute(field, 'description')}
    ${this.returnExpressionAttribute(field, 'key')}
    ${this.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.returnbindedAttribute(field, 'customName','properties','name')}
    > ${this.markupGenerator(field,type)}`;
    strr = strr + `</form>`;
    return strr
  }
  getDateOrRangePickerCode(field,type,formGroup): string {
    if (field.pickerOrRange === 'datePicker') {
      return this.getDatePickerCode(field,type,formGroup);
    }
    else if (field.pickerOrRange === 'dateRangePicker') {
      return this.getRangePickerCode(field,type,formGroup);
    }
  }
  getRangePickerCode(field,type,formGroup): string {
    return `
    <mat-form-field
    class="${this.getClassFromTag('datePicker','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.addStyle(field,'MatFormField')}
    ${this.generateEventString(field,'','MatFormField')}
    ${this.generateGlobalAttrString(field,'','MatFormField')}
    ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.addTemplateRefAttr(field)}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.returnExpressionAttribute(field, 'hintLabel')}
        ${this.returnExpressionAttribute(field, 'appearance')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.addHideRequireMarkerAtteribute(field)}>
        ${this.addLabelSelect(field)}
      <mat-date-range-input 
      matInput  [rangePicker]="${field.for}"
        ${this.returnExpressionAttribute(field, "min")}
        ${this.returnExpressionAttribute(field, "max")} 
        ${this.addComparisonSTR(field, "comparisonEnd")}
        ${this.addComparisonSTR(field, "comparisonStart")}
        ${this.returnExpressionAttribute(field, "separator")} 
        ${this.addDateFilterAttr(field)}
        ${this.returnExpressionAttribute(field, 'disabled')}
        ${this.addValidationAttribute(field)}
        ${this.returnExpressionAttribute(field, 'autofocus')}
        ${this.returnExpressionAttribute(field, 'contenteditable')}
        ${this.returnExpressionAttribute(field, 'autocomplete')}
        ${this.returnExpressionAttribute(field, 'dirname')}
        ${this.addFormAttr(field)}
        ${this.returnExpressionAttribute(field, 'readonly')}
        ${this.returnExpressionAttribute(field, 'required')}
        ${this.returnExpressionAttribute(field, 'size')}
        ${this.returnExpressionAttribute(field, 'role')}
        ${this.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
        >
        <input matStartDate 
        class="${this.getClassFromTag('datePicker','InputStart')}${field.id} ${field.classInputStart ? field.classInputStart : ''}"
        ${this.generateEventString(field,'','InputStart')}
        ${this.generateGlobalAttrString(field,'','InputStart')}
        ${this.generateFlexChildString(field,'','InputStart')}
        ${this.addStyle(field,'InputStart')}
        ${this.generateFormControlStart(field,type)}
        ${this.returnExpressionAttribute(field,'errorStateMatcherStart')}
        ${this.returnExpressionAttribute(field,'disabledStart')}
        ${this.returnExpressionAttribute(field,'placeholderStart')}
        ${this.generateEventString(field,'startDate','')}
          ${this.returnExpressionAttribute(field,'requiredStart')}
          >
        <input matEndDate
        class="${this.getClassFromTag('datePicker','InputEnd')}${field.id} ${field.classInputEnd ? field.classInputEnd : ''}"
        ${this.addStyle(field,'InputEnd')}
        ${this.generateEventString(field,'','InputEnd')}
        ${this.generateGlobalAttrString(field,'','InputEnd')}
        ${this.generateFlexChildString(field,'','InputEnd')}
          ${this.generateFormControlEnd(field,type)}
          ${this.returnExpressionAttribute(field,'disabledEnd')}
          ${this.returnExpressionAttribute(field, 'placeholderEnd')}
          ${this.generateEventString(field, 'endDate','')}
          ${this.returnExpressionAttribute(field, 'requiredEnd')}
         >
        </mat-date-range-input>${this.addErrorMarkupStart(field)}${this.addErrorMarkupEnd(field)}${this.addToggleStr(field)}
        <mat-date-range-picker #${field.for}
        
        ${this.addcalendarHeaderStr(field)}
        ${this.returnExpressionAttribute(field, "datePickerColor")}
        ${this.returnExpressionAttribute(field, "panelClass")}
        ${this.returnExpressionAttribute(field, "dateClass")}
        ${this.returnExpressionAttribute(field, "calendarClass")}
        ${this.returnExpressionAttribute(field, "opened")}
        ${this.returnExpressionAttribute(field, "restoreFocus")}
        ${this.returnExpressionAttribute(field, "startAt")}
        ${this.returnExpressionAttribute(field, "startView")}
        ${this.returnExpressionAttribute(field, "touchUi")}
        ${this.returnExpressionAttribute(field, "xPosition")}
        ${this.returnExpressionAttribute(field, "yPosition")}
        ${this.returnExpressionAttribute(field, "disabledPicker")}
        ${this.generateEventString(field,'dateRangePicker','DateRangePicker')}
        ${this.generateGlobalAttrString(field,'','DateRangePicker')}
        ${this.generateFlexChildString(field,'','DateRangePicker')}
        >${this.actionButtonRangeSTR(field)}
        </mat-date-range-picker>${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)} ${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>`
  }
  addDateFilterAttr(field: any) {
    let str = '';
    if (field && field.dateFilter) {
      str += `[matDatepickerFilter]="${field.dateFilter}"`;
    }
    return str.trim();
  }
  addComparisonSTR(field: any, type: string) {
    let str = "";
    if (field && field.comparisonStart && type === "comparisonStart") {
      if (field.properties.find(prop => prop.name === "comparisonStart").variable && field.properties.find(prop => prop.name === "comparisonStart").variable.variableData) {
        if (field.properties.find(prop => prop.name === "comparisonStart").variable.variableType === "expression") {
          if (field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.indexOf('{{') >= 0
            && field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.indexOf('}}') >= 0) {
            let ans = this.expToHTML(field.properties.find(prop => prop.name === "comparisonStart").variable.variableData.trim());
            // str += `{{${ans}}}`
            str += `[comparisonStart]="${ans}"`;


          }
          else
            str += `[comparisonStart]="${field.properties.find(prop => prop.name === "comparisonStart").variable.variableData}"`;
        }
        else str += `[comparisonStart]="${field['comparisonStart']}"`;
      }
      else {
        str += `[comparisonStart]="comparisonStart${field.id}"`;
      }
    }
    if (field && field.comparisonEnd && type === "comparisonEnd") {
      if (field.properties.find(prop => prop.name === "comparisonEnd").variable && field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData) {
        if (field.properties.find(prop => prop.name === "comparisonEnd").variable.variableType === "expression") {
          if (field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.indexOf('{{') >= 0
            && field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.indexOf('}}') >= 0) {
            let ans = this.expToHTML(field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData.trim());
            // str += `{{${ans}}}`
            str += `[comparisonEnd]="${ans}"`;
          }
          else
            str += `[comparisonEnd]="${field.properties.find(prop => prop.name === "comparisonEnd").variable.variableData}"`;
        }
        else str += `[comparisonEnd]="${field['comparisonEnd']}"`;
      }
      else {
        str += `[comparisonEnd]="comparisonEnd${field.id}"`;
      }
    }
    return str.trim();
  }

   getDividerCode(field,type,formGroup): string {
    const properties = ['inset', 'vertical']
    let propertiesStr = ''

    properties.forEach(p => {
      if(field.hasOwnProperty(p)) {
        propertiesStr += `[${p}]="${field[p]}" `
      }
    });

    return  `
      <mat-divider 
      class="${this.getClassFromTag('divider','')}${field.id} ${field.class ? field.class : ''}"
      ${this.addStyle(field,'')}
      ${this.generateEventString(field,'','')}
      ${this.addNgIf(field)} 
      ${this.addIdAttr(field)}
      ${this.addTemplateRefAttr(field)}
      ${this.returnbindedAttribute(field,'title','properties','title')}     
      ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}     
      ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}     
      ${this.returnbindedAttribute(field,'dir','properties','dir')}     
      ${this.returnbindedAttribute(field,'dirname','properties','dirname')}     
      ${this.returnbindedAttribute(field,'form','properties','form')}     
      ${this.returnbindedAttribute(field,'lang','properties','lang')}     
      ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}   
      ${this.addDataAttr(field)}  
    ${this.addFlexResponsiveProps(field,"fxFlex")}
    ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
    ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
    ${this.returnExpressionAttribute(field, 'role')}
    ${this.addFlexResponsiveProps(field,"fxFlexFill")}
    ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
        ${propertiesStr}
      
      ></mat-divider>
     `;
   }
addDividerStyle(){
  let str = '';
str +=  `style="height:25px;width:200px;"`
  return str.trim();
}
   getSpinnerCode(field,type,formGroup): string {
    return  `
      <mat-progress-spinner
        class="${this.getClassFromTag('spinner','')}${field.id} ${field.class ? field.class : ''}"
        ${this.addStyle(field,'')}
        ${this.generateEventString(field,'','')}
        ${this.addNgIf(field)} 
        ${this.addIdAttr(field)}
        ${this.addTemplateRefAttr(field)}
        ${this.returnbindedAttribute(field,'title','properties','title')}     
        ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}     
        ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}     
        ${this.returnbindedAttribute(field,'dir','properties','dir')}     
        ${this.returnbindedAttribute(field,'dirname','properties','dirname')}     
        ${this.returnbindedAttribute(field,'form','properties','form')}     
        ${this.returnbindedAttribute(field,'lang','properties','lang')}     
        ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}   
        ${this.addDataAttr(field)}  
        ${this.addFlexResponsiveProps(field,"fxFlex")}
        ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
        ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
        ${this.addFlexResponsiveProps(field,"fxFlexFill")}
        ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
        ${this.returnExpressionAttribute(field,'mode')}
        ${this.returnExpressionAttribute(field,'diameter')}
        ${this.returnExpressionAttribute(field,'strokeWidth')}
        ${this.returnExpressionAttribute(field,'ariaLabel')}
        ${this.returnExpressionAttribute(field,'ariaLabelledby')}
        ${ field.mode === 'determinate' ?  this.returnExpressionAttribute(field,'value'): ''}
        ${this.addColorAttribute(field)}
      ></mat-progress-spinner>
     `;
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
   getIconCode(field,type,formGroup,tag,extraDirectives,otherTag,widget){
     let str="";
     if(field && field['iconType'+tag]==='fontLigature'){
       str += `<mat-icon
       class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag]  : ''}"
       ${this.generateGlobalAttrString(field,'',otherTag)}
       ${this.generateEventString(field, '', otherTag)}
       ${this.addTemplateRefAttr(field)}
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
       ${this.generateGlobalAttrString(field,'',otherTag)}
       ${this.generateEventString(field,'',otherTag)}
       ${this.returnbindedAttribute(field,'inline'+tag,"properties","inline")}
       ${this.returnbindedAttribute(field,'matFormFieldColor'+tag,"properties","color")}
       ${this.returnbindedAttribute(field,'defaultColor'+tag,"properties","defaultColor")}
       ${this.returnbindedAttribute(field,'ariaHidden'+tag,"properties","aria-hidden")}
        ${this.addFlexResponsiveProps(field,"fxFlex"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag)}
        ${this.addStyle(field,otherTag)}
        ${this.addExtraDirectives(field,extraDirectives)}
        ></mat-icon>`
     }
     else if(field && field['iconType'+tag]==='svgIcon'){
       str += `<mat-icon 
       class="${this.getClassFromTag(widget,otherTag)}${field.id} ${field['class'+otherTag] ? field['class'+otherTag]  : ''}"
       ${this.returnbindedAttribute(field,"svgIcon"+tag,"properties","svgIcon")}
       ${this.generateGlobalAttrString(field,'',otherTag)}
       ${this.generateEventString(field,'',otherTag)}
       ${this.returnbindedAttribute(field,'inline'+tag,"properties","inline")}
       ${this.returnbindedAttribute(field,'matFormFieldColor'+tag,"properties","color")}
       ${this.returnbindedAttribute(field,'defaultColor'+tag,"properties","defaultColor")}
       ${this.returnbindedAttribute(field,'ariaHidden'+tag,"properties","aria-hidden")}
        ${this.addFlexResponsiveProps(field,"fxFlex"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag)}
        ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag)}
        ${this.addStyle(field,otherTag)}
        ${this.addExtraDirectives(field,extraDirectives)}
        ></mat-icon>`
     }
     return str;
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
   getDatePickerCode(field,type,formGroup): string{
    return `
    <mat-form-field
    class="${this.getClassFromTag('datePicker','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.addStyle(field,'MatFormField')}
    ${this.generateEventString(field,'','MatFormField')}
    ${this.generateGlobalAttrString(field,'','MatFormField')}
    ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.addTemplateRefAttr(field)}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.returnExpressionAttribute(field, 'hintLabel')}
        ${this.returnExpressionAttribute(field, 'appearance')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.addHideRequireMarkerAtteribute(field)}>
        ${this.addLabelSelect(field)}
        <input matInput  [matDatepicker]="${field.for}"
        class="${this.getClassFromTag('datePicker','Input')}${field.id} ${field.classInput ? field.classInput : ''}"
        ${this.addStyle(field,'Input')}
        ${this.generateEventString(field,'datePickerInput','Input')}
        ${this.generateGlobalAttrString(field,'','Input')}
        ${this.generateFlexChildString(field,'','Input')}
        ${this.returnExpressionAttribute(field, "min")}
        ${this.returnExpressionAttribute(field, "max")} 
        ${this.addDateFilterAttr(field)}
        ${this.returnExpressionAttribute(field, 'placeholder')}
          ${this.addValidationAttribute(field)}
          ${this.generateFormControlStr(field,type)}
          ${this.returnExpressionAttribute(field, 'autofocus')}
          ${this.returnExpressionAttribute(field, 'contenteditable')}
          ${this.returnExpressionAttribute(field, 'autocomplete')}
          ${this.returnExpressionAttribute(field, 'readonly')}
          ${this.returnExpressionAttribute(field, 'required')}
          ${this.returnExpressionAttribute(field, 'size')}
          ${this.returnExpressionAttribute(field, 'role')}
          ${this.returnExpressionAttribute(field, 'ariaLabel')}
          ${this.returnExpressionAttribute(field, 'ariaLabelledby')}>
        ${this.addToggleStr(field)}
        <mat-datepicker #${field.for}
        ${this.addcalendarHeaderStr(field)}
        ${this.returnExpressionAttribute(field, "datePickerColor")}
        ${this.returnExpressionAttribute(field, "panelClass")}
        ${this.returnExpressionAttribute(field, "dateClass")}
        ${this.returnExpressionAttribute(field, "calendarClass")}
        ${this.returnExpressionAttribute(field, "opened")}
        ${this.returnExpressionAttribute(field, "restoreFocus")}
        ${this.returnExpressionAttribute(field, "startAt")}
        ${this.returnExpressionAttribute(field, "startView")}
        ${this.returnExpressionAttribute(field, "touchUi")}
        ${this.returnExpressionAttribute(field, "xPosition")}
        ${this.returnExpressionAttribute(field, "yPosition")}
        ${this.returnExpressionAttribute(field, "disabledPicker")}
        ${this.generateEventString(field, 'datePicker','')}
        ${this.generateGlobalAttrString(field,'','')}
        ${this.generateFlexChildString(field,'','')}
        ${this.generateEventString(field, '','')}
        
        >${this.actionButtonSTR(field)}
        </mat-datepicker>${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>`
  }

  actionButtonRangeSTR(field: any) {
    let str = '';
    if (field.labelAction || field.labelCancel) {
      str += `<mat-date-range-picker-actions
      >${this.getCancelRangeSTR(field)}${this.getApplyRangeSTR(field)}
      </mat-date-range-picker-actions>`
    }
    return str.trim();
  }
  actionButtonSTR(field: any) {
    let str = '';
    if (field.labelApply || field.labelCancel) {
      str += `<mat-datepicker-actions
      >${this.getCancelSTR(field)}${this.getApplySTR(field)}
      </mat-datepicker-actions>`
    }
    return str.trim();
  }
  getApplySTR(field: any) {
    let str = '';
    if (field.labelApply) {
      str += `${this.getButtonNestedCode(field,'ButtonApply','Apply',['matDatepickerApply'])}`;

    }
    return str.trim();
  }
  getApplyRangeSTR(field: any) {
    let str = '';
    if (field.labelApply) {
      str += `${this.getButtonNestedCode(field,'ButtonApply','Apply',['matDateRangePickerApply'])}`;
    }
    return str.trim();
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
  getCancelSTR(field: any) {
    let str = '';
    if (field.labelCancel) {
      str += `${this.getButtonNestedCode(field,'ButtonCancel','Cancel',['matDatepickerCancel'])}`;

    }
    return str.trim();
  }
  getCancelRangeSTR(field: any) {
    let str = '';
    if (field.labelCancel) {
      str += `${this.getButtonNestedCode(field,'ButtonCancel','Cancel',['matDateRangePickerCancel'])}`;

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
  addToggleStr(field: any) {
    let str = '';
    if (field.iconPosition && field.iconPosition === "matSuffix"){
      str += `<mat-datepicker-toggle 
      class="${this.getClassFromTag('datePicker','DatepickerToggle')}${field.id} ${field.classDatepickerToggle ? field.classDatepickerToggle : ''}"
      ${this.addStyle(field,'DatepickerToggle')}
      ${this.generateEventString(field,'','DatepickerToggle')}
      ${this.generateGlobalAttrString(field,'','DatepickerToggle')}
      ${this.generateFlexChildString(field,'','DatepickerToggle')}
      matSuffix [for]="${field.for}"         
      ${this.returnExpressionAttribute(field, 'disableripple')}
      ${this.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.returnExpressionAttribute(field, 'disabledToggle')}>${this.addIconStr(field)}
      </mat-datepicker-toggle>`;
    }
    else if (field.iconPosition && field.iconPosition === "matPrefix"){
      str += `<mat-datepicker-toggle matPrefix [for]="${field.for}" 
      class="${this.getClassFromTag('datePicker','DatepickerToggle')}${field.id} ${field.classDatepickerToggle ? field.classDatepickerToggle : ''}"
      ${this.addStyle(field,'DatepickerToggle')} 
      ${this.generateEventString(field,'','DatepickerToggle')}
      ${this.generateGlobalAttrString(field,'','DatepickerToggle')}       
      ${this.generateFlexChildString(field,'','DatepickerToggle')}       
      ${this.returnExpressionAttribute(field, 'disableripple')}
      ${this.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.returnExpressionAttribute(field, 'disabledToggle')}>${this.addIconStr(field)}
      </mat-datepicker-toggle>`;
    }
    return str.trim();
  }
  addIconStr(field: any) {
    let str = '';
    if(field.iconIconToggle || field.svgIconIconToggle || field.fontSetIconToggle || field.fontIconIconToggle){
      str+=`${this.getIconCodeNested(field,'','','IconToggle',['matDatepickerToggleIcon'],'IconToggle','datePicker')}`
    }
   return str.trim();
  }
  addcalendarHeaderStr(field: any) {
    let str = '';
    if (field.calendarHeaderComponent && field.calendarHeaderComponent !== null) {
      str += `[calendarHeaderComponent]="${field.calendarHeaderComponent}"`;
    }
    return str.trim();
  }
  getchipListCode(field,type,formGroup):string{
    if(field.objectType==="input"){
      return this.getinputChipListCode(field,type,formGroup);
    }
    else if(field.objectType==="autocomplete"){
      return this.getautoCompleteChipListCode(field,type,formGroup);
    }
    else if(field.objectType==="simple"){
      return this.getbasicchipListCode(field);
    }
  }
  getautoCompleteChipListCode(field: any,type,formGroup): string {
    return `
    <mat-form-field
    class="${this.getClassFromTag('chiplist','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.addStyle(field,'MatFormField')}
    ${this.generateEventString(field,'','MatFormField')}
    ${this.generateGlobalAttrString(field,'','MatFormField')}
    ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.addColorAttribute(field)}
        ${this.returnExpressionAttribute(field, 'hintLabel')}
        ${this.returnExpressionAttribute(field, 'appearance')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.addTemplateRefAttr(field)}>
        ${this.addLabelSelect(field)}
        ${this.getMatChipListCode(field,type,formGroup)}
        ${this.addAutocomplete(field)}
        ${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>
    `;
  }
  addAutocomplete(field: any) {
    let str="";
    if(field){
      str += `
      <mat-autocomplete 
      class="${this.getClassFromTag('chiplist','ChipAutocomplete')}${field.id} ${field.classChipAutocomplete ? field.classChipAutocomplete : ''}"
      ${this.addStyle(field,'ChipAutocomplete')}
      ${this.generateEventString(field,'','ChipAutocomplete')}
      ${this.generateEventString(field,'ChipAutocomplete','')}
      ${this.generateGlobalAttrString(field,'','ChipAutocomplete')}
      ${this.generateFlexChildString(field,'','ChipAutocomplete')}
      #auto="matAutocomplete">
      <mat-option
      class="${this.getClassFromTag('chiplist','Options')}${field.id} ${field.classOptions ? field.classOptions : ''}"
      ${this.addStyle(field,'Options')}
      ${this.generateEventString(field,'','Options')}
      ${this.generateGlobalAttrString(field,'','Options')}
      ${this.generateFlexChildString(field,'','Options')}
      ${this.returnValueKeyF(field)}
      ${this.returnNgForAttrFiltered(field)}>
        ${this.returnDisplayKeyF(field)}
        </mat-option>
      </mat-autocomplete>
      `;
    }
    return str.trim();
  }
  getinputChipListCode(field: any,type,formGroup): string {
    return `
    <mat-form-field 
    class="${this.getClassFromTag('chiplist','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.addStyle(field,'MatFormField')}
    ${this.generateEventString(field,'','MatFormField')}
    ${this.generateGlobalAttrString(field,'','MatFormField')}
    ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.addColorAttribute(field)}
        ${this.returnExpressionAttribute(field, 'hintLabel')}
        ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.returnExpressionAttribute(field, 'appearance')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.addTemplateRefAttr(field)}>
        ${this.addLabelSelect(field)}
        ${this.getMatChipListCode(field,type,formGroup)}
        ${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>
    `;
  }
  getMatChipListCode(field: any,type,formGroup) {
    return  `
    <mat-chip-list #chipList 
    class="${this.getClassFromTag('chiplist','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field,'','')}
    ${this.addmatChipListStacked(field)}

    ${this.generateFormControlStrChip(field,type)}
    ${this.returnExpressionAttribute(field, 'multiple')}
    ${this.addFormAttr(field)}
    ${this.returnExpressionAttribute(field, 'draggable')}
    ${this.returnExpressionAttribute(field, 'hidden')}
    ${this.returnExpressionAttribute(field, 'autofocus')}
    ${this.returnbindedAttribute(field,'required','validation','required')}
    ${this.returnbindedAttribute(field,'selectable','properties','selectable')}>
    ${this.addMatChipCode(field)}
    ${this.getInputChipCode(field,type,formGroup)}
    </mat-chip-list>

    `
  }
  getInputChipId(field){
    let str = '';
    if (field.inputId) {
      str += `id="${field.inputId ? field.inputId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }
  getInputChipCode(field: any,type,formGroup) {
    if(field && field.objectType && field.objectType==="autocomplete"){

      return `<input
      class="${this.getClassFromTag('chiplist','ChipInput')}${field.id} ${field.classChipInput ? field.classChipInput : ''}"
      ${this.addStyle(field,'ChipInput')}
      ${this.generateEventString(field,'','ChipInput')}
      ${this.generateEventString(field,"chipInput",'')}
      ${this.generateGlobalAttrString(field,'','ChipInput')}
      ${this.generateFlexChildString(field,'','ChipInput')}
      ${this.generateFormControlStr(field,type)}
      [matAutocomplete]="auto"
      ${this.returnbindedAttribute(field,'placeholder','properties','placeholder')}
      [matChipInputFor]="chipList"
      ${this.returnbindedAttribute(field,'addOnBlur','properties','matChipInputAddOnBlur')}
      ${this.returnExpressionAttribute(field, 'errorStateMatcher')}
      ${this.returnbindedAttribute(field,'disabledInput','properties','disabled')}
      ${this.returnbindedAttribute(field,'separatorKeyCodes','properties','matChipInputSeparatorKeyCodes')}
      >`
    }
    else{
      return `<input
      class="${this.getClassFromTag('chiplist','ChipInput')}${field.id} ${field.classChipInput ? field.classChipInput : ''}"
      ${this.addStyle(field,'ChipInput')}
      ${this.generateEventString(field,'','ChipInput')}
      ${this.generateEventString(field,"chipInput",'')}
      ${this.generateGlobalAttrString(field,'','ChipInput')}
      ${this.generateFlexChildString(field,'','ChipInput')}
      ${this.returnbindedAttribute(field,'placeholder','properties','placeholder')}
      [matChipInputFor]="chipList"
      ${this.returnExpressionAttribute(field, 'errorStateMatcher')}
      ${this.returnbindedAttribute(field,'addOnBlur','properties','matChipInputAddOnBlur')}
      ${this.returnbindedAttribute(field,'disabledInput','properties','disabled')}
      ${this.returnbindedAttribute(field,'separatorKeyCodes','properties','matChipInputSeparatorKeyCodes')}
      >`
    }
  }

  addMatChipCode(field: any) {
    return `
    <mat-chip ${this.returnNgForAttr(field)} 
    class="${this.getClassFromTag('chiplist','Chip')}${field.id} ${field.classChip ? field.classChip : ''}"
    ${this.addStyle(field,'Chip')}
    ${this.generateEventString(field,'','Chip')}
    ${this.generateGlobalAttrString(field,'','Chip')}
    ${this.generateFlexChildString(field,'','Chip')}
    ${this.returnExpressionAttribute(field, 'disableripple')}
    ${this.generateEventString(field,"chip",'')}
    ${this.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.returnbindedAttribute(field,'disabled','properties','disabled')}
    ${this.returnbindedAttribute(field,'selectableChip','properties','selectable')}
    ${this.returnbindedAttribute(field,'removable','properties','removable')}
    ${this.returnbindedAttribute(field,'selected','properties','selected')}
    ${this.returnSelectedValueKey(field)}
    ${this.returnbindedAttribute(field,'chipColor','properties','color')}>${this.returnOptionDisplayKey(field)}${this.addChipIconStr(field)}</mat-chip>
    `
  }
  geticon(field){
    let str="";
    if(field && field.properties && field.properties.find(prop => prop.name === "icon")){
      let prop=field.properties.find(prop => prop.name === "icon");
      if(prop.variable && prop.variable.variableData && (prop.variable.variableData!=='' || prop.variable.variableData!==null )){
        if(prop.variable.variableType==="expression")
        str += `{{${this.expToHTML(prop.variable.variableData)}}}`;
        else if(prop.variable.variableType==="exVariable")
        str += `{{${this.expToHTML(prop.value)}}}`;

      }
      else if(field.icon){
        str += `${field.icon}`;
      }

    }
      return str.trim();
  }
  addChipIconStr(field){
    let str='';
    if(field && field.properties && field.properties.find(prop => prop.name === "removable")){
    let prop=field.properties.find(prop => prop.name === "removable");
      if(prop.variable && prop.variable.variableData && (prop.variable.variableData!=='' || prop.variable.variableData!==null )){
        if(prop.variable.variableType==="expression")
        str += `    <mat-icon
        matChipRemove *ngIf="${this.expToHTML(prop.variable.variableData)}">${this.geticon(field)}</mat-icon>`;
        else if(prop.variable.variableType==="exVariable")
        str += `    <mat-icon 
        matChipRemove *ngIf="${this.parseVariableForBinding(prop.value)}">${this.geticon(field)}</mat-icon>`;

      }
      else if(field && field.removable && field.removable===true){
        str += `    <mat-icon
        matChipRemove>${this.geticon(field)}</mat-icon>
        `
      }
    }
    
    return str.trim();
  }
  getbasicchipListCode(field): string{

    return `<mat-chip-list 
    class="${this.getClassFromTag('chiplist','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field,'','')}
    class="${field.type}-${field.id} ${field.class ? field.class : ''}"
    ${this.returnExpressionAttribute(field, 'multiple')}
    ${this.addFormAttr(field)}
    ${this.returnExpressionAttribute(field, 'draggable')}
    ${this.returnExpressionAttribute(field, 'hidden')}
    ${this.returnExpressionAttribute(field, 'autofocus')}
    ${this.addmatChipListStacked(field)}>
    <mat-chip
    class="${this.getClassFromTag('chiplist','Chip')}${field.id} ${field.classChip ? field.classChip : ''}"
    ${this.addStyle(field,'Chip')}
    ${this.generateEventString(field,'','Chip')}
    ${this.generateGlobalAttrString(field,'','Chip')}
    ${this.generateFlexChildString(field,'','Chip')}
    ${this.returnNgForAttr(field)} 
    ${this.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.returnExpressionAttribute(field, 'disableripple')}
    ${this.returnbindedAttribute(field,'selected','properties','selected')}
    ${this.returnbindedAttribute(field,'chipColor','properties','color')}
    >
    ${this.returnOptionDisplayKey(field)}
    </mat-chip>
    </mat-chip-list>
    `
  }
  addmatChipListStacked(field: any) {
    let str='';
    if(field.matChipListStacked){
      str += `[ngClass]="'mat-chip-list-stacked'" aria-orientation="vertical"`;
    }
    return str.trim();
  }
  returnNgForAttr(field: any) {
    let str='';
    if(field){
      if (field.options && field.options.length !== 0 && field.properties.find(prop => prop.changeableKey === 'options').variable && (field.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
        let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
        str+=`*ngFor="let item of ${optionss}"`;
      }
    }
    return str.trim();
  }
  returnNgForAttrFiltered(field: any) {
    let str='';
    if(field){
      if (field.filteredOptions && field.filteredOptions.length !== 0 && field.properties.find(prop => prop.changeableKey === 'filteredOptions').variable && (field.properties.find(prop => prop.changeableKey === 'filteredOptions').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'filteredOptions').variable.variableData !== null)) {
        let optionss = field.properties.find(prop => prop.changeableKey === 'filteredOptions').variable.variableData.variableName;
        str+=`*ngFor="let item of ${optionss}"`;
      }
    }
    return str.trim();
  }
  returnOptionDisplayKey(field:any){
    let str='';
    if(field && field.options && field.options.length !== 0){
      if(field.optionDisplayKey &&
        field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable
      && (field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData === '' || field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData === null)){
        str += `{{${field.optionDisplayKey}}}`;
      }
      else if(field.optionDisplayKey===null || field.optionDisplayKey==='' || field.optionDisplayKey===undefined || field.options===''){
        str += `{{item}}`;
      }
      else if(field.optionDisplayKey && field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable
      && (field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'optionDisplayKey').variable.variableData !== null)){
        str += `{{${field.optionDisplayKey}}}`;
      }

    }
    return str.trim();
  }
  returnDisplayKeyF(field:any){
    let str='';
    if(field && field.filteredOptions && field.filteredOptions.length !== 0){
      if(field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable
      && (field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable.variableData === '' || field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable.variableData === null)){
        str += `{{${field.displayKeyF}}}`;
      }
      else if(field.displayKeyF===null || field.filteredOptions===''){
        str += `{{item}}`;
      }
      else if(field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable
      && (field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'displayKeyF').variable.variableData !== null)){
        str += `{{${field.displayKeyF}}}`;
      }

    }
    return str.trim();
  }
  returnSelectedValueKey(field:any){
    let str='';
    if(field && field.options && field.options.length !== 0){
      if(field.selectedValueKey &&
        field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable
      && ( (field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData === '' 
      || field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData === null))){
        if(field.selectedValueKey.includes('item')){
          str += `${field.selectedValueKey}`
        }
        else{
          str += field.selectedValueKey;
        }
      }
      else if(field.selectedValueKey===null || field.selectedValueKey=== '' || field.selectedValueKey=== ''|| field.selectedValueKey=== undefined || field.options===''){
        str += `item`;
      }
      else if(field.selectedValueKey && field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable
      && (field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'selectedValueKey').variable.variableData !== null)){
        str += field.selectedValueKey;
      }

    }
    if(str){
    return `[value]="`+str+`"`;
    }
    else{
      return str.trim();
    }
  }
  returnValueKeyF(field:any){
    let str='';
    if(field && field.filteredOptions && field.filteredOptions.length !== 0){
      if(field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable
      && (field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable.variableData === '' || field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable.variableData === null)){
        str += field.valueKeyF;
      }
      else if(field.valueKeyF===null || field.filteredOptions===''){
        str += `item`;
      }
      else if(field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable
      && (field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable.variableData !== '' || field.properties.find(prop => prop.changeableKey === 'valueKeyF').variable.variableData !== null)){
        str += field.valueKeyF;
      }

    }
    if(str){
      return `[value]="`+str+`"`;
      }
      else{
        return str.trim();
      }
  }
  getCardCode(field,type,formGroup): string {
    return `<mat-card
    class="${this.getClassFromTag('card', '')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field, '')}
    ${this.generateEventString(field, '', '')}
    ${this.generateGlobalAttrString(field, '', '')}
    ${this.generateFlexChildString(field, '', '')}
    ${this.addTemplateRefAttr(field)}
    ${this.generateFormControlStr(field, type)}
            ${this.addfxLayoutCardRes(field, "")}
            ${this.addfxLayoutAlignCardRes(field, "")}
            ${this.returnExpressionAttribute(field, 'role')}
            >
            ${this.addCard(field)}
            ${this.addCardGroup(field)}
            ${this.addCardHeader(field)}
            ${this.addCardImg(field)}
            ${this.addCardContent(field)}
            ${this.addCardActions(field)}
            ${this.addCardFooter(field)}
            </mat-card>`;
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
   getButtonNestedCode(field,tagClass,tag,extraDirectives){
    return `
    <button mat-button
    ${this.addIdAttr(field)}
    ${this.returnbindedAttribute(field, 'inputType'+tag,'properties','type')}
    class="${this.getClassFromTag('datePicker',tagClass)}${field.id} ${field['class'+tagClass] ? field['class'+tagClass] : ''}"
    ${this.addStyle(field,tagClass)}
    ${this.generateEventString(field,'',tagClass)}
        ${this.addButtondirectiveNested(field,tag)}
        ${this.getGeneralProps(field,tag).trim()}
        ${this.returnbindedAttribute(field, 'disableripple'+tag,'properties','disableripple')}
        ${this.returnbindedAttribute(field, 'disabled'+tag,'properties','disabled')}
        ${this.returnbindedAttribute(field, 'ariaLabel'+tag,'properties','ariaLabel')}
        ${this.returnbindedAttribute(field, 'ariaLabelledby'+tag,'properties','ariaLabelledby')}
        ${this.returnbindedAttribute(field, 'ariaDisabled'+tag,'properties','ariaDisabled')}
        ${this.returnbindedAttribute(field,"matFormFieldColor"+tag,"properties","color")}
        ${this.returnbindedAttribute(field, 'autofocus'+tag,'properties','autofocus')} 
        ${this.addFlexResponsiveProps(field,"fxFlex"+tag,"fxFlex")}
        ${this.addFlexResponsiveProps(field,"fxFlexOrder"+tag,"fxFlexOrder")}
        ${this.addFlexResponsiveProps(field,"fxFlexOffset"+tag,"fxFlexOffset")}
        ${this.addFlexResponsiveProps(field,"fxFlexFill"+tag,"fxFlexFill")}
        ${this.addFlexResponsiveProps(field,"fxFlexAlign"+tag,"fxFlexAlign")}
        ${this.returnbindedAttribute(field,'formaction'+tag,'properties','formaction')}
        ${this.returnbindedAttribute(field,'formenctype'+tag,'properties','formenctype')}
        ${this.returnbindedAttribute(field,'formmethod'+tag,'properties','formmethod')}
        ${this.returnbindedAttribute(field,'formnovalidate'+tag,'properties','formnovalidate')}
        ${this.returnbindedAttribute(field,'formtarget'+tag,'properties','formtarget')}
        ${this.addExtraDirectives(field,extraDirectives)}>
        ${this.addIconButtonNested(field,tag)}
        ${this.addLabelButtonNested(field,tag)}
        </button>`.trim();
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
        ${this.generateFormControlStr(field, type)}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.returnExpressionAttribute(field, 'draggable')}>
        ${this.addIconButton(field)}
        ${this.addLabelButton(field)}
        </button>`;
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

  getSelectCode(field,type,formGroup): string {
    return `
    <mat-form-field
    class="${this.getClassFromTag('select','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.addStyle(field,'MatFormField')}
    ${this.generateEventString(field,'','MatFormField')}
    ${this.generateGlobalAttrString(field,'','MatFormField')}
    ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.addColorAttribute(field)}
        ${this.returnbindedAttribute(field,'requireMarker','matFormFieldProperties','hideRequiredMarker')}
        ${this.returnbindedAttribute(field,'floatLabel','matFormFieldProperties','floatLabel')}
        ${this.returnbindedAttribute(field,'hintLabel','matFormFieldProperties','hintLabel')}
        ${this.returnbindedAttribute(field,'appearance','matFormFieldProperties','appearance')}
        ${this.returnbindedAttribute(field,'draggable','behavior','draggable')}
        ${this.returnbindedAttribute(field,'hidden','behavior','hidden')}
        ${this.addTemplateRefAttr(field)}>
        ${this.addLabelSelect(field)}
        <mat-select
        class="${this.getClassFromTag('select','')}${field.id} ${field.class ? field.class : ''}"
        ${this.addStyle(field,'')}
        ${this.generateEventString(field,'','')}
        ${this.generateGlobalAttrString(field,'','')}
        ${this.generateFlexChildString(field,'','')}
        ${this.addValidationAttribute(field)}
        ${this.generateFormControlStr(field,type)}
        ${this.returnbindedAttribute(field,'panelClass','properties','panelClass')}
        ${this.returnbindedAttribute(field,'placeholder','properties','placeholder')}
        ${this.returnExpressionAttribute(field, 'role')}
        ${this.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.returnExpressionAttribute(field, 'ariaDescribedby')}
        ${this.returnExpressionAttribute(field, 'errorStateMatcher')}
        ${this.returnbindedAttribute(field,'disableripple','properties','disableRipple')}
        ${this.returnbindedAttribute(field,'typeaheadDebounceInterval','properties','typeaheadDebounceInterval')}
        ${this.returnExpressionAttribute(field, 'errorStateMatcher')}
        ${this.returnbindedAttribute(field,'compareWith','properties','compareWith')}
        ${this.returnbindedAttribute(field,'sortComparator','properties','sortComparator')}
        ${this.returnbindedAttribute(field,'readonly','properties','readonly')}
        ${this.returnbindedAttribute(field,'multiple','properties','multiple')}
        ${this.returnbindedAttribute(field,'disableOptionCentering','properties','disableOptionCentering')}
        ${this.returnbindedAttribute(field,'disabled','properties','disabled')}
        ${this.returnbindedAttribute(field,'required','validation','required')}
        ${this.returnbindedAttribute(field,'autofocus','behavior','autofocus')}
          ${this.addFormAttr(field)}>${this.addSelectTrigger(field)}${this.createOptGroupOROptionsStr(field, 'select')}
        </mat-select>${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>`;
  }

  getToggleCode(field,type,formGroup): string {
    return `
    <span 
    class="${this.getClassFromTag('toggle','Span')}${field.id} ${field.classSpan ? field.classSpan : ''}"
    ${this.addStyle(field,'Span')}
    ${this.generateEventString(field,'','Span')}
    ${this.generateGlobalAttrString(field,'','Span')}
    ${this.generateFlexChildString(field,'','Span')}
    >

      <mat-slide-toggle
      class="${this.getClassFromTag('toggle','')}${field.id} ${field.class ? field.class : ''}"
      ${this.addStyle(field,'')}
      ${this.generateEventString(field,'','')}
      ${this.generateGlobalAttrString(field,'','')}
      ${this.generateFlexChildString(field,'','')}
      ${this.generateEventString(field,'toggle','')}
        ${this.returnExpressionAttribute(field, 'fxLayoutGap')}
        ${this.returnExpressionAttribute(field, 'role')}
        ${this.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.returnExpressionAttribute(field, 'contenteditable')}
        ${this.returnExpressionAttribute(field, 'disabled')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'checked')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.returnExpressionAttribute(field, 'disableripple')}
        ${this.returnExpressionAttribute(field, 'required')}
        ${this.returnExpressionAttribute(field, 'labelPosition')}
        ${this.generateFormControlStr(field,type)}
        ${this.addTemplateRefAttr(field)}
        ${this.returnExpressionAttribute(field, 'checkboxColor')}
        ${this.returnExpressionAttribute(field, 'autofocus')}
        ${this.addFormAttr(field)}
        ${this.addColorAttribute(field)}
      >${field.label}</mat-slide-toggle>${this.addErrorMarkup(field,type,formGroup)}
    </span>`;
  }

  getCheckboxCode(field,type,formGroup): string {
    return `
    <span
    class="${this.getClassFromTag('checkbox','Span')}${field.id} ${field.classSpan ? field.classSpan : ''}"
    ${this.addStyle(field,'Span')}
    ${this.generateEventString(field,'','Span')}
    ${this.generateGlobalAttrString(field,'','Span')}
    ${this.generateFlexChildString(field,'','Span')}
    >
    <mat-checkbox
    class="${this.getClassFromTag('checkbox','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field, '', '')}
    ${this.addTemplateRefAttr(field)}
            ${this.returnExpressionAttribute(field, 'contenteditable')}
            ${this.returnExpressionAttribute(field, 'disabled')}
            ${this.returnExpressionAttribute(field, 'draggable')}
            ${this.returnExpressionAttribute(field, 'checked')}
            ${this.returnExpressionAttribute(field, 'disableripple')}
            ${this.returnExpressionAttribute(field, 'indeterminate')}
            ${this.returnExpressionAttribute(field, 'required')}
            ${this.returnExpressionAttribute(field, 'labelPosition')}
            ${this.returnExpressionAttribute(field, 'ariaLabel')}
            ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
            ${this.generateFormControlStr(field,type)}
            ${this.returnbindedAttribute(field, "matFormFieldColor", "properties", "color")}
            ${this.returnExpressionAttribute(field, 'readonly')}>${field.label}
      </mat-checkbox>${this.addErrorMarkup(field,type,formGroup)}
    </span>`;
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
  getTextAreaCode(field,type,formGroup): string {
    return `
      <mat-form-field
      class="${this.getClassFromTag('textArea','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
      ${this.addStyle(field,'MatFormField')}
      ${this.generateEventString(field,'','MatFormField')}
      ${this.generateGlobalAttrString(field,'','MatFormField')}
      ${this.generateFlexChildString(field,'','MatFormField')}
          ${this.addTemplateRefAttr(field)}
          ${this.returnExpressionAttribute(field, 'floatLabel')}
          ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
          ${this.returnExpressionAttribute(field, 'hintLabel')}
          ${this.returnExpressionAttribute(field, 'appearance')}
          ${this.returnExpressionAttribute(field, 'draggable')}
          ${this.returnExpressionAttribute(field, 'hidden')}
          ${this.addHideRequireMarkerAtteribute(field)}>${this.addLabelSelect(field)}
        <textarea
        matInput
          class="${this.getClassFromTag('textArea','')}${field.id} ${field.class ? field.class : ''}"
          ${this.addStyle(field,'')}
          ${this.generateEventString(field,'','')}
          ${this.generateGlobalAttrString(field,'','')}
          ${this.generateFlexChildString(field,'','')}
          ${this.returnExpressionAttribute(field, 'placeholder')}
          ${this.addValidationAttribute(field)}
          ${this.returnExpressionAttribute(field, 'step')}
          ${this.generateFormControlStr(field,type)}
          ${this.returnExpressionAttribute(field, 'autofocus')}
          ${this.returnExpressionAttribute(field, 'minLength')}
          ${this.returnExpressionAttribute(field,'ariaLabel')}
          ${this.returnExpressionAttribute(field,'ariaLabelledby')}
          ${this.returnExpressionAttribute(field,'ariaDescribedby')}
          ${this.returnExpressionAttribute(field, 'maxLength')}
          ${this.returnExpressionAttribute(field, 'pattern')}
          ${this.returnExpressionAttribute(field, 'contenteditable')}
          ${this.returnExpressionAttribute(field, 'autocomplete')}
          ${this.addFormAttr(field)}
          ${this.returnExpressionAttribute(field, 'readonly')}
          ${this.returnExpressionAttribute(field, 'required')}
          ${this.returnExpressionAttribute(field, 'size')}
          ${this.returnExpressionAttribute(field, 'cdkAutosizeMinRows')}
          ${this.returnExpressionAttribute(field, 'cdkAutosizeMaxRows')}
          cdkTextareaAutosize
          #autosize="cdkTextareaAutosize">
        </textarea>${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>`;
  }

//      [matAutocomplete]="auto" removed         ${this.returnExpressionAttribute(field,'customName')}




  getAutoCompleteCode(field,type,formGroup): string {
    return `
    <mat-form-field          
     class="${this.getClassFromTag('autoComplete','MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
     ${this.addStyle(field,'MatFormField')}
     ${this.generateEventString(field,'','MatFormField')}
     ${this.generateGlobalAttrString(field,'','MatFormField')}
     ${this.generateFlexChildString(field,'','MatFormField')}
        ${this.addTemplateRefAttr(field)}
        ${this.returnExpressionAttribute(field, 'floatLabel')}
        ${this.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.returnExpressionAttribute(field, 'hintLabel')}
        ${this.returnExpressionAttribute(field, 'appearance')}
        ${this.returnExpressionAttribute(field, 'draggable')}
        ${this.returnExpressionAttribute(field, 'hidden')}
        ${this.addHideRequireMarkerAtteribute(field)}>${this.addLabelSelect(field)}
      <input
      matInput
      [matAutocomplete]="auto"
      class="${this.getClassFromTag('autoComplete','Input')}${field.id} ${field.classInput ? field.classInput: ''}"
      ${this.addStyle(field,'Input')}
      ${this.generateEventString(field,'','Input')}
      ${this.generateGlobalAttrString(field,'','Input')}
      ${this.generateFlexChildString(field,'','Input')}
      ${this.returnExpressionAttribute(field, 'placeholder')}
      ${this.addValidationAttribute(field)}
      ${this.returnExpressionAttribute(field, 'step')}
      ${this.generateFormControlStr(field,type)}
      ${this.returnExpressionAttribute(field, 'autofocus')}
      ${this.returnExpressionAttribute(field, 'minLength')}
      ${this.returnExpressionAttribute(field, 'maxLength')}
      ${this.returnExpressionAttribute(field, 'pattern')}
      ${this.returnExpressionAttribute(field, 'role')}
      ${this.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
      ${this.returnExpressionAttribute(field, 'spellcheck')}
      ${this.returnExpressionAttribute(field, 'contenteditable')}
        ${this.returnExpressionAttribute(field, 'autocomplete')}
        ${this.returnExpressionAttribute(field, 'activeOption')}
        ${this.returnExpressionAttribute(field, 'optionSelections')}
        ${this.returnExpressionAttribute(field, 'panelClosingActions')}
        ${this.returnExpressionAttribute(field, 'connectedTo')}
        ${this.returnExpressionAttribute(field, 'autocompleteDisabled')}
        ${this.returnExpressionAttribute(field, 'panelOpen')}
        ${this.returnExpressionAttribute(field, 'position')}
        ${this.returnExpressionAttribute(field, 'readonly')}
        type="${field.inputType}"
        ${this.returnExpressionAttribute(field, 'required')}
        ${this.returnExpressionAttribute(field, 'size')}>
        <mat-autocomplete
        class="${this.getClassFromTag('autoComplete','')}${field.id} ${field.class ? field.class : ''}"
        ${this.addStyle(field,'')}
        ${this.generateEventString(field,'','')}   
        ${this.generateGlobalAttrString(field,'','')}    
        ${this.generateFlexChildString(field,'','')}    
        ${this.classAuto(field)}  
        ${this.addautoActiveFirstOption(field)}
         #auto="matAutocomplete"
         ${this.returnExpressionAttribute(field, 'classList')}
         ${this.returnExpressionAttribute(field, 'disableRipple')}
         ${this.returnExpressionAttribute(field, 'displayWith')}
         ${this.returnExpressionAttribute(field, 'panelWidth')}
         >${this.createOptGroupOROptionsStr(field, 'select')}
        </mat-autocomplete>${this.addMatHint(field)}${this.addAdvSuffix(field)}${this.addAdvPrefix(field)}${this.addErrorMarkup(field,type,formGroup)}
        </mat-form-field>`;
        // ${this.createOptions(field, 'select')}
  }
classAuto (field){
  let str='';
  if(field.classList){
    str += ` class="${field.classList}"`
  }
  return str;
}
  getRadioButtonCode(field,type,formGroup): string {
    return `
    <mat-radio-group
    class="${this.getClassFromTag('radioButton','RadioGroup')}${field.id} ${field.classRadioGroup ? field.classRadioGroup : ''}"
    ${this.addStyle(field,'RadioGroup')}
    ${this.generateEventString(field,'','RadioGroup')}
    ${this.generateGlobalAttrString(field,'','RadioGroup')}
    ${this.generateFlexChildString(field,'','RadioGroup')}
    ${this.generateEventString(field, 'RadioGroup', '')}
    ${this.addTemplateRefAttr(field)}
    ${this.generateFormControlStr(field, type)}
    ${this.addfxLayout(field)}
    ${this.addfxLayoutAlign(field)}
    ${this.returnExpressionAttribute(field, 'fxLayoutGap')}
    ${this.returnExpressionAttribute(field, 'contenteditable')}
    ${this.returnExpressionAttribute(field, 'disabled')}
    ${this.returnExpressionAttribute(field, 'hidden')}
    ${this.returnExpressionAttribute(field, 'arialabel')}
    ${this.returnExpressionAttribute(field, 'arialabelledby')}
    ${this.returnExpressionAttribute(field, 'ariadescribedby')}
    ${this.returnExpressionAttribute(field, 'readonly')}
    ${this.returnExpressionAttribute(field, 'draggable')}
    ${this.returnExpressionAttribute(field, 'checked')}
    ${this.returnExpressionAttribute(field, 'disableripple')}
    ${this.returnExpressionAttribute(field, 'indeterminate')}
    ${this.returnExpressionAttribute(field, 'required')}
    ${this.returnExpressionAttribute(field, 'labelPosition')}
    ${this.addColorAttribute(field)}
    ${this.generateFormControlStr(field,type)}
    ${this.returnExpressionAttribute(field, 'spellcheck')}>
    ${this.addDefaultRadioButtons(field)} ${this.createOptGroupOROptionsStr(field, 'radio')} 
  </mat-radio-group>
  `
  }
  addDefaultRadioButtons(field){
    let str = '';
    if(field.options.length <= 0){
      str += `<mat-radio-button
      ${this.generateEventString(field,'','')}
      ${this.generateGlobalAttrString(field,'','')}
      ${this.generateFlexChildString(field,'','')}
      ${this.generateEventString(field,'RadioButton','')}
      ${this.returnExpressionAttribute(field, 'ariaLabelRadio')}
      ${this.returnExpressionAttribute(field, 'ariaLabelledbyRadio')}
      ${this.returnExpressionAttribute(field, 'ariaDescribedbyRadio')}

      value="1">Option 1</mat-radio-button>
      <mat-radio-button 
      ${this.generateEventString(field,'','')}
      ${this.generateGlobalAttrString(field,'','')}
      ${this.generateFlexChildString(field,'','')}
      ${this.generateEventString(field,'RadioButton','')}
      ${this.returnExpressionAttribute(field, 'ariaLabelRadio')}
      ${this.returnExpressionAttribute(field, 'ariaLabelledbyRadio')}
      ${this.returnExpressionAttribute(field, 'ariaDescribedbyRadio')}
      value="2">Option 2</mat-radio-button>`
    }
    return str;
  }
  addfxLayout(field:any) {
    let str='';
    if(field.fxLayoutDir || field.fxLayoutDir == ''){
      str += `fxLayout="${field.fxLayoutDir} ${field.wrapping?field.wrapping:''}"`;
    }
    if(field.fxLayoutDirXs || field.fxLayoutDirXs == ''){
      str += `fxLayout.xs="${field.fxLayoutDirXs} ${field.wrappingXs?field.wrappingXs:''}"`;
    }
    if(field.fxLayoutDirSm || field.fxLayoutDirSm == ''){
      str += `fxLayout.sm="${field.fxLayoutDirSm} ${field.wrappingSm?field.wrappingSm:''}"`;
    }
    if(field.fxLayoutDirMd || field.fxLayoutDirMd == ''){
      str += `fxLayout.md="${field.fxLayoutDirMd} ${field.wrappingMd?field.wrappingMd:''}"`;
    }
    if(field.fxLayoutDirLg || field.fxLayoutDirLg == ''){
      str += `fxLayout.lg="${field.fxLayoutDirLg} ${field.wrappingLg?field.wrappingLg:''}"`;
    }
    if(field.fxLayoutDirXl || field.fxLayoutDirXl == ''){
      str += `fxLayout.xl="${field.fxLayoutDirXl} ${field.wrappingXl?field.wrappingXl:''}"`;
    }
    if(field.fxLayoutDirLtSm || field.fxLayoutDirLtSm == ''){
      str += `fxLayout.lt-sm="${field.fxLayoutDirLtSm} ${field.wrappingLtSm?field.wrappingLtSm:''}"`;
    }
    if(field.fxLayoutDirLtMd || field.fxLayoutDirLtMd == ''){
      str += `fxLayout.lt-md="${field.fxLayoutDirLtMd} ${field.wrappingLtMd?field.wrappingLtMd:''}"`;
    }
    if(field.fxLayoutDirLtLg || field.fxLayoutDirLtLg == ''){
      str += `fxLayout.lt-lg="${field.fxLayoutDirLtLg} ${field.wrappingLtLg?field.wrappingLtLg:''}"`;
    }
    if(field.fxLayoutDirLtXl || field.fxLayoutDirLtXl == ''){
      str += `fxLayout.lt-xl="${field.fxLayoutDirLtXl} ${field.wrappingLtXl?field.wrappingLtXl:''}"`;
    }
    if(field.fxLayoutDirGtXs || field.fxLayoutDirGtXs == ''){
      str += `fxLayout.gt-xs="${field.fxLayoutDirGtXs} ${field.wrappingGtXs? field.wrappingGtXs :''}"`;
    }
    if(field.fxLayoutDirGtSm || field.fxLayoutDirGtSm == ''){
      str += `fxLayout.gt-sm="${field.fxLayoutDirGtSm} ${field.wrappingGtSm?field.wrappingGtSm:''}"`;
    }
    if(field.fxLayoutDirGtMd || field.fxLayoutDirGtMd == ''){
      str += `fxLayout.gt-md="${field.fxLayoutDirGtMd} ${field.wrappingGtMd?field.wrappingGtMd:''}"`;
    }
    if(field.fxLayoutDirGtLg || field.fxLayoutDirGtLg == ''){
      str += `fxLayout.gt-lg="${field.fxLayoutDirGtLg} ${field.wrappingGtLg?field.wrappingGtLg:''}"`;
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
    if (field['style'+tagName]) {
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

  addautoActiveFirstOption(field: any) {
    let str = '';
    if (field.autoActiveFirstOption) {
      str += `autoActiveFirstOption`;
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
  getExpPanelCode(field: any,type,formGroup): string {
    let str="";
    if(field){
      str += `
      <mat-expansion-panel
      class="${this.getClassFromTag('matExpansionPanel','')}${field.id} ${field.class ? field.class : ''}"
      ${this.addStyle(field, '')}
      ${this.addTemplateRefAttr(field)}
      ${this.generateEventString(field,'','')}
      ${this.generateGlobalAttrString(field,'','')}
      ${this.generateFlexChildString(field,'','')}
      ${this.returnbindedAttribute(field,'displayMode',"properties","displayMode")}
      ${this.returnbindedAttribute(field,'disabled',"properties","disabled")}
      ${this.returnbindedAttribute(field,'expanded',"properties","expanded")}
       ${this.returnbindedAttribute(field,'hideToggle',"properties","hideToggle")}
       ${this.returnbindedAttribute(field,'togglePosition',"properties","togglePosition")}
       ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}
       ${this.returnExpressionAttribute(field, 'role')}
       ${this.addAriaControls(field)}       
       ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}       
       ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}       
       ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}
       ${this.generateEventString(field,'expansion','')}
      >
      ${this.addHeaderPanel(field)}
      ${this.addContentPanel(field)}
      ${this.addActionPanel(field)}

      </mat-expansion-panel>
      `;
    }
    return str.trim();
  }
  addHeaderPanel(field: any) {
    let str = "";
    if(field && field.value[2]){
      str += `
      <mat-expansion-panel-header
      class="${this.getClassFromTag('matExpansionPanel','PanelHeader')}${field.id} ${field.classPanelHeader ? field.classPanelHeader : ''}"
      ${this.addStyle(field,'PanelHeader')}
      ${this.generateEventString(field,'','PanelHeader')}
      ${this.generateGlobalAttrString(field,'','PanelHeader')}
      ${this.generateFlexChildString(field,'','PanelHeader')}
      >
      ${this.addTitleSubTitle(field)}
      ${this.markupGenerator(field.value[2])}
      </mat-expansion-panel-header>
      `;
    }
    return str.trim();
  }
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
  addTitleSubTitle(field: any) {
    let str='';
    if(field && field.matPanelTitle){
      str+=`<mat-panel-title
      class="${this.getClassFromTag('matExpansionPanel','PanelTitle')}${field.id} ${field.classPanelTitle ? field.classPanelTitle : ''}"
      ${this.addStyle(field,'PanelTitle')}
      ${this.generateEventString(field,'','PanelTitle')}
      ${this.generateGlobalAttrString(field,'','PanelTitle')}
      ${this.generateFlexChildString(field,'','PanelTitle')}
      >
      ${this.addBindedLabels(field,'matPanelTitle','properties')}
      </mat-panel-title>`
    }
    if(field && field.matPanelDescription){
      str+=`<mat-panel-description
      class="${this.getClassFromTag('matExpansionPanel','PanelDescription')}${field.id} ${field.classPanelDescription ? field.classPanelDescription : ''}"
      ${this.addStyle(field,'PanelDescription')}
      ${this.generateEventString(field,'','PanelDescription')}
      ${this.generateGlobalAttrString(field,'','PanelDescription')}
      ${this.generateFlexChildString(field,'','PanelDescription')}
      >
      ${this.addBindedLabels(field,'matPanelDescription','properties')}
      </mat-panel-description>`
    }
    return str.trim();
  }
  addContentPanel(field) {
    let str = '';
    if (field && field.value[0]) {
      str += `${this.markupGenerator(field.value[0])}`
    }
    return str.trim();
  }
  addActionPanel(field) {
    let str = '';
    if (field && field.value[1]) {
      str += `<mat-action-row
      class="${this.getClassFromTag('matExpansionPanel','PanelActions')}${field.id} ${field.classPanelActions ? field.classPanelActions : ''}"
      ${this.addStyle(field,'PanelActions')}
      ${this.generateEventString(field,'','PanelActions')}
      ${this.generateGlobalAttrString(field,'','PanelActions')}
      ${this.generateFlexChildString(field,'','PanelActions')}
      >
      ${this.markupGenerator(field.value[1])}
      </mat-action-row>
      `
    }
    if(field.lazyRendering){
     str=`<ng-template 
     matExpansionPanelContent>
     ${str.trim()}
     </ng-template>`
    }
    return str.trim();
  }

  // accordion markup start
  generateAccordionMarkup(field) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
       str += `<mat-accordion
       class="${this.getClassFromTag('accordion','')}${field.id} ${field.class ? field.class: ''}"
       ${this.addStyle(field,'')}
       ${this.generateEventString(field,'','')}
       ${this.addNgIf(field)} 
       ${this.addIdAttr(field)}
       ${this.addTemplateRefAttr(field)}
       ${this.returnbindedAttribute(field,'title','properties','title')}     
       ${this.returnbindedAttribute(field,'spellcheck','properties','spellcheck')}     
       ${this.returnbindedAttribute(field,'tabindex','properties','tabindex')}     
       ${this.returnbindedAttribute(field,'dir','properties','dir')}     
       ${this.returnbindedAttribute(field,'dirname','properties','dirname')}     
       ${this.returnbindedAttribute(field,'form','properties','form')}     
       ${this.returnbindedAttribute(field,'lang','properties','lang')}     
       ${this.returnbindedAttribute(field,'accessKey','properties','accessKey')}   
       ${this.addDataAttr(field)}  
       ${this.addFlexResponsiveProps(field,"fxFlex")}
       ${this.addFlexResponsiveProps(field,"fxFlexOrder")}
       ${this.addFlexResponsiveProps(field,"fxFlexOffset")}
       ${this.addFlexResponsiveProps(field,"fxFlexFill")}
       ${this.addFlexResponsiveProps(field,"fxFlexAlign")}
       ${this.returnbindedAttribute(field,'displayMode',"properties","displayMode")}
       ${this.returnbindedAttribute(field,'hideToggle',"properties","hideToggle")}
       ${this.returnbindedAttribute(field,'multi',"properties","multi")}
       ${this.returnbindedAttribute(field,'togglePosition',"properties","togglePosition")}
       ${this.returnExpressionAttribute(field, 'role')}
       ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}      
       ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}       
       ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}       
       ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}    
       >
       ${this.markupGenerator(field)}
       </mat-accordion>`
      
    }
    return str.trim();
  }
  // accordion markup end
  getStepperCode(field,type,formGroup) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
       str += `<mat-stepper
       class="${this.getClassFromTag('stepper','')}${field.id} ${field.class ? field.class : ''}"
       ${this.addStyle(field,'')}
       ${this.generateEventString(field,'','')}
       ${this.generateGlobalAttrString(field,'','')}
       ${this.generateFlexChildString(field, '', '')}
       ${this.addTemplateRefAttr(field)}
       ${this.addfxLayout(field)}
       ${this.addfxLayoutAlign(field)}
       ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
       ${this.returnbindedAttribute(field,'color',"properties","color")}
       ${this.returnbindedAttribute(field,'orientation',"properties","orientation")}
       ${this.returnbindedAttribute(field,'selectedIndex',"properties","selectedIndex")}
       ${this.returnbindedAttribute(field,'labelPosition',"properties","labelPosition")}
       ${this.returnbindedAttribute(field,'selected',"properties","selected")}
       ${this.returnbindedAttribute(field,'disableripple',"properties","disableripple")}
       ${this.returnbindedAttribute(field,'linear',"properties","linear")}
       ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}      
       ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}       
       ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}       
       ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}   
   
       ${this.returnExpressionAttribute(field, 'ariaLabel')}
       ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
       ${this.generateFormGroupStr(field,type)}
       >
       ${field.formControl?this.markupGenerator(field,"stepperFormControl"):this.markupGenerator(field)}
       </mat-stepper>`
      
    }
    // if(field.formGroup){
    //   let strr=`<form [formGroup]="${field.formGroup}">`+str+`</form>`;
    //   str=strr;
    // }
    return str.trim();
  }
  getStepCode(field,type,formGroup,steppertype,fcontrol) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
       str += `<mat-step
       class="${this.getClassFromTag('step','')}${field.id} ${field.class ? field.class : ''}"
    ${this.addStyle(field,'')}
    ${this.generateEventString(field,'','')}
    ${this.generateGlobalAttrString(field,'','')}
    ${this.generateFlexChildString(field, '', '')}
    ${this.addTemplateRefAttr(field)}
       ${this.addStepControlAndFormControl(field, steppertype,fcontrol)}
       ${this.returnbindedAttribute(field,'color',"properties","color")}
       ${this.returnbindedAttribute(field,'completed',"properties","completed")}
       ${this.returnbindedAttribute(field,'editable',"properties","editable")}
       ${this.returnbindedAttribute(field,'errorMessage',"properties","errorMessage")}
       ${this.returnbindedAttribute(field,'hasError',"properties","hasError")}
       ${this.returnbindedAttribute(field,'optional',"properties","optional")}
       ${this.returnbindedAttribute(field,'state',"properties","state")}
       ${!field.matStepLabel?this.returnbindedAttribute(field,'label',"properties","label"):''}
       ${this.returnExpressionAttribute(field, 'ariaLabel')}
       ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
       ${this.returnbindedAttribute(field,'autofocus',"behavior","autofocus")}      
       ${this.returnbindedAttribute(field,'hidden',"behavior","hidden")}       
       ${this.returnbindedAttribute(field,'draggable',"behavior","draggable")}       
       ${this.returnbindedAttribute(field,'contenteditable',"behavior","contenteditable")}   
       >
       ${this.getInnerHTMLstep(field,steppertype)}
       
       </mat-step>`
      
    }
    return str.trim();
  }
  addStepControlAndFormControl(field,type,fcontrol){
    let str="";
    if(type=="stepperFormControl" && field.stepControl && fcontrol){
      str+=`formGroupName="${field.stepControl || field.type+field.id}"  [stepControl]="$any(${fcontrol}.get('${field.stepControl || field.type+field.id}'))"`
    }
    else {
      if(field.stepControl){
        str += `[stepControl]="${field.stepControl}" `
      }
      if(field.formControl){
        str += `[formGroup]="${field.formControl}" `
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
  getInnerHTMLstep(field: any,stepperType?) {
    let str="";
    if(field.matStepContent===false){
    str+=`
    ${this.addMatStepLabel(field)}
    ${this.markupGenerator(field,stepperType)}
       ${this.addButtonStep(field,"previous")}
       ${this.addButtonStep(field,"next")}
       ${this.addIcon(field)}
       `;
    }
    else if(field.matStepContent===true){
      str+=`
      ${this.addMatStepLabel(field)}
      <ng-template matStepContent>
      ${this.markupGenerator(field,stepperType)}
      ${this.addButtonStep(field,"previous")}
      ${this.addButtonStep(field,"next")}
      ${this.addIcon(field)}
      </ng-template>
     
         `;
    }
    return str.trim();
  }
  addIcon(field: any) {
    let str="";
    if(field && field.state && field.iconIconStep || field.svgIconIconStep || field.fontSetIconStep || field.fontIconIconStep){
      str +=`<ng-template ${this.returnbindedAttribute(field,"state","properties","matStepperIcon")}>
      ${this.getIconCodeNested(field,'','','IconStep',[],'IconStep','step')}
    </ng-template>`;
    }
    return str.trim();
  }
 addMatStepLabel(field: any) {
    let str="";
    if(field && field.matStepLabel && field.label){
      str +=`<ng-template matStepLabel> ${this.addBindedLabels(field,"label","properties")}  </ng-template>`;
    }
    return str.trim();
  }
  addIconButtonNested(field:any,tag){
    let str="";
    if(field && field['icon'+tag]){
      str +=`<mat-icon>${this.addBindedLabels(field,"icon"+tag,"properties")}</mat-icon>`;   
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
  addButtonStep(field: any, type: string) {
    if(field && type==="previous"){
      if(field && field.matStepperPrevious){
        return `<button mat-button matStepperPrevious>${this.addBindedLabels(field,"matStepperPrevious","properties")}</button>`
      }
      else return'';
    }
    if(field && type==="next"){
      if(field && field.matStepperNext){
        return `<button mat-button matStepperNext>${this.addBindedLabels(field,"matStepperNext","properties")}</button>`
      }
      else return'';

    }
  }
  // mat-tab markup generation start
  getTabOrNavCode(field,type,formGroup){
    if(type=="tabGroup"){
      return this.getTabCode(field,type,formGroup);
    }
    else if(type=="tabNav"){
      return this.getNavCode(field,type,formGroup);
    }
  }
  getTabOrNavGroupCode(field,type,formGroup){
    if(field.tabOrNav=="tabGroup"){
      return this.getTabGroupCode(field,type,formGroup);
    }
    else if(field.tabOrNav=="tabNav"){
      return this.getNavGroupCode(field,type,formGroup);
    }
  }
  getNavGroupCode(field,type,formGroup) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
       str += `<nav mat-tab-nav-bar
       ${this.addNgIf(field)}
       ${this.addTemplateRefAttr(field)}
       ${this.addIdAttr(field)}
       class="${this.getClassFromTag('tabGroup','TabNav')}${field.id} ${field.classTabNav ? field.classTabNav: ''}"
       ${this.addStyle(field,'TabNav')}
       ${this.generateEventString(field,"NavGroup",'')}    
       ${this.generateEventString(field,'','TabNav')} 
       ${this.generateGlobalAttrString(field,'','TabNav')} 
       ${this.generateFlexChildString(field,'','TabNav')} 
       ${this.addfxLayout(field)}
       ${this.addfxLayoutAlign(field)}
       ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
       ${this.returnbindedAttribute(field,'color',"properties","color")}
       ${this.returnbindedAttribute(field,'backgroundColor',"properties","backgroundColor")}
       ${this.returnbindedAttribute(field,'disableripple',"properties","disableRipple")}
       ${this.returnbindedAttribute(field,'disablePagination',"properties","disablePagination")}
       ${this.returnbindedAttribute(field,'tabPanel',"properties","tabPanel")}
       ${this.returnbindedAttribute(field,'focusIndex',"properties","focusIndex")}
       ${this.returnbindedAttribute(field,'selectedIndex',"properties","selectedIndex")}
       ${this.returnbindedAttribute(field,'scrollDistance',"properties","scrollDistance")}
       ${this.returnbindedAttribute(field,'tabindex',"properties","tabindex")}                
       ${this.returnbindedAttribute(field,'matAlignTabs',"properties","mat-align-tabs")}                 
       ${this.returnbindedAttribute(field,'matStretchTabs',"properties","mat-stretch-tabs")}                 
       ${this.generateEventString(field,"TabNav",'')}    
       ${this.generateFormGroupStr(field,type)}
       >
       ${this.markupGenerator(field,'tabNav')}
       </nav>
       <mat-tab-nav-panel ${this.addIdAttr(field)} #${field.tabPanel}></mat-tab-nav-panel>
       `
      
    }
    return str.trim();
  }

  getTabGroupCode(field,type,formGroup) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
       str += `<mat-tab-group
       class="${this.getClassFromTag('tabGroup','')}${field.id} ${field.class ? field.class: ''}"
       ${this.addStyle(field, '')}
       ${this.addTemplateRefAttr(field)}
       ${this.generateEventString(field,'TabGroup','')}    
       ${this.generateEventString(field,'','')}  
       ${this.generateGlobalAttrString(field,'','')}  
       ${this.generateFlexChildString(field,'','')}  
       ${this.addfxLayout(field)}
       ${this.addfxLayoutAlign(field)}
       ${this.addFlexResponsiveProps(field,"fxLayoutGap")}

       ${this.returnbindedAttribute(field,'color',"properties","color")}
       ${this.returnbindedAttribute(field,'animationDuration',"properties","animationDuration")}
       ${this.returnbindedAttribute(field,'backgroundColor',"properties","backgroundColor")}
       ${this.returnbindedAttribute(field,'contentTabIndex',"properties","contentTabIndex")}
       ${this.returnbindedAttribute(field,'disableripple',"properties","disableRipple")}
       ${this.returnbindedAttribute(field,'disablePagination',"properties","disablePagination")}
       ${this.returnbindedAttribute(field,'dynamicHeight',"properties","dynamicHeight")}
       ${this.returnbindedAttribute(field,'headerPosition',"properties","headerPosition")}
       ${this.returnbindedAttribute(field,'preserveContent',"properties","preserveContent")}
       ${this.returnbindedAttribute(field,'defaultColor',"properties","defaultColor")}
       ${this.returnbindedAttribute(field,'selectedIndex',"properties","selectedIndex")}                
       ${this.returnbindedAttribute(field,'matAlignTabs',"properties","mat-align-tabs")}                 
       ${this.returnbindedAttribute(field,'matStretchTabs',"properties","mat-stretch-tabs")}                 
       ${this.generateFormGroupStr(field,type)}
       >
       ${this.markupGenerator(field,'tabGroup')}
       </mat-tab-group>`
      
    }
    // if(field.formGroup){
    //   let strr=`<form [formGroup]="${field.formGroup}">`+str+`</form>`;
    //   str=strr;
    // }
    return str.trim();
  }
getTabCode(field,type,formGroup){
  let str = '';
  // console.log('field =====>>', field);
  if (field) {
    str += `<mat-tab 
    ${this.addTemplateRefAttr(field)}
     ${this.addfxLayout(field)}
     ${this.addfxLayoutAlign(field)}
     ${this.addFlexResponsiveProps(field,"fxLayoutGap")}
     ${this.generateGlobalAttrString(field,'','')}
     ${this.generateFlexChildString(field,'','')}
     ${this.generateEventString(field,'','')}
     ${this.returnbindedAttribute(field,'textLabel',"properties","label")}
     ${this.returnbindedAttribute(field,'bodyClass',"properties","bodyClass")}
     ${this.returnbindedAttribute(field,'labelClass',"properties","labelClass")}
     ${this.returnbindedAttribute(field,'disabled',"properties","disabled")}             
     ${this.returnExpressionAttribute(field, 'ariaLabel')}
     ${this.returnExpressionAttribute(field, 'ariaLabelledby')}
     ${this.generateFormGroupStr(field,type)}
     >
     ${this.addMatTabLabel(field)}
     ${this.addMatTabContent(field)}
     </mat-tab>`
}
return str.trim();
}
getNavCode(field,type,formGroup){
  let str = '';
  // console.log('field =====>>', field);
  if (field) {
    str += `<a mat-tab-link
    ${this.addTemplateRefAttr(field)}
     class="${this.getClassFromTag('tab','Anchor')}${field.id} ${field.classAnchor ? field.classAnchor: ''}"
     ${this.addStyle(field,'Anchor')}
     ${this.generateEventString(field,'','Anchor')} 
     ${this.generateGlobalAttrString(field,'','Anchor')}               
     ${this.generateFlexChildString(field,'','Anchor')}               
     ${this.addfxLayout(field)}
     ${this.addfxLayoutAlign(field)}
     ${this.addFlexResponsiveProps(field,"fxLayoutGap")}

     ${this.returnbindedAttribute(field,'active',"properties","active")}
     ${this.returnbindedAttribute(field,'routerLinkActive',"properties","routerLinkActive")}
     ${this.returnbindedAttribute(field,'routerLink',"properties","routerLink")}
     ${this.returnbindedAttribute(field,'defaultTabIndex',"properties","defaultTabIndex")}
     ${this.returnbindedAttribute(field,'disabled',"properties","disabled")}  
     ${this.generateFormGroupStr(field,type)}
     >
     ${this.addLabelButton(field)}
     </a>`
}
return str.trim();
}
addMatTabLabel(field){
  let str='';
  if(field.matTabLabel && field.value[0].value && field.value[0].value.length>0){
    str+=`<ng-template mat-tab-label>
    ${this.markupGenerator(field.value[0])}
    </ng-template>
    `
  }
  return str.trim();

}
addMatTabContent(field){
  let str='';
  if(field.matTabContent && field.value[1].value && field.value[1].value.length>0){
    str+=`<ng-template matTabContent>
    ${this.markupGenerator(field.value[1])}
    </ng-template>
    `
  }
  else{
    str+=`${this.markupGenerator(field.value[1])}`
  }
  return str.trim();

}
  // mat-card markup generation start
  addCardHeader(field) {
    let str = '';
    if (field.addHeader) {
      str += `<mat-card-header
      class="${this.getClassFromTag('card','Header')}${field.id} ${field.classHeader ? field.classHeader : ''}"
    ${this.addStyle(field,'Header')}
    ${this.generateEventString(field,'','Header')}
    ${this.generateGlobalAttrString(field,'','Header')}
    ${this.generateFlexChildString(field,'','Header')}
      ${this.addfxLayoutCardRes(field,"Header")}
            ${this.addfxLayoutAlignCardRes(field,"Header")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexHeader",'fxFlex')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOrderHeader",'fxFlexOrder')}
            ${this.addFlexResponsivePropsCard(field,"fxLayoutGapHeader",'fxLayoutGap')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOffsetHeader","fxFlexOffset")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexFillHeader","fxFlexFill")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexAlignHeader","fxFlexAlign")}>
                ${this.addHeaderAvatar(field)}
                ${this.addHeaderTitle(field)}
                ${this.addHeaderSubTitle(field)}
                ${this.markupGenerator(field.value[3])}
              </mat-card-header>`
    }
    return str.trim();
  }
  addCard(field) {
    let str = '';
    if (field.addContent===false) {
      str += `${this.markupGenerator(field.value[0])}`
            }
    return str.trim();
  }
  addHeaderAvatar(field) {
    let str = '';
    if (field.srcAvatar) {
      str +=  this.getAdvImgCode(field,'','','Avatar',['mat-card-avatar'],'Avatar','card');
    }
    return str.trim();
  }
  addHeaderTitle(field) {
    let str = '';
    if (field.cardTitle) {
      str += `<mat-card-title 
      class="${this.getClassFromTag('card','Title')}${field.id} ${field.classTitle ? field.classTitle : ''}"
        ${this.addStyle(field,'Title')}
        ${this.generateEventString(field,'','Title')}
        ${this.generateGlobalAttrString(field,'','Title')}
        ${this.generateFlexChildString(field,'','Title')}
      >${field.cardTitle}</mat-card-title>`
    }
    return str.trim();
  }
  addHeaderSubTitle(field) {
    let str = '';
    if (field.cardSubtitle) {
      str += `<mat-card-subtitle
      class="${this.getClassFromTag('card','SubTitle')}${field.id} ${field.classSubTitle ? field.classSubTitle : ''}"
        ${this.addStyle(field,'SubTitle')}
        ${this.generateEventString(field,'','SubTitle')}
        ${this.generateGlobalAttrString(field,'','SubTitle')}
        ${this.generateFlexChildString(field,'','SubTitle')}
      >${field.cardSubtitle}</mat-card-subtitle>`
    }
    return str.trim();
  }

  addCardImage(field) {
    let str = '';
    if (field.cardImageUrl) {
      str += `<img mat-card-image src="${field.cardImageUrl}" alt="${field.alt}">`
    }
    return str.trim();
  }
  // addCardFooter(field) {
  addCardActions(field) {
    let str = '';
    if (field.addActions) {
      str += `<mat-card-actions
      class="${this.getClassFromTag('card','Action')}${field.id} ${field.classAction ? field.classAction : ''}"
        ${this.addStyle(field,'Action')}
        ${this.generateEventString(field,'','Action')}
        ${this.generateGlobalAttrString(field,'','Action')}
        ${this.generateFlexChildString(field,'','Action')}
            ${this.addfxLayoutCardRes(field,"Action")}
            ${this.addfxLayoutAlignCardRes(field,"Action")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexAction",'fxFlex')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOrderAction",'fxFlexOrder')}
            ${this.addFlexResponsivePropsCard(field,"fxLayoutGapAction",'fxLayoutGap')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOffsetAction","fxFlexOffset")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexFillAction","fxFlexFill")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexAlignAction","fxFlexAlign")}
            ${this.addAlignStr(field)}
              >
              ${this.markupGenerator(field.value[1])}
              </mat-card-actions>`
            }
            return str.trim();
  }
  addAlignStr(field: any) {
    let str="";
    if(field.alignbutton){
      str += 'align="'+field.alignbutton+'"';
    }
    return str.trim();
  }
  addCardContent(field) {
    let str = '';
    if (field.addContent) {
      str +=  `<mat-card-content
      class="${this.getClassFromTag('card','Content')}${field.id} ${field.classContent ? field.classContent : ''}"
        ${this.addStyle(field,'Content')}
        ${this.generateEventString(field,'','Content')}
        ${this.generateGlobalAttrString(field,'','Content')}
        ${this.generateFlexChildString(field,'','Content')}
      ${this.addfxLayoutCardRes(field,"Content")}
      ${this.addfxLayoutAlignCardRes(field,"Content")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexContent",'fxFlex')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOrderContent",'fxFlexOrder')}
      ${this.addFlexResponsivePropsCard(field,"fxLayoutGapContent",'fxLayoutGap')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOffsetContent","fxFlexOffset")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexFillContent","fxFlexFill")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexAlignContent","fxFlexAlign")}
                >
                ${this.markupGenerator(field.value[0])}
              </mat-card-content>`
    }
    return str.trim();
  }
  addCardFooter(field) {
    let str = '';
    if (field.addFooter) {
      str +=  `<mat-card-footer
      class="${this.getClassFromTag('card','Footer')}${field.id} ${field.classFooter ? field.classFooter : ''}" ${this.addStyle(field,'Footer')}
      ${this.addfxLayoutCardRes(field,"Footer")}
      ${this.generateEventString(field,'','Footer')}
      ${this.addfxLayoutAlignCardRes(field,"Footer")}
      ${this.generateGlobalAttrString(field,'','Footer')}
      ${this.generateFlexChildString(field,'','Footer')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexFooter",'fxFlex')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOrderFooter",'fxFlexOrder')}
      ${this.addFlexResponsivePropsCard(field,"fxLayoutGapFooter",'fxLayoutFooter')}
      ${this.addFlexResponsivePropsCard(field,"fxFlexOffsetFooter","fxFlexOffset")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexFillFooter","fxFlexFill")}
      ${this.addFlexResponsivePropsCard(field,"fxFlexAlignFooter","fxFlexAlign")}
      >
                ${this.markupGenerator(field.value[2])}
              </mat-card-footer>`
            }
    return str.trim();
  }
  addCardGroup(field) {
    let str = '';
    if (field.addTitleGroup) {
      str += `<mat-card-title-group
      class="${this.getClassFromTag('card','Group')}${field.id} ${field.classGroup ? field.classGroup : ''}" ${this.addStyle(field,'Group')}
      ${this.addfxLayoutCardRes(field,"Group")}
      ${this.generateEventString(field,'','Group')}
      ${this.generateGlobalAttrString(field,'','Group')}
      ${this.generateFlexChildString(field,'','Group')}
            ${this.addfxLayoutAlignCardRes(field,"Group")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexGroup",'fxFlex')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOrderGroup",'fxFlexOrder')}
            ${this.addFlexResponsivePropsCard(field,"fxLayoutGapGroup",'fxLayoutGap')}
            ${this.addFlexResponsivePropsCard(field,"fxFlexOffsetGroup","fxFlexOffset")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexFillGroup","fxFlexFill")}
            ${this.addFlexResponsivePropsCard(field,"fxFlexAlignGroup","fxFlexAlign")}>
                ${this.addGroupTitle(field)}
                ${this.addGroupSubtitle(field)}
                ${this.addGroupImg(field)}
                ${this.markupGenerator(field.value[5])}
              </mat-card-title-group>`
    }
   // console.log('field value add cardGroup', field.value)
    return str.trim();
  }
  addGroupImg(field){
    let str = '';
    let classStr=`  class="${this.getClassFromTag('card','GroupImage')}${field.id} ${field.classGroupImage ? field.classGroupImage : 'GroupImage'}" ${this.addStyle(field,'GroupImage')}`
    if(field.groupDirectiveGroupImage){
      if(field.groupDirectiveGroupImage === 'sm'){
        str +=  this.getAdvImgCode(field,'','','GroupImage',['mat-card-sm-image'],'GroupImage','card');
      }
      if(field.groupDirectiveGroupImage === 'md'){
        str +=  this.getAdvImgCode(field,'','','GroupImage',['mat-card-md-image'],'GroupImage','card');
      }
      if(field.groupDirectiveGroupImage === 'lg'){
        str +=  this.getAdvImgCode(field,'','','GroupImage',['mat-card-lg-image'],'GroupImage','card');
      }
      if(field.groupDirectiveGroupImage === 'xl'){
        str +=  this.getAdvImgCode(field,'','','GroupImage',['mat-card-xl-image'],'GroupImage','card');
      }
      if(field.groupDirectiveGroupImage === ' '){
        str +=  this.getAdvImgCode(field,'','','GroupImage',['mat-card-image'],'GroupImage','card');
      }
    }
    return str.trim();
  }
  addCardImg(field) {
    // let str = '';
    // if (field.directiveImg) {
    //   str += `<img mat-card-image class="${this.getClassFromTag('card','CardImage')}${field.id} ${field.classCardImage ? field.classCardImage : ''}"
    //   ${this.addStyle(field,'CardImage')}
    //   ${this.generateEventString(field,'','CardImage')}
    //   ${this.returnExpressionAttribute(field, 'src') } ${this.returnExpressionAttribute(field, 'alt')}>`
    // }
    let str = '';
    if(field.headerDirectiveCardImage && field.srcCardImage){
      if(field.headerDirectiveCardImage === 'sm'){
        str +=  this.getAdvImgCode(field,'','','CardImage',['mat-card-sm-image'],'CardImage','card');
      }
      if(field.headerDirectiveCardImage === 'md'){
        str +=  this.getAdvImgCode(field,'','','CardImage',['mat-card-md-image'],'CardImage','card');
      }
      if(field.headerDirectiveCardImage === 'lg'){
        str +=  this.getAdvImgCode(field,'','','CardImage',['mat-card-lg-image'],'CardImage','card');
      }
      if(field.headerDirectiveCardImage === 'xl'){
        str +=  this.getAdvImgCode(field,'','','CardImage',['mat-card-xl-image'],'CardImage','card');
      }
      if(field.headerDirectiveCardImage === ' '){
        str +=  this.getAdvImgCode(field,'','','CardImage',['mat-card-image'],'CardImage','card');
      }
    }
    return str.trim();
  }
  addGroupTitle(field) {
    let str = '';
    if (field.cardGroupTitle) {
      str += `<mat-card-title
      class="${this.getClassFromTag('card','Title')}${field.id} ${field.classTitle ? field.classTitle : ''}" ${this.addStyle(field,'Title')}
      ${this.generateEventString(field,'','Title')}
      ${this.generateGlobalAttrString(field,'','Title')}
      ${this.generateFlexChildString(field,'','Title')}
      >${field.cardGroupTitle}</mat-card-title>`
    }
    return str.trim();
  }
  addGroupSubtitle(field) {
    let str = '';
    if (field.cardGroupSubTitle) {
      str += `<mat-card-subtitle
      ${this.generateEventString(field,'','SubTitle')}
      ${this.generateGlobalAttrString(field,'','SubTitle')}
      ${this.generateFlexChildString(field,'','SubTitle')}
      class="${this.getClassFromTag('card','SubTitle')}${field.id} ${field.classSubTitle ? field.classSubTitle : ''}" ${this.addStyle(field,'SubTitle')}>${field.cardGroupSubTitle}</mat-card-subtitle>`
    }
    return str.trim();
  }
  // mat-card markup generation end
  addIdAttr(field) {
    let str = '';
    if (field.customId) {
      str += `id="${field.customId ? field.customId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }
  addAriaControls(field){
    let str = '';
    if (field.customId) {
      str += `aria-controls="${field.customId ? field.customId : field.id ? field.id : ''}"`;
    }
    return str.trim();
  }
  addTemplateRefAttr(field) {
    if (field.templateRef) {
      return `#${field.templateRef}`;
    }
    return '';
  }
  addTemplateRefAttrSideNav(field, type) {
    if (field.sideNavOrDrawer === 'sideNav') {
      if (field.templateRefLeft && type == 'left') {
        return `#${field.templateRefLeft}`;
      }
      else if (field.templateRefRight && type == 'right') {
        return `#${field.templateRefRight}`;
      }
    }
    else if (field.sideNavOrDrawer === 'drawer') {
      if (field.templateRefLeft && type == 'left') {
        return `#${field.templateRefLeft}`;
      }
      else if (field.templateRefRight && type == 'right') {
        return `#${field.templateRefRight}`;
      }
    }
    return '';
  }
  addButtondirectiveNested(field,tag) {
    let str = '';
    if (field['btnDirective'+tag]) {
      switch (field['btnDirective'+tag]) {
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
  addErrorMarkupStart(field) {
    let classStr=`class="${this.getClassFromTag('datePicker','Error')}${field.id} ${field.classError ? field.classError : ''}" ${this.addStyle(field,'Error')}`
    let str = '';
    if (field.properties) {
      for (let i = 0; i < field.properties.length; i++) {
        if (field.properties[i].name === "requiredStart" && field.requiredStart) {
          if (field.properties[i].value) {
            if (field.properties[i + 1].variable && field.properties[i + 1].variable.variableData) {
              if (field.properties[i + 1].variable.variableType === "expression") {
                if (field[field.properties[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.properties[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.expToHTML(field[field.properties[i + 1].changeableKey]);
                  str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
                ${ans}
                </mat-error>`;
                }
                else
                  str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}   *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
              {{${field[field.properties[i + 1].changeableKey]}}}
              </mat-error>`;
              }
              else str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
             {{${field[field.properties[i + 1].changeableKey]}}}
           </mat-error>`;


              i++;
            }
            else {
              if (field.properties[i].value && field.properties[i + 1].value) {
                str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlStart || (field.type + field.id))}.hasError('required')">
                ${field.properties[i + 1].value}
                </mat-error>`;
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
  addErrorMarkupEnd(field) {
    let classStr=`class="${this.getClassFromTag('datePicker','Error')}${field.id} ${field.classError ? field.classError : ''}" ${this.addStyle(field,'Error')}`;
    let str = '';
    if (field.properties) {
      for (let i = 0; i < field.properties.length; i++) {
        if (field.properties[i].name === "requiredEnd" && field.requiredEnd) {
          if (field.properties[i].value) {
            if (field.properties[i + 1].variable && field.properties[i + 1].variable.variableData) {
              if (field.properties[i + 1].variable.variableType === "expression") {
                if (field[field.properties[i + 1].changeableKey].indexOf('{{') >= 0
                  && field[field.properties[i + 1].changeableKey].indexOf('}}') >= 0) {
                  let ans = this.expToHTML(field[field.properties[i + 1].changeableKey]);
                  str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
                ${ans}
                </mat-error>`;
                }
                else
                  str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
              {{${field[field.properties[i + 1].changeableKey]}}}
              </mat-error>`;
              }
              else str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
             {{${field[field.properties[i + 1].changeableKey]}}}
           </mat-error>`;


              i++;
            }
            else {
              if (field.properties[i].value && field.properties[i + 1].value) {
                str += `<mat-error ${classStr} ${this.generateEventString(field,'','Error')}  *ngIf="${(field.formControlEnd || (field.type + field.id))}.hasError('required')">
                ${field.properties[i + 1].value}
                </mat-error>`;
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
  isNumber(value: string | number): boolean {
    return ((value != null) &&
      (value !== '') &&
      !isNaN(Number(value.toString())));
  }
  checkExpressionOrNot(value) {
    let flag;

    for (let i = 0; i < this.expressionCharactors.length; i++) {
      if (value.includes(this.expressionCharactors[i])) {
        flag = true;
        break;
      }
      else if (this.isNumber(value)) {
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

  expToHTML(value) {

    let notQuotedStr = value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{((['a-z|A-Z|0-9|_[]]*)*)}}/g, "$1")
  }
  expToHTML1(value) {
    for (let i = 0; i < this.expressionCharactors.length; i++) {
      if (this.regularExpBrackets.test(value) && this.singleVariableExpressionOrnot(value)) {
        return value.slice(value.indexOf('{{') + 2, value.indexOf('}}'));
      }
      else if (this.regularExpObject.test(value) && value.slice(value.indexOf('}}') + 2, value.length) === '' && value.slice(0, value.indexOf("{") === '')) {
        return value;
      }
      // if((value.indexOf('{{')>=0 || value.indexOf('}}')>=0) && this.singleVariableExpressionOrnot(value)){
      //   return value.slice(value.indexOf('{{')+2,value.indexOf('}}'));
      // }
      else if ((value.indexOf(`'`) >= 0 || value.indexOf('"') >= 0) && this.singleVariableExpressionOrnot(value)) {
        return value;
      }
      else if (this.isNumber(value) && this.singleVariableExpressionOrnot(value)) {
        return value;
      }
      else if (this.isString(value) && this.singleVariableExpressionOrnot(value)) {
        return value;
      }
      else if (value.includes(this.expressionCharactors[i])) {
        let values = [];
        values[0] = value.slice(0, value.indexOf(this.expressionCharactors[i]));
        values[1] = value.slice(value.indexOf(this.expressionCharactors[i]) + 1, value.length);
        this.exp += this.expToHTML(values[0]) + this.expressionCharactors[i] + this.expToHTML(values[1]);
        return this.exp;
      }
    }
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
      if(Number(index)!=NaN){
        return {index:Number(index),type:'list', value:val};
      }
    }

  
    else{
      return {index:'',type:'simple', value:value};
    }
  }
  returnbindedAttribute(element,property,proptype,display){
    let str = '';
    let prop = element[proptype].find(prop => prop.name === property)
    if(element && element[proptype].find(prop => prop.name === property) && element[proptype].find(prop => prop.name === property).value!==null && element[proptype].find(prop => prop.name === property).functype){
      let prop = element[proptype].find(prop => prop.name === property);
      str += '['+display+']="' + prop.value + '()"';
    }
    else if(element && element[property]=="" && element[proptype] && element[proptype].find(prop => prop.name === property)){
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
      if(["flexLayout","grid","panelContent","panelActions","panelHeader","card","cardContent",
      "cardAction","cardFooter","cardHeader","cardGroup","accordion","matExpansionPanel",
      "stepper","step", ,"sideNav","sideNavContainer","sideNavLeft","sideNavRight","tabGroup","tab",
      "tabContent","tabLabel","nav"].includes(field.type)){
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
        else if(field.type=='tabGroup'){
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
  generateFormControlStrChip(field,type) {
    var str = '';
    if (field.formControl && field.objectType && field.objectType!=="autocomplete" && type==="form") {
      str += `formControlName = "${field.formControl || (field.type + field.id)}"`;
    }
    else if (field.formControl && field.objectType && field.objectType!=="autocomplete" && type==="") {
      str += `[formControl] = "${field.formControl || (field.type + field.id)}"`;
    }
    return str.trim();
  }
  generateFormControlStr(field,type) {
    var str = '';
    if (field.formControl && type===''){
      str += `[formControl]= "${field.formControl || (field.type + field.id)}"`;
    }
    if(field.formControl && (type === 'form' || type === 'step') ){
      str += `formControlName = "${field.formControl || (field.type + field.id)}"`;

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
  generateFormGroupStrForm(field,type) {
    var str = '';
    if (field.customName && type===''){
      str += `[formGroup]="${field.customName || (field.type + field.id)}"`;
    }
    if(field.customName && (type === 'form' || type === 'step') ){
      str += `formGroupName = "${field.customName || (field.type + field.id)}"`;

    }
    return str.trim();
  }
  generateFormControlStart(field,type) {
    var str = '';
    if (field.formControlStart && type==='') {
      str += `[formControl] = "${field.formControlStart || ('start' + field.type + field.id)}"`;
    }
    else if (field.formControlStart && type==='form') {
      str += `formControlName = "${field.formControlStart || ('start' + field.type + field.id)}"`;
    }
    return str.trim();
  }
  generateFormControlEnd(field,type) {
    var str = '';
    if (field.formControlEnd && type==='') {
      str += `[formControl] = "${field.formControlEnd || ('end' + field.type + field.id)}"`;
    }
    else if (field.formControlEnd && type==='form') {
      str += `formControlName = "${field.formControlEnd || ('end' + field.type + field.id)}"`;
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
        ${this.getStrValue(data,'selectedValueKey')} *ngFor="let item of ${variableData.variableName}">{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-option>`;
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
        ${this.generateEventString(data,'','Options')} 
        ${this.generateGlobalAttrString(data,'','Options')} 
        ${this.generateFlexChildString(data,'','Options')} 
        ${this.getStrValue(data,'selectedValueKey')} *ngFor="let item of ${optionss}">{{${this.getStrDisplay(data,'optionDisplayKey')}}}</mat-option>`;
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
  
  addLabelButtonNested(field,tag) {
    let str = '';
    if(field && field['label'+tag]){
     str+=` ${this.addBindedLabels(field,"label"+tag,"properties")}`;
    }
    return str.trim();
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
    'optionActivated', 'changeR','changeC','changeChip','interacted', 'changeT','toggleChange',
   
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
  matchipInputObj = [
    'matChipInputTokenEnd'
  ]
  expansionObj = ['afterCollapse','afterExpand','closedE','destroyed','openedE'
  ];
  stepperObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange','animationDone'
  ];
  stepObj = ['onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
    'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
    'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
    'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu', 'oninvalid', 'onSearch', 'onSelect',
    'selectionChange','animationDone','interacted'
  ];
  globalObj = ['customName','customLabel','forForm','accessKey','dirname','lang','translate']
  generateOutputs(field){
    let str="";
    if(field.outputs && field.outputs.length>0){
      field.outputs.forEach(output => {
        if(output.value)
        str+=`(${output.changeableKey})="${output.value}()" `
      });
    }
    return str.trim();
  }
  generateGlobalAttrString(field,subType,tagName){
    let str = '';
    let globalProp = [];
    field.properties.forEach(prop => {
      if (prop.propType == 'globalProp') {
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
          if (field[key] && eventProp[i].eventType) {
            if (key === eventProp[i].changeableKey){
              if (this.eventObj.includes(eventProp[i].name)) {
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
              if (this.eventObj.includes(eventProp[i].name)) {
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
    return field.parameters?.join(',') || '';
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
}
