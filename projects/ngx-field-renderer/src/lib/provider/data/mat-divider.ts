import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class MatDividerWidget{
  public static getMatDividerObj(objId) {
    return {
      id: objId,
      customId:objId,
      name: "divider",
      type: "divider",
      inset: false,
      vertical: false,
      fxFlex:"0",
      width:200,
      height:25,
      backgroundcolor:"#e8e8e8",
      formField: true,
      validation: [
      ],
      sideBarToolData: {
        image: "horizontal_rule",
        label: "Divider"
      },
      properties: [

        {
          name: "inset",
          type: "checkbox",
          value: false,
          label: "Inset",
          linkVariable: true,
          changeableKey: "inset",
          id: objId,
          from: "rightSideBar",
          propType: "matDividerProp",
          variable:{...defaultVariableData}
        },
        {
          name: "vertical",
          type: "checkbox",
          value: false,
          label: "Vertical",
          linkVariable: true,
          changeableKey: "vertical",
          id: objId,
          from: "rightSideBar",
          propType: "matDividerProp",
          variable:{...defaultVariableData}
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Divider",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
          options:[{tagLabel:"Divider",tagName:"Mat-divider"}]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Divider",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          propType: "eventChangerProp",
          options:[{ tagLabel: "Divider", tagName: "Mat-divider" },]
        },
      ],
      behavior: [
      ],
      accessibility:[]
    };
  }
  public static getTags() {
    return {
      divider: {
        cssClassName: ".divider-",
        type: "simple",
        tagName: "",
      },
    };
  }
  public static getRenderingProps(){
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
      "readonly",
      //widget attributes
      "inset",
      "vertical",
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
}
