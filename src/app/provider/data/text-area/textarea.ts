import { Injectable } from '@angular/core';
import { IWidget } from '../IWidget';
import { widgetBaseClass } from '../widgetBaseClass';
import { TextAreaObjectGenerationService } from './services/object-generation/text-area-object-generation.service';
import { TextareaCodeGenerationService } from './services/code-generation/textarea-code-generation.service';
@Injectable({ providedIn: "root" })
export class TextAreaWidget implements IWidget {
  constructor(
    public objGeneration: TextAreaObjectGenerationService,
    public codeGeneration: TextareaCodeGenerationService
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    return this.objGeneration.getWidgetObj(objId, this.getTags(), name);
  }
  getWidgetForSideBar(objId, name?: any) {
    return {
      sideBarToolData: {
        image: "post_add",
        label: "Text Area"
      },
      formField: true,
      type: "textArea",
      id: objId
    }
  }
  getCode(field: any, type: any, formGroup: any) {
    let tags = this.getTags();
    field['tags'] = tags;
    return this.codeGeneration.getCode(field, type, formGroup, tags);
  }

  getTags() {
    return {
      matformField: {
        cssClassName: ".textarea-matFormField-",
        type: "container",
        tagName: "MatFormField",
      },
      label: {
        cssClassName: ".textarea-label-",
        type: "simple",
        tagName: "Label",
      },
      textarea: {
        cssClassName: ".textarea-",
        type: "simple",
        tagName: "",
      },
      matHintLeft: {
        cssClassName: ".textarea-matHintLeft-",
        type: "simple",
        tagName: "MatHintLeft",
      },
      matHintRight: {
        cssClassName: ".textarea-matHintRight-",
        type: "simple",
        tagName: "MatHintRight",
      },
      spanSuffix: {
        cssClassName: ".textarea-spanSuffix-",
        type: "simple",
        tagName: "SpanSuffix",
      },
      spanPrefix: {
        cssClassName: ".textarea-spanPrefix-",
        type: "simple",
        tagName: "SpanPrefix",
      },
      iconSuffix: {
        cssClassName: ".textarea-iconSuffix-",
        type: "simple",
        tagName: "IconSuffix",
      },
      iconPrefix: {
        cssClassName: ".textarea-iconPrefix-",
        type: "simple",
        tagName: "IconPrefix",
      },
      error: {
        cssClassName: ".textarea-error-",
        type: "simple",
        tagName: "Error",
      }
    }
  }
  public getRenderingProps() {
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
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconPrefix'))
      .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
      .concat(widgetBaseClass.getEventAttributes(this.getTags()))
      .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
      .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
  }
  getPanels() {
    return [
      {
        name: 'Mat Input',
        propType: "selectedProps",
        value: [],
      },
      {
        name: 'General',
        propType: 'globalProp',
        value: [],
      },
      {
        name: 'Mat Form Field',
        propType: 'formField',
        value: [],
      },
      {
        name: 'Validations',
        propType: 'validation',
        value: [],
      },
      {
        name: 'Accessibility',
        propType: 'accessibility',
        value: [],
      },
    ]

  }
  
  getClasses(id: string): string[] {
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