import { defaultVariableData } from "./attributes.service";
import { widgetBaseClass } from "./widgetBaseClass";

export class AccordionWidget{
    public static getAccordionObj(objId) {
      return {
          id: objId,
          name: "accordion",
          type: "accordion",
          from: "",
          formField: true,
          
          sideBarToolData: {
            image: "check_box_outline_blank",
            label: "Accordion"
          },
          properties: [
          {
            name: "tagStyle",
            type: "select",
            label: "Styles for tag",
            value: "Accordion",
            changeableKey: "tagStyle",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
            propType: "styleChangerProp",
            options:[{tagLabel:"Accordion",tagName:"Mat-accordion"}]
          },
          {
            name: "tagEvent",
            type: "select",
            label: "Events for tag",
            value: "Accordion",
            changeableKey: "tagEvent",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
            propType: "eventChangerProp",
            options:[{ tagLabel: "Accordion", tagName: "Mat-accordion" },]
          },
        ],
          value: [],
          accessibility:[]
        
      };
    }
    public static getTags(){
      return {
        accordion :{
          cssClassName:".accordion-",
          type: "container",
          tagName: "",
        },
    }
  }
  public static getRenderingProps(){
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
            "displayMode",
            "hideToggle",
            "multi",
            "togglePosition",
            "hideToggle"
          ]
          .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
          .concat(widgetBaseClass.getEventAttributes(this.getTags()))
          .concat(widgetBaseClass.getFlexAttributes(this.getTags()));      
  }
}