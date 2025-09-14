
import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class MatIconsWidget{
  public static getIconObj(objId) {
    return {
      id: objId,
      name: "icon",
      type: "icon",
      formField: true,
      icon:"home",
      inline:false,
      iconType:'fontLigature',
      validation: [
      ],
      sideBarToolData: {
        image: "insert_emoticon",
        label: "Icon"
      },
      properties: [
        {
          name: "iconType",
          type: "radioButton",
          label: "iconType",
          value: "fontLigature",
          changeableKey: "iconType",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "selectiveProperty",
          options:["fontLigature","fontGlyph","svgIcon"]
        },
        {
          id:objId,
          name:'icon',
          label:'icon',
          changeableKey:'icon',
          value:'home',
          propType:'matIconProp',
          linkVariable:true,
          type:'input',
          inputType:'text',
          readonly:false,
          list:'simple',
          from: "rightSideBar",
          variable:{...defaultVariableData}
        },
        {
          id:objId,
          name:'fontSet',
          label:'fontSet',
          changeableKey:'fontSet',
          value:null,
          propType:'matIconProp',
          linkVariable:true,
          type:'input',
          inputType:'text',
          readonly:false,
          list:'simple',
          from: "rightSideBar",
          variable:{...defaultVariableData}
        },
        {
          id:objId,
          name:'fontIcon',
          label:'fontIcon',
          changeableKey:'fontIcon',
          value:null,
          propType:'matIconProp',
          linkVariable:true,
          type:'input',
          inputType:'text',
          readonly:false,
          list:'simple',
          from: "rightSideBar",
          variable:{...defaultVariableData}
        },
        {
          id:objId,
          name:'svgIcon',
          label:'svgIcon',
          changeableKey:'svgIcon',
          value:null,
          propType:'matIconProp',
          linkVariable:true,
          type:'input',
          inputType:'text',
          readonly:false,
          list:'simple',
          from: "rightSideBar",
          variable:{...defaultVariableData}
        },
        {
          name: 'matFormFieldColor',
          value: "primary",
          label: 'color',
          type: 'select',
          options: [null,"primary", "accent", "warn"],
          linkVariable: true,
          changeableKey: 'matFormFieldColor',
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'matIconProp',
          list: 'simple',
          variable:{...defaultVariableData},
          frequent:true
        },
        {
          name: 'defaultColor',
          value: "primary",
          label: 'defaultColor',
          type: 'select',
          options: [null,"primary", "accent", "warn"],
          linkVariable: true,
          changeableKey: 'defaultColor',
          id: objId,
          from: "rightSideBar",
          readonly: false,
          propType: 'matIconProp',
          list: 'simple',
          variable:{...defaultVariableData},
          frequent:true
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
          propType: "matIconProp",
          linkVariable: false,
        },
        {
          id:objId,
          name:'inline',
          label:'inline',
          changeableKey:'inline',
          value:false,
          propType:'matIconProp',
          linkVariable:true,
          type:'checkbox',
          inputType:'text',
          readonly:false,
          list:'simple',
          from: "rightSideBar",
          variable:{...defaultVariableData}
        },
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Icon",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
            optionDisplayKey:'item.tagName',
          options:[{tagLabel:"Icon",tagName:"Mat-icon"}]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Icon",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          propType: "eventChangerProp",
          options:[{ tagLabel: "Icon", tagName: "Mat-icon" },]
        },
      ],
      behavior: [],
      accessibility: [],
    };
  }
  public static getTags() {
    return {
      icon: {
        cssClassName: ".icon-",
        type: "simple",
        tagName: "",
      },
    };
  }
  public static getPanels() {
    return [
      {
        name: "mat Icon",
        propType: "matIconProp",
        value:[]
      },
      {
        name:'General',
        propType:'globalProp',
        value:[],
        hidden:false,
      },
      {
        name:'Others',
        propType:'attribute',
        value:[],
        hidden:false,
      },
      {
        name:'Flex Child',
        propType:'flexChildProps',
        value:{
          'containerfxFlexFillStyle':[],
          'containerfxFlexStyle':[],
          'containerfxFlexOrderStyle':[],
          'containerfxFlexOffsetStyle':[],
          'containerfxFlexAlignStyle':[]
        },
        flexPanel:true,
        propTypes:['containerfxFlexFillStyle','containerfxFlexStyle',
                  'containerfxFlexOrderStyle','containerfxFlexOffsetStyle',
                  'containerfxFlexAlignStyle'],
        hidden:false,
      },
      {
        name:'Behavior',
        propType:'behavior',
        value:[],
        hidden:false,
      },
      {
        name:'Accessibility',
        propType:'accessibility',
        value:[],
      },
    ];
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
      "iconType",
      "fontSet",
      "inline",
      "fontIcon",
      "svgIcon",
      "icon",
      "matFormFieldColor",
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
