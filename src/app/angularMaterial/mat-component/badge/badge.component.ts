import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { ServiceService } from 'src/app/provider/service.service';
import { PROPERTY_TYPES, WidgetService } from 'src/app/provider/materialDataObj';
import { FxFLexFillClass } from 'src/app/provider/fxFlexFillClass';
import { ReplaySubject } from 'rxjs';
import { GeneralEvents } from 'src/app/provider/data/generalEvents';
import { environment } from 'src/environments/environment';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';

@Component({
  selector: 'app-badge',
  templateUrl: './badge.component.html',
})
export class BadgeComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: any;
  group: UntypedFormGroup;
  draggedArray: any = [];
  customStyles: any;
  applyFxFlexFill: boolean = false;
  pageData: any = {};
  customStyle: any;
  variableList: any = [];
  objectIcon;
  setStyles(field: any, type: any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag => {
      if (tag.tagName == '') {
        this.customStylingService.setStylesMainWidget(field, tag.tagName, true)
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(field, tag.tagName, false)
      }
    })
  }
  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
  ) {
    if (!environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
    }
  }

  ngOnInit() {
    this.setStyles(this.field, 'badge')
  }

  setField(field) {
    if (field.from !== "rightSideBar" && !environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        this.variableList = res;
        PROPERTY_TYPES.forEach(prop => {
          if (field[prop] && field[prop].length > 0) {
            field[prop].forEach(element => {
              this.field = this.setVariable(field, prop, element.changeableKey);
            });
          }
        })
      })
    }
    else {
      this.field = field;
    }
  }
  getVariable(id) {
    if (this.variableList.length > 0) {
      return this.variableList.find(vr => vr.id === id);
    }
  }
  setVariable(field, findProp, prop) {
    let fProp = field[findProp].find(p => p.changeableKey === prop);
    let id;
    if (fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType === "exVariable") {
      id = fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if (variable && fProp.value && !['restApi', 'serviceVariable'].includes(variable.targetAction)) {
        field[prop] = this.service.getValueOfVariable(variable, fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else {
      return field;
    }
  }
}