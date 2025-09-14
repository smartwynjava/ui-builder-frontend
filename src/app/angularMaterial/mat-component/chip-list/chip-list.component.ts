import { Component, Injector, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { GeneralEvents } from 'src/app/provider/data/generalEvents';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { environment } from 'src/environments/environment';
import { FieldConfig, Viewport } from '../../field.interface';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';
/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: UntypedFormControl | null, group: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = group && group.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}
@Component({
  selector: "app-chip-list",
  templateUrl: "./chip-list.component.html",
  styleUrls: ["./chip-list.component.scss"],
})
export class ChipListComponent extends GeneralEvents implements OnInit {
  field: any;
  group: UntypedFormGroup;
  draggedArray: any;
  selectable = true;
  removable = true;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  matcher = new MyErrorStateMatcher();
  validationArray = ["required", "minLength", "maxLength", "pattern"];
  keywords = ["angular", "how-to", "tutorial"];
  pageData: any = {};
  variableList: any = [];
  customStyleError;
  customStyle;
  customStyleChipAutocomplete;
  customStyleOptions;
  customStyleOptGroup;
  customStyleChipInput;
  customStyleChip;
  customStyleChipIcon;
  customStyleMatFormField;
  customStyleLabel;
  customStyleMatHint;
  customStyleSpanSuffix;
  customStyleSpanPrefix;
  customStyleIconPrefix;
  customStyleIconSuffix;
  objectIconSuffix;
  objectIconPrefix;
  selectedOptions = [];
  viewport: Viewport;

  setSuffixOrPrefix(field) {
    let fieldKeys=Object.keys(field);
    this.objectIconSuffix={};
    this.objectIconSuffix['customStyle']=this.customStyleIconSuffix;
    this.objectIconPrefix={};
    this.objectIconPrefix['customStyle']=this.customStyleIconPrefix;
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
    public injector: Injector,
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    public variableService: VariableService,
    private fb: UntypedFormBuilder,
    public matDialog: MatDialog,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    super(service, matDialog, injector);
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((success) => {
        this.currentPageInfo = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
      //   this.variableList = res;
      // });
  }
  }

  ngOnInit(): void {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe((success) => {
        this.mainDraggedArray = success;
      });
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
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
    } else {
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }

  setGroup(group) {
    this.group = group;
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
  }
  getVariable(id) {
    if (this.variableList.length > 0) {
      return this.variableList.find((vr) => vr.id === id);
    }
  }
  setVariable(field, findProp, prop) {
    let fProp = field[findProp].find((p) => p.changeableKey === prop);
    let id;
    if (
      fProp &&
      fProp.variable &&
      fProp.variable.variableData &&
      fProp.variable.variableType === "exVariable"
    ) {
      id = fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if (
        variable &&
        fProp.value &&
        !["restApi", "serviceVariable"].includes(variable.targetAction)
      ) {
        field[prop] = this.service.getValueOfVariable(
          variable,
          fProp.value
        ).actualValue;
      }
      // fProp.variable=
      return field;
    } else {
      return field;
    }
  }
  evaluate(item, expression) {
    try {
      expression = eval(expression);
    } catch { }
    return expression;
  }
  remove(item: string): void {
    const index = this.selectedOptions.indexOf(item);

    if (index >= 0) {
      this.selectedOptions.splice(index, 1);
    }
  }
  selected(event: MatAutocompleteSelectedEvent): void {
    this.selectedOptions.push(event.option.value);
  }

  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
    }
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field?.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '' && field.objectType !== 'simple') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
      else if (tag.tagName == '' && field.objectType === 'simple') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else if (tag.tagName == 'MatFormField'  && ['input','autocomplete'].includes(field.objectType)) {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }
}
