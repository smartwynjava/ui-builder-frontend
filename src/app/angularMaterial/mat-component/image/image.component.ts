import { Component, ElementRef, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { environment } from 'src/environments/environment';
import { FieldConfig, Viewport } from '../../field.interface';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

@Component({
  selector: 'app-image',
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.scss']
})
export class ImageComponent implements OnInit, AfterViewInit {
  field: FieldConfig;
  group: UntypedFormGroup;
  draggedArray: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  customStyle: any;
  @ViewChild('img1') img: ElementRef;
  pageData: any = {};
  variableList: any = [];
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) { 
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe(success => {
          this.currentPageInfo = success;
        });
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
        // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        //   this.variableList=res;
        // })
      }
  }

  ngOnInit(): void {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
        // if (this.field.directiveImg && this.img) {
    //   this.img.nativeElement.addAttribute("mat-card-image");
    // }
  }

  setGroup(group) {
    this.group = group;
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
      if (variable && fProp.type != "imgSource" && fProp.value && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      } else if (variable && fProp.value && fProp.type == "imgSource" && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop] = {
          type: "Url",
          url: this.service.getValueOfVariable(variable, fProp.value).actualValue
        };
      }
      return field;
    }
    else{
      return field;
    }
  }
  ngAfterViewInit() {
    if (this.img?.nativeElement && this.field?.src) {
      this.img.nativeElement.setAttribute('src', this.field?.src.url);
    }
    if (this.img?.nativeElement && this.field?.alt) {
      this.img.nativeElement.setAttribute('alt', this.field?.alt);
    }
    if (this.img?.nativeElement && this.field?.title) {
      this.img.nativeElement.setAttribute('title', this.field?.title);
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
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
    }
  }
}
