import { AfterViewInit, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, FormGroupDirective, NgForm } from "@angular/forms";
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import {Observable} from 'rxjs';
import {ErrorStateMatcher} from '@angular/material/core';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
/*      [style]="sanitizeStyle(field?.style)"
<mat-icon matPrefix *ngIf="field.prefixMessage && field.prefixType=='mat-icon'">{{field.prefixMessage}}</mat-icon>
 */
@Component({
  selector: 'app-auto-complete',
  templateUrl: './mat-auto-complete.html',
  styles: ['.linkbtn{background: transparent;border: 0;}']
})
export class AutoCompleteComponent implements OnInit,AfterViewInit {

  field: any;
  group: UntypedFormGroup;
  draggedArray: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  matcher = new MyErrorStateMatcher();
  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  modalWidth = '1000px';
  myControl = new UntypedFormControl();

  filteredOptions: Observable<string[]>;

  @ViewChild('input1', {static: false}) input: ElementRef;
  pageData: any = {};
  variableList:any=[];
  customStyleMatFormField;
  customStyle;
  customStyleOptions;
  customStyleError;
  customStyleOptGroup;
  customStyleSpanSuffix;
  customStyleSpanPrefix;
  customStyleIconPrefix;
  customStyleIconSuffix;
  customStyleMatHint;
  customStyleInput;
  customStyleLabel;
  objectIconSuffix;
  objectIconPrefix;
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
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
  constructor(
    public service: ServiceService,
    private sanitizer: DomSanitizer,
    private variableService: VariableService,
  ) {
      if(!environment.library){
        this.service.currentPageDataForNotes.subscribe(success => {
          this.currentPageInfo = success;
        });
        this.service.currentPageDataForNotes.subscribe((pageData:any) => {
          this.pageData=pageData.pageData;
        });
        this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
          this.variableList=res;
        })
      }
  }
  sanitizeStyle(unsafeStyle: string): SafeStyle {
    return this.sanitizer.bypassSecurityTrustStyle(unsafeStyle);
  }

  @HostListener('window:resize', ['$event'])
    onResize($event, windowObj = window) {
        const innerWidth = $event.target ? $event.target.innerWidth : windowObj.innerWidth;
        this.modalWidth = innerWidth < 960 ? '98%' : '1000px';
    }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
    }
    this.setStyles(this.field,'autoComplete');
    this.setSuffixOrPrefix(this.field);
  }

  async changeVal(event, field) {
    if(environment.library){
      return;
    }
    if (field.from !== "rightSideBar") {
      return;
    }
    if (this.field.inputType === 'number') {
      if (event < 0) {
        this.service.openSnackBar("Number is not less than zero.", "close");
        return;
      }
    }
    if (field.componentType) {
      if (field.componentType === 'grid') {
        if (field.name === 'cellCol') {
          if (this.service.draggedArrayMouseDownElement.column < event) {
            this.service.openSnackBar('Please change number of column in each row first!', 'close');
            return;
          }
        }
        // ============ rows =============
        await this.service.changeGridCellProperty(this.mainDraggedArray, event, field);
        this.service.draggedArray.next(this.mainDraggedArray);
        return;
      } else {
        if (field.componentType === 'rowHeight') {
          await this.service.changeGridCellProperty(this.mainDraggedArray, event, field);
          this.service.draggedArray.next(this.mainDraggedArray);
          return;
        }
      }
    }
    if (field.grid || field.type === 'accordion') {
      await this.service.manageControlProperty(this.mainDraggedArray, field, event);
      this.service.draggedArray.next(this.mainDraggedArray);
      // ======================= grid ==========================
      return;
    }
    await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
    // console.log('this.mainDraggedArray ==>>', this.mainDraggedArray);
    // this.group=this.createControl(this.mainDraggedArray);
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  createControl(array: FieldConfig[]) {
    // const group = this.fb.group({});
    return this.service.addControl(array, this.group);
  }

  setDataAndStyle() {
    if (this.field.dataAttr && this.input) {
      this.input.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }
  ngAfterViewInit() {
    if (this.field.dataAttr && this.input) {
      this.input.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }

  returnFormControl(field){
    if(this.service.styleProptypes.map(p=>p.type).includes(field.propType) || field.propType == 'globalProp'){
      return field.changeableKey? field.changeableKey : field.formControl ;
    }
    else{
      return field.formControl? field.formControl : field.name;
    }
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
    this.setDataAndStyle();
    if(this.field.disabled===true){
      this.group.controls[this.field.customName].disable();
    }
  }

  setGroup(group) {
    this.group = group;
  
    if(this.field.disabled===true){
      this.group.controls[this.field.customName].disable();
    }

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
      if(variable  && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
  }
}
