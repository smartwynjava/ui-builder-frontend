import { Injectable, Injector } from '@angular/core';
import { IWidget } from '../IWidget';
import { AttributeService, CardAttributeName, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, defaultVariableData } from '../attributes.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { WidgetUtilsService } from '../../widget-utils.service';
import { StyleService } from '../styles.service';
import { PropertiesService } from '../properties.service';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { WidgetCodeGeneratorService } from '../../code-generator/widget-code-generator.service';
import { AngularMaterialData } from '../../angularMaterialData';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
@Injectable({ providedIn: 'root' })
export class CardWidget implements IWidget {
  constructor(
    private attributeService: AttributeService,
    private widgetUtilsService: WidgetUtilsService,
    private styleService: StyleService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public injector: Injector
    ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const cardAttributes = [
      CardAttributeName.HEADER_OR_GROUP,

      CardAttributeName.CHECK_GROUP,
      CardAttributeName.CHECK_HEADER,
      CardAttributeName.CARD_TITLE,
      CardAttributeName.CARD_SUB_TITLE,
      CardAttributeName.CARD_AVATAR,
      CardAttributeName.CUSTOM_HEADER,
      CardAttributeName.WITH_HEADER,
      CardAttributeName.SRC_GROUP,
      CardAttributeName.CHECK_CONTENT,
      CardAttributeName.CHECK_ACTIONS,
      CardAttributeName.ALIGN_BUTTON,
      CardAttributeName.CHECK_FOOTER,
      CardAttributeName.CONTAINER,
      CardAttributeName.DIRECTIVE,
      CardAttributeName.SRC,
      CardAttributeName.TITLE_POSITION,

    ]
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.FORM_CONTROL,
    ];
    const commonAttributes = [
      CommonAttributeName.ROLE
    ]
    const matFormFieldAttributes = [MatFormFieldAttributeName.TEMP_REF]
    const defaultValues = [];
    defaultValues[CardAttributeName.CHECK_FOOTER] = false;
    defaultValues[CardAttributeName.CHECK_CONTENT] = false;
    defaultValues[CardAttributeName.CHECK_HEADER] = false;
    defaultValues[CardAttributeName.DIRECTIVE] = false;
    defaultValues[CardAttributeName.CHECK_ACTIONS] = false;
    defaultValues[CardAttributeName.CHECK_GROUP] = false;
    defaultValues[CardAttributeName.CONTAINER] = "card";
    defaultValues[CardAttributeName.CARD_AVATAR] = null;
    defaultValues[CardAttributeName.CUSTOM_ID] = objId;
    defaultValues[CardAttributeName.DIRECTIVE_GROUP] = "md";
    defaultValues[CardAttributeName.DIRECTIVE_HEADER] = "md";
    defaultValues[CardAttributeName.HEADER_OR_GROUP] = "group";
    defaultValues[CardAttributeName.TITLE_POSITION] = "before";
    defaultValues[CardAttributeName.WITH_HEADER] = true;
    
    
    defaultValues[CardAttributeName.WIDTH] = "unset";
    defaultValues[CardAttributeName.HEIGHT] = "unset";
    defaultValues[CardAttributeName.FXLAYOUT] = "row normal";
    defaultValues[CardAttributeName.FXLAYOUTDIR] = "row";
    defaultValues[CardAttributeName.FXLAYOUTALIGN] = "start start";
    defaultValues[CardAttributeName.FXLAYOUTALIGNH] = "start";
    defaultValues[CardAttributeName.FXLAYOUTALIGNV] = "start";
    defaultValues[CardAttributeName.FXFILL] = true;
    defaultValues[CardAttributeName.FXLAYOUTGAP] = null;
    defaultValues[CardAttributeName.FXFLEXOFFSET] = null;

