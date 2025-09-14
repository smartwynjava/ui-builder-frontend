import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class MatSlideToggleWidget{
    public static getMatSlideToggleObj(objId) {
        return {

            name: "toggle",
            type: "toggle",
            label: "Slide me!",
            id: objId,
            checked: false,
            color: 'accent',
            fontColor: null,
            fontSize: null,
            lineHeight: null,
            height: null,
            matFormFieldColor: "accent",
            formField: true,
            tagStyle: "Toggle",
            class: "",
            tagEvent:"Toggle",
            tagGlobal:"Toggle",
            customName: "toggle" + objId,
            formControl: "toggle" + objId,
            validation: [
              {
                name: "required",
                type: "checkbox",
                label: "Required",
                value: false,
                // changeableKey: "required",
                linkVariable: false,
                from: "rightSideBar",
                id: objId,
                propType: "validation",
                addToValidators: true
              },
              {
                name: "required-message",
                value: "",
                label: "Required error Message",
                type: "input",
                inputType: "text",
                linkVariable: false,
                // changeableKey: "label",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: "validation",
                addToValidators: false
              }
            ],
            sideBarToolData: {
              image: "toggle_on",
              label: "Toggle"
            },
            properties: [
              {
                name: "formControl",
                value:"toggle" + objId,
                label: "formControl",
                type: "input",
                inputType: "text",
                linkVariable: false,
                changeableKey: "formControl",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: "attribute",
              },
              {
                name: "toggleChange",
                value:{
                  name:null,
                  arguments:{
                    
                  }
                },
                label: "toggleChange",
                type: "events",
                inputType: "text",
                linkVariable: false,
                changeableKey: "toggleChange",
                id: objId,
                haveArguments: false,
                from: "rightSideBar",
                options: [],
                propType: 'toggleEvent',
            },
              {
                name: "changeT",
                value:{
                  name:null,
                  arguments:{
                    
                  }
                },
                label: "Change",
                type: "events",
                inputType: "text",
                linkVariable: false,
                changeableKey: "changeT",
                id: objId,
                haveArguments: false,
                from: "rightSideBar",
                options: [],
                propType: 'toggleEvent',
            },
              {
                name: "label",
                value: "Slide me!",
                label: "Label",
                type: "input",
                inputType: "text",
                changeableKey: "label",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: "matSlideToggleProps",
                linkVariable: true,
                variable:{...defaultVariableData}
              },
              {
                name: "matFormFieldColor",
                value: "accent",
                label: "slide color",
                type: "select",
                inputType: "text",
                changeableKey: "matFormFieldColor",
                id: objId,
                from: "rightSideBar",
                options: [null,"primary", "accent", "warn"],
                propType: "matSlideToggleProps",
                linkVariable: true,
                variable:{...defaultVariableData}
              },
              {
                name: "disabled",
                type: "checkbox",
                label: "Disabled",
                value: false,
                changeableKey: "disabled",
                from: "rightSideBar",
                id: objId,
                propType: "matSlideToggleProps",
                linkVariable: true,
                variable:{...defaultVariableData}
              },
              {
                name: "disableripple",
                type: "checkbox",
                label: "Disable ripple",
                value: false,
                changeableKey: "disableripple",
                linkVariable: true,
                from: "rightSideBar",
                id: objId,
                propType: "matSlideToggleProps",
                variable:{...defaultVariableData}
              },
           
              {
                name: "checked",
                type: "checkbox",
                label: "Checked",
                value: false,
                changeableKey: "checked",
                from: "rightSideBar",
                id: objId,
                propType: "matSlideToggleProps",
                linkVariable: true,
                variable:{...defaultVariableData}
               
              },
              {
                name: "labelPosition",
                value: "after",
                label: "Label Position",
                type: "select",
                inputType: "text",
                linkVariable: true,
                changeableKey: "labelPosition",
                id: objId,
                from: "rightSideBar",
                options: ["before", "after"],
                propType: "matSlideToggleProps",
                variable: {
                  variableType:"",
                  variableData: "",
                  apiUrl: "",
                  requestType: "",
                  variableName: "",
                  serviceName: "",
                  methodName: "",
                  parameter: ""
                }
              },
              {
                name: "tagStyle",
                type: "select",
                label: "Styles for tag",
                value: "Toggle",
                changeableKey: "tagStyle",
                linkVariable: false,
                from: "rightSideBar",
                id: objId,
                propType: "styleChangerProp",
                selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
                options:[{tagLabel:"Toggle",tagName:"Mat-slide-toggle"},{tagLabel:"Span",tagName:"Span"}, {tagLabel:"Error",tagName:"Mat-error"}]
              },
              {
                name: "tagEvent",
                type: "select",
                label: "Events for tag",
                value: "Toggle",
                changeableKey: "tagEvent",
                linkVariable: false,
                from: "rightSideBar",
                id: objId,
                selectedValueKey: 'item.tagLabel',
                optionDisplayKey:'item.tagName',
                propType: "eventChangerProp",
                options: [
                  { tagLabel: "Toggle", tagName: "Mat-slide-toggle" },
                  { tagLabel: "Span", tagName: "Span" },
                  { tagLabel: "Error", tagName: "Mat-error" },
                ],
              },
              {
                name: "tagGlobal",
                type: "select",
                label: "Global props for tag",
                value: "Toggle",
                changeableKey: "tagGlobal",
                linkVariable: false,
                from: "rightSideBar",
                id: objId,
                selectedValueKey: 'item.tagLabel',
                optionDisplayKey:'item.tagName',
                propType: "globalChangerProp",
                options: [
                  { tagLabel: "Toggle", tagName: "Mat-slide-toggle" },
                  { tagLabel: "Span", tagName: "Span" },
                  { tagLabel: "Error", tagName: "Mat-error" },
                ],
              },
              {
                name: "tagFlex",
                type: "select",
                label: "Flex Child for tag",
                value: "Toggle",
                changeableKey: "tagFlex",
                linkVariable: false,
                from: "rightSideBar",
                id: objId,
                selectedValueKey: 'item.tagLabel',
                optionDisplayKey:'item.tagName',
                propType: "flexChangerProp",
                options: [
                  { tagLabel: "Toggle", tagName: "Mat-slide-toggle" },
                  { tagLabel: "Span", tagName: "Span" },
                  { tagLabel: "Error", tagName: "Mat-error" },
                ],
              },
            ],
            accessibility:[],
          
        }
    }
    public static getTags(){
      return {
        span :{
          cssClassName:".toggle-span-",
          type: "simple",
          tagName: "Span",
        },
        matToggle :{
          cssClassName:".toggle-",
          type: "simple",
          tagName: "",
        },
        error:{
          cssClassName:".toggle-error-",
          type: "simple",
          tagName: "Error",
        }
      }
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
        //widget attributes
        "classSpan",
        "styleSpan",
        "checked",
        "labelPosition",
        "label",
        "placeholder",
        "value",
        "formControl",
        //validation
        "styleError",
        "classError",
        "required",
        "requiredMesssage",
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
        "role",
        "ariaLabel",
        "ariaLabelledby",
      ]
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
    }

  getClasses(id: string): string[] {
    let classes: string[] = [
      "toggle-span-",
      "toggle-",
      "toggle-error-"

    ]
    return classes.map(cls => { return cls + id });
  }
}

   