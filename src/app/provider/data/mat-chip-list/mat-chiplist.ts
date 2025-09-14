import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { WidgetUtilsService } from '../../widget-utils.service';
import { IWidget } from '../IWidget';
import { AttributeService, ChiplistAttributeName, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, ValidatorName, defaultVariableData } from '../attributes.service';
import { PropertiesSubType } from '../attributes.service'
import { ButtonWidget } from '../mat-button/button';
import { MatIconsWidget } from '../mat-icon';
import { PropertiesService } from '../properties.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
@Injectable({ providedIn: 'root' })
export class ChipListWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formControlCodeGeneratorService: FormControlCodeGeneratorService,
    private propService: PropertiesService,
    private iconWidget: MatIconsWidget,
    private widgetUtilsService: WidgetUtilsService
  ) {

  }
  getWidgetObj = (objId: any, name?: any) => {
    const basicChipList = [
      ChiplistAttributeName.OBJECT_TYPE,
      ChiplistAttributeName.STYLE_CLASS,
      ChiplistAttributeName.CHIPLIST_OPTIONS,
      ChiplistAttributeName.OPTION_DISPLAY_KEY,
      ChiplistAttributeName.SELECTED_VALUE_KEY,
      ChiplistAttributeName.VALUE,
      ChiplistAttributeName.CHIPLIST_STACKED,
      ChiplistAttributeName.CHIP_LABEL,
      ChiplistAttributeName.SELECTED,
      ChiplistAttributeName.DISABLE_RIPPLE,
      ChiplistAttributeName.SELECTABLE,
      ChiplistAttributeName.MULTIPLE,
      ChiplistAttributeName.REMOVABLE,
      ChiplistAttributeName.DISABLED,
      ChiplistAttributeName.ICON,
      ChiplistAttributeName.ADD_ON_BLUR,
      ChiplistAttributeName.DISABLED_INPUT,
      ChiplistAttributeName.PLACEHOLDER,
      ChiplistAttributeName.SEPARATOR,
      ChiplistAttributeName.COMPARE_WITH,
      ChiplistAttributeName.ARIA_ORIENTATION,
      ChiplistAttributeName.INPUT_ID,
    ];
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT, MatFormFieldAttributeName.HINT_MESSAGE,
      MatFormFieldAttributeName.HINT_LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE, MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE, MatFormFieldAttributeName.SUFFIX_ICON,
    ];

    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
      CommonAttributeName.DISABLED,
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]

    const defaultValues = [];
    defaultValues[ChiplistAttributeName.OBJECT_TYPE] = "input";
    defaultValues[ChiplistAttributeName.STYLE_CLASS] = "";
    defaultValues[ChiplistAttributeName.SELECTED] = false;
    defaultValues[ChiplistAttributeName.REMOVABLE] = false;
    defaultValues[ChiplistAttributeName.ICON] = "cancel";
    defaultValues[ChiplistAttributeName.SELECTABLE] = false;
    defaultValues[ChiplistAttributeName.ARIA_ORIENTATION] = 'vertical';
    defaultValues[ChiplistAttributeName.CHIPLIST_STACKED] = false;
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = "chiplist" + objId;
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = 'fill';
    defaultValues[MatFormFieldAttributeName.LABEL] = 'Type';
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[ValidatorName.READONLY] = false;
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[CommonAttributeName.DISABLED] = false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";
    var chiplistObj: any = {
      ...this.getChipListObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(basicChipList, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      id: objId
    };
    const tags = this.getTags();
    let nTags = { ...tags };
    delete nTags['iconSuffix'];
    delete nTags['iconPrefix'];
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps1 = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
    let iconProps2 = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const basicAttributesObjectArray = this.attributeService.getChiplistAttributes(basicChipList, objId);

    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if (element.name === "optionDisplayKey") {
        element.propType = "chiplistProp";
      }
      if (element.name === "value" || element.name === "selectedValueKey") {
        element.propType = "chiplistPropI";
      }
      if (element.name === "disabled") {
        element.propType = "chipPropI";
      }

    }
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.propType = "chiplistProp";
        element.value = objId;
      }
      if (element.name === "customName") {
        element.value = "chiplist" + objId;
      }
    }
    chiplistObj.properties = [
      ...chiplistObj.properties,
      ...basicAttributesObjectArray,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      // ...(this.styleService. getTagFlexChild(objId, ".chiplist-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, nTags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'IconPrefix'),
    ];
    chiplistObj.validation = this.attributeService.getValidators(validators, objId);
    chiplistObj.behavior = [
      ...(chiplistObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    chiplistObj.accessibility = [
      ...(chiplistObj.accessibility || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    chiplistObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);

    PROPERTY_TYPES.forEach(prop => {
      chiplistObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    chiplistObj.properties.push(this.propService.getFormControlProperty(objId, chiplistObj.type, 'chiplistProp'));

    chiplistObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconPrefix") {
        chiplistObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey === "iconTypeIconSuffix") {
        chiplistObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconPrefix") {
        prop.value = ''
      }
      if (prop.changeableKey == "iconIconSuffix") {
        prop.value = ''
      }
      if (prop.changeableKey === "display") {
        prop.value = "flex";
        chiplistObj['display'] = "flex";
      }

    });
    chiplistObj['suffixType'] = "span";
    chiplistObj['prefixType'] = "span";
    return chiplistObj;
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "grid_view",
        label: "Chip List",
      },
      formField: true,
      type: "chiplist",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
    if (field.objectType === "input") {
      return this.getinputChipListCode(field, type, formGroup);
    }
    else if (field.objectType === "autocomplete") {
      return this.getautoCompleteChipListCode(field, type, formGroup);
    }
    else if (field.objectType === "simple") {
      return this.getbasicchipListCode(field);
    }
  }
  public getChipListObj(objId) {
    return {
      id: objId,
      name: "chiplist",
      type: "chiplist",
      from: "",
      fxFlex: "0",
      formField: true,
      tagEvent: "Chiplist",
      tagGlobal: "MatFormField",
      tagStyle: "MatFormField",
      customId: objId,
      customIdMatFormField: objId,
      generateFormControl: true,
      bindedFromControl: true,
      formControl: "chiplist" + objId,
      formControlChipInput: 'chiplist' + objId,
      suffixType: 'mat-icon',
      prefixType: 'mat-icon',
      sideBarToolData: {
        image: "grid_view",
        label: "Chip List",
      },
      properties: [
        {
          name: "matOptGroup",
          value: [],
          label: "Mat Option Group",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "matOptGroup",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
          list: 'both',
        },
        {
          name: "optionsAutocomplete",
          value: [],
          label: "Options",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optionsAutocomplete",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
          list: 'both',
        },
        {
          name: "optGroupLabel",
          value: "",
          label: "Option Group Label",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optGroupLabel",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "optGroupDisable",
          value: "",
          label: "Option Group Disable",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optGroupDisable",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "optionDisplayKeyChipAutocomplete",
          value: [],
          label: "Option Display Value",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optionDisplayKeyChipAutocomplete",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "selectedValueKeyChipAutocomplete",
          value: [],
          label: "Selected Value Key",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "selectedValueKeyChipAutocomplete",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "value",
          value: [],
          label: "Default Value",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "value",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "filteredOptions",
          value: [],
          label: "filteredOptions",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "filteredOptions",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
          list: 'list',
        },
        {
          name: "filterFunc",
          value: null,
          label: "filter",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "filterFunc",
          id: objId,
          from: "rightSideBar",
          options: [],
          optionDisplayKey: 'item.name',
          selectedValueKey: 'item.name',
          propType: "chipAutoProp",
        },
        {
          name: "autoActiveFirstOption",
          type: "checkbox",
          label: "autoActiveFirstOption",
          value: false,
          changeableKey: "autoActiveFirstOption",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "disableRipple",
          type: "checkbox",
          label: "disableRipple",
          value: false,
          changeableKey: "disableRipple",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "classList",
          value: null,
          label: "classList",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "classList",
          id: objId,
          from: "rightSideBar",
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "displayWith",
          value: null,
          label: "displayWith",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "displayWith",
          id: objId,
          from: "rightSideBar",
          options: [],
          optionDisplayKey: 'item.name',
          selectedValueKey: 'item.name',
          propType: "chipAutoProp",
        },
        {
          name: "panelWidth",
          value: null,
          label: "panelWidth",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "panelWidth",
          id: objId,
          from: "rightSideBar",
          propType: "chipAutoProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "chipColor",
          value: "primary",
          label: "chip Color",
          type: "select",
          inputType: "text",
          changeableKey: "chipColor",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "chipProp",
          linkVariable: true,
          options: [null, "primary", "accent", "warn"],
          variable: { ...defaultVariableData },
        },
        {
          name: "errorStateMatcher",
          value: "",
          label: "Error State Matcher",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "errorStateMatcher",
          id: objId,
          from: "rightSideBar",
          formArray: false,
          propType: "chipInputProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "destroyed",
          value: {
            name: null,
            arguments: {},
          },
          label: "destroyed",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "destroyed",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chipEvent",
        },
        {
          name: "optionSelectedChipAutocomplete",
          value: {
            name: null,
            arguments: {},
          },
          label: "optionSelected",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "optionSelectedChipAutocomplete",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chipAutoEvent",
        },
        {
          name: "removed",
          value: {
            name: null,
            arguments: {},
          },
          label: "removed",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "removed",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chipEvent",
        },
        {
          name: "selectionChangeChip",
          value: {
            name: null,
            arguments: {},
          },
          label: "selectionChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "selectionChangeChip",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chipEvent",
        },
        {
          name: "changeChip",
          value: {
            name: null,
            arguments: {},
          },
          label: "Change",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "changeChip",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chiplistEvent",
        },
        {
          name: "readonly",
          type: "checkbox",
          label: "Read-only",
          value: false,
          changeableKey: "readonly",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "chipInputProp",
          variable: { ...defaultVariableData }
        },
        {
          name: "matChipInputTokenEnd",
          value: {
            name: null,
            arguments: {},
          },
          label: "matChipInputTokenEnd",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "matChipInputTokenEnd",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "chipInputEvent",
        },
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
          options: [{ tagLabel: "MatFormField", tagName: "Mat-form-field" }, { tagLabel: "Chiplist", tagName: "Mat-chipList" },
          { tagLabel: "Chip", tagName: "Mat-chip" }, { tagLabel: "Options", tagName: "Mat-option" }, { tagLabel: "Label", tagName: "Mat-label" }
            , { tagLabel: "ChipInput", tagName: "MatInput" }, { tagLabel: "ChipAutocomplete", tagName: "Mat-autocomplete" },
          { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
          { tagLabel: "MatHintRight", tagName: "Mat-hint-right" }, { tagLabel: "Error", tagName: "Mat-error" }, { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
          { tagLabel: "SpanPrefix", tagName: "Prefix-span" }, { tagLabel: "IconSuffix", tagName: "Suffix-icon" }, { tagLabel: "IconPrefix", tagName: "Prefix-icon" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Chiplist",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Chiplist", tagName: "Mat-chip-list" },
            { tagLabel: "Chip", tagName: "Mat-chip" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "ChipAutocomplete", tagName: "Mat-autocomplete" },
            { tagLabel: "ChipInput", tagName: "MatInput" },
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
            { tagLabel: "Chiplist", tagName: "Mat-chip-list" },
            { tagLabel: "Chip", tagName: "Mat-chip" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "ChipAutocomplete", tagName: "Mat-autocomplete" },
            { tagLabel: "ChipInput", tagName: "MatInput" },
            { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
            { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ],
      value: [],
      accessibility: [],
    };
  }
  public getTags() {
    return {
      matFormField: {
        cssClassName: ".chiplist-matFormField-",
        type: "container",
        tagName: "MatFormField",
      },
      label: {
        cssClassName: ".chiplist-label-",
        type: "simple",
        tagName: "Label",
      },
      chipInput: {
        cssClassName: ".chiplist-chipInput-",
        type: "simple",
        tagName: "ChipInput",
      },
      chipAutocomplete: {
        cssClassName: ".chiplist-chipAutocomplete-",
        type: "simple",
        tagName: "ChipAutocomplete",
      },
      options: {
        cssClassName: ".chiplist-options-",
        type: "simple",
        tagName: "Options",
      },
      chiplist: {
        cssClassName: ".chiplist-",
        type: "simple",
        tagName: "",
      },
      chip: {
        cssClassName: ".chiplist-chip-",
        type: "simple",
        tagName: "Chip",
      },
      matHintLeft: {
        cssClassName: ".textarea-matHintLeft-",
        type: "simple",
        tagName: "MatHintLeft",
      },
      matHintRight: {
        cssClassName: ".textarea-matHintRight-",
        type: "simple",
        tagName: "MatHintRight",
      },
      spanSuffix: {
        cssClassName: ".chiplist-spanSuffix-",
        type: "simple",
        tagName: "SpanSuffix",
      },
      spanPrefix: {
        cssClassName: ".chiplist-spanPrefix-",
        type: "simple",
        tagName: "SpanPrefix",
      },
      iconSuffix: {
        cssClassName: ".chiplist-iconSuffix-",
        type: "simple",
        tagName: "IconSuffix",
      },
      iconPrefix: {
        cssClassName: ".chiplist-iconPrefix-",
        type: "simple",
        tagName: "IconPrefix",
      },
      error: {
        cssClassName: ".chiplist-error-",
        type: "simple",
        tagName: "Error",
      }

    }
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
      "objectType",
      "matChipListStacked",
      "chipLabel",
      "multiple",
      "styleChip",
      "classChip",
      "options",
      "selected",
      "disabled",
      "chipColor",
      "selectedValueKey",
      "optionDisplayKey",
      "styleLabel",
      "classLabel",
      "label",
      "selectable",
      "styleChipIcon",
      "classChipIcon",
      "styleChipInput",
      "classChipIcon",
      "icon",
      "styleChipInput",
      "classChipInput",
      "placeholder",
      "addOnBlur",
      "separatorKeysCodes",
      "disabledInput",
      "styleChipAutocomplete",
      "classChipAutocomplete",
      "styleOptions",
      "classOptions",
      "filteredOptions",
      "valueKeyF",
      "displayKeyF",
      "removable",
      "classInput",
      "styleInput",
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
      "role",
      "ariaLabel",
      "ariaLabelledby",
    ]
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconPrefix'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  public getPanels() {
    return [
      {
        name: 'Mat Chip List',
        propType: 'chiplistProp',
        value: [],
      },
      {
        name: 'Mat Chip',
        propType: 'chipProp',
        value: [],
      },
      {
        name: 'Mat Chip Input',
        propType: 'chipInputProp',
        value: [],
      },
      {
        name: 'Mat Autocomplete',
        propType: 'chipAutoProp',
        hidden: true,
        value: [],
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
        name: 'Validations',
        propType: 'validation',
        value: [],
      },
      {
        name: 'Behaviour',
        propType: 'behavior',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]

  }
  getchipListCode(field, type, formGroup): string {
    field['tags'] = this.getTags();
    if (field.objectType === "input") {
      return this.getinputChipListCode(field, type, formGroup);
    }
    else if (field.objectType === "autocomplete") {
      return this.getautoCompleteChipListCode(field, type, formGroup);
    }
    else if (field.objectType === "simple") {
      return this.getbasicchipListCode(field);
    }
  }
  getinputChipListCode(field: any, type, formGroup): string {
    return `
    <mat-form-field
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'MatFormField')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatFormField')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatFormField')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatFormField')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'floatLabel')}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hintLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'appearance')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}>
        ${this.getLabel(field)}
        ${this.getMatChipListCode(field, type, formGroup)}
        ${this.formControlCodeGeneratorService.addMatHint(field, 'start')}${this.formControlCodeGeneratorService.addMatHint(field, 'end')}${this.formControlCodeGeneratorService.addAdvSuffix(field, this.getTags())}${this.formControlCodeGeneratorService.addAdvPrefix(field, this.getTags())}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>
    `;
  }
  getautoCompleteChipListCode(field: any, type, formGroup): string {
    return `
    <mat-form-field
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, 'MatFormField')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatFormField')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatFormField')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatFormField')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'floatLabel')}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hintLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'appearance')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}>
        ${this.addLabelSelect(field)}
        ${this.getMatChipListCode(field, type, formGroup)}
        ${this.addAutocomplete(field)}
        ${this.formControlCodeGeneratorService.addMatHint(field, 'start')}${this.formControlCodeGeneratorService.addMatHint(field, 'end')}${this.formControlCodeGeneratorService.addAdvSuffix(field, this.getTags())}${this.formControlCodeGeneratorService.addAdvPrefix(field, this.getTags())}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>
    `;
  }
  getbasicchipListCode(field): string {

    return `<mat-chip-list
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
    class="${field.type}-${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'multiple')}
    ${this.codeGeneratorUtilsService.addFormAttr(field)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
    ${this.codeGeneratorUtilsService.addmatChipListStacked(field)}>
    <mat-chip
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Chip')}${field.id} ${field.classChip ? field.classChip : ''} ${this.codeGeneratorUtilsService.getCustomStyleClass(field)}"
    ${this.codeGeneratorUtilsService.addStyle(field, 'Chip')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Chip')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Chip')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Chip')}
    ${this.codeGeneratorUtilsService.returnNgForAttr(field)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selected', 'properties', 'selected')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'chipColor', 'properties', 'color')}
    >
    ${this.codeGeneratorUtilsService.returnOptionDisplayKey(field)}
    </mat-chip>
    </mat-chip-list>
    `
  }
  getLabel(field) {
    let str = '';
    if (field.label) {
      str += `<mat-label
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >${this.codeGeneratorUtilsService.addBindedLabels(field, "label", "matFormFieldProperties")}</mat-label>`;
    }
    return str.trim();
  }
  getMatChipListCode(field: any, type, formGroup) {
    return `
    <mat-chip-list #chipList
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, 'ChipList', '')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
    ${this.codeGeneratorUtilsService.addmatChipListStacked(field)}

    ${field?.objectType === 'input' ? this.formControlCodeGeneratorService.generateFormControlStr(field, type) : ''}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'multiple')}
    ${this.codeGeneratorUtilsService.addFormAttr(field)}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'required', 'validation', 'required')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selectable', 'properties', 'selectable')}>
    ${this.addMatChipCode(field)}
    ${this.getInputChipCode(field, type, formGroup)}
    </mat-chip-list>

    `
  }
  addMatChipCode(field: any) {
    return `
    <mat-chip ${this.codeGeneratorUtilsService.returnNgForAttr(field)}
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Chip')}${field.id} ${field.classChip ? field.classChip : ''} ${this.codeGeneratorUtilsService.getCustomStyleClass(field)}"
    ${this.codeGeneratorUtilsService.addStyle(field, 'Chip')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Chip')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Chip')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Chip')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableripple')}
    ${this.eventsCodeGeneratorService.generateEventString(field, "chip", '')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selectableChip', 'properties', 'selectable')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'removable', 'properties', 'removable')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selected', 'properties', 'selected')}
    ${this.codeGeneratorUtilsService.returnSelectedValueKey(field)}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'chipColor', 'properties', 'color')}>${this.codeGeneratorUtilsService.returnOptionDisplayKey(field)}${this.codeGeneratorUtilsService.addChipIconStr(field)}</mat-chip>
    `
  }
  getInputChipCode(field: any, type, formGroup) {
    if (field && field.objectType && field.objectType === "autocomplete") {

      return `<input
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'ChipInput')}${field.id} ${field.classChipInput ? field.classChipInput : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'ChipInput')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'ChipInput')}
      ${this.eventsCodeGeneratorService.generateEventString(field, "chipInput", '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'ChipInput')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'ChipInput')}
      ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
      [matAutocomplete]="auto"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'placeholder', 'properties', 'placeholder')}
      [matChipInputFor]="chipList"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'addOnBlur', 'properties', 'matChipInputAddOnBlur')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'errorStateMatcher')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabledInput', 'properties', 'disabled')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'separatorKeyCodes', 'properties', 'matChipInputSeparatorKeyCodes')}
      >`
    }
    else {
      return `<input
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'ChipInput')}${field.id} ${field.classChipInput ? field.classChipInput : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'ChipInput')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'ChipInput')}
      ${this.eventsCodeGeneratorService.generateEventString(field, "chipInput", '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'ChipInput')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'ChipInput')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'placeholder', 'properties', 'placeholder')}
      [matChipInputFor]="chipList"
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'errorStateMatcher')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'addOnBlur', 'properties', 'matChipInputAddOnBlur')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabledInput', 'properties', 'disabled')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'separatorKeyCodes', 'properties', 'matChipInputSeparatorKeyCodes')}
      >`
    }
  }
  addLabelSelect(field) {
    let str = '';
    if (field.label) {
      str += `<mat-label
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >${this.codeGeneratorUtilsService.addBindedLabels(field, "label", "matFormFieldProperties")}</mat-label>`;
    }
    return str.trim();
  }
  addAutocomplete(field: any) {
    let str = "";
    if (field) {
      str += `
      <mat-autocomplete
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'ChipAutocomplete')}${field.id} ${field.classChipAutocomplete ? field.classChipAutocomplete : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'ChipAutocomplete')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'ChipAutocomplete')}
      ${this.eventsCodeGeneratorService.generateEventString(field, 'ChipAutocomplete', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'ChipAutocomplete')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'ChipAutocomplete')}
      #auto="matAutocomplete">
      <mat-option
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Options')}${field.id} ${field.classOptions ? field.classOptions : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Options')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Options')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Options')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Options')}
      ${this.codeGeneratorUtilsService.returnValueKeyF(field, "selectedValueKeyChipAutocomplete")}
      ${this.codeGeneratorUtilsService.returnNgForAttrFiltered(field)}>
        ${this.codeGeneratorUtilsService.returnDisplayKeyF(field, "optionDisplayKeyChipAutocomplete")}
        </mat-option>
      </mat-autocomplete>
      `;
    }
    return str.trim();
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "chiplist-matFormField-",
      "chiplist-label-",
      "chiplist-chipInput-",
      "chiplist-chipAutocomplete-",
      "chiplist-options-",
      "chiplist-",
      "chiplist-chip-",
      "chiplist-matHint-",
      "chiplist-spanSuffix-",
      "chiplist-spanPrefix-",
      "chiplist-iconSuffix-",
      "chiplist-iconPrefix-",
      "chiplist-error-"
    ]
    return classes.map(cls => { return cls + id });
  }
}