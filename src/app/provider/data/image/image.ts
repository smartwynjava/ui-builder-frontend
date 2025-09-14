import { Injectable } from '@angular/core';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { AttributeService, CommonAttributeName, defaultVariableData, GlobalAttributeName, ImgAttributeName, MatFormFieldAttributeName, PropertiesSubType } from '../attributes.service';
import { IWidget } from '../IWidget';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
@Injectable({ providedIn: 'root' })
export class ImageWidget implements IWidget {
  constructor(private attributeService: AttributeService,
    private styleService: StyleService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService) {

  }
  getWidgetObj = (objId: any) => {
    const globalAttributes = [
      GlobalAttributeName.NG_IF,
      GlobalAttributeName.CUSTOM_ID,
      GlobalAttributeName.CUSTOM_LABEL,
      GlobalAttributeName.TITLE,
      GlobalAttributeName.DIR,
      GlobalAttributeName.ACCESS_KEY,
      GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
      GlobalAttributeName.TABINDEX,
      GlobalAttributeName.DIRNAME,
      GlobalAttributeName.FORM, GlobalAttributeName.LANG,
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE,
      GlobalAttributeName.DRAGGABLE,

    ];
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF]
    const ImageAttributes = [ImgAttributeName.ALT]
    const commonAttributes = [
      CommonAttributeName.ROLE,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = "img" + objId;
    defaultValues[ImgAttributeName.CUSTOM_ID] = objId;
    // defaultValues[CommonAttributeName.ROLE] = 'img'

    const imgObj: any = {
      ...this.getImageObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(ImageAttributes, defaultValues),
      id: objId
    };
    const tags = this.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const imageAttributesObjectArray = this.attributeService.getImageAttributes(ImageAttributes, objId);
    let formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    for (let index = 0; index < formAttributesObjectArray.length; index++) {
      if (formAttributesObjectArray[index].changeableKey === "templateRef") {
        formAttributesObjectArray[index].propType = 'attribute';
      }
    }
    imgObj.properties = [
      ...imgObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...formAttributesObjectArray,
      ...this.attributeService.getSourceField(objId, "", "src", "src", "imgSource", "img", true),
      ...imageAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".image-", "") as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    imgObj.behavior = [
      ...(imgObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    imgObj.accessibility = [
      ...(imgObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    return imgObj;
  }
  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "add_photo_alternate",
        label: "Image"
      },
      formField: true,
      type: "img",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
    return `
   <img
   class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
   ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
   ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
   ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}  
   ${this.codeGeneratorUtilsService.addStyle(field, '')}
   ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}

    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaDescribedby')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
    ${this.codeGeneratorUtilsService.addImageSource(field,'src','')}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'alt')}
      >
    
      `;
  }
  public getImageObj(objId) {
    return {
      id: objId,
      name: "image",
      type: "img",
      from: "",
      src: {},
      formField: true,
      sideBarToolData: {
        image: "add_photo_alternate",
        label: "Image"
      },
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Image",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Image", tagName: "Image" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Image",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [{ tagLabel: "Image", tagName: "Image" },]
        },
      ],
      accessibility: []

    };
  }
  public getTags() {
    return {
      image: {
        cssClassName: ".image-",
        type: "simple",
        tagName: "",
      },
    };
  }
  public getRenderingProps() {
    return [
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
      "src",
      "alt",
      "directiveImg",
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
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  public getPanels() {
    return [
      {
        name: 'Image',
        propType: 'img',
        value: []
      },
      {
        name: 'Behavior',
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
}