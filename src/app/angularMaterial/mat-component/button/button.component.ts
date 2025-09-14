import { Component, HostListener, Injector, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { FieldConfig, Viewport } from '../../field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { PROPERTY_TYPES, WidgetService } from 'src/app/provider/materialDataObj';
import { ReplaySubject } from 'rxjs';
import { GeneralEvents } from 'src/app/provider/data/generalEvents';
import { environment } from 'src/environments/environment';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { ToolbarRowWidget } from 'src/app/provider/data/mat-toolbar/mat-toolbar-row';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { UpdateDraggedArrayService } from 'src/app/provider/utils/update-dragged-arr.service';
import { MatDialog } from '@angular/material/dialog';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styles: [`
    .fxflexfillClass{
      min-width:100%;
      min-height:100%;
      height:100%;
      width:100%;
      margin:0px;
    }
    .bg-color{
      background-color: #22303c !important;
      color: white !important;
      margin-bottom: 15px !important;
    }
    .bg-color-tab{
      background-color: #22303c !important;
      color: white !important;
      margin-left: 50px !important;
    }
    .bg-color-nav{
      background-color: #22303c !important;
      color: white !important;
      margin-left: 27px !important;
    }
  `]
})
export class ButtonComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: any;
  group: UntypedFormGroup;
  draggedArray: any = [];
  customStyles:any;
  applyFxFlexFill:boolean=false;
  pageData: any = {};
  customStyle: any;
  customStyleIconButton: any;
  customStylePostIconButton: any;
  variableList:any=[];
  objectIcon;
  objectRightIcon;
  viewport: Viewport;

  setSuffixOrPrefix(field) {
    let fieldKeys = Object.keys(field);
    this.objectIcon = {};
    this.objectRightIcon = {};
    this.objectIcon['customStyle'] = this.customStyleIconButton;
    fieldKeys?.forEach(element => {
      if (!element.includes("Post") && !element.includes("post")) {
        if (element.includes("IconButton")) {
          let key = element;
          key = key.replace('IconButton', '')
          this.objectIcon[key] = field[element];
        }
      }
    });
  }
  
  setRightIcon(field) {
    let fieldKeys = Object.keys(field);
    this.objectRightIcon = {};
    this.objectRightIcon['customStyle'] = this.customStylePostIconButton;
    fieldKeys?.forEach(element => {
      if (element.includes("PostIcon")) {
        let key = element;
        key = key.replace('PostIconButton', '');
        this.objectRightIcon[key] = field[element];
      }
    });
  }

  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
    private objectUtils: ObjectUtilService,
    private tableProcessor: TableProcessorService,
    private updateDraggedArrService: UpdateDraggedArrayService,
    public matDialog: MatDialog,
    public injector: Injector,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
  }
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    // this.applyClass = this.fxFillService.shouldApplyClass(field, event.target.innerWidth);
    //this.fclass['fxflexfillClass'] = this.fxFlexFillClass.matchScreen(this.field,event.target.innerWidth);
  }

  fclass;

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      // if(this.field.class){
      //   this.fclass[this.field.class] = true;
      // }
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      if(this.field.from!=="rightSideBar"){
        // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        //   this.variableList=res;
        // })
      }
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
    this.setRightIcon(this.field);
  }

  onClick(field,event){
    if(field.from !== 'rightSideBar' && !environment.library){
      return;
    }
    else{
      if (!this.service.draggedArrayMouseDownElement) {
        this.service.openSnackBar('Please select grid first!', 'close');
        return;
      }
      let draggedArr: FieldConfig[];
      if(this.tableProcessor.checkParentIsTable(field)){
        draggedArr = this.tableProcessor.addNewDataInContainers(this.draggedArray,field);
      }
      draggedArr = this.objectUtils.copyObject(this.updateDraggedArrService.addNewDataInDraggedArray(this.draggedArray, field));
      this.service.draggedArray.next(draggedArr);
    }
  }
  setField(field) {
    if(field.from!=="rightSideBar" && !environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        this.variableList=res;
        PROPERTY_TYPES.forEach(prop=>{
        if(field[prop] && field[prop].length>0){
          field[prop].forEach(element => {
            this.field=this.setVariable(field,prop,element.changeableKey);
          });
        }
        })
        this.setStylesBasedOnViewPort(this.field, this.viewport);
        this.setSuffixOrPrefix(this.field);
        this.setRightIcon(this.field);
      })
    }
    else{
      this.field = field;
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
      this.setRightIcon(this.field);
    }
  }
  getVariable(id) {
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
    }
  }
  // onclick() {
  //   this.field.onClickCB
  // }
  setVariable(field,findProp,prop){
    let fProp= field[findProp].find(p=>p.changeableKey===prop);
    let id;
    if( fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType==="exVariable"){
      id=fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if(variable && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
  }

  
  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }


  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
      this.setRightIcon(this.field);
    }
  }
}