    defaultValues[CardAttributeName.HEADER_FXLAYOUT] = "row normal";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTDIR] = "row";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGN] = "start start";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGNH] = "start";
    defaultValues[CardAttributeName.HEADER_FXLAYOUTALIGNV] = "start";
    defaultValues[CardAttributeName.HEADER_FXFILL] = true;
    defaultValues[CardAttributeName.HEADER_FXLAYOUTGAP] = null;
    defaultValues[CardAttributeName.HEADER_FXFLEX] = undefined;
    defaultValues[CardAttributeName.HEADER_FXFLEXOFFSET] = null;
    
    defaultValues[CardAttributeName.CONTENT_FXLAYOUT] = "row normal";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTDIR] = "row";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGN] = "start start";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGNH] = "start";
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTALIGNV] = "start";
    defaultValues[CardAttributeName.CONTENT_FXFILL] = true;
    defaultValues[CardAttributeName.CONTENT_FXLAYOUTGAP] = null;
    defaultValues[CardAttributeName.CONTENT_FXFLEX] = undefined;
    defaultValues[CardAttributeName.CONTENT_FXFLEXOFFSET] = null;

    defaultValues[CardAttributeName.ACTION_FXLAYOUT] = "row normal";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTDIR] = "row";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGN] = "start start";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGNH] = "start";
    defaultValues[CardAttributeName.ACTION_FXLAYOUTALIGNV] = "start";
    defaultValues[CardAttributeName.ACTION_FXFILL] = true;
    defaultValues[CardAttributeName.ACTION_FXLAYOUTGAP] = null;
    defaultValues[CardAttributeName.ACTION_FXFLEX] = undefined;
    defaultValues[CardAttributeName.ACTION_FXFLEXOFFSET] = null;
    
    defaultValues[CardAttributeName.FOOTER_FXLAYOUT] = "row normal";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTDIR] = "row";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGN] = "start start";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGNH] = "start";
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTALIGNV] = "start";
    defaultValues[CardAttributeName.FOOTER_FXFILL] = true;
    defaultValues[CardAttributeName.FOOTER_FXLAYOUTGAP] = null;
    defaultValues[CardAttributeName.FOOTER_FXFLEX] = undefined;
    defaultValues[CardAttributeName.FOOTER_FXFLEXOFFSET] = null;
    
    const cardObj: any = {
      ...this.getCardObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(cardAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    const cardAttributesObjectArray = this.attributeService.getCardAttributes(cardAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(matFormFieldAttributes, objId);
    
    let tags = this.getTags();
    let nTags = { ...tags };
    delete nTags['cardImage'];
    delete nTags['groupImage'];
    delete nTags['avatar'];
    const sizePorpsG = [
      {
        name: "groupDirective",
        type: "select",
        label: "Image Size",
        value: "md",
        changeableKey: "groupDirective",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "attribute",
        options: [" ", "sm", "md", "lg", "xl"]
      }
    ]
    const sizePorpsH = [
      {
        name: "headerDirective",
        type: "select",
        label: "Image Size",
        value: "md",
        changeableKey: "headerDirective",
        linkVariable: false,
        from: "rightSideBar",
        id: objId,
        propType: "attribute",
        options: [" ", "sm", "md", "lg", "xl"]
      },
    ]
    let imgObj = JSON.parse(JSON.stringify({ ...this.widgetUtilsService.getImageObj(objId) }));
    let imgProps1 = JSON.parse(JSON.stringify(imgObj.properties));
    imgProps1 = imgProps1.concat(...sizePorpsH);
    let imgAccess1 = JSON.parse(JSON.stringify(imgObj.accessibility));
    let imgProps2 = JSON.parse(JSON.stringify(imgObj.properties));
    imgProps2 = imgProps2.concat(...sizePorpsG);
    let imgAccess2 = JSON.parse(JSON.stringify(imgObj.accessibility));
    let imgProps3 = JSON.parse(JSON.stringify(imgObj.properties));
    let imgAccess3 = JSON.parse(JSON.stringify(imgObj.accessibility));
    cardObj.properties = [
      ...cardObj.properties,
      ...cardAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getCardFlexProps(objId, ".card-", "")),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, nTags) as []),
      ...this.propService.getNestedWidgetProps(imgProps1, objId, 'CardImage'),
      ...this.propService.getNestedWidgetProps(imgAccess1, objId, 'CardImage'),
      ...this.propService.getNestedWidgetProps(imgProps2, objId, 'GroupImage'),
      ...this.propService.getNestedWidgetProps(imgAccess2, objId, 'GroupImage'),
      ...this.propService.getNestedWidgetProps(imgProps3, objId, 'Avatar'),
      ...this.propService.getNestedWidgetProps(imgAccess3, objId, 'Avatar'),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
    ];
    cardObj.accessibility = [
      ...(cardObj.accessibility || []),

      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop => {
      cardObj[prop]?.forEach(element => {
        if (['fxFlex', 'fxFlexHeader', 'fxFlexContent', 'fxFlexAction', 'fxFlexFooter', 'fxFlexGroup'].includes(element.changeableKey)) {
          element.value = "100";
          cardObj[element.changeableKey] = "100";
        }
        if (element.changeableKey === 'headerDirectiveCardImage') {
          cardObj[element.changeableKey] = element.value;
        }
        if (element.changeableKey === 'groupDirectiveGroupImage') {
          cardObj[element.changeableKey] = element.value;
        }
        if (element.changeableKey === 'templateRef') {
          element.propType = 'cardProps';
        }
        if (element.changeableKey === 'formControl') {
          element.propType = 'cardProps';
          element.value = 'matCard' + objId;
        }
        element.variable = { ...defaultVariableData };
      });
    });
    return cardObj;
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "credit_card",
        label: "Card",
      },
      formField: true,
      type: "card",
      id: objId,
    };
  }
  getCode(field: any, type: any, formGroup: any) {
    return `<mat-card
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
    ${this.formCodeGenerator.generateFormControlStr(field, type)}
    ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "")}
    ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "")}
    ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
    >
    ${this.addCard(field)}
    ${this.addCardGroup(field)}
    ${this.addCardHeader(field)}
    ${this.addCardImg(field)}
    ${this.addCardContent(field)}
    ${this.addCardActions(field)}
    ${this.addCardFooter(field)}
    </mat-card>`;
  }
  getCardObj(objId) {
    return {
      id: objId,
      name: "card",
      type: "card",
      from: "",
      formField: true,
      css:{
        card:{
          1440:{
            height: "300px",
            width: "300px"
          }
        }
      },
      customId: objId,
      sideBarToolData: {
        image: "credit_card",
        label: "Card",
      },
      tagStyle: "Card",
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Card",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Card", tagName: "Mat-card" }, { tagLabel: "Header", tagName: "Mat-card-header" }, { tagLabel: "Title", tagName: "Mat-card-title" }
            , { tagLabel: "SubTitle", tagName: "Mat-card-subTitle" }, { tagLabel: "Avatar", tagName: "Mat-card-avatar" }, { tagLabel: "CardImage", tagName: "Image" },
          { tagLabel: "Group", tagName: "Mat-card-group" }, { tagLabel: "GroupImage", tagName: "Mat-card-groupImage" }, { tagLabel: "Content", tagName: "Mat-card-content" }
            , { tagLabel: "Action", tagName: "Mat-card-action" }, { tagLabel: "Footer", tagName: "Mat-card-footer" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Card",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Card", tagName: "Mat-card" },
            { tagLabel: "Header", tagName: "Mat-card-header" },
            { tagLabel: "Title", tagName: "Mat-card-title" },
            { tagLabel: "SubTitle", tagName: "Mat-card-subtitle" },
            { tagLabel: "Avatar", tagName: "Mat-card-avatar" },
            { tagLabel: "CardImage", tagName: "Mat-card-image" },
            { tagLabel: "Group", tagName: "Mat-card-title-group" },
            { tagLabel: "GroupImage", tagName: "Mat-card-group-image" },
            { tagLabel: "Content", tagName: "Mat-card-content" },
            { tagLabel: "Action", tagName: "Mat-card-actions" },
            { tagLabel: "Footer", tagName: "Mat-card-footer" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "Card",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Card", tagName: "Mat-card" },
            { tagLabel: "Header", tagName: "Mat-card-header" },
            { tagLabel: "Title", tagName: "Mat-card-title" },
            { tagLabel: "SubTitle", tagName: "Mat-card-subtitle" },
            { tagLabel: "Group", tagName: "Mat-card-title-group" },
            { tagLabel: "Content", tagName: "Mat-card-content" },
            { tagLabel: "Action", tagName: "Mat-card-actions" },
            { tagLabel: "Footer", tagName: "Mat-card-footer" },
          ],
        },
      ],
      value: [
        {
          type: "cardContent",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Content",
          },
          subTag: true,
        },
        {
          type: "cardAction",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Action",
          },
          subTag: true,
        },
        {
          type: "cardFooter",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Footer",
          },
          subTag: true,
        },
        {
          type: "cardHeader",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Header",
          },
          subTag: true,
        },
        {
          type: "cardGroup",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Group",
          },
          subTag: true,
        },
      ],
      accessibility: [],
    };
  }
  getTags() {
    return {
      card: {
        cssClassName: '.card-',
        type: 'container',
        tagName: ''
      },
      header: {
        cssClassName: '.card-header-',
        type: 'container',
        tagName: 'Header'
      },
      content: {
        cssClassName: '.card-content-',
        type: 'container',
        tagName: 'Content'
      },
      action: {
        cssClassName: '.card-action-',
        type: 'container',
        tagName: 'Action'
      },
      footer: {
        cssClassName: '.card-footer-',
        type: 'container',
        tagName: 'Footer'
      },
      group: {
        cssClassName: '.card-group-',
        type: 'container',
        tagName: 'Group'
      },
      avatar: {
        cssClassName: '.card-avatar-',
        type: 'simple',
        tagName: 'Avatar'
      },
      headerSubTitle: {
        cssClassName: '.card-subTitle-',
        type: 'simple',
        tagName: 'SubTitle'
      },
      groupSubTitle: {
        cssClassName: '.card-title-',
        type: 'simple',
        tagName: 'Title'
      },
      cardImage: {
        cssClassName: '.card-cardImage-',
        type: 'simple',
        tagName: 'CardImage'
      },
      groupImage: {
        cssClassName: '.card-groupImage-',
        type: 'simple',
        tagName: 'GroupImage'
      },

    }
  }
  public getRenderingProps() {
    return [
      "id",
      "type",
      "name",
      "formField",
      "customId",
      "inputType",
      "value",
      "parentId",
      "columnIndex",
      "btnDirective",
      "disableripple",
      "style",
      "class",
      "ngIF",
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
      "customName",
      "fxLayout",
      "fxLayoutAlign",
      "formGroup",
      "formControlName",
      "classHeader",
      "addHeader",
      "styleHeader",
      "cardAvatar",
      "classAvatar",
      "styleAvatar",
      "styleTitle",
      "cardTitle",
      "classTitle",
      "classSubTitle",
      "styleSubTitle",
      "cardSubtitle",
      "addTitleGroup",
      "classGroup",
      "styleGroup",
      "cardGroupTitle",
      "cardGroupSubTitle",
      "groupDirective",
      "srcGroup",
      "classGroupImage",
      "styleGroupImage",
      "directiveImg",
      "headerDirective",
      "src",
      "alt",
      "classCardImage",
      "styleCardImage",
      "addContent",
      "classContent",
      "styleContent",
      "addActions",
      "alignbutton",
      "classAction",
      "styleAction",
      "addFooter",
      "classFooter",
      "styleFooter"
    ]
      .concat(widgetBaseClass.getWidgetProps('img', 'CardImage'))
      .concat(widgetBaseClass.getWidgetProps('img', 'GroupImage'))
      .concat(widgetBaseClass.getWidgetProps('img', 'Avatar'))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }

  getPanels() {
    return [
      {
        name: 'Mat Card',
        propType: 'cardProps',
        value: [],
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]

  }
  addCard(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addContent === false) {
      str += `${childCodeService.markupGenerator(field.value[0])}`
    }
    return str.trim();
  }
  addCardGroup(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addTitleGroup && field.headerOrGroup === 'group') {
      str += `<mat-card-title-group
            class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Group')}${field.id} ${field.classGroup ? field.classGroup : ''}" 
            ${this.codeGeneratorUtilsService.addStyle(field, 'Group')}
            ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Group")}
            ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Group')}
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Group')}
            ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Group')}
            ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Group")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexGroup", 'fxFlex')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOrderGroup", 'fxFlexOrder')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxLayoutGapGroup", 'fxLayoutGap')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOffsetGroup", "fxFlexOffset")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFillGroup", "fxFlexFill")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAlignGroup", "fxFlexAlign")}>
            ${this.getTitleAndSubTitle(field)}
            ${this.addGroupImg(field)}
            ${childCodeService.markupGenerator(field.value[5])}
          </mat-card-title-group>`
    }
    // console.log('field value add cardGroup', field.value)
    return str.trim();
  }
  addGroupImg(field) {
    let str = '';
    if (field.groupDirectiveGroupImage && field.srcGroup) {
      if (field.groupDirectiveGroupImage === 'sm') {
        str += this.getAdvImgCode(field, '', '', 'GroupImage', ['mat-card-sm-image'], 'GroupImage', 'card');
      }
      if (field.groupDirectiveGroupImage === 'md') {
        str += this.getAdvImgCode(field, '', '', 'GroupImage', ['mat-card-md-image'], 'GroupImage', 'card');
      }
      if (field.groupDirectiveGroupImage === 'lg') {
        str += this.getAdvImgCode(field, '', '', 'GroupImage', ['mat-card-lg-image'], 'GroupImage', 'card');
      }
      if (field.groupDirectiveGroupImage === 'xl') {
        str += this.getAdvImgCode(field, '', '', 'GroupImage', ['mat-card-xl-image'], 'GroupImage', 'card');
      }
      if (field.groupDirectiveGroupImage === ' ') {
        str += this.getAdvImgCode(field, '', '', 'GroupImage', ['mat-card-image'], 'GroupImage', 'card');
      }
    }
    return str.trim();
  }
  getAdvImgCode(field, type, formGroup, tag, extraDirectives, otherTag, widget): string {
    return `
   <img
   id="${field.id}"
   class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
   ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
   ${this.codeGeneratorUtilsService.addNgIfTags(field, tag)}
   ${this.codeGeneratorUtilsService.addIdAttr(field)}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'title' + tag, 'properties', 'title')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'spellcheck' + tag, 'properties', 'spellcheck')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tabindex' + tag, 'properties', 'tabindex')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dir' + tag, 'properties', 'dir')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dirname' + tag, 'properties', 'dirname')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'form' + tag, 'properties', 'form')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'lang' + tag, 'properties', 'lang')}
   ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'accessKey' + tag, 'properties', 'accessKey')}
   ${this.codeGeneratorUtilsService.addAdvDataAttr(field, tag)}
   ${this.codeGeneratorUtilsService.addStyle(field, '' + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag)}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap" + tag)}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role' + tag, 'properties', 'role')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabel' + tag, 'properties', 'ariaLabel')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledby' + tag, 'properties', 'ariaLabelledby')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaDescribedby' + tag, 'properties', 'ariaDescribedby')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable' + tag, 'properties', 'draggable')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden' + tag, 'properties', 'hidden')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus' + tag, 'properties', 'autofocus')}
    ${this.addExtraDirectives(field, extraDirectives)}
    ${this.codeGeneratorUtilsService.addImageSource(field, 'src', tag)}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'alt' + tag, 'properties', 'alt')}
    >

    `;
  }
  addExtraDirectives(field: any, extraDirectives: any) {
    let str = '';
    if (extraDirectives.length > 0) {
      extraDirectives.forEach(dir => {
        str = str + ' ' + dir;
      })
    }
    return str;
  }
  addCardHeader(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addHeader && field.withHeader && field.headerOrGroup == 'header') {
      str += `<mat-card-header
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Header')}${field.id} ${field.classHeader ? field.classHeader : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'Header')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Header')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Header')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Header')}
          ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Header")}
          ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Header")}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexHeader", 'fxFlex')}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOrderHeader", 'fxFlexOrder')}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxLayoutGapHeader", 'fxLayoutGap')}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOffsetHeader", "fxFlexOffset")}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFillHeader", "fxFlexFill")}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAlignHeader", "fxFlexAlign")}>
          ${this.addHeaderAvatar(field)}
          ${this.getTitleAndSubTitle(field)}
          ${childCodeService.markupGenerator(field.value[3])}
    </mat-card-header>`
    }
    else if (field.addHeader && !field.withHeader && field.headerOrGroup == 'header') {
      str += `
          ${this.addHeaderAvatar(field)}
          ${this.getTitleAndSubTitle(field)}
          ${childCodeService.markupGenerator(field.value[3])}`
    }
    return str.trim();
  }
  getTitleAndSubTitle(field): string {
    let str = '';
    if (field.titlePosition == 'before') {
      str += `${this.addHeaderTitle(field)}
          ${this.addHeaderSubTitle(field)}`

    } else if (field.titlePosition == 'after') {
      str += `${this.addHeaderSubTitle(field)}
          ${this.addHeaderTitle(field)}`

    }
    return str.trim();
  }
  addHeaderAvatar(field) {
    let str = '';
    if (field.srcAvatar) {
      str += this.getAdvImgCode(field, '', '', 'Avatar', ['mat-card-avatar'], 'Avatar', 'card');
    }
    return str.trim();
  }
  addHeaderTitle(field) {
    let str = '';
    if (field.cardTitle) {
      str += `<mat-card-title
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Title')}${field.id} ${field.classTitle ? field.classTitle : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'Title')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Title')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Title')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Title')}
      >${field.cardTitle}</mat-card-title>`
    }
    return str.trim();
  }
  addHeaderSubTitle(field) {
    let str = '';
    if (field.cardSubtitle) {
      str += `<mat-card-subtitle
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'SubTitle')}${field.id} ${field.classSubTitle ? field.classSubTitle : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'SubTitle')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SubTitle')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SubTitle')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SubTitle')}
      >${field.cardSubtitle}</mat-card-subtitle>`
    }
    return str.trim();
  }
  addCardImg(field) {
    let str = '';
    if (field.headerDirectiveCardImage && field.srcCardImage) {
      if (field.headerDirectiveCardImage === 'sm') {
        str += this.getAdvImgCode(field, '', '', 'CardImage', ['mat-card-sm-image'], 'CardImage', 'card');
      }
      if (field.headerDirectiveCardImage === 'md') {
        str += this.getAdvImgCode(field, '', '', 'CardImage', ['mat-card-md-image'], 'CardImage', 'card');
      }
      if (field.headerDirectiveCardImage === 'lg') {
        str += this.getAdvImgCode(field, '', '', 'CardImage', ['mat-card-lg-image'], 'CardImage', 'card');
      }
      if (field.headerDirectiveCardImage === 'xl') {
        str += this.getAdvImgCode(field, '', '', 'CardImage', ['mat-card-xl-image'], 'CardImage', 'card');
      }
      if (field.headerDirectiveCardImage === ' ') {
        str += this.getAdvImgCode(field, '', '', 'CardImage', ['mat-card-image'], 'CardImage', 'card');
      }
    }
    return str.trim();
  }
  addCardContent(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addContent) {
      str += `<mat-card-content
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Content')}${field.id} ${field.classContent ? field.classContent : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'Content')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Content')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Content')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Content')}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Content")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Content")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexContent", 'fxFlex')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOrderContent", 'fxFlexOrder')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxLayoutGapContent", 'fxLayoutGap')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOffsetContent", "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFillContent", "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAlignContent", "fxFlexAlign")}
                >
                ${childCodeService.markupGenerator(field.value[0])}
              </mat-card-content>`
    }
    return str.trim();
  }
  addCardActions(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addActions) {
      str += `<mat-card-actions
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Action')}${field.id} ${field.classAction ? field.classAction : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'Action')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Action')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Action')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Action')}
            ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Action")}
            ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Action")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAction", 'fxFlex')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOrderAction", 'fxFlexOrder')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxLayoutGapAction", 'fxLayoutGap')}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOffsetAction", "fxFlexOffset")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFillAction", "fxFlexFill")}
            ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAlignAction", "fxFlexAlign")}
            ${this.addAlignStr(field)}
              >
              ${childCodeService.markupGenerator(field.value[1])}
              </mat-card-actions>`
    }
    return str.trim();
  }
  addAlignStr(field: any) {
    let str = "";
    if (field.alignbutton) {
      str += 'align="' + field.alignbutton + '"';
    }
    return str.trim();
  }
  addCardFooter(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addFooter) {
      str += `<mat-card-footer
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Footer')}${field.id} ${field.classFooter ? field.classFooter : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'Footer')}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Footer")}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Footer')}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Footer")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Footer')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Footer')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFooter", 'fxFlex')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOrderFooter", 'fxFlexOrder')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxLayoutGapFooter", 'fxLayoutFooter')}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexOffsetFooter", "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexFillFooter", "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexAlignFooter", "fxFlexAlign")}
      >
          ${childCodeService.markupGenerator(field.value[2])}
        </mat-card-footer>`
    }
    return str.trim();
  }
  getClasses(id: string): string[] {
    let classes: string[] = [
      "card-",
      "card-header-",
      "card-content-",
      "card-action-",
      "card-footer-",
      "card-group-",
      "card-avatar-",
      "card-subTitle-",
      "card-title-",
      "card-cardImage-",
      "card-groupImage-"
    ]
    return classes.map(cls => { return cls + id });
  }
}