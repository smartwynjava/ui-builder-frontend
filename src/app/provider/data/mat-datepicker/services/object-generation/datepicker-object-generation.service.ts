import { Injectable } from '@angular/core';
import { AttributeService, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, ValidatorName, datePickerAttributeName, defaultVariableData } from '../../../attributes.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { WidgetUtilsService } from 'src/app/provider/widget-utils.service';
import { ButtonWidget } from '../../../mat-button/button';
import { StyleService } from '../../../styles.service';
import { PropertiesService } from '../../../properties.service';
import { MatIconsWidget } from '../../../mat-icon';

@Injectable({
  providedIn: 'root'
})
export class DatepickerObjectGenerationService {

  constructor(
    private attributeService: AttributeService,
    private widgetUtilsService: WidgetUtilsService,
    private buttonWidget: ButtonWidget,
    private styleService: StyleService,
    private propService: PropertiesService,
    private iconWidget: MatIconsWidget
  ) { }
  getWidgetObj = (objId: any, tagsList, name?: any) => {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE,
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER, MatFormFieldAttributeName.HINT_LEFT, MatFormFieldAttributeName.HINT_RIGHT,
      MatFormFieldAttributeName.HINT_LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE, MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE, MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const commonAttributes = [
      CommonAttributeName.MAX_DATE, CommonAttributeName.MIN_DATE,
      CommonAttributeName.PLACEHOLDER, CommonAttributeName.READONLY, CommonAttributeName.DATE_VALUE,
      CommonAttributeName.DISABLED, CommonAttributeName.DATE_FILTER, CommonAttributeName.MAT_DATE_PICKER,
      CommonAttributeName.PICKER_OR_RANGE, CommonAttributeName.COMPARISON_END,
      CommonAttributeName.COMPARISON_START, CommonAttributeName.SEPARATOR, CommonAttributeName.MAT_RANGE_PICKER,
      CommonAttributeName.VALUE_START, CommonAttributeName.VALUE_END,
      CommonAttributeName.PLACEHOLDER_START, CommonAttributeName.PLACEHOLDER_END,
      CommonAttributeName.DISABLED_START, CommonAttributeName.DISABLED_END,
      CommonAttributeName.CUSTOM_NAME_START,
      CommonAttributeName.CUSTOM_NAME_END,
      CommonAttributeName.REQUIRED_START, CommonAttributeName.REQUIRED_MSG_START,
      CommonAttributeName.ERRORSTATEMATCHER_START,
      CommonAttributeName.REQUIRED_END, CommonAttributeName.REQUIRED_MSG_END,
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY,


    ];
    const inputAttr = [datePickerAttributeName.READONLY, datePickerAttributeName.READONLY_START, datePickerAttributeName.READONLY_END]
    const matDatePickerAttributes = [
      CommonAttributeName.RESTORE_FOCUS, CommonAttributeName.OPENED, CommonAttributeName.TOUCH_UI,
      CommonAttributeName.DISABLE_PICKER,
      CommonAttributeName.START_AT, CommonAttributeName.START_VIEW,
      CommonAttributeName.XPOSITION, CommonAttributeName.YPOSITION,
      CommonAttributeName.DATE_PICKER_COLOR, CommonAttributeName.CALENDAR_HEADER_COMPONENT,
      CommonAttributeName.CALENDAR_CLASS, CommonAttributeName.DATE_CLASS, CommonAttributeName.PANELCLASS
    ];
    const matToggleAttributes = [
      CommonAttributeName.FOR_TOGGLE,
      CommonAttributeName.DISABLE_RIPPLE, CommonAttributeName.DISABLE_TOGGLE,
      // CommonAttributeName.ICON_TOGGLE,CommonAttributeName.SVG_TOGGLE,
      CommonAttributeName.ICON_POSITION
    ]
    const actionButtonAttributes = [
      CommonAttributeName.ACTION_LABEL, CommonAttributeName.ACTION_DIRECTIVE, CommonAttributeName.ACTION_COLOR
    ]
    const cancelButtonAttributes = [
      CommonAttributeName.CANCEL_LABEL, CommonAttributeName.CANCEL_DIRECTIVE, CommonAttributeName.CANCEL_COLOR
    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = "legacy";
    defaultValues[MatFormFieldAttributeName.PREFIX_TYPE] = "span";
    defaultValues[MatFormFieldAttributeName.SUFFIX_TYPE] = "span";
    defaultValues[MatFormFieldAttributeName.LABEL] = "DatePicker";
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[CommonAttributeName.READONLY] = false;
    defaultValues[CommonAttributeName.PLACEHOLDER] = "Enter";
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = "datePicker" + objId;
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[CommonAttributeName.DISABLED] = false;
    defaultValues[CommonAttributeName.DISABLE_RIPPLE] = false;
    defaultValues[CommonAttributeName.MAT_DATE_PICKER] = `picker${objId}`;
    defaultValues[CommonAttributeName.START_VIEW] = "month";
    defaultValues[CommonAttributeName.FOR_TOGGLE] = `picker${objId}`;
    defaultValues[CommonAttributeName.RESTORE_FOCUS] = false;
    defaultValues[CommonAttributeName.OPENED] = false;
    defaultValues[CommonAttributeName.TOUCH_UI] = false;
    defaultValues[CommonAttributeName.DISABLE_PICKER] = false;
    defaultValues[CommonAttributeName.START_AT] = null;
    defaultValues[CommonAttributeName.DISABLE_TOGGLE] = false;
    defaultValues[CommonAttributeName.CALENDAR_HEADER_COMPONENT] = null;
    defaultValues[CommonAttributeName.ICON_POSITION] = "matSuffix";
    defaultValues[CommonAttributeName.ACTION_DIRECTIVE] = "mat-raised-button";
    defaultValues[CommonAttributeName.ACTION_COLOR] = "primary";
    defaultValues[CommonAttributeName.CANCEL_DIRECTIVE] = "mat-raised-button";
    defaultValues[CommonAttributeName.CANCEL_COLOR] = "warn";
    defaultValues[CommonAttributeName.PICKER_OR_RANGE] = "datePicker";
    defaultValues[CommonAttributeName.SEPARATOR] = "-";
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";
    defaultValues[CommonAttributeName.DISABLED_START] = false;
    defaultValues[CommonAttributeName.DISABLED_END] = false;
    defaultValues[CommonAttributeName.PLACEHOLDER_START] = "start date";
    defaultValues[CommonAttributeName.PLACEHOLDER_END] = "end date";
    defaultValues[CommonAttributeName.CUSTOM_NAME_START] = 'start' + 'datePicker' + objId;
    defaultValues[CommonAttributeName.CUSTOM_NAME_END] = 'end' + 'datePicker' + objId;
    defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER] = "false";


    const datePickerObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matDatePickerAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matToggleAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(actionButtonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(cancelButtonAttributes, defaultValues),
      id: objId
    };
    const tags = tagsList;
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const matDatePickerAttributesObjectArray = this.attributeService.getCommonAttributes(matDatePickerAttributes, objId);
    const matToggleAttributesObjectArray = this.attributeService.getCommonAttributes(matToggleAttributes, objId);
    const actionButtonAttributesObjectArray = this.attributeService.getCommonAttributes(actionButtonAttributes, objId);
    const cancelButtonAttributesObjectArray = this.attributeService.getCommonAttributes(cancelButtonAttributes, objId);
    const InputAttributesObjectArray = this.attributeService.getDatepickerAttributes(inputAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customName") {
        element.value = "datePicker" + objId;
        element.propType = 'matDatePickerProps'
      }
    }
    for (let index = 0; index < matDatePickerAttributesObjectArray.length; index++) {
      const element = matDatePickerAttributesObjectArray[index];
      if (element) {
        element.propType = "matDatePickerProps";
      }
    }
    for (let index = 0; index < matToggleAttributesObjectArray.length; index++) {
      const element = matToggleAttributesObjectArray[index];
      if (element) {
        element.propType = "matToggleProps";
      }
    }
    for (let index = 0; index < actionButtonAttributesObjectArray.length; index++) {
      const element = actionButtonAttributesObjectArray[index];
      if (element) {
        element.propType = "applyButtonProps";
      }
    }
    for (let index = 0; index < cancelButtonAttributesObjectArray.length; index++) {
      const element = cancelButtonAttributesObjectArray[index];
      if (element) {
        element.propType = "cancelButtonProps";
      }
    }
    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if (element.changeableKey === "customNameStart") {
        element.value = 'start' + 'datePicker' + objId
      }
      else if (element.changeableKey === "customNameEnd") {
        element.value = 'end' + 'datePicker' + objId
      }
    }
    let globalTags = { ...tags };
    delete globalTags['buttonApply'];
    delete globalTags['buttonCancel'];
    delete globalTags['iconToggle'];
    delete globalTags['iconSuffix'];
    delete globalTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps1 = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    let btnObj = JSON.parse(JSON.stringify({ ...this.buttonWidget.getButtonObjNested(objId) }));
    let buttonProps = JSON.parse(JSON.stringify(btnObj.properties.filter(prop => {
      if (prop.changeableKey === 'tagGlobal') {
        let i = prop.options.findIndex(op => op.tagLabel === 'BtnIcon');
        prop.options.splice(i, 1);
        return prop;
      }
      if (!prop.changeableKey.includes('BtnIcon') &&
        prop.changeableKey !== 'matStepperNext'
        && prop.changeableKey !== 'matStepperPrevious') {
        return prop;
      }
    })));
    let buttonPropsApply = JSON.parse(JSON.stringify(buttonProps));
    let buttonPropsCancel = JSON.parse(JSON.stringify(buttonProps));
    let btnObjBehaviorApply = JSON.parse(JSON.stringify(btnObj.behavior));
    let btnObjBehaviorCancel = JSON.parse(JSON.stringify(btnObj.behavior));
    datePickerObj.properties = [
      ...this.propService.getNestedWidgetProps(iconProps, objId, 'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconBehavior, objId, 'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'IconToggle'),
      ...this.propService.getNestedWidgetProps(iconProps1, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess1, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconProps2, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(buttonPropsApply, objId, 'Apply'),
      ...this.propService.getNestedWidgetProps(buttonPropsCancel, objId, 'Cancel'),
      ...this.propService.getNestedWidgetProps(btnObjBehaviorApply, objId, 'Apply'),
      ...this.propService.getNestedWidgetProps(btnObjBehaviorCancel, objId, 'Cancel'),

      ...datePickerObj.properties,
      ...(this.attributeService.getGlobalTags(objId, globalTags) as []),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...matDatePickerAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...matToggleAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...InputAttributesObjectArray,
      // ...actionButtonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      // ...cancelButtonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      // ...(this.styleService. getTagFlexChild(objId, ".datepicker-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    datePickerObj.properties.push(this.propService.getFormControlProperty(objId, datePickerObj.type, 'matDatePickerProps'))
    datePickerObj.properties.push(this.propService.getFormControlProperty(objId, 'start'+ datePickerObj.type, 'startDateProps', 'Start'))
    datePickerObj.properties.push(this.propService.getFormControlProperty(objId, 'end'+ datePickerObj.type, 'endDateProps', 'End'))
    this.setDatepickerPropertyConfiguration(datePickerObj);
    datePickerObj.validation = this.attributeService.getValidators(validators, objId);
    datePickerObj.behavior = [
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...(datePickerObj.behavior || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    datePickerObj.accessibility = [
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...(datePickerObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    datePickerObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop => {
      datePickerObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    return datePickerObj;

  }
  private setDatepickerPropertyConfiguration(datePickerObj: any) {
    datePickerObj.properties.forEach(prop => {
      if (['labelApply', 'btnDirectiveApply', 'matFormFieldColorApply'].includes(prop.changeableKey)) {
        prop.propType = "applyButtonProps";
        prop.frequent = true;
      }
      if (['labelCancel', 'btnDirectiveCancel', 'matFormFieldColorCancel'].includes(prop.changeableKey)) {
        prop.propType = "cancelButtonProps";
        prop.frequent = true;
      }
      if (prop.changeableKey === "labelCancel") {
        datePickerObj[prop.changeableKey] = "cancel";
        prop.value = "cancel";
      }
      if (prop.changeableKey === "labelApply") {
        datePickerObj[prop.changeableKey] = "apply";
        prop.value = "apply";
      }
      if (prop.changeableKey === "btnDirectiveApply") {
        datePickerObj[prop.changeableKey] = "mat-raised-button";
        prop.value = "mat-raised-button";
      }
      if (prop.changeableKey === "btnDirectiveCancel") {
        datePickerObj[prop.changeableKey] = "mat-raised-button";
        prop.value = "mat-raised-button";
      }
      if (prop.changeableKey === "matFormFieldColorApply") {
        datePickerObj[prop.changeableKey] = "primary";
        prop.value = "primary";
      }
      if (prop.changeableKey === "matFormFieldColorCancel") {
        datePickerObj[prop.changeableKey] = "warn";
        prop.value = "warn";
      }
      if (prop.changeableKey === "iconTypeIconToggle") {
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconToggle") {
        prop.value = null;
        datePickerObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey === "iconTypeIconPrefix") {
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconPrefix") {
        prop.value = null;
        datePickerObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey === "iconTypeIconSuffix") {
        datePickerObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconSuffix") {
        prop.value = null;
        datePickerObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey == "iconIconSuffix") {
        prop.value = null;
        datePickerObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey == "disabled" && prop.propType == "selectedProps") {
        prop.propType = "datePickerInputProps";
      }

    });
  }

  public getObj(objId) {
    return {
      id: objId,
      name: "datePicker",
      type: "datePicker",
      formField: true,
      for: "picker",
      customId: objId,
      customIdMatFormField: objId,
      customIdInputStart: objId,
      customIdInputEnd: objId,
      generateFormControl: true,
      generateFormControlStart: true,
      generateFormControlEnd: true,
      formControl: "datePicker" + objId,
      formControlStart: "start" + "datePicker" + objId,
      formControlEnd: "end" + "datePicker" + objId,
      bindedFormControlStart: null,
      bindedFromControlEnd: null,
      bindedFormControl: null,
      fxFlex: "0",
      tagStyle: "MatFormField",
      tagEvent: "MatFormField",
      tagGlobal: "MatFormField",
      validation: [],
      sideBarToolData: {
        image: "insert_invitation",
        label: "Date Picker",
      },
      properties: [
        //date-picker-input events
        {
          name: "dateChangeInput",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateChangeInput",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "dateInputInput",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateInput",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateInputInput",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "dateChangeStart",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateChangeStart",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "dateInputStart",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateInput",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateInputStart",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "dateChangeEnd",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateChangeEnd",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "dateInputEnd",
          value: {
            name: null,
            arguments: {},
          },
          label: "dateInput",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "dateInputEnd",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },

        //date-picker-input events ends
        //date-picker events
        {
          name: "closedStream",
          value: {
            name: null,
            arguments: {},
          },
          label: "closedStream",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "closedStream",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "openedStream",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedStream",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedStream",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "monthSelected",
          value: {
            name: null,
            arguments: {},
          },
          label: "monthSelected",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "monthSelected",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "viewChanged",
          value: {
            name: null,
            arguments: {},
          },
          label: "viewChanged",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "viewChanged",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "yearSelected",
          value: {
            name: null,
            arguments: {},
          },
          label: "yearSelected",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "yearSelected",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "closedStream",
          value: {
            name: null,
            arguments: {},
          },
          label: "closedStream",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "closedStreamDateRangePicker",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "openedStream",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedStream",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedStreamDateRangePicker",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "monthSelected",
          value: {
            name: null,
            arguments: {},
          },
          label: "monthSelected",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "monthSelectedDateRangePicker",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "viewChanged",
          value: {
            name: null,
            arguments: {},
          },
          label: "viewChanged",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "viewChangedDateRangePicker",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        {
          name: "yearSelected",
          value: {
            name: null,
            arguments: {},
          },
          label: "yearSelected",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "yearSelectedDateRangePicker",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEvent",
        },
        //date-picker events ends
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatFormField",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatFormField", tagName: "Mat-form-field" }, { tagLabel: "Label", tagName: "Mat-label" }, { tagLabel: "Input", tagName: "MatInput" },
          { tagLabel: "DatepickerToggle", tagName: "Mat-datepicker-toggle" }, { tagLabel: "InputStart", tagName: "Start-matInput" }, { tagLabel: "InputEnd", tagName: "End-matInput" }
            , { tagLabel: "IconToggle", tagName: "Mat-icon" }, { tagLabel: "ButtonApply", tagName: "Apply-matButton" }, { tagLabel: "ButtonCancel", tagName: "Cancel-matButton" }
            , { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
          { tagLabel: "MatHintRight", tagName: "Mat-hint-right" }, { tagLabel: "Error", tagName: "Mat-error" }, { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
          { tagLabel: "SpanPrefix", tagName: "Prefix-span" }, { tagLabel: "IconSuffix", tagName: "Suffix-icon" }, { taglabel: "IconPrefix", tagName: "Prefix-icon" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatFormField",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Datepicker", tagName: "Mat-datepicker" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "Input", tagName: "Mat-datepicker-input" },
            { tagLabel: "DatepickerToggle", tagName: "Mat-datepicker-toggle" },
            { tagLabel: "DateRangePicker", tagName: "Mat-date-range-picker" },
            { tagLabel: "InputStart", tagName: "Mat-date-range-picker-input-start" },
            { tagLabel: "InputEnd", tagName: "Mat-date-range-picker-input-end" },
            { tagLabel: "IconToggle", tagName: "Mat-icon" },
            { tagLabel: "ButtonApply", tagName: "Button-apply" },
            { tagLabel: "ButtonCancel", tagName: "Button-cancel" },
            { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
            { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "IconSuffix", tagName: "Suffix-icon" },
            { tagLabel: "IconPrefix", tagName: "Prefix-icon" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatFormField",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Datepicker", tagName: "Mat-datepicker" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "Input", tagName: "Mat-datepicker-input" },
            { tagLabel: "DatepickerToggle", tagName: "Mat-datepicker-toggle" },
            { tagLabel: "DateRangePicker", tagName: "Mat-date-range-picker" },
            { tagLabel: "InputStart", tagName: "Mat-date-range-picker-input-start" },
            { tagLabel: "InputEnd", tagName: "Mat-date-range-picker-input-end" },
            { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
            { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ],
      behavior: [],
      accessibility: [],
    };
  }
  public getSimpleDatePickerPanels() {
    return [
      {
        name: 'DatePicker Input',
        altName: 'Range Picker Input',
        propType: 'datePickerInputProps',
        altPropType: 'dateRangePickerInputProps',
        value: [],
        hidden: false,
      },
      {
        name: 'Start Date',
        propType: 'startDateProps',
        value: [],
        hidden: true,
      },
      {
        name: 'End Date',
        propType: 'endDateProps',
        value: [],
        hidden: true,
      },
      {
        name: 'Mat DatePicker',
        altName: "Mat RangePicker",
        propType: 'matDatePickerProps',
        value: [],
        hidden: false,
      },
      {
        name: 'Mat Toggle',
        propType: 'matToggleProps',
        value: [],
        hidden: false,
        tag: 'IconToggle',
        advanced: true,
      },
      {
        name: 'Apply Button',
        propType: 'applyButtonProps',
        value: [],
        advanced: true,
        tag: 'Apply',
        hidden: false,
      },
      {
        name: 'Cancel Button',
        propType: 'cancelButtonProps',
        value: [],
        advanced: true,
        tag: 'Cancel',
        hidden: false,
      },
    ]
  }
}