import { Injectable } from "@angular/core";
import { CodeGeneratorUtilsService } from "../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../code-generator/events-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../code-generator/global-properties-code-generator.service";
import {
  AttributeService,
  CommonAttributeName,
  defaultVariableData,
  GlobalAttributeName,
  PropertiesSubType,
} from "./attributes.service";
import { StyleService } from "./styles.service";
import { WidgetTag } from "./tag";
import { widgetBaseClass } from "./widgetBaseClass";
import { WidgetUtilsService } from "../widget-utils.service";
import { PropertiesService } from "./properties.service";
import { FlexPropertiesCodeGeneratorService } from "../code-generator/flex-properties-code-generator.service";
import { MatIconsWidget } from "./mat-icon";

@Injectable({ providedIn: "root" })
export class MenuWidget {
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private widgetUtilsService: WidgetUtilsService,
    private propService: PropertiesService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private iconWidget: MatIconsWidget
  ) {}

  getTags(): WidgetTag {
    return {
      matMenuTrigger: {
        cssClassName: ".matTrigger-",
        type: "simple",
        tagName: "",
      },
      matMenu: {
        cssClassName: ".matMenu-",
        type: "simple",
        tagName: "MatMenu",
      },
      matMenuItem: {
        cssClassName: ".matMenuItem-",
        type: "simple",
        tagName: "MatMenuItem",
      },
      options: {
        cssClassName: ".item-",
        type: "simple",
        tagName: "Options",
      },
      iconButton: {
        cssClassName: ".button-btnIcon-",
        type: "simple",
        tagName: "IconButton",
      },
      postIconButton: {
        cssClassName: ".button-btnRightIcon-",
        type: "simple",
        tagName: "PostIconButton",
      },
    };
  }

  getPanels() {
    return [
      {
        name: "Mat Menu Trigger",
        propType: "selectedProps",
        value: [],
      },
      {
        name: "Mat Menu",
        propType: "matMenuProp",
        value: [],
      },
      {
        name: "Mat Menu Item",
        propType: "matMenuItemProps",
        value: [],
      },
      {
        name: "Mat Menu Content",
        propType: "matMenuContentProp",
        value: [],
      },
      {
        name: "General",
        propType: "globalProp",
        value: [],
      },
      {
        name: "Accessibility",
        propType: "ariaFrom",
        value: [],
      },
    ];
  }

  getWidgetObj = (objId) => {
    const menuObj = { ...this.getObj(objId) };
    const tags = this.getTags();
    const commonAttributes = [
      CommonAttributeName.OPTIONS,
      CommonAttributeName.OPTION_DISPLAY_KEY,
    ];
    const aTags = { ...tags };
    delete aTags['iconButton'];
    const globalAttributes = [GlobalAttributeName.FORM_CONTROL];
    const globalAttributesObjectArray =
      this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray =
      this.attributeService.getCommonAttributes(commonAttributes, objId);
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    let postIconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let postIconProps = JSON.parse(JSON.stringify(postIconObj.properties));
    let postIconAccess = JSON.parse(JSON.stringify(postIconObj.accessibility));
    let postIconBehavior = JSON.parse(JSON.stringify(postIconObj.behavior));
    menuObj.properties = [
      ...menuObj.properties,
      ...this.propService.getNestedWidgetProps(iconProps, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(iconBehavior, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'IconButton'),
      ...this.propService.getNestedWidgetProps(postIconProps, objId, 'PostIconButton'),
      ...this.propService.getNestedWidgetProps(postIconBehavior, objId, 'PostIconButton'),
      ...this.propService.getNestedWidgetProps(postIconAccess, objId, 'PostIconButton'),
      ...globalAttributesObjectArray,
      ...commonAttributesObjectArray.filter(
        (attr) =>
          attr.propType !== PropertiesSubType.BAHAVIOR &&
          attr.propType !== PropertiesSubType.ACCESSIBILITY
      ),
      ...(this.attributeService.getGlobalTags(objId, aTags) as []),
      ...(this.styleService.getTagEvents(objId, tags) as []),
    ];
    menuObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconButton" || prop.changeableKey === "iconTypePostIconButton") {
        menuObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey == "iconIconButton" || prop.changeableKey == "postIconPostIconButton") {
        prop.value = ''
      }
      
    });
    return menuObj;
  };

  getWidgetForSideBar(objId) {
    return {
      sideBarToolData: {
        image: "menu",
        label: "Menu",
      },
      formField: true,
      type: "menu",
      id: objId,
    };
  }

  getCode(field, type, formGroup): string {
    let html;
    if (
      field.options.length !== 0 &&
      field.properties.find((prop) => prop.changeableKey === "options")
        .variable &&
      (field.properties.find((prop) => prop.changeableKey === "options")
        .variable.variableData !== "" ||
        field.properties.find((prop) => prop.changeableKey === "options")
          .variable.variableData !== null)
    ) {
      let btnName = this.codeGeneratorUtilsService.getStrDisplay(field, "optionDisplayKey");
      btnName = this.getKey(btnName);
      btnName = this.removeExtraBrackets(btnName);
      let listName = field.properties.find(
        (prop) => prop.changeableKey === "options"
      ).variable.variableData.variableName;
      let name = `${listName}[0].${btnName}`;
      html =` ${this.matMenuCode(field)}`;
      // html= `
      // <button 
      // [matMenuTriggerFor]="childMenu"
      // ${this.codeGeneratorUtilsService.addMenudirective(field)}
      // class="${this.codeGeneratorUtilsService.getClassFromTag(
      //   this.getTags(),
      //   ""
      // )}${field.id} ${field.class ? field.class : ""}"
      // ${this.codeGeneratorUtilsService.addStyle(field, "")}
      // ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(
      //   field,
      //   "",
      //   ""
      // )}
      // ${this.eventsCodeGeneratorService.generateEventString(field, "", "")}
      // ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      //     field,
      //     "matMenuTriggerData"
      //   )}
      // ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      //     field,
      //     "menuOpen"
      //   )}
      // ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      //     field,
      //     "menuType"
      //   )}
      // ${this.codeGeneratorUtilsService.returnExpressionAttribute(
      //     field,
      //     "matMenuTriggerRestoreFocus"
      //   )}
      // >
      //   {{${name}}}
      // </button>    
      //  ${ this.matMenuCode(field)}`;
    }
    return html;
  }
  matMenuCode(field) {
    let html= `<mat-menu  
      #Menu${field.id}="matMenu"  
      class="${this.codeGeneratorUtilsService.getClassFromTag(
        this.getTags(),
        "MatMenu"
      )}${field.id} ${field.classMatMenu ? field.classMatMenu : ""}"
      ${this.codeGeneratorUtilsService.addStyle(field, "MatMenu")}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(
        field,
        "",
        "MatMenu"
      )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "ariaDescribedby"
        )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "ariaLabel"
      )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "ariaLabelledby"
        )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "backdropClass"
        )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "hasBackdrop"
        )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "panelId"
        )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "overlapTrigger"
        )}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "overlayPanelClass"
        )}
      ${this.eventsCodeGeneratorService.generateEventString(field, "", "MatMenu")}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(
          field,
          "direction"
        )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "xPosition"
      )}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(
        field,
        "yPosition"
    )}>
          ${this.createOptGroupOROptionsStr(field, "MatMenuItem")}  
        </mat-menu>`
    return html;
  }
  getKey(text) {
    const regexPattern = /.*?\./;
    return text.replace(regexPattern, '');
  }
  removeExtraBrackets(text) {
    return text.replace(/\}\}/g, '');
  }
  createOptGroupOROptionsStr(data, type) {
    let items = data.properties.find(
      (prop) => prop.changeableKey === "menuIterateNode"
    ).value;
    let html:string ='';
    html = this.getMenuStr(data, items, type, '', data);
    
    return html;
  }
  getMenuStr(data, items, type, html, field) {
    let listName = field.properties.find(
      (prop) => prop.changeableKey === "options"
    ).variable.variableData.variableName;
    return `
    <ng-container *ngFor="let item of ${listName}">
      <ng-container *ngFor="let subItem of item.children">
        <button mat-menu-item [matMenuTriggerFor] = "subMenu"
        *ngIf="subItem.children && subItem.children.length > 0">
          ${this.getItemStr('subItem', field)}
        </button>
        <button mat-menu-item *ngIf="!subItem.children ||  subItem.children.length === 0">
          ${this.getItemStr('subItem', field)}
        </button>
        <mat-menu #subMenu="matMenu">
          <ng-container *ngFor="let subSubItem of subItem.children">
            <button mat-menu-item [matMenuTriggerFor]="subSubMenu" *ngIf="subSubItem.children && subSubItem.children.length > 0">
              ${this.getItemStr('subSubItem', field)}
            </button>
            <button mat-menu-item *ngIf="!subSubItem.children || subSubItem.children.length === 0">
              ${this.getItemStr('subSubItem', field)}
            </button>
            <mat-menu #subSubMenu="matMenu">
              <ng-container *ngFor="let subSubSubItem of subSubItem.children">
                <button mat-menu-item>
                  ${this.getItemStr('subSubSubItem', field)}
                </button>
              </ng-container>
            </mat-menu>
          </ng-container>
        </mat-menu>
      </ng-container>
    </ng-container>`
  }
  getItemStr(name, field) {
    let value = this.codeGeneratorUtilsService.getStrDisplay(field, "optionDisplayItemKey");
    let str = this.replaceName(value, name)
    return str;
  }
  replaceName(originalString: string, newName: string): string {
    return originalString.replace(/{{item.displayName}}/g, `{{${newName}.displayName}}`);
  }
  addIconButton(field: any) {
    let str = '';
    if (field.iconIconButton || field.iconButton || field.svgIconIconButton || field.fontSetIconButton || field.fontIconIconButton) {
      str += `${this.getIconCodeNested(field, '', '', 'iconButton', [], 'IconButton', 'button')}`
    }
    return str.trim();
  }
  addRightIconButton(field: any) {
    let str = '';
    if (field.postIconButton || field.svgIconPostIconButton || field.fontSetPostIconButton || field.fontIconPostIconButton) {
      str += `${this.getIconCodeNested(field, '', '', 'postIconButton', [], 'PostIconButton', 'button')}`
    }
    return str.trim();
  }
  getIconCodeNested(field, type, formGroup, tag, extraDirectives, otherTag, widget) {
    let str = "";
    if (field && field['iconType' + otherTag] === 'fontLigature') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, otherTag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + otherTag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + otherTag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + otherTag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + otherTag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + otherTag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + otherTag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + otherTag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + otherTag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + otherTag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + otherTag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      >
        {{ ${field[tag]} }}
      </mat-icon>`
    }
    else if (field && field['iconType' + tag] === 'fontGlyph') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontSet" + tag, "properties", "fontSet")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "fontIcon" + tag, "properties", "fontIcon")}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      ></mat-icon>`
    }
    else if (field && field['iconType' + tag] === 'svgIcon') {
      str += `<mat-icon
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), otherTag)}${field.id} ${field['class' + otherTag] ? field['class' + otherTag] : ''}"
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "svgIcon" + tag, "properties", "svgIcon")}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.getGeneralProps(field, tag).trim()}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', otherTag)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'inline' + tag, "properties", "inline")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'matFormFieldColor' + tag, "properties", "color")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'defaultColor' + tag, "properties", "defaultColor")}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'ariaHidden' + tag, "properties", "aria-hidden")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex" + tag, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder" + tag, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset" + tag, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill" + tag, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign" + tag, "fxFlexAlign")}
      ${this.codeGeneratorUtilsService.addStyle(field, otherTag)}
      ${this.codeGeneratorUtilsService.addExtraDirectives(field, extraDirectives)}
      ></mat-icon>`
    }
    return str;
  }
  private getObj(objId) {
    return {
      id: objId,
      type: "menu",
      label: "Menu",
      value: null,
      class: "",
      menu: "menu",
      draggable: false,
      dir: "ltr",
      dirname: null,
      icon: null,
      autofocus: false,
      hidden: false,
      customId: objId,
      customName: "menu" + objId,
      formControl: "menu" + objId,
      suffixMessage: null,
      prefixMessage: null,
      hintLabel: null,
      disableMenuItem: false,
      role: "menuitem",
      menuType: false,
      tags: this.getTags(),
      hasBackdrop: true,
      matMenuTriggerData: false,
      menuOpen: false,
      xPosition: "after",
      yPosition: "below",
      options: [],
      matMenuTriggerFor: "menu",
      tagEvent: "MatMenuTrigger",
      tagStyle: "MatMenu",
      behavior: [
        {
          name: "draggable",
          type: "checkbox",
          label: "Draggable",
          value: false,
          changeableKey: "draggable",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },

        {
          name: "autofocus",
          type: "checkbox",
          label: "Autofocus",
          value: false,
          changeableKey: "autofocus",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },
        {
          name: "hidden",
          type: "checkbox",
          label: "Hidden",
          value: false,
          changeableKey: "hidden",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "behavior",
          variable: { ...defaultVariableData },
        },
      ],

      sideBarToolData: {
        image: "menu",
        label: "Menu",
      },
      properties: [
        {
          name: "menuType",
          type: "checkbox",
          label: "Menu-Icons",
          value: false,
          changeableKey: "menuType",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProps",
          variable: { ...defaultVariableData },
        },        
        {
          name: "menuOpen",
          type: "checkbox",
          label: "MenuOpen",
          value: false,
          changeableKey: "menuOpen",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "selectedProps",
          variable: { ...defaultVariableData },
        },
        {
          name: "menuClosed",
          value: {
            name: null,
            arguments: {},
          },
          label: "MenuClosed",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "menuClosed",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "menuTriggerEvent",
        },
        {
          name: "menuOpened",
          value: {
            name: null,
            arguments: {},
          },
          label: "MenuOpened",
          type: "events",
          inputType: "text",
          linkVariable: false,
          changeableKey: "menuOpened",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "menuTriggerEvent",
        },
        {
          name: "matMenuTriggerRestoreFocus",
          value: false,
          label: "Restore Focus",
          type: "checkbox",
          linkVariable: true,
          changeableKey: "matMenuTriggerRestoreFocus",
          id: objId,
          from: "rightSideBar",
          propType: "selectedProps",
          variable: { ...defaultVariableData },
        },
        {
          name: "backdropClass",
          value: null,
          label: "Backdrop Class",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "backdropClass",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matMenuProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "panelId",
          value: null,
          label: "Panel Id",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "panelId",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matMenuProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "overlayPanelClass",
          value: null,
          label: "Panel Class",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "overlayPanelClass",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: "matMenuProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "hasBackdrop",
          type: "checkbox",
          label: "Has Backdrop",
          value: true,
          changeableKey: "hasBackdrop",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matMenuProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "overlapTrigger",
          value: false,
          label: "OverlapTrigger",
          type: "checkbox",
          linkVariable: true,
          changeableKey: "overlapTrigger",
          id: objId,
          from: "rightSideBar",
          propType: "matMenuProp",
          variable: { ...defaultVariableData },
        },
        {
          name: "xPosition",
          value: "after",
          label: "xPosition",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "xPosition",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          propType: "matMenuProp",
          options: ["after", "before"],
        },
        {
          name: "yPosition",
          value: "below",
          label: "yPosition",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "yPosition",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          propType: "matMenuProp",
          options: ["below", "above"],
        },
        {
          name: "role",
          value: "menuitem",
          label: "Role",
          type: "select",
          inputType: "text",
          linkVariable: false,
          changeableKey: "role",
          id: objId,
          readonly: false,
          from: "rightSideBar",
          propType: "matMenuItemProps",
          options: ["menuitem", "menuitemcheckbox", "menuitemradio"],
        },
        {
          name: "menuIterateNode",
          value: [],
          label: "Menu Iterate Node",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "menuIterateNode",
          id: objId,
          from: "rightSideBar",
          readonly: true,
          formArray: false,
          propType: "matMenuItemProps",
          variable: { ...defaultVariableData },
        },
        {
          name: "optionDisplayItemKey",
          value: [],
          label: "Item Display Value",
          linkVariable: true,
          type: "input",
          inputType: "text",
          changeableKey: "optionDisplayItemKey",
          id: objId,
          from: "rightSideBar",
          readonly: false,
          formArray: false,
          propType: "matMenuItemProps",
          variable: { ...defaultVariableData },
        },
        {
          id: objId,
          name: 'icon',
          label: 'Mat-Icon',
          changeableKey: 'iconButton',
          value: null,
          propType: 'matMenuItemProps',
          linkVariable: true,
          tag: "IconButton",
          type: 'input',
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        {
          id: objId,
          name: 'postIcon',
          label: 'Mat-Right-Icon',
          changeableKey: 'postIconButton',
          value: null,
          propType: 'matMenuItemProps',
          linkVariable: true,
          type: 'input',
          tag: "PostIconButton",
          inputType: 'text',
          readonly: false,
          list: 'simple',
          from: "rightSideBar",
          variable: { ...defaultVariableData }
        },
        {
          name: "disabled",
          type: "checkbox",
          label: "Disabled",
          value: false,
          changeableKey: "disabled",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matMenuItemProps",
          variable: { ...defaultVariableData },
        },
        {
          name: "disableripple",
          type: "checkbox",
          label: "Disable Ripple",
          value: false,
          changeableKey: "disableripple",
          linkVariable: true,
          from: "rightSideBar",
          id: objId,
          propType: "matMenuItemProps",
          variable: { ...defaultVariableData },
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "MatMenu",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatMenuTrigger", tagName: "mat-menu-trigger" },
            { tagLabel: "MatMenu", tagName: "mat-menu" },
            { tagLabel: "MatMenuItem", tagName: "mat-menu-item" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Styles for tag",
          value: "MatMenu",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatMenuTrigger", tagName: "mat-menu-trigger" },
            { tagLabel: "MatMenu", tagName: "mat-menu" },
            { tagLabel: "MatMenuItem", tagName: "mat-menu-item" },
          ],
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "MatMenuTrigger",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: "item.tagLabel",
          optionDisplayKey: "item.tagName",
          options: [
            { tagLabel: "MatMenuTrigger", tagName: "mat-menu-trigger" },
            { tagLabel: "MatMenu", tagName: "mat-menu" },
            { tagLabel: "MatMenuItem", tagName: "mat-menu-item" },
          ],
        },
      ],
      accessibility: [
        {
          name: "ariaDescribedby",
          value: null,
          label: "Aria Describedby",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ariaDescribedby",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "ariaFrom",
          variable: { ...defaultVariableData },
        },
        {
          name: "ariaLabel",
          value: null,
          label: "Aria Label",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ariaLabel",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "ariaFrom",
          variable: { ...defaultVariableData },
        },
        {
          name: "ariaLabelledby",
          value: null,
          label: "Aria Labelledby",
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: "ariaLabelledby",
          id: objId,
          from: "rightSideBar",
          options: [],
          propType: "ariaFrom",
          variable: { ...defaultVariableData },
        },
      ],
    };
  }
  getRenderingProps = () => {
    return [
      "matFormFieldColor",
      "styleMatHint",
      "classMatHint",
      "label",
      "dirname",
      "disableripple",
      "draggable",
      "hidden",
      "translate",
      "menuType",
      "disableMenuItem",
      "optionDisplayItemKey",
      "autofocus",
      "dir",
      "disabled",
      "lang",
      "inputType",
      "menuOpen",
      "formControl",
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
      "selectedValueKey",
      "optionDisplayKey",
      "role",
      "ariaLabel",
      "ariaLabelledby",
      "ariaDescribedby",
      "overlapTrigger",
      "backdropClass",
      "panelId",
      "overlayPanelClass",
      "hasBackdrop",
      "options",
      "menuIterateNode",
      "direction",
      "matMenuTriggerRestoreFocus",
      "menu",
      "matMenuTriggerData",
      "styleMatMenu",
      "classMatMenu",
      "matMenuTriggerFor",
      "styleMatMenuitem",
      "classMatMenuItem",
      "icon",
      "iconButton",
      "postIcon",
      "postIconButton",
      "iconPostIconButton",
    ]
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconButton'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'PostIconButton'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  };

  getClasses(id: string): string[] {
    let classes: string[] = [
      "matTrigger-",
      "matMenu-",
      "matMenuItem-",
      "item-",
      "button-btnIcon-",
      "button-btnRightIcon-"
    ]
    return classes.map(cls => { return cls + id });
  }
}
