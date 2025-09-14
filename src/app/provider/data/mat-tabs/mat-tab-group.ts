import { Injectable, Injector } from "@angular/core";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { IWidget } from "../IWidget";
import { AttributeService, CommonAttributeName, GlobalAttributeName, PropertiesSubType, defaultVariableData, navGroupAttributeName, tabGroupAttributeName } from "../attributes.service";
import { StyleService } from "../styles.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { TabWidget } from "./tab";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";

@Injectable({ providedIn: "root" })
export class TabGroupWidget implements IWidget {
  constructor(
    private attributeService: AttributeService,
    private styleService: StyleService,
    private tabWidget: TabWidget,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {

    const tabGroupAttributes = [
      tabGroupAttributeName.ANIMATION_DURATION, tabGroupAttributeName.BACKGROUND_COLOR, tabGroupAttributeName.COLOR, tabGroupAttributeName.CONTENT_TAB_INDEX, tabGroupAttributeName.PRESERVE_CONTENT, tabGroupAttributeName.MAT_STRETCH_TABS, tabGroupAttributeName.DISABLE_PAGINATION,
      tabGroupAttributeName.DYNAMIC_HEIGHT, tabGroupAttributeName.HEADER_POSITION, tabGroupAttributeName.MAT_ALIGN_TABS, tabGroupAttributeName.SELECTED_INDEX, tabGroupAttributeName.TEMP_REF,
    ]
    const navGroupAttributes = [
      navGroupAttributeName.BACKGROUND_COLOR, navGroupAttributeName.SELECTED_INDEX, navGroupAttributeName.TAB_PANEL, navGroupAttributeName.PANEL_ID
    ]

    const globalAttributes = [

      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
      CommonAttributeName.DISABLE_RIPPLE
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    const tabObj: any = {
      ...this.getTabGroupObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(tabGroupAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    const tabGroupAttributesObjectArray = this.attributeService.getTabGroupAttributes(tabGroupAttributes, objId);
    const navGroupAttributesObjectArray = this.attributeService.getNavGroupAttributes(navGroupAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    let tags = this.getTags();
    tabObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...tabObj.properties,
      ...tabGroupAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...navGroupAttributesObjectArray,
      // ...(this.styleService.getFlexContainerProps(objId,".tabGroup-","","container") || []),
      // ...(this.styleService. getTagFlexChild(objId, ".tabGroup-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) || []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
    ];
    PROPERTY_TYPES.forEach(prop => {
      tabObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    tabObj.value.push(this.tabWidget.getWidgetObj(objId + 2));
    return tabObj;
  }
  getPanels(type?) {
    if (type == 'tabGroup') {
      return [
        {
          name: 'Tab Group',
          propType: 'tabGroupProps',
          value: []
        },
        {
          name: 'General',
          propType: 'globalProp',
          value: [],
        },

      ]
    }
    else if (type == 'tabNav') {
      return [
        {
          name: 'Tab Nav',
          propType: 'navGroupProps',
          value: []
        },
        {
          name: 'Mat Tab Link Panel',
          propType: 'matNavPanelProps',
          value: []
        },
        {
          name: 'General',
          propType: 'globalProp',
          value: [],
        },

      ]

    }
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "tab",
        label: "Tabs"
      },
      formField: true,
      type: "tabGroup",
      id: objId
    }
  }
  getCode(field: any, type?: any, formGroup?: any) {
    if (field.tabOrNav == "tabGroup") {
      return this.getTabGroupCode(field, type, formGroup);
    }
    else if (field.tabOrNav == "tabNav") {
      return this.getNavGroupCode(field, type, formGroup);
    }
  }

  public getTabGroupObj(objId) {
    return {
      id: objId,
      name: "tabGroup",
      type: "tabGroup",
      from: "",
      fxFlex: 0,
      tabPanel: "matTabPanel-" + objId,
      panelId: objId,
      tabOrNav: "tabGroup",
      formField: true,
      disableRipple: false,
      tagEvent: 'TabGroup',
      customId: objId,
      animationDuration: null,
      tagStyle: "TabGroup",
      sideBarToolData: {
        image: "tab",
        label: "Tabs"
      },
      properties: [
        {
          name: "tabOrNav",
          type: "radioButton",
          label: "tabOrNav",
          value: "tabGroup",
          changeableKey: "tabOrNav",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "selectiveProperty",
          options: ["tabGroup", "tabNav"],
        },
        {
          name: "tabGroup",
          type: "button",
          class: "bg-color-tab",
          id: objId,
          color: "primary",
          label: "Add a Tab",
          from: "rightSideBar",
          propType: "tabGroupProps",
          matStepperNext: false,
          matStepperPrevious: false
        },
        {
          name: "tabNav",
          type: "button",
          id: objId,
          class: "bg-color-nav",
          color: "primary",
          label: "Add a Nav_Tab",
          from: "rightSideBar",
          propType: "navGroupProps",
          matStepperNext: false,
          matStepperPrevious: false
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "TabGroup",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "TabGroup", tagName: "Mat-tab-group" }, { tagLabel: "TabNav", tagName: "Mat-tab-nav" }]
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "TabGroup",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "globalChangerProp",
          options: [
            { tagLabel: "TabGroup", tagName: "Mat-tab-group" },
            { tagLabel: "TabNav", tagName: "Mat-tab-nav-group" },
          ]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "TabGroup",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "eventChangerProp",
          options: [
            { tagLabel: "TabGroup", tagName: "Mat-tab-group" },
            { tagLabel: "TabNav", tagName: "Mat-tab-nav-group" },
          ]
        },
        {
          name: "animationDone",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "animationDone",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "animationDone",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'tabGroupEvent'
        },
        {
          name: "focusChange",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "focusChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "focusChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'tabGroupEvent'
        },
        {
          name: "selectedIndexChange",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "selectedIndexChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "selectedIndexChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'tabGroupEvent'
        },
        {
          name: "selectedTabChange",
          value: {
            name: null,
            arguments: {

            }
          },
          label: "selectedTabChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "selectedTabChange",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: 'tabGroupEvent'
        },
      ],
      value: [],

    };
  }
  public getTags() {
    return {
      tabGroup: {
        cssClassName: ".tabGroup-",
        type: "container",
        tagName: "",
      },
      tabNav: {
        cssClassName: ".tabNav-",
        type: "container",
        tagName: "TabNav",
      },
    };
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
      "tabOrNav",
      "color",
      "disableRipple",
      "animationDuration",
      "backgroundColor",
      "contentTabIndex",
      "disablePagination",
      "dynamicHeight",
      "headerPosition",
      "selectedIndex",
      "preserveContent",
      "defaultColor",
      "matAlignTabs",
      "matStretchTabs",
      "animationDone",
      "selectedIndexChange",
      "selectedTabChange",
      "focusChange",
      "indexFocused",
      "selectFocusedIndex",
      "classTabNav",
      "styleTabNav"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }
  getNavGroupCode(field, type, formGroup) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field) {
      str += `<nav mat-tab-nav-bar
       ${this.codeGeneratorUtilsService.addNgIf(field)}
       ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
       ${this.codeGeneratorUtilsService.addIdAttr(field)}
       class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'TabNav')}${field.id} ${field.classTabNav ? field.classTabNav : ''}"
       ${this.codeGeneratorUtilsService.addStyle(field, 'TabNav')}
       ${this.eventsCodeGeneratorService.generateEventString(field, "NavGroup", '')}
       ${this.eventsCodeGeneratorService.generateEventString(field, '', 'TabNav')}
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'TabNav')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'TabNav')}
       ${this.codeGeneratorUtilsService.addfxLayout(field)}
       ${this.codeGeneratorUtilsService.addfxLayoutAlign(field)}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', "properties", "color")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'backgroundColor', "properties", "backgroundColor")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', "properties", "disableRipple")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablePagination', "properties", "disablePagination")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tabPanel', "properties", "tabPanel")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'focusIndex', "properties", "focusIndex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selectedIndex', "properties", "selectedIndex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'scrollDistance', "properties", "scrollDistance")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tabindex', "properties", "tabindex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matAlignTabs', "properties", "mat-align-tabs")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matStretchTabs', "properties", "mat-stretch-tabs")}
       ${this.eventsCodeGeneratorService.generateEventString(field, "TabNav", '')}
       ${this.formCodeGenerator.generateFormGroupStr(field, type)}
       >
       ${childCodeService.markupGenerator(field, 'tabNav')}
       </nav>
       <mat-tab-nav-panel ${this.codeGeneratorUtilsService.addIdAttr(field)} #${field.tabPanel}></mat-tab-nav-panel>
       `

    }
    return str.trim();
  }

