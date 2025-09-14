
import { Injectable } from '@angular/core';
import { NestedComponentCodeGeneratorUtilsService } from '../code-generator/nested-component-code-generator-utils.service';
import { PROPERTY_TYPES } from '../materialDataObj';
import { AttributeService, CommonAttributeName, GlobalAttributeName, PropertiesSubType, defaultVariableData } from './attributes.service';
import { StyleService } from './styles.service';
import { widgetBaseClass } from './widgetBaseClass';

@Injectable({
  providedIn: "root"
})
export class MatIconsWidget{
  private count: number = 0;
  constructor(
    private styleService: StyleService,
    private attributeService: AttributeService,
    private nestedComponentCodeGeneratorService: NestedComponentCodeGeneratorUtilsService,
    ){
  }
  getTags() {
    return {
      icon: {
        cssClassName: ".icon-",
        type: "simple",
        tagName: "",
      },
    };
  }
  public getIconObj(objId) {
    return {
      id: objId,
      name: "icon",
      type: "icon",
      formField: true,
      icon:"home",
      inline:false,
      iconType:'fontLigature',
      matBadgeSize: 'medium',
      matBadge: null,
      matBadgeColor: 'primary',
      matBadgePosition: "after",
      matBadgeOverlap: false,
      matbadgehidden: false,
      matBadgeDisabled:false,
      matBadgeDescription:null,
      matTooltipDisabled : false,
      matTooltipHideDelay : 100,
      matTooltip : '',
      matTooltipPosition : 'below',
      matTooltipPositionAtOrigin : false,
      matTooltipShowDelay : 100,
      matTooltipClass : '',
      matTooltipTouchGestures : 'auto',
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
          name: "matListIcon",
          value: false,
          label: "Mat List Icon",
          type: "checkbox",
          special1: true,
          inputType: "text",
          insideList: false,
          linkVariable: false,
          changeableKey: "matListIcon",
          id: objId,
          from: "rightSideBar",
          propType: "matIconProp",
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

  getWidgetForSideBar() {
    return {
      sideBarToolData: {
        image: "insert_emoticon",
        label: "Icon"
      },
      formField: true,
      type: "icon",
      id: new Date().getTime()
    }
  }
  public getPanels() {
    return [
      {
        name: "mat Icon",
        propType: "matIconProp",
        value:[]
      },
      {
        name:'Mat Badge',
        propType:'matBadgeProp',
        value:[],
        tag:'Badge',
        hidden:false,
      },
      {
        name:'Mat Tooltip',
        propType:'matTooltipProp',
        value:[],
        tag:'Tooltip',
        hidden:false,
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
  public getRenderingProps(){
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
      "matBadgeSize",
      "matBadge",
      "matBadgeColor",
      "matBadgePosition",
      "matBadgeOverlap",
      "matbadgehidden",
      "matBadgeDisabled",
      "matBadgeDescription",
      "matTooltipDisabled",
      "matTooltipHideDelay",
      "matTooltip",
      "matTooltipPosition",
      "matTooltipPositionAtOrigin",
      "matTooltipShowDelay",
      "matTooltipClass",
      "matTooltipTouchGestures",
    ]
    .concat(widgetBaseClass.getEventAttributes(this.getTags()))
    .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
    .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  getWidgetObj = (objId) => {
    const globalAttributes = [
     GlobalAttributeName.HIDDEN,
     GlobalAttributeName.DRAGGABLE,
     GlobalAttributeName.AUTOFOCUS,
     GlobalAttributeName.NG_IF,
     GlobalAttributeName.CUSTOM_ID,
     GlobalAttributeName.CUSTOM_LABEL,
     GlobalAttributeName.TITLE, 
     GlobalAttributeName.DIR, 
     GlobalAttributeName.ACCESS_KEY,
     GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
     GlobalAttributeName.TABINDEX, 
     GlobalAttributeName.DIRNAME,
     GlobalAttributeName.FORM,GlobalAttributeName.LANG,
     GlobalAttributeName.SPELLCHECK,
     GlobalAttributeName.TRANSLATE
   ];
   const commonAttributes=[
     CommonAttributeName.ARIA_HIDDEN,
   ]
   const defaultValues = [];
   defaultValues[GlobalAttributeName.CUSTOM_ID]=objId;
   // defaultValues[CommonAttributeName.ICON_INFORMATION]="home";
   defaultValues[CommonAttributeName.ARIA_HIDDEN]=true;

   const iconObj = {
     ...this.getIconObj(objId),
     ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),  
     ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),  
     id: objId // Already in object?
   }
   const tags = this.getTags()
   const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
   const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);

   for (let index = 0; index < globalAttributesObjectArray.length; index++) {
        const element = globalAttributesObjectArray[index];
        if(element.name==="customId"){
          element.value=objId;
        }
      }
   iconObj.properties = [
     ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
     ...iconObj.properties,
     ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY) ,
     ...(this.styleService.getTagEvents(objId,tags) as []),
     ...(this.styleService.getFlexLayoutStylesSimple(objId, ".icon-", "") as []),
     ...(this.attributeService.getBadgeProps(objId, tags) as [])
   ];
   iconObj.accessibility = [
     ...(iconObj.accessibility || []),
     ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

   ];
   PROPERTY_TYPES.forEach(prop=>{
     iconObj[prop]?.forEach(element => {
       element.variable={...defaultVariableData};
     });
   });
   return iconObj;
  }

  getIconObjNested(objId) {
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
    ];
    const commonAttributes = [
      CommonAttributeName.ARIA_HIDDEN,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    // defaultValues[CommonAttributeName.ICON_INFORMATION]="home";
    defaultValues[CommonAttributeName.ARIA_HIDDEN] = true;

    const iconObj = {
      ...this.getIconObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId // Already in object?
    }
    const tags = this.getTags()
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);

    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customId") {
        element.value = objId;
      }
    }
    iconObj.properties = [
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...iconObj.properties,
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.attributeService.getGlobalTags(objId, tags) as []),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".icon-", "") as []),

    ];
    iconObj.accessibility = [
      ...(iconObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

    ];
    PROPERTY_TYPES.forEach(prop => {
      iconObj[prop]?.forEach(element => {
        element.variable = { ...defaultVariableData };
      });
    });
    return iconObj;
  }

  public getCode(field: any, type: any, formGroup: any) {
    return this.nestedComponentCodeGeneratorService.getIconCode(field,type,formGroup,'',[],'',this.getTags());
  }
  getClasses(id: string): string[] {
    let classes: string[] = [
      "icon-",

    ]
    return classes.map(cls => { return cls + id });
  }

}
