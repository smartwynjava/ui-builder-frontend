import { Injectable } from '@angular/core';
import { IWidget } from '../IWidget';
import { AttributeService, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, defaultVariableData } from '../attributes.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { StyleService } from '../styles.service';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { PROPERTY_TYPES } from '../../materialDataObj';

export enum HeadingEnum {
    H1 = "h1",
    H2 = "h2",
    H3 = "h3",
    H4 = "h4",
    H5 = "h5",
    H6 = "h6",
    Span = "span",
    P = "p",
}
@Injectable({ providedIn: "root" })
export class HeadingWidget implements IWidget {
    constructor(
        private styleService: StyleService,
        private attributeService: AttributeService,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    ) { }
    getWidgetObj = (objId, heading?: HeadingEnum) => {
        const globalAttributes = [
            GlobalAttributeName.HIDDEN,
            GlobalAttributeName.DRAGGABLE,
            GlobalAttributeName.AUTOFOCUS,
            GlobalAttributeName.NG_IF,
            GlobalAttributeName.CUSTOM_ID,
            GlobalAttributeName.CUSTOM_LABEL,
            GlobalAttributeName.TITLE,
            GlobalAttributeName.DIR,
            GlobalAttributeName.ACCESS_KEY,
            GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
            GlobalAttributeName.TABINDEX,
            GlobalAttributeName.DIRNAME,
            GlobalAttributeName.FORM, GlobalAttributeName.LANG
        ];
        const formAttributes = [MatFormFieldAttributeName.TEMP_REF];
        const defaultValues = [];
        defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;

        const headingObj: any = {
            ...this.getHeadingObj(objId, heading),
            id: objId, // Already in object?
            ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
        }
        const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
        const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formAttributes, objId);
        const tags = this.getTags(heading)
        for (let index = 0; index < globalAttributesObjectArray.length; index++) {
            const element = globalAttributesObjectArray[index];
            if (element.name === "customId") {
                element.value = objId;
            }
        }

