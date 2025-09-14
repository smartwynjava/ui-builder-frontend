import { Injectable } from '@angular/core';
import { IWidget } from '../IWidget';
import { widgetBaseClass } from '../widgetBaseClass';
import { DatepickerCodeGenerartionService } from './services/code-generation/datepicker/datepicker-code-generartion.service';
import { DatepickerObjectGenerationService } from './services/object-generation/datepicker-object-generation.service';
import { RangePickerCodeGenerationService } from './services/code-generation/rangePicker/range-picker-code-generation.service';
@Injectable({ providedIn: 'root' })
export class DatePickerWidget implements IWidget {
  constructor(
    private dpCodeService: DatepickerCodeGenerartionService,
    private drpCodeService: RangePickerCodeGenerationService,
    private dpObjectService: DatepickerObjectGenerationService,

  ) {

  }
  getWidgetObj = (objId: any, name?: any) => {
    return this.dpObjectService.getWidgetObj(objId, this.getTags());
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "insert_invitation",
        label: "Date Picker",
      },
      formField: true,
      type: "datePicker",
      id: objId
    }
  }

  public getTags() {
    return {
      matFormField: {
        cssClassName: ".datepicker-matFormField-",
        type: "container",
        tagName: "MatFormField",
      },
      label: {
        cssClassName: ".datepicker-label-",
        type: "simple",
        tagName: "Label",
      },
      input: {
        cssClassName: ".datepicker-input-",
        type: "simple",
        tagName: "Input",
      },
      datepickerToggle: {
        cssClassName: ".datepicker-datepickerToggle-",
        type: "simple",
        tagName: "DatepickerToggle",
      },
      datepicker: {
        cssClassName: ".datepicker-",
        type: "simple",
        tagName: "",
      },
      dateRangePicker: {
        cssClassName: ".datepicker-",
        type: "simple",
        tagName: "DateRangePicker",
      },

      inputStart: {
        cssClassName: ".datepicker-inputStart-",
        type: "simple",
        tagName: "InputStart",
      },
      inputEnd: {
        cssClassName: ".datepicker-inputEnd-",
        type: "simple",
        tagName: "InputEnd",
      },

      iconToggle: {
        cssClassName: ".datepicker-datepickerIcon-",
        type: "simple",
        tagName: "IconToggle",
      },

      buttonApply: {
        cssClassName: ".datepicker-buttonApply-",
        type: "simple",
        tagName: "ButtonApply",
      },
      buttonCancel: {
        cssClassName: ".datepicker-buttonCancel-",
        type: "simple",
        tagName: "ButtonCancel",
      },
      matHintLeft: {
        cssClassName: ".datepicker-matHintLeft-",
        type: "simple",
        tagName: "MatHintLeft",
      },
      matHintRight: {
        cssClassName: ".datepicker-matHintRight-",
        type: "simple",
        tagName: "MatHintRight",
      },
      spanSuffix: {
        cssClassName: ".datepicker-spanSuffix-",
        type: "simple",
        tagName: "SpanSuffix",
      },
      spanPrefix: {
        cssClassName: ".datepicker-spanPrefix-",
        type: "simple",
        tagName: "SpanPrefix",
      },
      iconSuffix: {
        cssClassName: ".datepicker-iconSuffix-",
        type: "simple",
        tagName: "IconSuffix",
      },
      iconPrefix: {
        cssClassName: ".datepicker-iconPrefix-",
        type: "simple",
        tagName: "IconPrefix",
      },
      error: {
        cssClassName: ".datepicker-error-",
        type: "simple",
        tagName: "Error",
      }
    }
  }

  public getPanels() {
    return [
      {
        name: 'Simple DatePicker',
        altName: 'Range DatePicker',
        propType: 'nested',
        value: [],
        nestedPanels: this.dpObjectService.getSimpleDatePickerPanels() as []
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Mat Form Field',
        propType: 'formField',
        value: [],
      },
      {
        name: 'Behavior',
        propType: 'behavior',
        value: [],
      },
      {
        name: 'Validation',
        propType: 'validation',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]

  }
  public getRenderingProps() {
    return [
      //matformFieldAttributes
      "matFormFieldColor",
      "hintLabel",
      "appearance",
      "requireMarker",
      "styleMatHint",
      "floatLabel",
      "classMatHint",
      "styleMatFormField",
      "styleLabel",
      "classLabel",
      "hintMessage",
      "hintMessageAlignment",
      "styleSpanPrefix",
      "styleSpanSuffix",
      "styleIconPrefix",
      "styleIconSuffix",
      "classSpanPrefix",
      "classSpanSuffix",
      "classIconPrefix",
      "classIconSuffix",
      "prefixMessage",
      "suffixMessage",
      "suffixType",
      "prefixType",
      "label",
      "iconPrefix",
      "iconSuffix",
      //general attributes
      "contenteditable",
      "spellcheck",
      "dirname",
      "readonly",
      "disableripple",
      "draggable",
      "accesskey",
      "hidden",
      "title",
      "translate",
      "disabled",
      "autofocus",
      "tabindex",
      "dir",
      "lang",
      "forForm",
      //widget attributes
      "classInput",
      "styleInput",
      "styleToggle",
      "classToggle",
      "iconPosition",
      "disabledToggle",
      "svgToggle",
      "disabledPicker",
      "datePickerColor",
      "calendarHeaderComponent",
      "startAt",
      "startView",
      "restoreFocus",
      "panelClass",
      "dateClass",
      "calendarClass",
      "opened",
      "touchUi",
      "xPosition",
      "yPosition",
      "styleRangeInput",
      "classRangeInput",
      "separator",
      "comparisonStart",
      "comparisonEnd",
      "styleInputStart",
      "classInputStart",
      "valueStart",
      "disabledStart",
      "formControlStart",
      "placeholderStart",
      "requiredStart",
      "styleInputEnd",
      "classInputEnd",
      "disabledEnd",
      "placeholderEnd",
      "valueEnd",
      "formControlEnd",
      "requiredEnd",
      "requiredMessageEnd",
      "requiredMessageStart",
      "pickerOrRange",
      "max",
      "min",
      "step",
      "placeholder",
      "value",
      "inputType",
      "autocomplete",
      "formControl",
      //validation
      "required",
      "styleError",
      "classError",
      "minLength",
      "maxLength",
      "pattern",
      "required",
      "requiredMesssage",
      "minLengthMessage",
      "maxLengthMessage",
      "patternMessage",
      //common in all attributes
      "id",
      "type",
      "name",
      "formField",
      "customId",
      "parentId",
      "columnIndex",
      "style",
      "class",
      "ngIF",
      "customName",
      //accesibility
      "ariaLabel",
      "ariaLabelledby",
    ]
      .concat(widgetBaseClass.getWidgetProps('icon', 'Icon'))
      .concat(widgetBaseClass.getWidgetProps('button', 'Apply'))
      .concat(widgetBaseClass.getWidgetProps('button', 'Cancel'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconPrefix'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  getCode(field: any, type: any, formGroup: any) {
    field['tags'] = this.getTags();
    if (field.pickerOrRange === 'datePicker') {
      return this.dpCodeService.getDatePickerCode(field, type, formGroup, this.getTags());
    }
    else if (field.pickerOrRange === 'dateRangePicker') {
      return this.drpCodeService.getRangePickerCode(field, type, formGroup, this.getTags());
    }
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "datepicker-matFormField-",
      "datepicker-label-",
      "datepicker-input-",
      "datepicker-datepickerToggle-",
      "datepicker-",
      "datepicker-inputStart-",
      "datepicker-inputEnd-",
      "datepicker-datepickerIcon-",
      "datepicker-buttonApply-",
      "datepicker-buttonCancel-",
      "datepicker-matHintLeft-",
      "datepicker-matHintRight-",
      "datepicker-spanSuffix-",
      "datepicker-spanPrefix-",
      "datepicker-iconPrefix-",
      "datepicker-iconSuffix-",
      "datepicker-error-",
    ]
    return classes.map(cls => { return cls + id });
  }

}