import { Component, HostListener, OnInit } from "@angular/core";
import { UntypedFormGroup } from "@angular/forms";
import { FieldConfig, Viewport } from "../../field.interface";
import { ServiceService } from "src/app/provider/service.service";
import {
  PROPERTY_TYPES,
  WidgetService,
} from "src/app/provider/materialDataObj";
import { FxFLexFillClass } from "src/app/provider/fxFlexFillClass";
import { ReplaySubject } from "rxjs";
import { GeneralEvents } from "src/app/provider/data/generalEvents";
import { environment } from "src/environments/environment";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from "src/app/provider/breakpoint-styles-util.service";

@Component({
  selector: "app-button-toggle",
  templateUrl: "./button-toggle.component.html",
})
export class ButtonToggleComponent implements OnInit {

  constructor(
    public service: ServiceService,
    private widgetService: WidgetService,
    private customStylingService: WidgetsCustomStylingService,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,
    private breakpointStyleUtil: BreakpointStylesUtilService
    ) {
    }
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: any;
  group: UntypedFormGroup;
  draggedArray: any = [];
  customStyles: any;
  applyFxFlexFill = false;
  pageData: any = {};
  customStyleMatButtonToggle: any;
  customStyle:any;
  customStyleIconButton: any;
  customStyleOptions:any;
  variableList: any = [];
  objectIcon;
  viewport: Viewport;
  
  fclass;

  setSuffixOrPrefix(field) {
    const fieldKeys = Object.keys(field);
    this.objectIcon = {};
    this.objectIcon["customStyle"] = this.customStyleIconButton;

    fieldKeys?.forEach((element) => {
      if (element.includes("IconButton")) {
        let key = element;
        key = key.replace("IconButton", "");
        this.objectIcon[key] = field[element];
      }
    });
  }
  @HostListener("window:resize", ["$event"])
  onResize(event) {
    // this.applyClass = this.fxFillService.shouldApplyClass(field, event.target.innerWidth);
    // this.fclass['fxflexfillClass'] = this.fxFlexFillClass.matchScreen(this.field,event.target.innerWidth);
  }

  ngOnInit() {
    if (!environment.library) {
      this.service.currentDraggedArray.subscribe((success) => {
        this.draggedArray = success;
      });
      // if(this.field.class){
      //   this.fclass[this.field.class] = true;
      // }
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      if (this.field.from !== "rightSideBar") {
        // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        //   this.variableList=res;
        // })
      }
    }
    this.customStyles = {
      color: this.field?.fontColor,
      "font-style": this.field?.fontStyle,
      "font-family": this.field?.fontFamily,
      "font-size": this.field?.fontSize,
      height: this.field?.height,
      "min-height": this.field?.minHeight,
      "max-height": this.field?.maxHeight,
      "min-width": this.field?.minWidth,
      "max-width": this.field?.maxWidth,
      width: "-webkit-fill-available",
      "text-align": this.field?.textAlign,
      display: this.field?.display,
      cursor: this.field?.cursor,
      border: this.field?.border,
      "border-width": this.field?.borderWidth,
      "border-color": this.field?.borderColor,
      "border-style": this.field?.borderStyle,
      "border-radius": this.field?.borderRadius,
      margin: this.field?.margin,
      "margin-left": this.field?.marginLeft,
      "margin-right": this.field?.marginRight,
      "margin-bottom": this.field?.marginBottom,
      "margin-top": this.field?.marginTop,
      padding: this.field?.padding,
      "padding-left": this.field?.paddingLeft,
      "padding-right": this.field?.paddingRight + "",
      "padding-bottom": this.field?.paddingBottom + "",
      "padding-top": this.field?.paddingTop + "",
      background: this.field?.background,
      "background-color": this.field?.backgroundcolor,
      "background-image": this.field?.backgroundimage,
      "background-repeat": this.field?.backgroundrepeat,
      "background-attachment": this.field?.backgroundattachment,
      "background-position": this.field?.backgroundposition,
      "background-size": this.field?.backgroundsize,
      "text-shadow": this.field["textShadow"],
    };
    this.setStylesBasedOnViewPort(this.field, this.viewport);
    this.setSuffixOrPrefix(this.field);
  }
  setField(field) {
    if (field.from !== "rightSideBar" && !environment.library) {
      this.service.currentPageDataForNotes.subscribe((pageData: any) => {
        this.pageData = pageData.pageData;
      });
      this.variableService
        .getVariablesByPageId(
          this.service.currentPageData.pid || this.pageData?.pid
        )
        .subscribe((res) => {
          this.variableList = res;
          PROPERTY_TYPES.forEach((prop) => {
            if (field[prop] && field[prop].length > 0) {
              field[prop].forEach((element) => {
                this.field = this.setVariable(
                  field,
                  prop,
                  element.changeableKey
                );
              });
            }
          });
          this.setSuffixOrPrefix(this.field);
        });
    } else {
      this.field = field;
      this.setSuffixOrPrefix(this.field);
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
  }
  getVariable(id) {
    if (this.variableList.length > 0) {
      return this.variableList.find((vr) => vr.id === id);
    }
  }
  setVariable(field, findProp, prop) {
    const fProp = field[findProp].find((p) => p.changeableKey === prop);
    let id;
    if (
      fProp &&
      fProp.variable &&
      fProp.variable.variableData &&
      fProp.variable.variableType === "exVariable"
    ) {
      id = fProp.variable.variableData.id;
      const variable = this.getVariable(id);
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

  evaluate(item, expression){
    try {
      // tslint:disable-next-line:no-eval
      expression = eval(expression);
    } catch {
    }
    return expression;
  }

  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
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


  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }
}