        headingObj.properties = [
            ...headingObj.properties,
            ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
            ...formAttributesObjectArray,
            ...(this.styleService.getTagEvents(objId, tags) as []),
            ...(this.styleService.getFlexLayoutStyles(objId, '', `.${heading}-`, "") as []),
            // ...(this.attributeService.getGlobalTags(objId,tags) as []),
            ...(this.attributeService.getBadgeProps(objId, tags) as []),
            ...(this.attributeService.getTooltipProps(objId, tags) as []),

        ];
        headingObj.textWidgets = true;
        PROPERTY_TYPES.forEach(prop => {
            headingObj[prop]?.forEach(element => {
                if (element.changeableKey == 'templateRef') {
                    element.propType = 'headingProps'
                }
                element.variable = { ...defaultVariableData };
            });
        });
        return headingObj;
    }
    getPanels(value?: string) {
        return [
            {
                name: this.codeGeneratorUtilsService.titleCase(value),
                propType: 'headingProps',
                value: [],
            },
            {
                name: "Mat Tooltip",
                propType: "matTooltipProp",
                value: [],
                tag: "Tooltip",
                hidden: false,
            },
            {
                name: "Mat Badge",
                propType: "matBadgeProp",
                value: [],
                tag: "Badge",
                hidden: false,
            },
            {
                name: 'General',
                propType: 'attribute',
                value: [],
            },
        ]
    }
    getWidgetForSideBar(objId, name?: any) {
        return {
            sideBarToolData: {
                image: this.getIcon(name),
                label: name
            },
            textWidgets: true,
            type: name,
            id: objId
        }
    }
    getCode(field, heading: HeadingEnum) {
            if (field.iconInformation && HeadingEnum.Span) {
                return `<span class="cdk-visually-hidden">${field.iconInformation}</span>`
            }
            else {
                return `<${heading}
      class="${field.type}-${field.id} ${field.class ? field.class : ''} "
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlex")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOrder")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexOffset")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexFill")}
      ${this.flexPropertiesCodeGeneratorService.addFlexResponsiveProps(field, "fxFlexAlign")}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
      ${this.codeGeneratorUtilsService.addNgIf(field)}
      ${this.codeGeneratorUtilsService.addIdAttr(field)}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'title', 'properties', 'title')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'spellcheck', 'properties', 'spellcheck')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'tabindex', 'properties', 'tabindex')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dir', 'properties', 'dir')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'dirname', 'properties', 'dirname')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'form', 'properties', 'form')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'lang', 'properties', 'lang')}
      ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'accessKey', 'properties', 'accessKey')}
      ${this.codeGeneratorUtilsService.addDataAttr(field)}
      ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.codeGeneratorUtilsService.addMatBadgeAttr(field)}
        ${this.codeGeneratorUtilsService.addTooltipAttr(field)}
        >${field.text}
        </${heading}>`
            }
    }
    public getHeadingObj(objId, heading: HeadingEnum) {
        return {
            id: objId,
            customId: objId,
            name: heading,
            type: heading,
            displayName: heading == "p" ? "Paragraph" : heading,
            ariaHidden: heading,
            ariaLabel: heading,
            text: this.getTextValue(heading),
            matBadgeSize: 'medium',
            matBadge: null,
            matBadgeColor: 'primary',
            matBadgePosition: "after",
            matBadgeOverlap: false,
            matbadgehidden: false,
            matBadgeDisabled: false,
            matBadgeDescription: null,
            matTooltipDisabled: false,
            matTooltipHideDelay: 100,
            matTooltip: '',
            matTooltipPosition: 'below',
            matTooltipPositionAtOrigin: false,
            matTooltipShowDelay: 100,
            matTooltipClass: '',
            matTooltipTouchGestures: 'auto',
            sideBarToolData: {
                image: this.getIcon(heading),
                label: heading
            },
            properties: [
                {
                    name: "text",
                    value: this.getTextValue(heading),
                    label: "text",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "text",
                    id: objId,
                    from: "rightSideBar",
                    propType: "headingProps",
                    variable: { ...defaultVariableData }
                },
                {
                    name: "tagStyle",
                    type: "select",
                    label: "Styles for tag",
                    value: this.getTagValue(heading),
                    changeableKey: "tagStyle",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    propType: "styleChangerProp",
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    options: [this.getTagValue1(heading)]
                },
                {
                    name: "tagEvent",
                    type: "select",
                    label: "Event for tag",
                    value: this.getTagValue(heading),
                    changeableKey: "tagEvent",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    propType: "eventChangerProp",
                    options: [this.getTagValue(heading)]
                },
            ]
        }
    }
    public getTextValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "Paragraph";
        } else if (heading === HeadingEnum.Span) {
            return "Text";
        } else {
            return "heading" + heading?.substr(1, 1);
        }
    }
    public getTagValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "P";
        } else if (heading === HeadingEnum.Span) {
            return "Span";
        } else {
            return "H" + heading?.substr(1, 1);
        }
    }
    public getTagValue1(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return { tagLabel: "P", tagName: "P" };
        } else if (heading === HeadingEnum.Span) {
            return { tagLabel: "Span", tagName: "Span" };
        } else {
            return { tagLabel: "H" + heading?.substr(1, 1), tagName: "H" + heading?.substr(1, 1) };
        }
    }
    public getClassValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return ".p-";
        } else if (heading === HeadingEnum.Span) {
            return ".span-";
        } else {
            return ".h" + heading?.substr(1, 1) + "-";
        }
    }
    public getIcon(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "segment";
        } else if (heading === HeadingEnum.Span) {
            return "description";
        } else {
            return "format_color_text";
        }
    }
    public getTags(heading?: HeadingEnum) {
        return {
            heading: {
                cssClassName: this.getClassValue(heading),
                type: "simple",
                tagName: "",
            },
        };
    }
    public getRenderingProps(heading: HeadingEnum) {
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
            "text",
            "displayName",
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
            "matBadgeSize",
            "matBadge",
            "matBadgeColor",
            "matBadgePosition",
            "matBadgeOverlap",
            "matbadgehidden",
            "matBadgeDisabled",
            "matBadgeDescription",
            "matTooltipDisabled",
            "matTooltipHideDelay",
            "matTooltip",
            "matTooltipPosition",
            "matTooltipPositionAtOrigin",
            "matTooltipShowDelay",
            "matTooltipClass",
            "matTooltipTouchGestures",
        ]
            .concat(widgetBaseClass.getEventAttributes(this.getTags(heading)))
            .concat(widgetBaseClass.getStyleAttributes(this.getTags(heading)))
            .concat(widgetBaseClass.getFlexAttributes(this.getTags(heading)));
    }
}