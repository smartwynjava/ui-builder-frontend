import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class ImageWidget{
  public static getImageObj(objId) {
    return {
        id: objId,
        name: "image",
        type: "img",
        from: "",
        formField:true,
        sideBarToolData: {
            image: "add_photo_alternate",
            label: "Image"
        },
        properties: [
          {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Image",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
        options:[{tagLabel:"Image",tagName:"Image"}]
        },
          {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Image",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          propType: "eventChangerProp",
          options:[{ tagLabel: "Image", tagName: "Image" },]
        },
      ],
        accessibility: []
      
    };
  }
  public static getTags() {
    return {
      image: {
        cssClassName: ".image-",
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
      //widget attributes
      "src",
      "alt",
      "directiveImg",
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
  public static getPanels(){
    return [
      {
        name:'General',
        propType:'attribute',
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
        name: 'Behavior',
        propType: 'behavior',
        value: [],
      },
      {
        name:'Accessibility',
        propType:'accessibility',
        value:[],
      },
    ]
    
  }
}