import { Injectable } from '@angular/core';
import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';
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
@Injectable()
export class HeadingWidget {
    public static getHeadingObj(objId, heading: HeadingEnum) {

        return {
            id: objId,
            customId:objId,
            name: heading,
            type: heading,
            displayName:heading=="p"?"Paragraph":heading,
            ariaHidden: heading,
            ariaLabel: heading,
            fxFlex:"0",
            text: this.getTextValue(heading),
            ngIF:null,
            sideBarToolData: {
                image: this.geticon(heading),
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
                    optionDisplayKey:'item.tagName',
                    options:[this.getTagValue1(heading)]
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
                    options:[this.getTagValue(heading)]
                  },
            ]
        }
    }
    static getTextValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "Paragraph";
        } else if (heading === HeadingEnum.Span) {
            return "Text";
        } else {
            return "heading" + heading.substr(1, 1);
        }
    }
    static getTagValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "P";
        } else if (heading === HeadingEnum.Span) {
            return "Span";
        } else {
            return "H" + heading.substr(1, 1);
        }
    }
    static getTagValue1(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return {tagLabel:"P",tagName:"P"};
        } else if (heading === HeadingEnum.Span) {
            return {tagLabel:"Span",tagName:"Span"};
        } else {
            return {tagLabel:"H"+heading.substr(1, 1),tagName:"H"+heading.substr(1, 1)};
        }
    }
    static getClassValue(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return ".p-";
        } else if (heading === HeadingEnum.Span) {
            return ".span-";
        } else {
            return ".h" + heading.substr(1, 1) + "-";
        }
    }
    static geticon(heading: HeadingEnum) {
        if (heading === HeadingEnum.P) {
            return "segment";
        } else if (heading === HeadingEnum.Span) {
            return "description";
        } else {
            return "format_color_text";
        }
    }
    public static getTags(heading:  HeadingEnum) {
        return {
          heading: {
            cssClassName: this.getClassValue(heading),
            type: "simple",
            tagName: "",
          },
        };
      }
      public static getRenderingProps(heading: HeadingEnum){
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
        ]
        .concat(widgetBaseClass.getEventAttributes(this.getTags(heading)))
        .concat(widgetBaseClass.getStyleAttributes(this.getTags(heading)))
        .concat(widgetBaseClass.getFlexAttributes(this.getTags(heading)));
      }
}