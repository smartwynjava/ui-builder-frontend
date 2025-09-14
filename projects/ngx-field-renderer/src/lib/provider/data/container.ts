import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';


export class ContainerWidget {
    public static getContainerObj(objId,widgetType, sidebarImage, sidebarLabel) {
        return { 
            type: widgetType,
            sideBarToolData: {
                image: sidebarImage,
                label: sidebarLabel
            },
            formField: true,
            id: objId,
            customId: null,
            customName: null,
            value: [],
            width: "unset",
            height: "unset",
            fxLayout: "row normal",
            fxLayoutDir: "row",
            fxLayoutAlignh: undefined,
            fxLayoutAlignv: undefined,
            fxFill: true,
            class:undefined,
            fxLayoutGap: 0,
            fxFlex: undefined,
            fxFlexOffset: undefined,
            fxFlexAlign: undefined,
            fxFlexOrder: undefined,
            wrapping: "",
            properties:[
                {
                    name: "tagStyle",
                    type: "select",
                    label: "Styles for tag",
                    value: "FlexLayout",
                    changeableKey: "tagStyle",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    propType: "styleChangerProp",
                    selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
                    options:[this.getTagValue(widgetType)]
                  },
                {
                    name: "tagEvent",
                    type: "select",
                    label: "Events for tag",
                    value: this.getTagValue(widgetType),
                    changeableKey: "tagEvent",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    propType: "eventChangerProp",
                    options:[this.getTagValue(widgetType)]
                  },
            ]
        }
    }
    public static getTags(widgetType){
        return {
          flexLayout :{
            cssClassName:this.getClassValue(widgetType),
            type: "container",
            tagName: "",
          },
        }
      }
      static getTagValue(widgetType) {
        if (widgetType == 'flexLayout') {
            return {tagLabel:"FlexLayout",tagName:"div"};
        }
    }
    static getClassValue(widgetType) {
       return `.${widgetType}-`;
    }
    public static getRenderingProps(widgetType){
      if(widgetType=='flexLayout'){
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
          "fxLayoutAlign"
        ]
        .concat(widgetBaseClass.getStyleAttributes(this.getTags(widgetType)))
        .concat(widgetBaseClass.getEventAttributes(this.getTags(widgetType)))
        .concat(widgetBaseClass.getFlexAttributes(this.getTags(widgetType)));
      }
    }
   
}
