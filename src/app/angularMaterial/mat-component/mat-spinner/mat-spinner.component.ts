import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FieldConfig, Viewport } from '../../field.interface';
import { ServiceService } from 'src/app/provider/service.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';


@Component({
  selector: 'app-mat-spinner',
  templateUrl: './mat-spinner.component.html',
  styles: []
})
export class MatSpinnerComponent implements OnInit {

    field: FieldConfig;
    from: any;
    draggedArray: FieldConfig[] = [];
    selectedField: FieldConfig;
  pageData: any = {};
    customStyle;
  variableList:any=[];
  viewport: Viewport;
    constructor(
      public service: ServiceService, private variableService: VariableService,
      private customStylingService: WidgetsCustomStylingService,
      private breakpointStyleUtil: BreakpointStylesUtilService
    ) { 
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
        // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        //   this.variableList=res;
        // })
      }
    }

    ngOnInit() {
      if(!environment.library){
        this.service.currentDraggedArray.subscribe(success => {
          this.draggedArray = success;
        });
      }
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  @ViewChild('spinner1') spinner: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.spinner) {
      this.spinner.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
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
      })
    }
    else{
      this.field = field;
    }
    this.setDataAndStyle();
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  getVariable(id){ 
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
    }
  }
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

  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
    })
  }
   
}
