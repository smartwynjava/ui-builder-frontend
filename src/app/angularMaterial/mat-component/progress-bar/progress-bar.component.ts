import { Component, Input, OnInit } from "@angular/core";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { PROPERTY_TYPES } from "src/app/provider/materialDataObj";
import { ServiceService } from "src/app/provider/service.service";
import { WidgetsCustomStylingService } from "src/app/provider/widgets-custom-styling.service";
import { environment } from "src/environments/environment";
import { FieldConfig, Viewport } from "../../field.interface";
import { BreakpointStylesUtilService } from "src/app/provider/breakpoint-styles-util.service";

@Component({
  selector: "app-progress-bar",
  templateUrl: "./progress-bar.component.html",
})
export class ProgressBarComponent implements OnInit {
  field: any;
  transformedField: any = new Object();
  variablesList: any = [];
  customStyle;
  viewport: Viewport;
  variableList: any = [];


  constructor(
    public service: ServiceService,
    private variableService: VariableService,
    private customStylingService: WidgetsCustomStylingService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) { }

  ngOnInit(): void {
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

  setField(field) {
    if (field.from !== "rightSideBar" && !environment.library) {
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid).subscribe(res => {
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
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false);
      }
    })
  }
}
