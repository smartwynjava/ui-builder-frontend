import { MatIconsWidget } from '../../provider/data/mat-icon';
import { defaultVariableData } from './attributes.service';
import { widgetBaseClass } from './widgetBaseClass';

export class TextAreaWidget{
  public static getTextAreaObj(objId) {
    return {
        id: objId,
        name: "textArea",
        type: "textArea",
        label: "Type",
        // value: "",
        // placeholder: "Enter",
        // readonly: false,
        // cdkAutosizeMinRows: 1,
        // cdkAutosizeMaxRows: 2,
        fxFlex:"0",
        class: "",
        width: null,
        color: null,
        fontSize: null,
        formField: true,
        // customName: "textArea" + objId,
        backgroundcolor: null,
        // matFormFieldColor: "primary",
        from: "",
        tagGlobal:"MatFormField",
        validation: [
        ],
        sideBarToolData: {
            image: "post_add",
            label: "Text Area"
        },
        properties: [                  
          {
          name: "tagStyle",
          type: "select",
          label: "Styles for tag",
          value: "TextArea",
          changeableKey: "tagStyle",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "styleChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "MatHint", tagName: "Mat-hint" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "IconSuffix", tagName: "Suffix-icon" },
            { tagLabel: "IconPrefix", tagName: "Prefix-icon" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
          {
          name: "tagEvent",
          type: "select",
          label: "Events for tag",
          value: "TextArea",
          changeableKey: "tagEvent",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "eventChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "MatHint", tagName: "Mat-hint" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "IconSuffix", tagName: "Suffix-icon" },
            { tagLabel: "IconPrefix", tagName: "Prefix-icon" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
          {
          name: "tagGlobal",
          type: "select",
          label: "Global props for tag",
          value: "MatFormField",
          changeableKey: "tagGlobal",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "globalChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "MatHint", tagName: "Mat-hint" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
          {
          name: "tagFlex",
          type: "select",
          label: "Flex Child for tag",
          value: "TextArea",
          changeableKey: "tagFlex",
          linkVariable: false,
          from: "rightSideBar",
          id: objId,
          propType: "flexChangerProp",
          selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
          options: [
            { tagLabel: "TextArea", tagName: "Textarea" },
            { tagLabel: "MatFormField", tagName: "Mat-form-field" },
            { tagLabel: "Label", tagName: "Mat-label" },
            { tagLabel: "MatHint", tagName: "Mat-hint" },
            { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
            { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
            { tagLabel: "Error", tagName: "Mat-error" },
          ],
        },
      ],
        behavior: [],
        accessibility: []
    };
  }
  public static getTags(){
    return {
      matformField :{
        cssClassName:".textarea-matFormField-",
        type: "container",
        tagName: "MatFormField",
      },
      label :{
        cssClassName:".textarea-label-",
        type: "simple",
        tagName: "Label",
      },
      textarea :{
        cssClassName:".textarea-",
        type: "simple",
        tagName: "",
      },
      matHint:{
        cssClassName:".textarea-matHint-",
        type: "simple",
        tagName: "MatHint",
      },
      spanSuffix:{
        cssClassName:".textarea-spanSuffix-",
        type: "simple",
        tagName: "SpanSuffix",
      },
      spanPrefix:{
        cssClassName:".textarea-spanPrefix-",
        type: "simple",
        tagName: "SpanPrefix",
      },
      iconSuffix:{
        cssClassName:".textarea-iconSuffix-",
        type: "simple",
        tagName: "IconSuffix",
      },
      iconPrefix:{
        cssClassName:".textarea-iconPrefix-",
        type: "simple",
        tagName: "IconPrefix",
      },
      error:{
        cssClassName:".textarea-error-",
        type: "simple",
        tagName: "Error",
      }
    }
  }
  public static getRenderingProps(){
    return [
      //matformFieldAttributes
      "matFormFieldColor",
      "hintLabel",
      "appearance",
      "requireMarker",
      "styleMatHint",
      "floatLabel",
      "classMatHint",
      "styleMatFormField",
      "styleLabel",
      "classLabel",
      "hintMessage",
      "hintMessageAlignment",
      "styleSpanPrefix",
      "styleSpanSuffix",
      "styleIconPrefix",
      "styleIconSuffix",
      "classSpanPrefix",
      "classSpanSuffix",
      "classIconPrefix",
      "classIconSuffix",
      "prefixMessage",
      "suffixMessage",
      "suffixType",
      "prefixType",
      "label",      
      "iconPrefix",
      "iconSuffix",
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
      "cdkAutosizeMinRows",
      "cdkAutosizeMaxRows",
      "max",
      "min",
      "step",
      "placeholder",
      "value",
      "inputType",
      "autocomplete",
      "formControl",
      "icon",
      //validation
      "required",
      "styleError",
      "classError",
      "minLength",
      "maxLength",
      "pattern",
      "required",
      "requiredMesssage",
      "minLengthMessage",
      "maxLengthMessage",
      "patternMessage",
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
    .concat(widgetBaseClass.getWidgetProps(MatIconsWidget,'IconPrefix'))
    .concat(widgetBaseClass.getWidgetProps(MatIconsWidget,'IconSuffix'))
    .concat(widgetBaseClass.getEventAttributes(this.getTags()))
    .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
    .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  public static getPanels(){
    return [
      {
        name:'Mat Input',
        propType:"selectedProps",
        value:[],
      },
      {
        name:'General',
        propType:'globalProp',
        value:[],
      },
      {
        name:'Mat Form Field',
        propType:'formField',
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
        name:'Validations',
        propType:'validation',
        value:[],
      },
      {
        name:'Accessibility',
        propType:'accessibility',
        value:[],
      },
    ]
    
  }
  static getClasses(id: string): string[] {
    let classes: string[] = [
      "textarea-matFormField-",
      "textarea-label-",
      "textarea-",
      "textarea-matHintLeft-",
      "textarea-matHintRight-",
      "textarea-spanSuffix-",
      "textarea-spanPrefix-",
      "textarea-iconSuffix-",
      "textarea-iconPrefix-",
      "textarea-error-"
    ]
    return classes.map(cls => { return cls + id });
  }
}