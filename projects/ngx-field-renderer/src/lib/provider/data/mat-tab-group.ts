import { defaultVariableData } from "./attributes.service";
import { StyleService } from "./styles.service";
import { widgetBaseClass } from "./widgetBaseClass";

export class tabGroupWidget{

    public static getTabGroupObj(objId) {
      return {
          id: objId,
          name: "tabGroup",
          type: "tabGroup",
          from: "",
          fxFlex:0,
          tabPanel:"matTabPanel-"+objId,
          panelId:objId,
          tabOrNav:"tabGroup",
          formField:true,
          disableRipple:false,
          tagEvent: 'TabGroup',
          customId:objId,
          animationDuration:null,
          tagStyle:"TabGroup",
          sideBarToolData: {
            image: "tab",
            label: "Tabs"
          },
          properties: [
            {
              name: "tabOrNav",
              type: "radioButton",
              label: "tabOrNav",
              value: "tabGroup",
              changeableKey: "tabOrNav",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "selectiveProperty",
              options: ["tabGroup", "tabNav"],
            },
            {
              name: "tabGroup",
              type: "button",
              class: "bg-color-tab",
              id: objId,
              color: "primary",
              label: "Add a Tab",
              from: "rightSideBar",
              propType: "tabGroupProps",
              matStepperNext:false,
              matStepperPrevious:false
            },
            {
              name: "tabNav",
              type: "button",
              id: objId,
              class:"bg-color-nav",
              color: "primary",
              label: "Add a Nav_Tab",
              from: "rightSideBar",
              propType: "navGroupProps",
              matStepperNext:false,
              matStepperPrevious:false
            },
            {
              name: "tagStyle",
              type: "select",
              label: "Styles for tag",
              value: "TabGroup",
              changeableKey: "tagStyle",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "styleChangerProp",
              selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
              options:[{tagLabel:"TabGroup",tagName:"Mat-tab-group"} ,{tabLabel:"TabNav",tagName:"Mat-tab-nav"}]
            },
            {
              name: "tagGlobal",
              type: "select",
              label: "Global props for tag",
              value: "TabGroup",
              changeableKey: "tagGlobal",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              propType: "globalChangerProp",
              options:[
                { tagLabel: "TabGroup", tagName: "Mat-tab-group" },
                { tagLabel: "TabNav", tagName: "Mat-tab-nav-group" },
              ]
            },
            {
              name: "tagEvent",
              type: "select",
              label: "Events for tag",
              value: "TabGroup",
              changeableKey: "tagEvent",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              propType: "eventChangerProp",
              options:[
                { tagLabel: "TabGroup", tagName: "Mat-tab-group" },
                { tagLabel: "TabNav", tagName: "Mat-tab-nav-group" },
              ]
            },
            {
              name: "tagFlex",
              type: "select",
              label: "Flex Child for tag",
              value: "TabGroup",
              changeableKey: "tagFlex",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              propType: "flexChangerProp",
              options:[
                { tagLabel: "TabGroup", tagName: "Mat-tab-group" },
                { tagLabel: "TabNav", tagName: "Mat-tab-nav-group" },
              ]
            },
            {
              name: "animationDone",
              value:{
                name:null,
                arguments:{
                  
                }
              },
              label: "animationDone",
              type: "events",
              inputType: "text",
              linkVariable: false,
              changeableKey: "animationDone",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: 'tabGroupEvent'
          },
            {
              name: "focusChange",
              value:{
                name:null,
                arguments:{
                  
                }
              },
              label: "focusChange",
              type: "events",
              inputType: "text",
              linkVariable: false,
              changeableKey: "focusChange",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: 'tabGroupEvent'
          },
            {
              name: "selectedIndexChange",
              value:{
                name:null,
                arguments:{
                  
                }
              },
              label: "selectedIndexChange",
              type: "events",
              inputType: "text",
              linkVariable: false,
              changeableKey: "selectedIndexChange",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: 'tabGroupEvent'
          },
            {
              name: "selectedTabChange",
              value:{
                name:null,
                arguments:{
                  
                }
              },
              label: "selectedTabChange",
              type: "events",
              inputType: "text",
              linkVariable: false,
              changeableKey: "selectedTabChange",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: 'tabGroupEvent'
          },
          ],
          value: [],
        
      };
    }
    public static getTags() {
      return {
        tabGroup: {
          cssClassName: ".tabGroup-",
          type: "container",
          tagName: "",
        },
        tabNav: {
          cssClassName: ".tabNav-",
          type: "container",
          tagName: "TabNav",
        },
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
              "tabOrNav",
              "color",
              "disableRipple",
              "animationDuration",
              "backgroundColor",
              "contentTabIndex",
              "disablePagination",
              "dynamicHeight",
              "headerPosition",
              "selectedIndex",
              "preserveContent",
              "defaultColor",
              "matAlignTabs",
              "matStretchTabs",
              "animationDone",
              "selectedIndexChange",
              "selectedTabChange",
              "focusChange",
              "indexFocused",
              "selectFocusedIndex",
              "classTabNav",
              "styleTabNav"
            ]
            .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
            .concat(widgetBaseClass.getEventAttributes(this.getTags()))
            .concat(widgetBaseClass.getFlexAttributes(this.getTags()))      
            .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));      
    }
  }