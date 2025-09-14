import { Injectable, Injector } from "@angular/core";
import { widgetBaseClass } from "../widgetBaseClass";
import { IWidget } from "../IWidget";
import { PROPERTY_TYPES } from "../../materialDataObj";
import { GlobalAttributeName, CommonAttributeName, stepName, MatFormFieldAttributeName, PropertiesSubType, defaultVariableData, AttributeService } from "../attributes.service";
import { WidgetUtilsService } from "../../widget-utils.service";
import { StyleService } from "../styles.service";
import { PropertiesService } from "../properties.service";
import { CodeGeneratorUtilsService } from "../../code-generator/code-generator-utils.service";
import { EventsCodeGeneratorService } from "../../code-generator/events-code-generator.service";
import { FlexPropertiesCodeGeneratorService } from "../../code-generator/flex-properties-code-generator.service";
import { FormControlCodeGeneratorService } from "../../code-generator/form-control-code-generator.service";
import { GlobalPropertiesCodeGeneratorService } from "../../code-generator/global-properties-code-generator.service";
import { AngularMaterialData } from "../../angularMaterialData";
import { MatIconsWidget } from "../mat-icon";
@Injectable({ providedIn: "root" })
export class StepWidget implements IWidget {
  constructor(
    private widgetUtilsService: WidgetUtilsService,
    private styleService: StyleService,
    private attributeService: AttributeService,
    private propService: PropertiesService,
    private codeGeneratorUtilsService: CodeGeneratorUtilsService,
    private eventsCodeGeneratorService: EventsCodeGeneratorService,
    private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
    private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
    private formCodeGenerator: FormControlCodeGeneratorService,
    public injector: Injector,
    private iconWidget: MatIconsWidget
  ) { }
  getWidgetObj = (objId: any, name?: any) => {
    const globalAttributes = [
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.DRAGGABLE,
      GlobalAttributeName.AUTOFOCUS,
      GlobalAttributeName.CONTENTEDITABLE,
      GlobalAttributeName.FORM_CONTROL
    ];
    const commonAttributes = [
      CommonAttributeName.ARIALABEL,
      CommonAttributeName.ARIA_LABELLEDBY
    ]
    const stepAttr = [
      stepName.STEP_CONTROL,
      stepName.COLOR,
      stepName.LABEL,
      stepName.MAT_STEP_LABEL,
      stepName.OPTIONAL,
      stepName.EDITABLE,
      stepName.COMPLETED,
      stepName.HAS_ERROR,
      stepName.ERR_MSG,
      stepName.STATE,
      stepName.MAT_STEP_CONTENT,
      stepName.ACTIVE
    ]
    const formFieldAttr = [MatFormFieldAttributeName.TEMP_REF];
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
    defaultValues[GlobalAttributeName.FORM_CONTROL] = "step" + objId;
    defaultValues[GlobalAttributeName.CUSTOM_NAME] = "step" + objId;
    defaultValues[stepName.MAT_STEP_CONTENT] = false;
    defaultValues[stepName.ACTIVE] = false;
    defaultValues[stepName.EDITABLE] = true;

    var stepperObj: any = {
      ...this.getObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(stepAttr, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),

      id: objId
    };
    const stepObjectArray = this.attributeService.getstepAttributes(stepAttr, objId);
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if (element.name === "customName" || element.name === "formControl") {
        element.value = "step" + objId;
      }
    }
    let tags = this.getTags();
    let nTags = { ...tags };
    delete nTags['icon'];
    let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
    let iconProps = JSON.parse(JSON.stringify(iconObj.properties));
    let iconAccess = JSON.parse(JSON.stringify(iconObj.accessibility));
    let iconBehavior = JSON.parse(JSON.stringify(iconObj.behavior));
    stepperObj.properties = [
      ...stepperObj.properties,
      ...(this.attributeService.getGlobalTags(objId, nTags) as []),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...stepObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR),
      ...formAttributesObjectArray,
      // ...(this.styleService. getTagFlexChild(objId, ".step-", "",nTags) as []),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getTagEvents(objId, tags) as []),
      ...this.propService.getNestedWidgetProps(iconProps, objId, 'IconStep'),
      ...this.propService.getNestedWidgetProps(iconBehavior, objId, 'IconStep'),
      ...this.propService.getNestedWidgetProps(iconAccess, objId, 'IconStep'),
    ];
    stepperObj.behavior = [
      ...(stepperObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    stepperObj.accessibility = [
      ...(stepperObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    PROPERTY_TYPES.forEach(prop => {
      stepperObj[prop]?.forEach(element => {
        if (element.changeableKey === "editable") {
          element.value = true;
          stepperObj[element.changeableKey] = true;
        }
        element.variable = { ...defaultVariableData };
      });
    });
    stepperObj.properties.forEach(prop => {
      if (prop.changeableKey === "iconTypeIconStep") {
        stepperObj[prop.changeableKey] = prop.value;
      }
      if (prop.changeableKey === "iconIconStep") {
        prop.value = null;
        stepperObj[prop.changeableKey] = null;
      }
      if (prop.changeableKey === "templateRef") {
        prop.propType = 'matStepProps'
      }
    });
    return stepperObj;
  }
  getWidgetForSideBar(name?: any) {
    throw new Error("Method not implemented.");
  }
  getCode(field, type, formGroup, steppertype?, fcontrol?) {
    let str = '';
    if (field) {
      str += `<mat-step
       class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
    ${this.codeGeneratorUtilsService.addStyle(field, '')}
    ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
    ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
    ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
    ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
       ${this.addStepControlAndFormControl(field, steppertype, fcontrol)}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'color', "properties", "color")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'completed', "properties", "completed")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'editable', "properties", "editable")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'errorMessage', "properties", "errorMessage")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hasError', "properties", "hasError")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'optional', "properties", "optional")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'state', "properties", "state")}
       ${!field.matStepLabel ? this.codeGeneratorUtilsService.returnbindedAttribute(field, 'label', "properties", "label") : ''}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
       ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus', "behavior", "autofocus")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', "behavior", "hidden")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', "behavior", "draggable")}
       ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'contenteditable', "behavior", "contenteditable")}
       >
       ${this.getInnerHTMLstep(field, steppertype)}

       </mat-step>`

    }
    return str.trim();
  }
  getInnerHTMLstep(field: any, stepperType?) {
    const childCodeService = this.injector.get(AngularMaterialData);
    let str = "";
    if (field.matStepContent === false) {
      str += `
    ${this.addMatStepLabel(field)}
    ${childCodeService.markupGenerator(field, stepperType)}
       ${this.addButtonStep(field, "previous")}
       ${this.addButtonStep(field, "next")}
       ${this.addIcon(field)}
       `;
    }
    else if (field.matStepContent === true) {
      str += `
      ${this.addMatStepLabel(field)}
      <ng-template matStepContent>
      ${childCodeService.markupGenerator(field, stepperType)}
      ${this.addButtonStep(field, "previous")}
      ${this.addButtonStep(field, "next")}
      ${this.addIcon(field)}
      </ng-template>

         `;
    }
    return str.trim();
  }
  addMatStepLabel(field: any) {
    let str = "";
    if (field && field.matStepLabel && field.label) {
      str += `<ng-template matStepLabel> ${this.codeGeneratorUtilsService.addBindedLabels(field, "label", "properties")}  </ng-template>`;
    }
    return str.trim();
  }
  addButtonStep(field: any, type: string) {
    if (field && type === "previous") {
      if (field && field.matStepperPrevious) {
        return `<button mat-button matStepperPrevious>${this.codeGeneratorUtilsService.addBindedLabels(field, "matStepperPrevious", "properties")}</button>`
      }
      else return '';
    }
    if (field && type === "next") {
      if (field && field.matStepperNext) {
        return `<button mat-button matStepperNext>${this.codeGeneratorUtilsService.addBindedLabels(field, "matStepperNext", "properties")}</button>`
      }
      else return '';

    }
  }
  addIcon(field: any) {
    let str = "";
    if (field && field.state && field.iconIconStep || field.svgIconIconStep || field.fontSetIconStep || field.fontIconIconStep) {
      str += `<ng-template ${this.codeGeneratorUtilsService.returnbindedAttribute(field, "state", "properties", "matStepperIcon")}>
      ${this.formCodeGenerator.getIconCodeNested(field, '', '', 'IconStep', [], 'IconStep', 'step')}
    </ng-template>`;
    }
    return str.trim();
  }
  addStepControlAndFormControl(field, type, fcontrol) {
    let str = "";
    if (type == "stepperFormControl" && field.stepControl && fcontrol) {
      str += `formGroupName="${field.stepControl || field.type + field.id}"  [stepControl]="$any(${fcontrol}.get('${field.stepControl || field.type + field.id}'))"`
    }
    else {
      if (field.stepControl) {
        str += `[stepControl]="${field.stepControl}" `
      }
      if (field.formControl) {
        str += `[formGroup]="${field.formControl}" `
      }
    }
    return str.trim();
  }
  getObj(objId) {

    return {
        id: objId,
        name: "step",
        type: "step",
        from: "",
        customId:objId,
        tagStyle:"IconStep",
        formField:false,
        tagEvent:"Step",
        tagGlobal:"Step",
        css:{
          step:{
            1440:{
              minHeight: "100px" 
            }
          }
        },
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
            value: "IconStep",
            changeableKey: "tagStyle",
            linkVariable: false,
            from: "rightSideBar",
            id: objId,
            propType: "styleChangerProp",
            selectedValueKey: 'item.tagLabel',
          optionDisplayKey:'item.tagName',
            options:[{tagLabel:"IconStep",tagName:"Mat-icon"}]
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
        ],
        value: [

        ],
      accessibility:[]
    };
  }
  getTags() {
    return {
      icon :{
        cssClassName:".step-Icon-",
        type: "simple",
        tagName: "IconStep",
      }
    }
  }
  getRenderingProps() {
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
          .concat(widgetBaseClass.getWidgetProps('icon','IconStep'))
          .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
          .concat(widgetBaseClass.getEventAttributes(this.getTags()))
          // .concat(widgetBaseClass.getFlexAttributes(this.getTags()))      
          // .concat(widgetBaseClass.getFlexContainerAttributes(this.getTags()));
  }      
  getPanels() {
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

  getClasses(id: string): string[] {
    let classes: string[] = [
      "step-",
      "step-Icon-"
    ]
    return classes.map(cls => { return cls + id });
  }
}