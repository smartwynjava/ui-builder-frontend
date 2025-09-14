import { ImageWidget } from '../../provider/data/image';
import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class CardWidget {
  public static getCardObj(objId) {
    return {
      id: objId,
      name: "card",
      type: "card",
      from: "",
      formField: true,
      width: 490,
      customId:objId,
      sideBarToolData: {
        image: "credit_card",
        label: "Card",
      },
      tagStyle: "Card",
      properties: [
        {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "Card",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options:[{tagLabel:"Card",tagName:"Mat-card"},{tagLabel:"Header",tagName:"Mat-card-header"},{tagLabel:"Title",tagName:"Mat-card-title"}
          ,{tagLabel:"SubTitle",tagName:"Mat-card-subTitle"},{tagLabel:"Avatar",tagName:"Mat-card-avatar"},{tagLabel:"CardImage",tagName:"Image"},
          {tagLabel:"Group",tagName:"Mat-card-group"},{tagLabel:"GroupImage",tagName:"Mat-card-groupImage"},{tagLabel:"Content",tagName:"Mat-card-content"}
          ,{tagLabel:"Action",tagName:"Mat-card-action"},{tagLabel:"Footer",tagName:"Mat-card-footer"}]
        },
        {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "Card",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "Card", tagName: "Mat-card" },
            { tagLabel: "Header", tagName: "Mat-card-header" },
            { tagLabel: "Title", tagName: "Mat-card-title" },
            { tagLabel: "SubTitle", tagName: "Mat-card-subtitle" },
            { tagLabel: "Avatar", tagName: "Mat-card-avatar" },
            { tagLabel: "CardImage", tagName: "Mat-card-image" },
            { tagLabel: "Group", tagName: "Mat-card-title-group" },
            { tagLabel: "GroupImage", tagName: "Mat-card-group-image" },
            { tagLabel: "Content", tagName: "Mat-card-content" },
            { tagLabel: "Action", tagName: "Mat-card-actions" },
            { tagLabel: "Footer", tagName: "Mat-card-footer" },
          ],
        },
        {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "Card",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "Card", tagName: "Mat-card" },
            { tagLabel: "Header", tagName: "Mat-card-header" },
            { tagLabel: "Title", tagName: "Mat-card-title" },
            { tagLabel: "SubTitle", tagName: "Mat-card-subtitle" },
            { tagLabel: "Group", tagName: "Mat-card-title-group" },
            { tagLabel: "Content", tagName: "Mat-card-content" },
            { tagLabel: "Action", tagName: "Mat-card-actions" },
            { tagLabel: "Footer", tagName: "Mat-card-footer" },
          ],
        },
        {
          name: "tagFlex",
          type: "select",
          label: "Flex Child for tag",
          value: "Card",
          changeableKey: "tagFlex",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "flexChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "Card", tagName: "Mat-card" },
            { tagLabel: "Header", tagName: "Mat-card-header" },
            { tagLabel: "Title", tagName: "Mat-card-title" },
            { tagLabel: "SubTitle", tagName: "Mat-card-subtitle" },
            { tagLabel: "Group", tagName: "Mat-card-title-group" },
            { tagLabel: "Content", tagName: "Mat-card-content" },
            { tagLabel: "Action", tagName: "Mat-card-actions" },
            { tagLabel: "Footer", tagName: "Mat-card-footer" },
          ],
        },
      ],
      value: [
        {
          type: "cardContent",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Content",
          },
          subTag: true,
        },
        {
          type: "cardAction",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Action",
          },
          subTag: true,
        },
        {
          type: "cardFooter",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Footer",
          },
          subTag: true,
        },
        {
          type: "cardHeader",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Header",
          },
          subTag: true,
        },
        {
          type: "cardGroup",
          id: objId,
          value: [],
          properties: [],
          sideBarToolData: {
            image: "view_in_ar",
            label: "Card Group",
          },
          subTag: true,
        },
      ],
      accessibility: [],
    };
  }
  public static getTags(){
    return {
      card:{
        cssClassName:'.card-',
        type:'container',
        tagName:''
      },
      header:{
        cssClassName:'.card-header-',
        type:'container',
        tagName:'Header'
      },
      content:{
        cssClassName:'.card-content-',
        type:'container',
        tagName:'Content'
      },
      action:{
        cssClassName:'.card-action-',
        type:'container',
        tagName:'Action'
      },
      footer:{
        cssClassName:'.card-footer-',
        type:'container',
        tagName:'Footer'
      },
      group:{
        cssClassName:'.card-group-',
        type:'container',
        tagName:'Group'
      },
      avatar:{
        cssClassName:'.card-avatar-',
        type:'simple',
        tagName:'Avatar'
      },
      headerSubTitle:{
        cssClassName:'.card-subTitle-',
        type:'simple',
        tagName:'SubTitle'
      },
      groupSubTitle:{
        cssClassName:'.card-title-',
        type:'simple',
        tagName:'Title'
      },
      cardImage:{
        cssClassName:'.card-cardImage-',
        type:'simple',
        tagName:'CardImage'
      },
      groupImage:{
        cssClassName:'.card-groupImage-',
        type:'simple',
        tagName:'GroupImage'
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
        "classHeader",
        "addHeader",
        "styleHeader",
        "cardAvatar",
        "classAvatar",
        "styleAvatar",
        "styleTitle",
        "cardTitle",
        "classTitle",
        "classSubTitle",
        "styleSubTitle",
        "cardSubtitle",
        "addTitleGroup",
        "classGroup",
        "styleGroup",
        "cardGroupTitle",
        "cardGroupSubTitle",
        "groupDirective",
        "srcGroup",
        "classGroupImage",
        "styleGroupImage",
        "directiveImg",
        "headerDirective",
        "src",
        "alt",
        "classCardImage",
        "styleCardImage",
        "addContent",
        "classContent",
        "styleContent",
        "addActions",
        "alignbutton",
        "classAction",
        "styleAction",
        "addFooter",
        "classFooter",
        "styleFooter"
      ]
    .concat(widgetBaseClass.getWidgetProps(ImageWidget,'CardImage'))
    .concat(widgetBaseClass.getWidgetProps(ImageWidget,'GroupImage'))
    .concat(widgetBaseClass.getWidgetProps(ImageWidget,'Avatar'))
    .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
    .concat(widgetBaseClass.getEventAttributes(this.getTags()))
    .concat(widgetBaseClass.getFlexAttributes(this.getTags()))      
    .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));     
  } 

  public static getPanels(){
    return [
      {
        name:'Mat Card',
        propType:'cardProps',
        value:[],
      },
      {
        name:'Flex Container',
        propType:'flexProps',
        value:{
          'flexProps': [],
          'cardfxLayoutDirStyle':[],
          'cardfxLayoutWrapStyle':[],
          'cardfxLayoutAlignHStyle':[],
          'cardfxLayoutAlignVStyle':[],
          'cardfxLayoutGapStyle':[]
        },
        flexPanel:true,
        propTypes:['flexProps','cardfxLayoutDirStyle','cardfxLayoutWrapStyle',
                  'cardfxLayoutAlignHStyle','cardfxLayoutAlignVStyle',
                  'cardfxLayoutGapStyle'],
        hidden:false,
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
        name:'Accessibility',
        propType:'accessibility',
        value:[],
      },
    ]
    
  }
}