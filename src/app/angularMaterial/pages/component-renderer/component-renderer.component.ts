import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { ControlService } from 'src/app/provider/control.service';
import { CustomComponentRendererUtilService } from 'src/app/provider/custom-component-renderer-util.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';

@Component({
  selector: 'app-component-renderer',
  templateUrl: './component-renderer.component.html',
  styleUrls: ['./component-renderer.component.scss']
})
export class ComponentRendererComponent implements OnInit {
  field:any;
  from:any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  html: any = '';
  preview:boolean=false;
  pageData: any = {};
  control: any = [];
  form: UntypedFormGroup;
  group: UntypedFormGroup;
  currentpageData;
  variableList:any=[];
  otherVariables:any=[];
  mainDraggedArray=[];
  customStyle;
  childCustomStyle: any = {};
  viewport: Viewport;
  
  constructor(
    public service: ServiceService,
    protected sanitizer: DomSanitizer,
    private fb: UntypedFormBuilder,
    private variableService: VariableService,
    private customStylingService: WidgetsCustomStylingService,
    private customCompUtils: CustomComponentRendererUtilService,
    private outerTagCssHandler: OuterTagCssHandlerService
  ) {
    if(this.from==="preview"){
      this.preview=true;
    }
    else{
      this.preview=false
    }
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.service.currentPageDataForNotes.subscribe((pageData:any) => {
      this.currentpageData=pageData.pageData;
    });
    if(this.field){
      this.variableService.getVariablesByPageId(this.field?.pid).subscribe(res=>{
        this.otherVariables=res;
        this.field=this.customCompUtils.updateInputs(this.field, this.otherVariables);
        this.field=this.customCompUtils.updateOutputs(this.field, this.otherVariables);
      })
    }
   }
  setStyles(field: any) {
    this['customStyle'] = this.customStylingService.setStylesMainWidget(field,'', true);
  }
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }

  getCurrentPageControls() {
    this.customCompUtils.getCurrentPageControls(this.field, this.form, this.control).subscribe((res:any)=>{
      if(res){
        this.field = res.field;
        this.control = res.control;
        this.form = res.form;
        this.childCustomStyle = this.outerTagCssHandler.setOuterTagStylesForControls(this.control)
      }
    })
  }
  ngOnInit(): void {
    // this.getParamData(this.field);
    // this.updateDraggedArray(this.field);
    this.form = this.createControl(this.control);
    this.setStyles(this.field)
  }

  setField(field){
    this.service.currentPageDataForNotes.subscribe((pageData:any) => {
      this.currentpageData=pageData.pageData;
    });
    this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.currentpageData?.pid).subscribe(res => {
      this.variableList = res;
      if (field) {
        PROPERTY_TYPES.forEach(prop => {
          if (field[prop] && field[prop].length > 0) {
            field[prop].forEach(element => {
              field = this.customCompUtils.setVariable(field, prop, element.changeableKey, this.variableList);
            });
          }
        })
      }
      this.variableService.getVariablesByPageId(field?.pid).subscribe(res=>{
        this.otherVariables=res;
        field=this.customCompUtils.updateInputs(field, this.otherVariables);
        field=this.customCompUtils.updateOutputs(field, this.otherVariables);
      })
      this.field = field;
      this.getCurrentPageControls();
    });
  }

  setGroup(group) {
    this.form = group;
  }

  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
  }

}