  getTabGroupCode(field, type, formGroup) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field) {
      str += `<mat-tab-group
       class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
       ${this.codeGeneratorUtilsService.addStyle(field, '')}
       ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
       ${this.eventsCodeGeneratorService.generateEventString(field, 'TabGroup', '')}
       ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
       ${this.codeGeneratorUtilsService.addfxLayout(field)}
       ${this.codeGeneratorUtilsService.addfxLayoutAlign(field)}
       ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap")}

       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', "properties", "color")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'animationDuration', "properties", "animationDuration")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'backgroundColor', "properties", "backgroundColor")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contentTabIndex', "properties", "contentTabIndex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', "properties", "disableRipple")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disablePagination', "properties", "disablePagination")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dynamicHeight', "properties", "dynamicHeight")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'headerPosition', "properties", "headerPosition")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'preserveContent', "properties", "preserveContent")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor', "properties", "defaultColor")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'selectedIndex', "properties", "selectedIndex")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matAlignTabs', "properties", "mat-align-tabs")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matStretchTabs', "properties", "mat-stretch-tabs")}
       ${this.formCodeGenerator.generateFormGroupStr(field, type)}
       >
       ${childCodeService.markupGenerator(field, 'tabGroup')}
       </mat-tab-group>`

    }
    // if(field.formGroup){
    //   let strr=`<form [formGroup]="${field.formGroup}">`+str+`</form>`;
    //   str=strr;
    // }
    return str.trim();
  }
  
  getClasses(id: string): string[] {
    let classes: string[] = [
      "tabGroup-",
      "tabNav-"
    ]
    return classes.map(cls => { return cls + id });
  }
}