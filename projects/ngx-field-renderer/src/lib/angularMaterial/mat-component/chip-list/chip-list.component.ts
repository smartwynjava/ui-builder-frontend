import { Component, Injector, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormControl, UntypedFormGroup, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';
import { GeneralEvents } from '../../../provider/data/generalEvents';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';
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
  public matDialog: MatDialog

  setStyles(field: any, type: any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach((tag) => {
      if (tag.tagName == "" && this["customStyle"]) {
        this["customStyle"] = this.service.setStyles(field, tag.tagName);
      } else {
        this["customStyle" + tag.tagName] = this.service.setStyles(
          field,
          tag.tagName
        );
      }
    });
  }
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
    private injector: Injector,
    public service: ServiceService,
    public variableService: VariableService,
  ) {
    super(service);
    if(!environment.library){
      this.matDialog = this.injector.get(MatDialog);
      this.service.currentPageDataForNotes.subscribe((success) => {
        this.currentPageInfo = success;
      });
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
        this.variableList = res;
      });
    }
  }

  ngOnInit(): void {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe((success) => {
        this.mainDraggedArray = success;
      });
    }
    this.setStyles(this.field, "chiplist");
    this.setSuffixOrPrefix(this.field);
  }
  setField(field) {
    if (field.from !== "rightSideBar" && !environment.library) {
      PROPERTY_TYPES.forEach((prop) => {
        if (field[prop] && field[prop].length > 0) {
          field[prop].forEach((element) => {
            this.field = this.setVariable(field, prop, element.changeableKey);
          });
        }
      });
    } else {
      this.field = field;
    }
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
    this.setStyles(this.field, "chiplist");
    this.setSuffixOrPrefix(this.field);
  }

  setGroup(group) {
    this.group = group;
    if (this.field.disabled === true) {
      this.group.controls[this.field.formControl].disable();
    }
  }
  getVariable(id) {
    if (this.service.variableList.length > 0) {
      return this.service.variableList.find((vr) => vr.id === id);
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
}
