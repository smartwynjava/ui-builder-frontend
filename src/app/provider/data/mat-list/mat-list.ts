import { Injectable } from '@angular/core';
import { AttributeService, defaultVariableData, GlobalAttributeName } from '../attributes.service';
import { PropertiesService } from '../properties.service';
import { StyleService } from '../styles.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { WidgetUtilsService } from "../../widget-utils.service";
import { IWidget } from 'projects/ngx-field-renderer/src/lib/provider/data/IWidget';
import { WidgetTag } from "../tag";
import { MatIconsWidget } from '../mat-icon';

@Injectable({ providedIn: 'root' })
export class MatListWidget implements IWidget {
  responiveSuffixesLabels = ['', 'xs', 'sm', 'md', 'lg', 'xl', 'lt-sm', 'lt-md', 'lt-lg', 'lt-xl', 'gt-xs', 'gt-sm', 'gt-md', 'gt-lg'];
  responiveSuffixesName = ['', 'Xs', 'Sm', 'Md', 'Lg', 'Xl', 'LtSm', 'LtMd', 'LtLg', 'LtXl', 'GtXs', 'GtSm', 'GtMd', 'GtLg'];

  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private widgetUtilsService: WidgetUtilsService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private iconWidget: MatIconsWidget
  ) {
  }

  public getTags(): WidgetTag {
    return {
      matList: {
        cssClassName: ".matList-",
        type: "container",
        tagName: "",
      },
      matListItem: {
        cssClassName: ".matList-item-",
        type: "container",
        tagName: "MatListItem",
        isChild: true
      },

      matSelectionList: {
        cssClassName: ".matSelectionList-",
        type: "container",
        tagName: "MatSelectionList",
      },
      matListOption: {
        cssClassName: ".matSelectionList-option",
        type: "container",
        tagName: "MatSelectionListOption",
        isChild: true
      },
      matNavList: {
        cssClassName: ".matNavList-",
        type: "container",
        tagName: "MatNavList",
      },
      matNavListItem: {
        cssClassName: ".matNavList-item",
        type: "container",
        tagName: "MatNavListItem",
        isChild: true
      },
      matActionList: {
        cssClassName: ".matActionList-",
        type: "container",
        tagName: "MatActionList",
      },
      matActionListItems: {
        cssClassName: ".matActionList-item",
        type: "container",
        tagName: "MatActionListItem",
        isChild: true
      },
      ListItemIcon: {
        cssClassName: ".list-item-icon",
        type: "simple",
        tagName: "ListItemIcon",
      },
      divider: {
        cssClassName: ".list-divider-",
        type: "simple",
        tagName: "Divider",
      }

    }
  }

  getPanels(type) {
    let commonPanels = [
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Flex Child',
        propType: 'flexChildProps',
        value: {
          'flexChangerProp': [],
          'containerfxFlexFillStyle': [],
          'containerfxFlexStyle': [],
          'containerfxFlexOrderStyle': [],
          'containerfxFlexOffsetStyle': [],
          'containerfxFlexAlignStyle': []
        },
        flexPanel: true,
        propTypes: ['flexChangerProp', 'containerfxFlexFillStyle', 'containerfxFlexStyle',
          'containerfxFlexOrderStyle', 'containerfxFlexOffsetStyle',
          'containerfxFlexAlignStyle'],
        hidden: false,
      },
      {
        name: 'Flex Container',
        propType: 'fxContainerProps',
        value: {
          'fxContainerChangerProp': [],
          'fxLayoutGapStyle': [],
          'fxLayoutDirStyle': [],
          'fxLayoutWrapStyle': [],
          'fxLayoutAlignHStyle': [],
          'fxLayoutAlignVStyle': []
        },
        flexPanel: true,
        propTypes: [
          'fxContainerChangerProp',
          'fxLayoutGapStyle',
          'fxLayoutDirStyle',
          'fxLayoutWrapStyle',
          'fxLayoutAlignHStyle',
          'fxLayoutAlignVStyle'
        ],
        hidden: false,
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
      }]
    let panels = {
      simple: [
        {
          name: 'Mat List',
          propType: 'simpleListProp',
          value: [],
        },
        {
          name: 'Mat List Item',
          propType: 'matListItem',
          value: [],
        },
      ],
      navigation: [
        {
          name: 'Mat Navigation List',
          propType: 'navigationListProp',
          value: [],
        },
        {
          name: 'Mat Nav List Item',
          propType: 'matNavListItemProp',
          value: [],
        },

      ],
      selection: [
        {
          name: 'Mat Selection List',
          propType: 'selectionListProp',
          value: [],
        },
        {
          name: 'Mat List Option',
          propType: 'matSelectionListOptionProp',
          value: [],
        }
      ],
      action: [
        {
          name: 'Mat Action List',
          propType: 'actionListProp',
          value: [],
        },
        {
          name: 'Mat List Item',
          propType: 'matListItem',
          value: [],
        },
      ],

    }
    let allPanels = panels[type].concat(commonPanels);
    return allPanels;
  }

  getWidgetObj = (objId, type?) => {
    let id = objId;
    let matListObj = { ...this.getObj(objId, type) };
    let tags = this.getTags();

    let nTags = { ...tags };
    let globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    let globalAttributesObjectArray =
      this.attributeService.getGlobalAttributes(globalAttributes, objId);

    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      let element = globalAttributesObjectArray[index];
      if (element.name === "formControl") {
        element.value = "matList" + objId;
      }
    }
    delete nTags['ListItemIcon'];
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps2 = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
    let avatarObj = JSON.parse(JSON.stringify({ ...this.widgetUtilsService.getImageObj(objId) }));
    let avatarProps2 = JSON.parse(JSON.stringify(avatarObj.properties));
    let avatarAccess2 = JSON.parse(JSON.stringify(avatarObj.accessibility));
    let avatarBehavior2 = JSON.parse(JSON.stringify(avatarObj.behavior));
    matListObj['properties'] = [
      ...matListObj['properties'],
      ...this.propService.getNestedWidgetProps(iconProps2, objId, 'ListItemIcon'),
      ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'ListItemIcon'),
      ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'ListItemIcon'),
      ...this.propService.getNestedWidgetProps(avatarProps2, objId, 'ListAvatar'),
      ...this.propService.getNestedWidgetProps(avatarBehavior2, objId, 'ListAvatar'),
      ...this.propService.getNestedWidgetProps(avatarAccess2, objId, 'ListAvatar'),
      ...this.getContainerProps(objId),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      ...(this.styleService.getTagFlexChild(objId, ".matList-", "", tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...globalAttributesObjectArray,

    ];
    matListObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconPrefix" || prop.changeableKey === "iconTypelistItemIcon") {
        matListObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey === "iconTypeIconSuffix") {
        matListObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconPrefix" || prop.changeableKey === "iconlistItemIcon") {
        prop.value = ''
      }
      if (prop.changeableKey == "iconIconSuffix") {
        prop.value = ''
      }
      if (prop.changeableKey === "listAvatar") {
        matListObj[prop.changeableKey] = prop.value;
      }



    });
    
    return matListObj;
  }

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "format_list_numbered",
        label: "List",
      },
      formField: true,
      type: "matList",
      id: objId
    }
  }

  getObj(objId, type?) {
    let tagNameForSelector = 'matList';
    if (!type || type == undefined) {
      type = "simple";
      tagNameForSelector = 'matList';
    }
    else if (type == "mat-list") {
      type = "simple"
      tagNameForSelector = 'matList';
    }
    else if (type == "mat-nav-list") {
      type = "navigation"
      tagNameForSelector = 'matNavList';
    }
    else if (type == "mat-selection-list") {
      type = "selection"
      tagNameForSelector = 'matSelectionList';
    }
    else if (type == "mat-action-list") {
      type = "action"
      tagNameForSelector = 'matActionList';
    }

    let listObj = {
      type: "matList",
      name: "matList",
      id: objId,
      customId: objId,
      color: null,
      listItemKey: 'item',
      fontColor: null,
      fontSize: null,
      iconPosition: 'after',
      tagGlobal: tagNameForSelector,
      tagAccess: tagNameForSelector,
      tagStyle: tagNameForSelector,
      height: null,
      objectType: type,
      sideBarToolData: {
        image: "format_list_numbered",
        label: "List"
      },
      properties: [
        this.getTagSelectionProp('tagStyle', 'Styles', objId, 'styleChangerProp'),
        this.getTagSelectionProp('tagGlobal', 'Global', objId, 'globalChangerProp'),
        this.getTagSelectionProp('tagEvent', 'Events', objId, 'eventChangerProp'),
        this.getTagSelectionProp('tagFlex', 'Flex Child', objId, 'flexChangerProp'),
        this.getTagSelectionProp('tagAccess', 'Accessibility', objId, 'accessChangerProp'),
        this.getTagSelectionProp('tagBehavior', 'Behavior', objId, 'behaviorChangerProp'),
        this.getTagSelectionProp('tagFxContainer', 'Flex Container', objId, 'fxContainerChangerProp'),
        {
          name: "background-color",
          value: null,
          label: "Background color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "color",
          id: objId,
          from: "rightSideBar",
          options: ["#cecece", "#000", "#fff", "#454545"],
          propType: "style",
          cssClass: ".list-" + objId + ".mat-list"
        },
        {
          name: "font-color",
          value: null,
          label: "Font color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "fontColor",
          id: objId,
          from: "rightSideBar",
          options: ["#cecece", "#000", "#fff", "#454545"],
          propType: "style",
          cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
        },

        {
          name: "font-size",
          value: null,
          label: "Font size",
          type: "input",
          inputType: "number",
          linkVariable: false,
          changeableKey: "fontSize",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "style",
          cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
        },
        {
          name: "selectionChange",
          value: {
            name: null,
            arguments: {},
          },
          label: "selectionChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "selectionChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "selectionListEvent",
        },

        {
          name: "height",
          value: null,
          label: "Row height",
          type: "input",
          inputType: "number",
          linkVariable: false,
          changeableKey: "height",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "style",
          cssClass: ".list-" + objId + ".mat-list-base .mat-list-item"
        },
        {
          name: "objectType",
          type: "select",
          label: "List Type",
          value: type,
          changeableKey: "objectType",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          options: ['simple', 'action', 'navigation', 'selection'],
          propType: "selectiveProperty",
        },
        {
          name: "colorMatSelectionList",
          value: null,
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "color",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "selectionListProp",
          cssClass: ".matSelectionList-" + objId,
        },
        {
          name: "colorMatSelectionListOption",
          value: null,
          label: "Color",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "colorMatSelectionListOption",
          id: objId,
          from: "rightSideBar",
          options: [null, "primary", "accent", "warn"],
          propType: "matListOptionProp",
          cssClass: ".matSelectionListOption-" + objId,
        },
        {
          name: "compareWith",
          value: [],
          label: "compareWith",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "compareWith",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          options: [],
          optionDisplayKey: 'item.name',
          selectedValueKey: 'item.name',
          propType: "selectionListProp",
        },
        {
          name: "options",
          value: "",
          label: "Options",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "options",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          list: 'list',
          formArray: false,
          propType: 'commonListProp',
          variable: { ...defaultVariableData },
        },
        {
          name: "optionsDisplayKey",
          value: "",
          label: "Options Display Key",
          linkVariable: true,
          type: "input",
          readonly: true,
          inputType: "text",
          changeableKey: "optionsDisplayKey",
          id: objId,
          from: "rightSideBar",
          propType: 'commonListProp',
          variable: { ...defaultVariableData },
        },
        {
          name: "iconPosition",
          value: "after",
          label: "Icon Position",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "iconPosition",
          id: objId,
          readonly: false,
          options: ["before", "after"],
          from: "rightSideBar",
          propType: "matListItem",
        },
        {
          name: "icon",
          value: "",
          label: "Icon",
          linkVariable: true,
          type: "input",
          readonly: false,
          inputType: "text",
          changeableKey: "iconListItemIcon",
          id: objId,
          tag: "ListItemIcon",
          list: 'simple',
          from: "rightSideBar",
          propType: 'matListItem',
          variable: { ...defaultVariableData },
        },
        {
          name: "listItemImage",
          value: "",
          label: "Avatar",
          linkVariable: true,
          type: "imgSource",
          tag: "ListAvatar",
          readonly: false,
          inputType: "text",
          changeableKey: "listItemImage",
          id: objId,
          list: 'simple',
          from: "rightSideBar",
          propType: 'matListItem',
          variable: { ...defaultVariableData },
        },
        {
          name: "addDivider",
          value: false,
          label: "Add Divider",
          type: "checkbox",
          linkVariable: false,
          changeableKey: "addDivider",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          propType: 'matListItem',
        },
        {
          name: "disabled",
          value: "",
          label: "Disabled",
          linkVariable: true,
          type: "input",
          readonly: true,
          inputType: "text",
          changeableKey: "disabled",
          id: objId,
          from: "rightSideBar",
          propType: 'commonListItemProp',
          variable: { ...defaultVariableData },
        },

      ],
      accessibility: [],
      behavior: [
        {
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "readonly",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          addToValidators: false,
          variable: {
            variableType: "",
            variableData: "",
            apiUrl: "",
            requestType: "",
            variableName: "",
            serviceName: "",
            methodName: "",
            parameter: "",
          },
        },
      ],
      value: []
    }
    let listProp = this.propService.getMatListProperties(listObj, this.getTags());
    Object.keys(listProp).forEach(key => {
      listObj[key] = listObj[key].concat(listProp[key])
    });
    return listObj
  }

  getRenderingProps = () => {
    return [
      //matformFieldAttributes
      "color",
      "formField",
      "hintLabel",
      "options",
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
      "ListItemIcon",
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
      .concat(widgetBaseClass.getWidgetProps('icon', 'ListItemIcon'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
      .concat(widgetBaseClass.getWidgetProps('img', 'Avatar'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }

  getObjTypeFromNode(type) {
    switch (type) {
      case "mat-list":
        return {
          objType: 'simple',
          parent: '',
          child: 'MatListItem',
          index: 0
        };

      case "mat-nav-list":
        return {
          objType: 'navigation',
          parent: 'MatNavList',
          child: 'MatNavListItem',
          index: 2,
        };

      case "mat-action-list":
        return {
          objType: 'action',
          parent: 'MatActionList',
          child: 'MatActionListItem',
          index: 3,
        };

      case "mat-selection-list":
        return {
          objType: 'selection',
          parent: 'MatSelectionList',
          child: 'MatSelectionListOption',
          index: 1,
        };


    }

  }

  getTagSelectionProp(name, label, id, propType) {
    let prop = {
      name: name,
      type: "select",
      label: label + " props for tag",
      value: "MatList",
      changeableKey: name,
      linkVariable: false,
      from: "rightSideBar",
      id: id,
      selectedValueKey: 'item.tagLabel',
      optionDisplayKey: 'item.tagName',
      propType: propType,
      options: [
        { tagLabel: "MatList", tagName: "mat-list" },
        { tagLabel: "MatListItem", tagName: "mat-list-item" },
        { tagLabel: "MatSelectionList", tagName: "mat-selection-list" },
        { tagLabel: "MatSelectionListOption", tagName: "Mat-list-option" },
        { tagLabel: "MatNavList", tagName: "mat-nav-list" },
        { tagLabel: "MatNavListItem", tagName: "mat-navList-item" },
        { tagLabel: "MatActionList", tagName: "mat-action-list" },
        { tagLabel: "MatActionListItem", tagName: "mat-actionList-item" },
      ],
    }
    if (propType == 'styleChangerProp') {
      prop.options.push({ tagLabel: "Divider", tagName: "mat-divider" })
    }
    return prop;
  }

  getContainerProps(objId) {
    const data = [];
    return data.concat(this.styleService.getListContainerProps(objId, '', '', '', 'matList'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatListItem', 'matListItem'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatSelectionList', 'matSelectionList'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatSelectionListOption', 'matSelectionListOption'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatActionList', 'matActionList'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatActionListItem', 'matActionList'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatNavList', 'matNavList'))
      .concat(this.styleService.getListContainerProps(objId, '', '', 'MatNavListItem', 'matNavListItem'))
  }

  addfxLayoutCardRes(field, type) {
    let str = '';
    for (let i = 0; i < this.responiveSuffixesName.length; i++) {
      if (this.responiveSuffixesName[i] === "") {
        if (field['fxLayoutDir' + type] || field['fxLayoutDir' + type] === '') {
          str += `fxLayout="${field['fxLayoutDir' + type]} ${field['wrapping' + type] ? field['wrapping' + type] : ''}"`;
        }
      }
      else {
        if (field['fxLayoutDir' + type + this.responiveSuffixesName[i]] || field['fxLayoutDir' + type + this.responiveSuffixesName[i]] === '') {
          str += `fxLayout.${this.responiveSuffixesLabels[i]}="${field['fxLayoutDir' + type + this.responiveSuffixesName[i]]} ${field['wrapping' + type + this.responiveSuffixesName[i]] ? field['wrapping' + type + this.responiveSuffixesName[i]] : ''}"`;
        }
      }
    }

    return str.trim();
  }

  addfxLayoutAlignCardRes(field: any, type: string) {
    let str = '';
    for (let i = 0; i < this.responiveSuffixesName.length; i++) {
      if (this.responiveSuffixesName[i] === "") {
        if (field['fxLayoutAlignh' + type] || field['fxLayoutAlignh' + type] === '') {
          str += `fxLayoutAlign="${field['fxLayoutAlignh' + type]} ${field['fxLayoutAlignv' + type] ? field['fxLayoutAlignv' + type] : ''}"`;
        }
      }
      else {
        if (field['fxLayoutAlignh' + type + this.responiveSuffixesName[i]] || field['fxLayoutAlignh' + type + this.responiveSuffixesName[i]] === '') {
          str += `fxLayoutAlign.${this.responiveSuffixesLabels[i]}="${field['fxLayoutAlignh' + type + this.responiveSuffixesName[i]]} ${field['fxLayoutAlignv' + type + this.responiveSuffixesName[i]] ? field['fxLayoutAlignv' + type + this.responiveSuffixesName[i]] : ''}"`;
        }
      }
    }
    return str.trim();
  }

  getCode(field, type, formGroup, childrenCode: string): string {
    let ObjType = field.objectType;
    if (ObjType == 'simple') {
      return this.getSimepleListCode(field, '');
    }
    else if (ObjType == 'selection') {
      return this.getSelectionListCode(field, '');
    }
    else if (ObjType == 'action') {
      return this.getActionListCode(field, '');
    }
    else if (ObjType == 'navigation') {
      return this.getNavListCode(field, '');
    }
  }

  getSimepleListCode(field, child) {
    let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
    let html;
    let tag = {
      parent: '',
      child: 'MatListItem',
    }
    if (field.options && field.options.length > 0) {

      html = `
           <mat-list 
            class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), "")}${field.id} ${field.class ? field.class : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, "")}
            ${this.eventsCodeGeneratorService.generateEventString(field, "", "")}
            ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, "", "")}
            ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, "", "")}
            ${this.addfxLayoutCardRes(field, "")}
            ${this.addfxLayoutAlignCardRes(field, "")}
            ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', 'properties', 'disableRipple')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dense', 'properties', 'dense')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
            ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
           >
              <mat-list-item
              ${this.codeGeneratorUtilsService.addStyle(field, 'MatListItem')}
              
              *ngFor="let item of ${optionss}; let index = index"
              class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatListItem')}${field.id} ${this.getClass(field, "classMatListItem")}"
              ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
              ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
              >
              ${this.getListOption(field, tag)}
              ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
              
              </mat-list-item>
            </mat-list>
           `
    }
    else {
      html = `        
            <mat-list 
            class="${this.codeGeneratorUtilsService.getClassFromTag(
        this.getTags(),
        ""
      )}${field.id} ${field.class ? field.class : ""
        }"
        ${this.codeGeneratorUtilsService.addStyle(field, "")}
        ${this.eventsCodeGeneratorService.generateEventString(field, "", "")}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, "", "")}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, "", "")}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.addfxLayoutCardRes(field, "")}
        ${this.addfxLayoutAlignCardRes(field, "")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', 'properties', 'disableRipple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dense', 'properties', 'dense')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'behavior', 'disabled')}
        >
          <mat-list-item 
            class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, 'MatListItem')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
            >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
          
            Item 1
          </mat-list-item>
          <mat-list-item class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, 'MatListItem')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
            >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
            Item 2
            </mat-list-item>
          <mat-list-item 
            class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatListItem')}${field.id} ${field.classMatListItem ? field.classMatListItem : ''}"
            ${this.codeGeneratorUtilsService.addStyle(field, 'MatListItem')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableRippleMatListItem', 'properties', 'disableRipple')}
            ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
            >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
            Item 3
          </mat-list-item>
        </mat-list>`;
    }
    return html.trim();
  }

  getSelectionListCode(field, child) {
    let html = ''
    let tag = {
      parent: 'MatSelectionList',
      child: 'MatSelectionListOption',
    }
    //if (field.optionsMatSelectionList && field.optionsMatSelectionList) {
    if (field.options && field.options.length > 0) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      //let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatSelectionList').variable.variableData.variableName;
      html = `
          <mat-selection-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionList')}${field.id} ${field.classMatSelectionList ? field.classMatSelectionList : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatSelectionList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatSelectionList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatSelectionList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatSelectionList")}
          ${this.addfxLayoutAlignCardRes(field, "MatSelectionList")}
          
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'checkboxPosition', 'properties', 'checkboxPosition')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', 'properties', 'color')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatSelectionList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatSelectionList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'multiple', 'properties', 'multiple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelMatSelectionList', 'accessibility', 'aria-label')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledbyMatSelectionList', 'accessibility', 'aria-labelledby')}
          >
      <mat-list-option
      ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionListOption')}
      *ngFor="let item of ${optionss}; let index = index"
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionListOption')}${field.id} ${this.getClass(field, "classMatSelectionListOption")}"
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selected', 'properties', 'selected')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableRippleMatSelectionListOption', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'valueMatSelectionListOption', 'properties', 'value')}
      >
          ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
         ${this.getListOption(field, tag)}</mat-list-option>
      
      </mat-selection-list>
          `

    }
    else {
      html = `<mat-selection-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionList')}${field.id} ${field.classMatSelectionList ? field.classMatSelectionList : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatSelectionList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatSelectionList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatSelectionList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatSelectionList")}
          ${this.addfxLayoutAlignCardRes(field, "MatSelectionList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatSelectionList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatSelectionList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'multiple', 'properties', 'multiple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', 'properties', 'color')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelMatSelectionList', 'accessibility', 'aria-label')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledbyMatSelectionList', 'accessibility', 'aria-labelledby')}
          >
      <mat-list-option
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionListOption')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatSelectionListOption', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
        Item 1</mat-list-option>
      <mat-list-option
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionListOption')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatSelectionListOption', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
        Item 2</mat-list-option>
      <mat-list-option
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatSelectionListOption')}${field.id} ${field.classMatSelectionListOption ? field.classMatSelectionListOption : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatSelectionListOption')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatSelectionListOption', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
      Item 3</mat-list-option>
      
      </mat-selection-list>`
    }
    return html;
  }

  getActionListCode(field, child) {
    let tag = {
      parent: 'MatActionList',
      child: 'MatActionListItem',
    }
    let html = '';
    if (field.options && field.options.length > 0) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      //let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatActionList').variable.variableData.variableName;
      html = `
          <mat-action-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatActionList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatActionList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatActionList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatActionList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatActionList")}
          ${this.addfxLayoutAlignCardRes(field, "MatActionList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatActionList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          >
      <mat-list-item
      ${this.codeGeneratorUtilsService.addStyle(field, 'MatActionListItem')}
      *ngFor="let item of ${optionss}; let index = index"
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatActionListItem')}${field.id} ${this.getClass(field, "classMatActionListItem")}"
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatActionListItem', 'properties', 'disableRipple')}
          >
          ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
          
      
      ${this.getListOption(field, tag)}</mat-list-item>
      
      </mat-action-list>
          `;
    }
    else if (!field.advancedMatActionListItem && field.optionsMatActionList) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      //let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatActionList').variable.variableData.variableName;

      html = `      <mat-action-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatActionList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatActionList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatActionList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatActionList")}
          ${this.addfxLayoutAlignCardRes(field, "MatActionList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatActionList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          >
      <button
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatActionListItem')}${field.id} ${field.classMatActionListItem ? field.classMatActionListItem : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatActionListItem')}
          *ngFor="let item of ${optionss}; index = index""
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatActionListItem', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
      {{item}}</button>
      
      </mat-action-list>`
    }
    else {
      html = `<mat-action-list
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatActionList')}${field.id} ${field.classMatActionList ? field.classMatActionList : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatActionList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatActionList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatActionList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatActionList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatActionList")}
          ${this.addfxLayoutAlignCardRes(field, "MatActionList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatActionList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatActionList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          >
          <button mat-list-item > 
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
            Action 1 </button>
          <button mat-list-item > 
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
            Action 2 </button>
          <button mat-list-item > 
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
            Action 3 </button>
        </mat-action-list>`
    }
    return html;
  }

  getNavListCode(field, child) {
    let html = '';
    let tag = {
      parent: 'MatNavList',
      child: 'MatNavListItem',
    }
    if (field.options && field.options.length > 0) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      //let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatNavList').variable.variableData.variableName;
      html = `
          <mat-nav-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatNavList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatNavList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatNavList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatNavList")}
          ${this.addfxLayoutAlignCardRes(field, "MatNavList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
          >
      <a mat-list-item
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavListItem')}
          *ngFor="let item of ${optionss}; let index = index"
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavListItem')}${field.id} ${this.getClass(field, "classMatNavListItem")}"
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavListItem', 'properties', 'disableRipple')}
      >
      ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
      ${this.getListOption(field, tag)}</a>
      
      </mat-nav-list>
          `
    }
    else if (!field.advancedMatNavListItem && field.optionsMatNavList) {
      let optionss = field.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
      //let optionss = field.properties.find(prop => prop.changeableKey === 'optionsMatNavList').variable.variableData.variableName;
      html = `
          <mat-nav-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatNavList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatNavList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatNavList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatNavList")}
          ${this.addfxLayoutAlignCardRes(field, "MatNavList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
          >
      <a mat-list-item
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavListItem')}
          *ngFor="let item of ${optionss}; index = index""
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavListItem', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,optionss)}
        {{item}}</a>
      
      </mat-nav-list>`
    }
    else {
      html = `
          <mat-nav-list 
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavList')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavList')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatNavList')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatNavList')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatNavList')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
          ${this.addfxLayoutCardRes(field, "MatNavList")}
          ${this.addfxLayoutAlignCardRes(field, "MatNavList")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavList', 'properties', 'disableRipple')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'denseMatNavList', 'properties', 'dense')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', 'accessibility', 'role')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelMatNavList', 'accessibility', 'aria-label')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaLabelledbyMatNavList', 'accessibility', 'aria-labelledby')}
          >
      <a mat-list-item
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavListItem')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavListItem', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
        Link 1</a>
      <a mat-list-item
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavListItem')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavListItem', 'properties', 'disableRipple')}
      >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
        Link 2</a>
      <a mat-list-item
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatNavListItem')}${field.id} ${field.classMatNavListItem ? field.classMatNavListItem : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'MatNavListItem')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablerippleMatNavListItem', 'properties', 'disableRipple')}
        >
              ${this.getInnerPartCode(field, child, field.iconPosition,'')}
        Link 3</a>
      
      </mat-nav-list>`
    }
    return html;
  }

  getListOption(field, tag) {
    let html = '';
    let advName = 'advanced' + tag.child;
    if (field[advName]) {
      let cIndex = field.value.findIndex(el => el.type == field.objectType + 'List');
      let child = field.value[cIndex];
      let str = '';
      // str = str + `${this.markupGenerator(child)}`

      html = child
    }
    else {
      if (field['optionsDisplayKey']) {
        html = `{{${field['optionsDisplayKey']}}}`
      }
      else {
        html = `{{${field['listItemKey']}}}`
      }
    }
    return html;
  }

  getClass(field, name) {
    let html = '';
      if (field[name]) {
        html = `{{${field[name]}}}`
      }
      return html;
  }

  getInnerPartCode(field, child, position: string, optionName): string {
    let str = '';
    if (position == 'before') {
      str = `
          ${this.codeGeneratorUtilsService.addIcon(field)}
          ${this.codeGeneratorUtilsService.addImage(field, '')}
          ${this.codeGeneratorUtilsService.addChild(child)}
          ${this.getDividerCode(field,optionName)}
      `
    } else if (position == 'after') {
      str = `
          ${this.codeGeneratorUtilsService.addImage(field, '')}
          ${this.codeGeneratorUtilsService.addIcon(field)}
          ${this.codeGeneratorUtilsService.addChild(child)}
          ${this.getDividerCode(field, optionName)}
      `
    }
    return str;

  }
  getDividerCode(field,option){
    let str='';
    if(field.addDivider){
      str=`
      <mat-divider class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Divider')}${field.id} ${field.classMatNavList ? field.classMatNA : ''}"
       *ngIf="(index+1) < ${option}.length"></mat-divider>
      `
    }
    return str;
  }




  getClasses(id: string): string[] {
    let classes: string[] = [
      "matList-",
      "matList-item-",
      "matSelectionList-",
      "matSelectionList-option",
      "matNavList-",
      "matNavList-item",
      "matActionList-",
      "matActionList-item",
      "list-item-icon",
      "list-divider-"
    ]
    return classes.map(cls => { return cls + id });
  }
}



