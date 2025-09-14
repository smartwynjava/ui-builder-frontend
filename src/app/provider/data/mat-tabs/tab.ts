import { Injectable, Injector } from "@angular/core";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { IWidget } from "../IWidget";
import { AttributeService, CommonAttributeName, GlobalAttributeName, PropertiesSubType, defaultVariableData, navGroupAttributeName } from "../attributes.service";
import { StyleService } from "../styles.service";
import { widgetBaseClass } from "../widgetBaseClass";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";

@Injectable({ providedIn: "root" })
export class TabWidget implements IWidget {
  constructor(
    public attributeService: AttributeService,
    private styleService: StyleService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public injector: Injector
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const navAttributes = [
      navGroupAttributeName.ACTIVE, navGroupAttributeName.DEFAULT_TAB_INDEX, navGroupAttributeName.DISABLED, navGroupAttributeName.DISABLE_RIPPLE,
      navGroupAttributeName.ROUTER_LINK, navGroupAttributeName.ROUTER_LINK_ACTIVE, navGroupAttributeName.LABEL,
    ]
    const accessibilityAttributes = [
      CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    var tabObj: any = {
      ...this.getTabObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(navAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(accessibilityAttributes, defaultValues),
      id: objId
    };
    const navAttributesObjectArray = this.attributeService.getNavGroupAttributes(navAttributes, objId);
    const accessibilityAttributesObjectArray = this.attributeService.getCommonAttributes(accessibilityAttributes, objId);
    let tags = this.getTags();
    tabObj.properties = [
      ...navAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...tabObj.properties,
      //  ...(this.styleService.getFlexContainerProps(objId,".tab-","","container") || []),
      // ...(this.styleService.getFlexWidgetStyles(objId, ".tab-", "") || []),
      ...(this.styleService.getTagEvents(objId, tags) || []),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      // ...(this.styleService. getTagFlexChild(objId, ".tab-", "",tags) as []),

    ];
    PROPERTY_TYPES.forEach(prop => {
      tabObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    tabObj['accessibility'] = [
      ...accessibilityAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    return tabObj;
  }
  getPanels(type?) {
    if (type == 'tab') {
      return [
        {
          name: 'Tab',
          propType: 'matTabProps',
          value: []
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
    else if (type == 'nav') {
      return [
        {
          name: 'Mat Tab Link',
          propType: 'matNavProps',
          value: []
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
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "home",
        label: "tab"
      },
      formField: true,
      type: "tab",
      id: objId
    }
  }
  getCode(field: any, type?: any, formGroup?: any) {
    if (type == "tabGroup") {
      return this.getTabCode(field, type, formGroup);
    }
    else if (type == "tabNav") {
      return this.getNavCode(field, type, formGroup);
    }
  }
  getTabCode(field, type, formGroup) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
      str += `<mat-tab
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
     ${this.codeGeneratorUtilsService.addfxLayout(field)}
     ${this.codeGeneratorUtilsService.addfxLayoutAlign(field)}
     ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap")}
     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
     ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
     ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'textLabel', "properties", "label")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'bodyClass', "properties", "bodyClass")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'labelClass', "properties", "labelClass")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', "properties", "disabled")}
     ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
     ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
     ${this.formCodeGenerator.generateFormGroupStr(field, type)}
     >
     ${this.addMatTabLabel(field)}
     ${this.addMatTabContent(field)}
     </mat-tab>`
    }
    return str.trim();
  }
  getNavCode(field, type, formGroup) {
    let str = '';
    // console.log('field =====>>', field);
    if (field) {
      str += `<a mat-tab-link
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
     class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Anchor')}${field.id} ${field.classAnchor ? field.classAnchor : ''}"
     ${this.codeGeneratorUtilsService.addStyle(field, 'Anchor')}
     ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Anchor')}
     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Anchor')}
     ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Anchor')}
     ${this.codeGeneratorUtilsService.addfxLayout(field)}
     ${this.codeGeneratorUtilsService.addfxLayoutAlign(field)}
     ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxLayoutGap")}

     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'active', "properties", "active")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLinkActive', "properties", "routerLinkActive")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'routerLink', "properties", "routerLink")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultTabIndex', "properties", "defaultTabIndex")}
     ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', "properties", "disabled")}
     ${this.formCodeGenerator.generateFormGroupStr(field, type)}
     >
     ${this.codeGeneratorUtilsService.addLabelButton(field)}
     </a>`
    }
    return str.trim();
  }
  public getTabObj(objId) {
    return {
      id: objId,
      name: "tab",
      type: "tab",
      from: "",
      formField: false,
      textLabel: null,
      disabled: false,
      childType: "tab",
      tagStyle: '',
      tagEvent: 'MatTab',
      tagGlobal: 'MatTab',
      customId: objId,
      sideBarToolData: {
        image: "home",
        label: "tab"
      },
      properties: [
        {
          name: "disabled",
          type: "checkbox",
          label: "disabled",
          value: false,
          changeableKey: "disabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
        },
        {
          name: "matTabLabel",
          type: "checkbox",
          label: "Mat Tab Label",
          value: false,
          changeableKey: "matTabLabel",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
        },
        {
          name: "matTabContent",
          type: "checkbox",
          label: "Mat Tab Content",
          value: false,
          changeableKey: "matTabContent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
        },
        {
          name: "textLabel",
          type: "input",
          inputType: "text",
          label: "textLabel",
          value: null,
          changeableKey: "textLabel",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
        },
        {
          name: "bodyClass",
          type: "input",
          inputType: "text",
          label: "Body Class",
          value: null,
          changeableKey: "bodyClass",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
        },
        {
          name: "labelClass",
          type: "input",
          inputType: "text",
          label: "Label Class",
          value: null,
          changeableKey: "labelClass",
          linkVariable: true,
          from: "rightSideBar",
          readonly: false,
          id: objId,
          propType: "matTabProps",
          variable: { ...defaultVariableData }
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
          propType: "commonProperty",
          linkVariable: false,
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Anchor",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Anchor", tagName: "a" }]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatTab",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [{ tagLabel: "Anchor", tagName: "Anchor/Mat-tab-link" }],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatTab",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey: 'item.tagName',
          options: [
            { tagLabel: "Anchor", tagName: "Anchor/Mat-tab-link" },
            { tagLabel: "MatTab", tagName: "Mat-tab" }
          ],
        },
      ],
      value: [
        {
          type: "tabLabel",
          id: objId,
          value: [],
          properties: []
        },
        {
          type: "tabContent",
          id: objId,
          value: [],
          properties: []
        },
      ],

    };
  }
  public getTags() {
    return {

      anchor: {
        cssClassName: ".nav-anchor-",
        type: "simple",
        tagName: "Anchor",
      },
      matTab: {
        cssClassName: ".mat-tab-",
        type: "",
        tagName: "",
      }
    };
  }
  addMatTabLabel(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.matTabLabel && field.value[0].value && field.value[0].value.length > 0) {
      str += `<ng-template mat-tab-label>
    ${childCodeService.markupGenerator(field.value[0])}
    </ng-template>
    `
    }
    return str.trim();

  }
  addMatTabContent(field) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = '';
    if (field.matTabContent && field.value[1].value && field.value[1].value.length > 0) {
      str += `<ng-template matTabContent>
    ${childCodeService.markupGenerator(field.value[1])}
    </ng-template>
    `
    }
    else {
      str += `${childCodeService.markupGenerator(field.value[1])}`
    }
    return str.trim();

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
      "textLabel",
      "bodyClass",
      "labelClass",
      "classTab",
      "styleTab",
      "matTabLabel",
      "active",
      "classAnchor",
      "styleAnchor",
      "disableripple",
      "disabled"
    ]
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "tab-",
      "nav-anchor-"
    ]
    return classes.map(cls => { return cls + id });
  }
}