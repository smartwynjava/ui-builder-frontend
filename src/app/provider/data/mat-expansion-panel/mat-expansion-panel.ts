import { Injectable, Injector } from "@angular/core";
import { IWidget } from "../IWidget";
import { AttributeService, GlobalAttributeName, PropertiesSubType, defaultVariableData, matExpansionPanelAttributeName } from "../attributes.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { StyleService } from "../styles.service";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { WidgetUtilsService } from "../../widget-utils.service";
import { PropertiesService } from "../properties.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";
@Injectable({ providedIn: "root" })
export class MatExpansionPanelWidget implements IWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private widgetUtilsService: WidgetUtilsService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const attributes = [
      matExpansionPanelAttributeName.TOGGLE_POSITION,
      matExpansionPanelAttributeName.TITLE,
      matExpansionPanelAttributeName.DESCRIPTION,
      matExpansionPanelAttributeName.ADD_CUSTOM_TITLE,
      matExpansionPanelAttributeName.ADD_CUSTOM_DESCRIPTION,
      matExpansionPanelAttributeName.EXPANDED,
      matExpansionPanelAttributeName.DISABLED,
      matExpansionPanelAttributeName.HIDE_TOGGLE,
      matExpansionPanelAttributeName.LAZY_RENDERING
    ];
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
    ];
    const commonAttributes = []
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[matExpansionPanelAttributeName.TITLE] = null;
    defaultValues[matExpansionPanelAttributeName.DESCRIPTION] = null;
    defaultValues[matExpansionPanelAttributeName.LAZY_RENDERING] = false;
    defaultValues[GlobalAttributeName.FXFLEX] = undefined;

    const panelObj: any = {
      ...this.getExpansionPanelObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(attributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId
    };
    const tags = this.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const attributesObjectArray = this.attributeService.getExpentionAttributes(attributes, objId);
    const commonObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    panelObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...panelObj.properties,
      ...attributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...commonObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      // ...(this.styleService. getTagFlexChild(objId, ".matExpansionPanel-", "",tags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
    ];
    panelObj.behavior = [
      ...(panelObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    panelObj.accessibility = [
      ...(panelObj.accessibility || []),
      ...commonObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop => {
      panelObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    return panelObj;
  }
  getPanels() {
    return [
      {
        name: 'Mat Expansion Panel',
        propType: 'matExpansionPanelProps',
        value: [],
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
    ]
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "dns",
        label: "Expansion Panel",
      },
      formField: true,
      type: "matExpansionPanel",
      id: objId
    }
  }
  getCode(field: any, type?: any, formGroup?: any): string {
    let str = "";
    if (field) {
      str += `
      <mat-expansion-panel
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, '')}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'displayMode', "properties", "displayMode")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', "properties", "disabled")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'expanded', "properties", "expanded")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hideToggle', "properties", "hideToggle")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'togglePosition', "properties", "togglePosition")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus', "behavior", "autofocus")}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
       ${this.codeGeneratorUtilsService.addAriaControls(field)}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', "behavior", "hidden")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', "behavior", "draggable")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contenteditable', "behavior", "contenteditable")}
       ${this.eventsCodeGeneratorService.generateEventString(field, 'expansion', '')}
      >
      ${this.addHeaderPanel(field)}
      ${this.addContentPanel(field)}
      ${this.addActionPanel(field)}

      </mat-expansion-panel>
      `;
    }
    return str.trim();
  }
  getExpansionPanelObj(objId) {
    return {
      id: objId,
      customId: objId,
      name: "matExpansionPanel",
      type: "matExpansionPanel",
      from: "",
      formField: true,
      disabled: false,
      expanded: false,
      lazyRendering: false,
      tagStyle: "MatExpansionPanel",
      tagEvent: "MatExpansionPanel",
      tagGlobal: "MatExpansionPanel",
      sideBarToolData: {
        image: "dns",
        label: "Expansion Panel",
      },
      properties: [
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
          propType: "expansionEvent",
        },
        {
          name: "closedE",
          value: {
            name: null,
            arguments: {},
          },
          label: "closed",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "closedE",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "expansionEvent",
        },
        {
          name: "openedE",
          value: {
            name: null,
            arguments: {},
          },
          label: "opened",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "openedE",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "expansionEvent",
        },
        {
          name: "afterExpand",
          value: {
            name: null,
            arguments: {},
          },
          label: "afterExpand",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "afterExpand",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "expansionEvent",
        },
        {
          name: "afterCollapse",
          value: {
            name: null,
            arguments: {},
          },
          label: "afterCollapse",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "afterCollapse",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "expansionEvent",
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatExpansionPanel",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "MatExpansionPanel", tagName: "Mat-expansion-panel" }, { tagLabel: "PanelHeader", tagName: "Mat-expansion-panel-header" }, { tagLabel: "PanelActions", tagName: "Mat-action-row" },
          { tagLabel: "PanelTitle", tagName: "Mat-panel-title" }, { tagLabel: "PanelDescription", tagName: "Mat-panel-description" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatExpansionPanel",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "MatExpansionPanel", tagName: "Mat-expansion-panel" },
            { tagLabel: "PanelHeader", tagName: "Mat-expansion-panel-header" },
            { tagLabel: "PanelTitle", tagName: "Mat-panel-title" },
            { tagLabel: "PanelDescription", tagName: "Mat-panel-description" },
            { tagLabel: "PanelActions", tagName: "Mat-action-row" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatExpansionPanel",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "MatExpansionPanel", tagName: "Mat-expansion-panel" },
            { tagLabel: "PanelHeader", tagName: "Mat-expansion-panel-header" },
            { tagLabel: "PanelTitle", tagName: "Mat-panel-title" },
            { tagLabel: "PanelDescription", tagName: "Mat-panel-description" },
            { tagLabel: "PanelActions", tagName: "Mat-action-row" },
          ],
        },
      ],
      value: [
        {
          type: "panelContent",
          id: objId + 1,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "assets/images/GridLine@2x.png",
            label: "panelContent",
          },
        },
        {
          type: "panelActions",
          id: objId + 3,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "assets/images/GridLine@2x.png",
            label: "panelActions",
          },
        },
        {
          type: "panelHeader",
          id: objId + 8,
          value: [
            {
              type: "panelTitle",
              id: objId + 99,
              value: [],
              properties: [],
              sideBarToolData: {
                image: "assets/images/GridLine@2x.png",
                label: "panelTitle",
              },
            },
            {
              type: "panelDescription",
              id: objId + 7999,
              value: [],
              properties: [],
              sideBarToolData: {
                image: "assets/images/GridLine@2x.png",
                label: "panelDescription",
              },
            },
          ],
          properties: [],
          sideBarToolData: {
            image: "assets/images/GridLine@2x.png",
            label: "panelHeader",
          },
        },
      ],
      accessibility: [],
    };
  }
  getTags() {
    return {
      matExpansionPanel: {
        cssClassName: ".matExpansionPanel-",
        type: "container",
        tagName: "",
      },
      panelHeader: {
        cssClassName: ".matExpansionPanel-panelHeader-",
        type: "simple",
        tagName: "PanelHeader",
      },
      panelActions: {
        cssClassName: ".matExpansionPanel-panelActions-",
        type: "simple",
        tagName: "PanelActions",
      },
      panelTitle: {
        cssClassName: ".matExpansionPanel-panelTitle-",
        type: "simple",
        tagName: "PanelTitle",
      },
      panelDescription: {
        cssClassName: ".matExpansionPanel-panelDescription-",
        type: "simple",
        tagName: "PanelDescription",
      },
    }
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
      "hideToggle",
      "displayMode",
      "togglePosition",
      "expanded",
      "stylePanelHeader",
      "classPanelHeader",
      "stylePanelTitle",
      "classPanelTitle",
      "matPanelTitle",
      "stylePanelDescription",
      "classPanelDescription",
      "matPanelDescription",
      "lazyRendering",
      "stylePanelActions",
      "classPanelActions",
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }
  addHeaderPanel(field: any) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = "";
    if (field && field.value[2]) {
      str += `
      <mat-expansion-panel-header
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'PanelHeader')}${field.id} ${field.classPanelHeader ? field.classPanelHeader : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'PanelHeader')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'PanelHeader')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'PanelHeader')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'PanelHeader')}
      >
      ${this.addTitleSubTitle(field)}
      </mat-expansion-panel-header>
      `;
    }
    return str.trim();
  }
  addTitleSubTitle(field: any) {
    let str = '';
    if (field && (field.matPanelTitle || field.addCustomTitle)) {
      str += `<mat-panel-title
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'PanelTitle')}${field.id} ${field.classPanelTitle ? field.classPanelTitle : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'PanelTitle')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'PanelTitle')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'PanelTitle')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'PanelTitle')}
      >
      ${this.addTitleAndDescriptionChildrenCode(field, 'matPanelTitle')}
      </mat-panel-title>`
    }
    if (field && (field.matPanelDescription || field.addCustomDescription)) {
      str += `<mat-panel-description
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'PanelDescription')}${field.id} ${field.classPanelDescription ? field.classPanelDescription : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'PanelDescription')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'PanelDescription')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'PanelDescription')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'PanelDescription')}
      >
      ${this.addTitleAndDescriptionChildrenCode(field, 'matPanelDescription')}
      </mat-panel-description>`
    }
    return str.trim();
  }
  addContentPanel(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field && field.value[0]) {
      str += `${childCodeService.markupGenerator(field.value[0])}`
    }
    return str.trim();
  }
  addActionPanel(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field && field.value[1]) {
      str += `<mat-action-row
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'PanelActions')}${field.id} ${field.classPanelActions ? field.classPanelActions : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'PanelActions')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'PanelActions')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'PanelActions')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'PanelActions')}
      >
      ${childCodeService.markupGenerator(field.value[1])}
      </mat-action-row>
      `
    }
    if (field.lazyRendering) {
      str = `<ng-template
     matExpansionPanelContent>
     ${str.trim()}
     </ng-template>`
    }
    return str.trim();
  }
  addTitleAndDescriptionChildrenCode(field, propKey) {
    const childCodeService = this.injector.get(AngularMaterialData);
    if (field.addCustomTitle && propKey == 'matPanelTitle') {
      return `${childCodeService.markupGenerator(field.value[2].value[0])}`
    }
    else if (field.addCustomDescription && propKey == 'matPanelDescription') {
      return `${childCodeService.markupGenerator(field.value[2].value[1])}`
    }
    else {
      return this.codeGeneratorUtilsService.addBindedLabels(field, propKey, 'properties')
    }
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "matExpansionPanel-",
      "matExpansionPanel-panelHeader-",
      "matExpansionPanel-panelActions-",
      "matExpansionPanel-panelTitle-",
      "matExpansionPanel-panelDescription-"
    ]
    return classes.map(cls => { return cls + id });
  }
}