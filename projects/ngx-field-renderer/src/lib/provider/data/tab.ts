import { defaultVariableData } from "./attributes.service";
import { StyleService } from "./styles.service";
import { widgetBaseClass } from "./widgetBaseClass";

export class tabWidget{

    public static getTabObj(objId) {
      return {
          id: objId,
          name: "tab",
          type: "tab",
          from: "",
          formField:false,
          textLabel:null,
          disabled:false,
          childType:"tab",
          tagStyle:'MatTab',
          tagEvent:'MatTab',
          tagGlobal:'MatTab',
          customId:objId,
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
                variable:{...defaultVariableData}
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
                variable:{...defaultVariableData}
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
                variable:{...defaultVariableData}
            },
            {
                name: "textLabel",
                type: "input",
                inputType:"text",
                label: "textLabel",
                value: null,
                changeableKey: "textLabel",
                linkVariable: true,
                from: "rightSideBar",
                readonly:false,
                id: objId,
                propType: "matTabProps",
                variable:{...defaultVariableData}
            },
            {
                name: "bodyClass",
                type: "input",
                inputType:"text",
                label: "Body Class",
                value: null,
                changeableKey: "bodyClass",
                linkVariable: true,
                from: "rightSideBar",
                readonly:false,
                id: objId,
                propType: "matTabProps",
                variable:{...defaultVariableData}
            },
            {
                name: "labelClass",
                type: "input",
                inputType:"text",
                label: "Label Class",
                value: null,
                changeableKey: "labelClass",
                linkVariable: true,
                from: "rightSideBar",
                readonly:false,
                id: objId,
                propType: "matTabProps",
                variable:{...defaultVariableData}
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
              propType: "selectedProps",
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
            optionDisplayKey:'item.tagName',
              options:[{tagLabel:"Anchor",tagName:"a"}]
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
              optionDisplayKey:'item.tagName',
              options:[{tagLabel:"Anchor",tagName:"Anchor/Mat-tab-link"}],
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
              optionDisplayKey:'item.tagName',
              options:[
                {tagLabel:"Anchor",tagName:"Anchor/Mat-tab-link"},
                {tagLabel:"MatTab",tagName:"Mat-tab"}
              ],
            },
            {
              name: "tagFlex",
              type: "select",
              label: "Flex Child for tag",
              value: "MatTab",
              changeableKey: "tagFlex",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "flexChangerProp",
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              options:[
                {tagLabel:"Anchor",tagName:"Anchor/Mat-tab-link"},
                {tagLabel:"MatTab",tagName:"Mat-tab"}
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
    public static getTags() {
      return {
     
        anchor: {
          cssClassName: ".nav-anchor-",
          type: "simple",
          tagName: "Anchor",
        },
        matTab:{
          tagName:"",
        }
      };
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
  }