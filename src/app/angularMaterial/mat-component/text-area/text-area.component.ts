import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { environment } from 'src/environments/environment';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { FieldConfig, Viewport } from '../../field.interface';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

// @Component({
//   selector: 'app-text-area',
//   template: `
//     <mat-form-field [ngClass]="field.class" [ngStyle]="{'font-size.px': field?.fontSize,'color': field?.fontColor,'width.px': field?.width, 'background': field?.color}">
//       <textarea matInput [placeholder]="field.placeholder" [cdkAutosizeMinRows]="field.cdkAutosizeMinRows"
//             [cdkAutosizeMaxRows]="field.cdkAutosizeMaxRows" cdkTextareaAutosize [value]="field.value"
//             #autosize="cdkTextareaAutosize"></textarea>
//     </mat-form-field>
//   `,
//   styles: []
// })
/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
@Component({
  selector: 'app-text-area',
  templateUrl: './text-area.component.html',
  styles: []
})
export class TextAreaComponent implements OnInit {

  field: any;
  group: UntypedFormGroup;
  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  matcher = new MyErrorStateMatcher();
  pageData: any = {};
  variableList:any=[];
  customStyle={};
  customStyleSpanSuffix={};
  customStyleSpanPrefix={};
  customStyleIconPrefix={};
  customStyleIconSuffix={};
  customStyleLabel={};
  customStyleError={};
  customStyleMatFormField={};
  customStyleMatHintLeft ={};
  customStyleMatHintRight ={};
  @ViewChild('textarea1', { static: true}) textarea: ElementRef;
  objectIconSuffix;
  objectIconPrefix;
  viewport: Viewport;
  constructor(public service: ServiceService, private variableService: VariableService,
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
  }

  setSuffixOrPrefix(field) {
    let fieldKeys=Object.keys(field);
    this.objectIconSuffix={};
    this.objectIconSuffix['customStyle']=this.customStyleIconSuffix;
    this.objectIconPrefix={};
    this.objectIconPrefix['customStyle']=this.customStyleIconPrefix;
    let props=field.properties;
    if(field?.properties){
      fieldKeys?.forEach(element => {
          if(element.includes("IconSuffix")){
            let key=element;
            key=key.replace('IconSuffix','')
            this.objectIconSuffix[key]=field[element];
          }
          if(element.includes("IconPrefix")){
            let key=element
            key=key.replace('IconPrefix','')
            this.objectIconPrefix[key]=field[element];
          }
    });}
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
        this.setSuffixOrPrefix(this.field);
      })
    }
    else{
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    this.setDataAttribute();
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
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
  setDataAttribute() {
    if (this.field.dataAttr && this.textarea) {
      this.textarea.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }
  setGroup(group) {
    this.group = group;
  
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }

  }

  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
    }
  }
  // styles filter viewport and tag

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
      else if (tag.tagName == 'MatFormField') {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }

}
