import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { AttributeService, GlobalAttributeName, PropertiesSubType, defaultVariableData } from "../attributes.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { StyleService } from "../styles.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";
@Injectable({ providedIn: "root" })
export class SideNavWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    const sideObj: any = {
      ...this.getSideNavObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      id: objId
    };
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    let tags = this.getTags();
    sideObj.properties = [
      ...sideObj.properties,
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
    ];
    return sideObj;
  }
  getPanels(type?) {
    if (type == 'sideNav') {
      return [
        {
          name: 'Mat Sidenav Container',
          propType: 'sideNavContainer',
          value: []
        },
        {
          name: 'Mat Sidenav Left',
          propType: 'sideNavLeft',
          value: []
        },
        {
          name: 'Mat Sidenav Right',
          propType: 'sideNavRight',
          value: []
        },
        {
          name: 'General',
          propType: 'globalProp',
          value: [],
        },
        {
          name: 'Accessibility',
          propType: 'accessibilityNav',
          value: [],
        },
      ]
    }
    else if (type == 'drawer') {
      return [
        {
          name: 'Mat Drawer Container',
          propType: 'sideNavContainer',
          value: []
        },
        {
          name: 'Mat Drawer Left',
          propType: 'sideNavLeft',
          value: []
        },
        {
          name: 'Mat Drawer Right',
          propType: 'sideNavRight',
          value: []
        },
        {
          name: 'General',
          propType: 'globalProp',
          value: [],
        },
        {
          name: 'Accessibility',
          propType: 'accessibilityNav',
          value: [],
        },
      ]
    }
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "view_sidebar",
        label: "Side nav",
      },
      formField: true,
      type: "sideNav",
      id: objId,
    };
  }
  getSideNavObj(objId) {
    return {
      id: objId,
      name: "sideNav",
      type: "sideNav",
      from: "",
      formField: true,
      css:{
        sideNav: {
          1440:{
            width: "1050px",
          }
        },
        SideNavLeft:{
          1440:{
            width: "150px"
          }
        },
        SideNavRight:{
          1440:{
            width: "150px"
          }
        },
        SideNavContent:{
          1440:{
            width: "150px"
          }
        },
      },
      addSideNavLeft: false,
      addSideNavRight: false,
      addSideNavContent: false,
      autoSize: true,
      hasBackDrop: false,
      modeLeft: "side",
      autoFocusLeft: false,
      disableCloseLeft: false,
      fixedBottomGapLeft: null,
      fixedInViewportLeft: false,
      fixedTopGapLeft: null,
      openedLeft: true,
      modeRight: "side",
      autoFocusRight: false,
      disableCloseRight: false,
      fixedBottomGapRight: null,
      fixedInViewportRight: false,
      fixedTopGapRight: null,
      openedRight: true,
      container: "container",
      sideNavOrDrawer: "sideNav",
      tagStyle: "SideNav",
      tagEvent: "SideNav",
      tagGlobal: "SideNav",
      customId: objId,
      customIdSideNavRight: objId,
      customIdSideNavLeft: objId,
      customIdSideNavContent: objId,
      customIdDrawer: objId,
      customIdDrawerRight: objId,
      customIdDrawerLeft: objId,
      customIdDrawerContent: objId,
      sideBarToolData: {
        image: "view_sidebar",
        label: "Side nav",
      },
      value: [
        {
          type: "sideNavContainer",
          id: objId,
          value: [],
          properties: [],
        },
        {
          type: "sideNavLeft",
          id: objId,
          value: [],
          properties: [],
        },
        {
          type: "sideNavRight",
          id: objId,
          value: [],
          properties: [],
        },
      ],
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "SideNav",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "SideNav", tagName: "Mat-sidenav-container" }, { tagLabel: "SideNavLeft", tagName: "Mat-sidenav-left" },
          { tagLabel: "SideNavRight", tagName: "Mat-sidenav-right" }, { tagLabel: "SideNavContent", tagName: "Mat-sidenav-content" }
            , { tagLabel: "Drawer", tagName: "Mat-drawer-container" }, { tagLabel: "DrawerLeft", tagName: "Mat-drawer-left" },
          { tagLabel: "DrawerRight", tagName: "Mat-drawer-right" }, { tagLabel: "DrawerContent", tagName: "Mat-drawer-content" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "SideNav",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "SideNav", tagName: "Mat-sidenav-container" },
            { tagLabel: "SideNavLeft", tagName: "Mat-sidenav-left" },
            { tagLabel: "SideNavRight", tagName: "Mat-sidenav-right" },
            { tagLabel: "SideNavContent", tagName: "Mat-sidenav-content" },
            { tagLabel: "Drawer", tagName: "Mat-drawer-container" },
            { tagLabel: "DrawerLeft", tagName: "Mat-drawer-left" },
            { tagLabel: "DrawerRight", tagName: "Mat-drawer-right" },
            { tagLabel: "DrawerContent", tagName: "Mat-drawer-content" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "SideNav",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          propType: "globalChangerProp",
          options: [
            { tagLabel: "SideNav", tagName: "Mat-sidenav-container" },
            { tagLabel: "SideNavLeft", tagName: "Mat-sidenav-left" },
            { tagLabel: "SideNavRight", tagName: "Mat-sidenav-right" },
            { tagLabel: "SideNavContent", tagName: "Mat-sidenav-content" },
            { tagLabel: "Drawer", tagName: "Mat-drawer-container" },
            { tagLabel: "DrawerLeft", tagName: "Mat-drawer-left" },
            { tagLabel: "DrawerRight", tagName: "Mat-drawer-right" },
            { tagLabel: "DrawerContent", tagName: "Mat-drawer-content" },
          ],
        },
        {
          name: "positionLeft",
          type: "input",
          inputType: "text",
          label: "position",
          value: "start",
          changeableKey: "positionLeft",
          linkVariable: false,
          from: "rightSideBar",
          readonly: true,
          id: objId,
          propType: "sideNavLeft",
        },
        {
          name: "positionRight",
          type: "input",
          inputType: "text",
          label: "position",
          value: "end",
          changeableKey: "positionRight",
          linkVariable: false,
          from: "rightSideBar",
          readonly: true,
          id: objId,
          propType: "sideNavRight",
        },
        {
          name: "sideNavOrDrawer",
          type: "radioButton",
          label: "sideNavOrDrawer",
          value: "sideNav",
          changeableKey: "sideNavOrDrawer",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "attribute",
          options: ["sideNav", "drawer"],
        },
        {
          name: "addSideNavLeft",
          type: "checkbox",
          label: "add left sideNav",
          value: false,
          changeableKey: "addSideNavLeft",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "attribute",
          variable: { ...defaultVariableData },
        },
        {
          name: "addSideNavRight",
          type: "checkbox",
          label: "add right sideNav",
          value: false,
          changeableKey: "addSideNavRight",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "attribute",
          variable: { ...defaultVariableData },
        },
        {
          name: "addSideNavContent",
          type: "checkbox",
          label: "add sideNav Content",
          value: false,
          changeableKey: "addSideNavContent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "attribute",
          variable: { ...defaultVariableData },
        },
        {
          name: "autoSize",
          type: "checkbox",
          label: "Auto Sizing",
          value: true,
          changeableKey: "autoSize",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavContainer",
          variable: { ...defaultVariableData },
        },
        {
          name: "hasBackdrop",
          type: "checkbox",
          label: "hasBackdrop",
          value: false,
          changeableKey: "hasBackdrop",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavContainer",
          variable: { ...defaultVariableData },
        },
        {
          name: "templateRef",
          value: null,
          label: "Template Ref",
          type: "input",
          inputType: "text",
          changeableKey: "templateRef",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "sideNavContainer",
          linkVariable: false,
        },
        {
          name: "templateRefRight",
          value: null,
          label: "Template Ref",
          type: "input",
          inputType: "text",
          changeableKey: "templateRefRight",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "sideNavRight",
          linkVariable: false,
        }, {
          name: "templateRefLeft",
          value: null,
          label: "Template Ref",
          type: "input",
          inputType: "text",
          changeableKey: "templateRefLeft",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "sideNavLeft",
          linkVariable: false,
        },
        {
          name: "autoFocusLeft",
          type: "checkbox",
          label: "autoFocus",
          value: false,
          changeableKey: "autoFocusLeft",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "disableCloseLeft",
          type: "checkbox",
          label: "disableClose",
          value: false,
          changeableKey: "disableCloseLeft",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedInViewportLeft",
          type: "checkbox",
          label: "fixedInViewport",
          value: false,
          changeableKey: "fixedInViewportLeft",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "openedLeft",
          type: "checkbox",
          label: "opened",
          value: true,
          changeableKey: "openedLeft",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedBottomGapLeft",
          type: "input",
          inputType: "number",
          label: "fixedBottomGap",
          value: null,
          changeableKey: "fixedBottomGapLeft",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedTopGapLeft",
          type: "input",
          inputType: "number",
          label: "fixedTopGap",
          value: null,
          changeableKey: "fixedTopGapLeft",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "modeLeft",
          type: "select",
          inputType: "number",
          label: "mode",
          options: ["over", "push", "side"],
          value: "side",
          changeableKey: "modeLeft",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavLeft",
          variable: { ...defaultVariableData },
        },
        {
          name: "autoFocusRight",
          type: "checkbox",
          label: "autoFocus",
          value: false,
          changeableKey: "autoFocusRight",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "disableCloseRight",
          type: "checkbox",
          label: "disableClose",
          value: false,
          changeableKey: "disableCloseRight",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedInViewportRight",
          type: "checkbox",
          label: "fixedInViewport",
          value: false,
          changeableKey: "fixedInViewportRight",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "openedRight",
          type: "checkbox",
          label: "opened",
          value: true,
          changeableKey: "openedRight",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedBottomGapRight",
          type: "input",
          inputType: "number",
          label: "fixedBottomGap",
          value: null,
          changeableKey: "fixedBottomGapRight",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "fixedTopGapRight",
          type: "input",
          inputType: "number",
          label: "fixedTopGap",
          value: null,
          changeableKey: "fixedTopGapRight",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "modeRight",
          type: "select",
          inputType: "number",
          label: "mode",
          options: ["over", "push", "side"],
          value: "side",
          changeableKey: "modeRight",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "sideNavRight",
          variable: { ...defaultVariableData },
        },
        {
          name: "backdropClick",
          value: {
            name: null,
            arguments: {},
          },
          label: "backdropClick",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "backdropClick",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "sideNavEvent",
        },
        {
          name: "closedStartLeft",
          value: {
            name: null,
            arguments: {},
          },
          label: "closedStart",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "closedStartLeft",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventLeft",
        },
        {
          name: "onPositionChangedLeft",
          value: {
            name: null,
            arguments: {},
          },
          label: "onPositionChanged",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "onPositionChangedLeft",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventLeft",
        },
        {
          name: "openedChangeLeft",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedChangeLeft",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventLeft",
        },
        {
          name: "openedStartLeft",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedStart",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedStartLeft",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventLeft",
        },
        {
          name: "closedStartRight",
          value: {
            name: null,
            arguments: {},
          },
          label: "closedStart",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "closedStartRight",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventRight",
        },
        {
          name: "onPositionChangedRight",
          value: {
            name: null,
            arguments: {},
          },
          label: "onPositionChanged",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "onPositionChangedRight",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventRight",
        },
        {
          name: "openedChangeRight",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedChange",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedChangeRight",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventRight",
        },
        {
          name: "openedStartRight",
          value: {
            name: null,
            arguments: {},
          },
          label: "openedStart",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedStartRight",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "generalEventRight",
        },
      ],
      accessibility: [
        {
          name: "roleLeft",
          value: null,
          label: "NavLeft/DrawerLeft Role",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "roleLeft",
          id: objId,
          from: "rightSideBar",
          propType: "accessibilityNav",
        },
        {
          name: "roleRight",
          value: null,
          label: "NavRight/DrawerRight Role",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "roleRight",
          id: objId,
          from: "rightSideBar",
          propType: "accessibilityNav",
        },
        {
          name: "role",
          value: null,
          label: "Nav/Drawer Content Role",
          type: "input",
          inputType: "text",
          linkVariable: false,
          changeableKey: "role",
          id: objId,
          from: "rightSideBar",
          propType: "accessibilityNav",
        },
      ],
    };
  }
  getTags() {
    return {
      sideNav: {
        cssClassName: ".sideNav-",
        type: "container",
        tagName: "",
      },
      sideNavLeft: {
        cssClassName: ".sideNavLeft-",
        type: "container",
        tagName: "SideNavLeft",
      },
      sideNavRight: {
        cssClassName: ".sideNavRight-",
        type: "container",
        tagName: "SideNavRight",
      },
      sideNavContent: {
        cssClassName: ".sideNavContent-",
        type: "container",
        tagName: "SideNavContent",
      },
      drawer: {
        cssClassName: ".drawer-",
        type: "container",
        tagName: "Drawer",
      },
      drawerLeft: {
        cssClassName: ".drawerLeft-",
        type: "container",
        tagName: "DrawerLeft",
      },
      drawerRight: {
        cssClassName: ".drawerRight-",
        type: "container",
        tagName: "DrawerRight",
      },
      drawerContent: {
        cssClassName: ".drawerContent-",
        type: "container",
        tagName: "DrawerContent",
      },
    };
  }
  getRenderingProps() {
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
      "position",
      "hasBackdrop",
      "autoSize",
      "styleSideNav",
      "classSideNav",
      "addSideNavLeft",
      "modeLeft",
      "openedLeft",
      "autoFocusLeft",
      "disableCloseLeft",
      "fixedInViewportLeft",
      "fixedBottomGapLeft",
      "fixedTopGapLeft",
      "styleSideNavLeft",
      "classSideNavLeft",
      "addSideNavRight",
      "modeRight",
      "openedRight",
      "autoFocusRight",
      "disableCloseRight",
      "fixedInViewportRight",
      "fixedBottomGapRight",
      "fixedTopGapRight",
      "addSideNavContent",
      "classDrawerContent",
      "styleDrawerContent",
      "styleDrawerRight",
      "styleDrawerLeft",
      "classDrawerRight",
      "classDrawerLeft",
      "classDrawer",
      "styleDrawer"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }
  getCode(field: any, type?: any, formGroup?: any): string {
    let str = '';
    if (field && field.sideNavOrDrawer === 'sideNav') {
      str += `<mat-sidenav-container
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, '')}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoSize', "properties", "autoSize")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hasBackdrop', "properties", "hasBackdrop")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'position', "properties", "position")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "")}
      >
      ${this.addSideNavLeft(field)}
      ${this.addSideNavRight(field)}
      ${this.addContainerItems(field)}
      ${this.addContentItems(field)}

      </mat-sidenav-container>`
    }
    else if (field && field.sideNavOrDrawer === 'drawer') {
      str += `<mat-drawer-container
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Drawer')}${field.id} ${field.classDrawer ? field.classDrawer : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Drawer')}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Drawer')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Drawer')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Drawer')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoSize', "properties", "autoSize")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hasBackdrop', "properties", "hasBackdrop")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', "behavior", "hidden")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', "behavior", "draggable")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contenteditable', "behavior", "contenteditable")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "")}
      >
      ${this.addSideNavLeft(field)}
      ${this.addSideNavRight(field)}
      ${this.addContainerItems(field)}
      ${this.addContentItems(field)}

      </mat-drawer-container>`
    }
    return str;
  }
  addContentItems(field: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addSideNavContent === true && field.sideNavOrDrawer === "sideNav") {
      str += `<mat-sidenav-content
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'SideNavContent')}${field.id} ${field.classSideNavContent ? field.classSideNavContent : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'SideNavContent')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SideNavContent')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SideNavContent')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SideNavContent')}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Content")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Content")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', "accessibility", "role")}
      >`;
      str += `${childCodeService.markupGenerator(field.value[0])}`
      str += `</mat-sidenav-content>`;
    }
    else if (field.addSideNavContent === true && field.sideNavOrDrawer === "drawer") {
      str += `<mat-drawer-content
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'DrawerContent')}${field.id} ${field.classDrawerContent ? field.classDrawerContent : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'DrawerContent')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'DrawerContent')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'DrawerContent')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DrawerContent')}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutCardRes(field, "Content")}
      ${this.flexPropertiesCodeGeneratorService.addfxLayoutAlignCardRes(field, "Content")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'role', "accessibility", "role")}
      >`;
      str += `${childCodeService.markupGenerator(field.value[0])}`
      str += `</mat-drawer-content>`;
    }
    return str;
  }
  addSideNavLeft(field: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addSideNavLeft === true && field.sideNavOrDrawer === "sideNav") {
      str += `<mat-sidenav position="start"
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'SideNavLeft')}${field.id} ${field.classSideNavLeft ? field.classSideNavLeft : ''}"
          ${this.codeGeneratorUtilsService.addStyle(field, 'SideNavLeft')}
          ${this.codeGeneratorUtilsService.addTemplateRefAttrSideNav(field, 'left')}
          ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexLeft", 'fxFlex')}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'modeLeft', "properties", "mode")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'openedLeft', "properties", "opened")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoFocusLeft', "properties", "autofocus")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableCloseLeft', "properties", "disableClose")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'roleLeft', "accessibility", "role")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedBottomGapLeft', "properties", "fixedBottomGap")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedInViewportLeft', "properties", "fixedInViewport")}
          ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedTopGapLeft', "properties", "fixedTopGap")}
          ${this.eventsCodeGeneratorService.generateEventString(field, 'sideNavLeft', '')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SideNavLeft')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SideNavLeft')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SideNavLeft')}
        >`;
      str += `${childCodeService.markupGenerator(field.value[1])}`
      str += `</mat-sidenav>`;
    }
    else if (field.addSideNavLeft === true && field.sideNavOrDrawer === "drawer") {
      str += `<mat-drawer position="start"
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'DrawerLeft')}${field.id} ${field.classDrawerLeft ? field.classDrawerLeft : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'DrawerLeft')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttrSideNav(field, 'left')}
        ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexLeft", 'fxFlex')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'modeLeft', "properties", "mode")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'roleLeft', "accessibility", "role")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'openedLeft', "properties", "opened")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoFocusLeft', "properties", "autofocus")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableCloseLeft', "properties", "disableClose")}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'sideNavLeft', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'DrawerLeft')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DrawerLeft')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'DrawerLeft')}
        >`;
      str += `${childCodeService.markupGenerator(field.value[1])}`
      str += `</mat-drawer>`;
    }
    return str;
  }
  addSideNavRight(field: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addSideNavRight === true && field.sideNavOrDrawer === "sideNav") {
      str += `<mat-sidenav position="end"
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'SideNavRight')}${field.id} ${field.classSideNavRight ? field.classSideNavRight : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'SideNavRight')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttrSideNav(field, 'right')}
        ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexRight", 'fxFlex')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'modeRight', "properties", "mode")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'openedRight', "properties", "opened")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'roleRight', "accessibility", "role")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoFocusRight', "properties", "autofocus")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableCloseRight', "properties", "disableClose")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedBottomGapRight', "properties", "fixedBottomGap")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedInViewportRight', "properties", "fixedInViewport")}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedTopGapRight', "properties", "fixedTopGap")}
        ${this.eventsCodeGeneratorService.generateEventString(field, 'sideNavRight', '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'SideNavRight')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'SideNavRight')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'SideNavRight')}
        >`;
      str += `${childCodeService.markupGenerator(field.value[2])}`
      str += `</mat-sidenav>`;
    }
    else if (field.addSideNavRight === true && field.sideNavOrDrawer === "drawer") {
      str += `<mat-drawer position="end"
    class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'DrawerRight')}${field.id} ${field.classDrawerRight ? field.classDrawerRight : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'DrawerRight')}
      ${this.codeGeneratorUtilsService.addTemplateRefAttrSideNav(field, 'right')}
    ${this.flexPropertiesCodeGeneratorService.addFlexResponsivePropsCard(field, "fxFlexRight", 'fxFlex')}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'modeRight', "properties", "mode")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'openedRight', "properties", "opened")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'roleRight', "accessibility", "role")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autoFocusRight', "properties", "autofocus")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableCloseRight', "properties", "disableClose")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedBottomGapRight', "properties", "fixedBottomGap")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedInViewportRight', "properties", "fixedInViewport")}
    ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'fixedTopGapRight', "properties", "fixedTopGap")}
    ${this.eventsCodeGeneratorService.generateEventString(field, 'sideNavRight', '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', 'DrawerRight')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'DrawerRight')}

    >`;
      str += `${childCodeService.markupGenerator(field.value[2])}`
      str += `</mat-drawer>`;
    }
    return str;
  }
  addContainerItems(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.addSideNavContent === false) {
      str += `${childCodeService.markupGenerator(field.value[0])}`
    }
    return str;
  }
  getClasses(id: string): string[] {
    let classes: string[] = [
      "sideNav-",
      "sideNavLeft-",
      "sideNavRight-",
      "sideNavContent-",
      "drawer-",
      "drawerLeft-",
      "drawerRight-",
      "drawerContent-"
    ]
    return classes.map(cls => { return cls + id });
  }
}

