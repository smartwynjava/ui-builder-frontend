import { Injectable } from '@angular/core';
import { AttributeService, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, ValidatorName, defaultVariableData } from '../../../attributes.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { PropertiesService } from '../../../properties.service';
import { WidgetUtilsService } from 'src/app/provider/widget-utils.service';
import { StyleService } from '../../../styles.service';
import { MatIconsWidget } from '../../../mat-icon';

@Injectable({
  providedIn: 'root'
})
export class TextAreaObjectGenerationService {

  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private propService: PropertiesService,
    private widgetUtilsService: WidgetUtilsService,
    private iconWidget: MatIconsWidget
  ) { }
  getWidgetObj(objId: any, tagsList: any, name?: any ) {
    const validators = [
      ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE,
      ValidatorName.MAX_LENGTH, ValidatorName.MAX_LENGTH_MESSAGE, ValidatorName.MIN_LENGTH, ValidatorName.MIN_LENGTH_MESSAGE,
      ValidatorName.PATTERN, ValidatorName.PATTERN_MESSAGE,
    ];
    const matFormFieldProperties = [
      MatFormFieldAttributeName.LABEL,
      MatFormFieldAttributeName.APPEARANCE,
      MatFormFieldAttributeName.COLOR,
      MatFormFieldAttributeName.FLOAT_LABEL,
      MatFormFieldAttributeName.TEMP_REF,
      MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
      MatFormFieldAttributeName.HINT_LEFT, MatFormFieldAttributeName.HINT_RIGHT,
      MatFormFieldAttributeName.HINT_LABEL,
      MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE, MatFormFieldAttributeName.PREFIX_ICON,
      MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE, MatFormFieldAttributeName.SUFFIX_ICON,
    ];
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.DATA_ATTR,
      GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const extraProps = [{
      name: "readonly",
      type: "checkbox",
      label: "Read-only",
      value: false,
      changeableKey: "readonly",
      linkVariable: true,
      from: "rightSideBar",
      id: objId,
      propType: "selectedProps",
      variable: { ...defaultVariableData }
    }]
    const commonAttributes = [
      CommonAttributeName.CDK_AUTOSIZE_MAX_ROWS, CommonAttributeName.CDK_AUTOSIZE_MIN_ROWS,
      //CommonAttributeName.MAT_FORM_FIELD_COLOR,
      CommonAttributeName.PLACEHOLDER, CommonAttributeName.VALUE,
      CommonAttributeName.DISABLED,
      CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY

    ]
    const defaultValues = [];
    defaultValues[MatFormFieldAttributeName.APPEARANCE] = "fill";
    defaultValues[MatFormFieldAttributeName.LABEL] = "Type";
    defaultValues[ValidatorName.REQUIRED] = false;
    defaultValues[CommonAttributeName.READONLY] = false;
    // defaultValues[CommonAttributeName.FOR] = MatFormFieldAttributeName.LABEL;
    defaultValues[CommonAttributeName.PLACEHOLDER] = "Enter";
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = "textArea" + objId;
    defaultValues[CommonAttributeName.DISABLED] = false;
    defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";
    defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER] = "false";
    defaultValues[MatFormFieldAttributeName.PREFIX_TYPE] = "span";
    defaultValues[MatFormFieldAttributeName.SUFFIX_TYPE] = "span"
    defaultValues[CommonAttributeName.CDK_AUTOSIZE_MAX_ROWS] = 2;
    defaultValues[CommonAttributeName.CDK_AUTOSIZE_MIN_ROWS] = 2;


    var textAreaObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = tagsList;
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
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customName" ) {
        element.value = "textArea" + objId;
      }
    }
    for (let index = 0; index < commonAttributesObjectArray.length; index++) {
      const element = commonAttributesObjectArray[index];
      if (element.name === "placeholder") {
        element.propType = "selectedProps";
      }
    }
    textAreaObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...textAreaObj.properties,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...extraProps,
      // ...(this.styleService. getTagFlexChild(objId, ".textarea-", "",nTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, nTags) as []),
      ...this.propService.getNestedWidgetProps(iconProps1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconBehavior1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconAccess1, objId, 'IconSuffix'),
      ...this.propService.getNestedWidgetProps(iconProps2, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'IconPrefix'),
      ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'IconPrefix'),
    ];
    textAreaObj.properties.push(this.propService.getFormControlProperty(objId, textAreaObj.type, 'selectedProps'))
    textAreaObj.validation = this.attributeService.getValidators(validators, objId);
    textAreaObj.behavior = [
      ...(textAreaObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

    ];
    textAreaObj.accessibility = [
      ...(textAreaObj.accessibility || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    textAreaObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
    PROPERTY_TYPES.forEach(prop => {
      textAreaObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    textAreaObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconPrefix") {
        textAreaObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey === "iconTypeIconSuffix") {
        textAreaObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconPrefix") {
        prop.value = ''
      }
      if (prop.changeableKey == "iconIconSuffix") {
        prop.value = ''
      }

    });
    textAreaObj['suffixType'] = "span";
    textAreaObj['prefixType'] = "span";
    return textAreaObj;


  }
  getObj(objId) {
    return {
      id: objId,
      customId: objId,
      name: "textArea",
      type: "textArea",
      label: "Type",
      generateFormControl: true,
      formControl: "textArea" + objId,
      bindedFormControl: null,
      class: "",
      width: null,
      color: null,
      fontSize: null,
      formField: true,
      // customName: "textArea" + objId,
      backgroundcolor: null,
      // matFormFieldColor: "primary",
      from: "",
      tagGlobal: "MatFormField",
      tagStyle: "MatFormField",
      validation: [
      ],
      sideBarToolData: {
        image: "post_add",
        label: "Text Area"
      },
      properties: [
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
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" }, 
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
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "TextArea",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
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
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" }, 
            { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
            { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ],
      behavior: [],
      accessibility: []
    };
  }
}
