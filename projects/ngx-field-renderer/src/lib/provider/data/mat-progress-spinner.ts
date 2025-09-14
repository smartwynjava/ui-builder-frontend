
import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class MatProgressSpinnerWidget {
  public static getProgressSpinnerObj(objId) {
    return {
      id: objId,
      customId:objId,
      name: "spinner",
      type: "spinner",
      mode: "indeterminate",
      matFormFieldColor:"primary",
      strokeWidth:'',
      diameter:'100',
      formField: true,
      validation: [
      ],
      sideBarToolData: {
        image: "donut_large",
        label: "Progress Spinner"
      },
      properties: [

        {
          name: "mode",
          value: 'indeterminate',
          label: "Mode",
          type: "select",
          linkVariable: true,
          changeableKey: "mode",
          options: ["indeterminate", "determinate"],
          id: objId,
          from: "rightSideBar",
          propType: "matSpinnerProp",
          variable:{...defaultVariableData}
        },
        {
        // check if this inputValue means something
        // it is used in matinput and in code as well
            name: "value",
            value: undefined,
            label: "Value",
            type: "input",
            inputType: "number",
            linkVariable: true,
            changeableKey: "value",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "matSpinnerProp",
            variable:{...defaultVariableData}
        },
        {
            name: "diameter",
            value: '100',
            label: "diameter",
            type: "input",
            inputType: "text",
            linkVariable: true,
            changeableKey: "diameter",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "matSpinnerProp",
            variable:{...defaultVariableData}
        },
        {
            name: "strokeWidth",
            value: '',
            label: "Stroke Width",
            type: "input",
            inputType: "text",
            linkVariable: true,
            changeableKey: "strokeWidth",
            id: objId,
            from: "rightSideBar",
            readonly: false,
            propType: "matSpinnerProp",
            variable:{...defaultVariableData}
        },
        {
            name: "matFormFieldColor",
            value: "primary",
            label: "Mat Spinner Color",
            type: "select",
            inputType: "text",
            linkVariable: true,
            changeableKey: "matFormFieldColor",
            id: objId,
            from: "rightSideBar",
            options: [null,"primary", "accent", "warn"],
            propType: "matSpinnerProp",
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
          propType: "matSpinnerProp",
          linkVariable: false,
        },
          // {
          //   name: "customId",
          //   value: objId,
          //   label: "Id",
          //   type: "input",
          //   inputType: "text",
          //   linkVariable: false,
          //   changeableKey: "customId",
          //   id: objId,
          //   from: "rightSideBar",
          //   readonly: false,
          //   propType: "attribute"
          // },
          {
            name: "tagStyle",
            type: "select",
            label: "Styles for tag",
            value: "ProgressSpinner",
            changeableKey: "tagStyle",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "styleChangerProp",
            selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
            options:[{tagLabel:"ProgressSpinner",tagName:"Mat-spinner"}]
          },
          {
            name: "tagEvent",
            type: "select",
            label: "Events for tag",
            value: "ProgressSpinner",
            changeableKey: "tagEvent",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
            propType: "eventChangerProp",
            options:[{ tagLabel: "ProgressSpinner", tagName: "mat-spinner" },]
          },
      ],
      behavior: [],
      accessibility:[]
    };
  }
  public static getTags() {
    return {
      progressSpinner: {
        cssClassName: ".progressSpinner-",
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
      "mode",
      "diameter",
      "strokeWidth",
      "formControl",
      "value",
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

  getClasses(id: string): string[] {
    let classes: string[] = [
      "progressSpinner-",
    ]
    return classes.map(cls => { return cls + id });
  }
}
