import { MatIconsWidget } from '../../provider/data/mat-icon';
import { StyleService } from "./styles.service";
import { widgetBaseClass } from "./widgetBaseClass";

export class StepWidget{

  public static getStepObj(objId) {
    return {
        id: objId,
        name: "step",
        type: "step",
        from: "",
        fxFlex:"0",
        tagStyle:"Step",
        formField:false,
        tagEvent:"Step",
        tagGlobal:"Step",
        formControlName:'step'+objId,
        sideBarToolData: {
          image: "table_chart",
          label: "Step(Stepper)"
        },
        properties: [
          {
            name: "interacted",
            value:{
              name:null,
              arguments:{
                
              }
            },
            label: "interacted",
            type: "events",
            inputType: "text",
            linkVariable: false,
            changeableKey: "interacted",
            id: objId,
            from: "rightSideBar",
            options: [],
            propType: 'generalEvent'
          },
          {
            name: "tagStyle",
            type: "select",
            label: "Styles for tag",
            value: "Step",
            changeableKey: "tagStyle",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "styleChangerProp",
            selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
            options:[{tagLabel:"Step",tagName:"Mat-step"},{tagLabel:"IconStep",tagName:"Mat-icon"}]
          },
          {
            name: "tagEvent",
            type: "select",
            label: "Events for tag",
            value: "Step",
            changeableKey: "tagEvent",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "eventChangerProp",
            selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
            options:[
              { tagLabel: "Step", tagName: "Mat-step" },
              { tagLabel: "IconStep", tagName: "Mat-icon" },
            ],

          },
          // {
          //   name: "tagGlobal",
          //   type: "select",
          //   label: "Global props for tag",
          //   value: "Step",
          //   changeableKey: "tagGlobal",
          //   linkVariable: false,
          //   from: "rightSideBar",
          //   id: objId,
          //   propType: "globalChangerProp",
          //   selectedValueKey: 'item.tagLabel',
          //   optionDisplayKey:'item.tagName',
          //   options:[
          //     { tagLabel: "Step", tagName: "Mat-step" },
          //     { tagLabel: "Icon", tagName: "Mat-icon" },
          //   ],

          // },
          // {
          //   name: "tagFlex",
          //   type: "select",
          //   label: "Flex Child for tag",
          //   value: "Step",
          //   changeableKey: "tagFlex",
          //   linkVariable: false,
          //   from: "rightSideBar",
          //   id: objId,
          //   propType: "flexChangerProp",
          //   selectedValueKey: 'item.tagLabel',
          //   optionDisplayKey:'item.tagName',
          //   options:[
          //     { tagLabel: "Step", tagName: "Mat-step" },
          //     { tagLabel: "Icon", tagName: "Mat-icon" },
          //   ],

          // },
        ],
        value: [

        ],
      accessibility:[]
    };
  }
  public static getTags(){
    return {
      icon :{
        cssClassName:".step-Icon-",
        type: "simple",
        tagName: "IconStep",
      },
        step :{
        cssClassName:".step-",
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
            "state",              
            "optional",              
            "editable",              
            "active",              
            "color",              
            "hasError",              
            "errorMessage",
            "matStepLabel",
            "label",              
            "stepControl",              
            "ariaLabel",              
            "ariaLabelledby",              
            "matStepContent",              
            "iconType",              
            "classIcon",              
            "styleIcon",              
            "icon",              
            "fontSet",              
            "iconFont",              
            "svgIcon"  
          ]
          .concat(widgetBaseClass.getWidgetProps(MatIconsWidget,'IconStep'))
          .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
          .concat(widgetBaseClass.getEventAttributes(this.getTags()))
          .concat(widgetBaseClass.getFlexAttributes(this.getTags()))      
          .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }      
  public static getPanels(){
    return [
      {
        name:'Mat Step',
        propType:'matStepProps',
        value:[],
      },
      {
        name:'Mat Step Icon',
        propType:'matStepPropsIcon',
        value:[],
        tag:'IconStep',
        advanced:true
      },
      {
        name:'General',
        propType:'globalProp',
        value:[],
      },
      {
        name:'Flex Child',
        propType:'flexChildProps',
        value:{
          'flexChangerProp': [],
          'containerfxFlexFillStyle':[],
          'containerfxFlexStyle':[],
          'containerfxFlexOrderStyle':[],
          'containerfxFlexOffsetStyle':[],
          'containerfxFlexAlignStyle':[]
        },
        flexPanel:true,
        propTypes:['flexChangerProp','containerfxFlexFillStyle','containerfxFlexStyle',
                  'containerfxFlexOrderStyle','containerfxFlexOffsetStyle',
                  'containerfxFlexAlignStyle'],
        hidden:false,
      },
      {
        name:'Behaviour',
        propType:'behavior',
        value:[],
      },
      {
        name:'Accessibility',
        propType:'accessibility',
        value:[],
      },
    ]
    
  }
}