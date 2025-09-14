import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import { variable } from '@angular/compiler/src/output/output_ast';
import { Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { take } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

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
  customStyleMatHint={};
  @ViewChild('textarea1', { static: true}) textarea: ElementRef;
  objectIconSuffix;
  objectIconPrefix;

  constructor(public service: ServiceService, private variableService: VariableService,) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
        this.variableList=res;
      })
    }
   }


  ngOnInit() {
    this.setStyles(this.field);
    this.setSuffixOrPrefix(this.field);
  }
  setStyles(field: any) {
    let tags = this.service.getTagsArr('card');
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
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
      PROPERTY_TYPES.forEach(prop=>{
      if(field[prop] && field[prop].length>0){
        field[prop].forEach(element => {
          this.field=this.setVariable(field,prop,element.changeableKey);
        });
      }
      })
    }
    else{
      this.field = field;
    }
    this.setDataAttribute();
    this.setStyles(this.field);
    if(this.field.disabled===true){
      this.group.controls[this.field.formControl].disable();
    }
    this.setStyles(this.field);
    this.setSuffixOrPrefix(this.field);
  }

  getVariable(id){ 
    if(this.service.variableList.length>0){
      return this.service.variableList.find(vr=>vr.id===id);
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

}
