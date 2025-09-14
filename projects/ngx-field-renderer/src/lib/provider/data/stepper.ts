import { widgetBaseClass } from "./widgetBaseClass";

export class StepperWidget{
    
    public static getStepperObj(objId,widgetService) {
      return {
          id: objId,
          name: "stepper",
          type: "stepper",
          fxFlex:"0",
          from: "",
          formField:true,
          tagEvent:"MatStepper",
          sideBarToolData: {
            image: "table_chart",
            label: "Stepper/ Wizard"
          },
          properties: [
            {
              name: "tagStyle",
              type: "select",
              label: "Styles for tag",
              value: "MatStepper",
              changeableKey: "tagStyle",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "styleChangerProp",
              selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
              options:[{tagLabel:"MatStepper",tagName:"Mat-stepper"}]
            },
            {
              name: "tagEvent",
              type: "select",
              label: "Events for tag",
              value: "MatStepper",
              changeableKey: "tagEvent",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "eventChangerProp",
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              options:[{ tagLabel: "MatStepper", tagName: "Mat-stepper" },]
            },
            {
              name: "tagGlobal",
              type: "select",
              label: "Global props for tag",
              value: "MatStepper",
              changeableKey: "tagGlobal",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "globalChangerProp",
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              options:[{ tagLabel: "MatStepper", tagName: "Mat-stepper" },]
            },
            {
              name: "tagFlex",
              type: "select",
              label: "Flex Child for tag",
              value: "MatStepper",
              changeableKey: "tagFlex",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: "flexChangerProp",
              selectedValueKey: 'item.tagLabel',
              optionDisplayKey:'item.tagName',
              options:[{ tagLabel: "MatStepper", tagName: "Mat-stepper" },]
            },
            {
              name: "stepper",
              type: "button",
              class: "bg-color",
              id: objId,
              color: "primary",
              label: "Add a Step",
              from: "rightSideBar",
              propType: "matStepperProps",
              matStepperNext:false,
              matStepperPrevious:false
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
              propType: 'generalEvent'
            },
            {
              name: "selectionChange",
              value:{
                name:null,
                arguments:{
                  
                }
              },
              label: "selectionChange",
              type: "events",
              inputType: "text",
              linkVariable: false,
              changeableKey: "selectionChange",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: 'generalEvent'
            },
            
          ],
          value: [
            widgetService.getStepObj(objId+2)
          ],
        accessibility:[]
      };
    }
    public static getTags(){
      return {
        matStepper :{
          cssClassName:".matStepper-",
          type: "container",
          tagName: "",
        }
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
              "color",
              "disableripple",
              "labelPosition",
              "linear",
              "orientation",
              "selected",
              "selectedIndex"              
            ]
            .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
            .concat(widgetBaseClass.getEventAttributes(this.getTags()))
            .concat(widgetBaseClass.getFlexAttributes(this.getTags()))      
            .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));      
    }
  }