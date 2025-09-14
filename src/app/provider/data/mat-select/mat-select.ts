
import { AttributeService, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, ValidatorName, defaultVariableData } from '../attributes.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { HeadingEnum } from '../headings/headings';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { StyleService } from '../styles.service';
import { Theme } from 'src/app/angularMaterial/field.interface';
import { IWidget } from '../IWidget';
import { PROPERTY_TYPES, WidgetService } from '../../materialDataObj';
import { MatIconsWidget } from '../mat-icon';
import { PropertiesService } from '../properties.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { ChildCodeGeneratorUtilsService } from '../../code-generator/child-code-generator-utils.service';
import { Injectable } from '@angular/core';
import { WidgetUtilsService } from '../../widget-utils.service';
@Injectable({ providedIn: 'root' })
export class MatSelectWidget implements IWidget {
    count: number = 0;
    constructor(
        private styleService: StyleService,
        private attributeService: AttributeService,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private childCodeGeneratorUtilsService: ChildCodeGeneratorUtilsService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
        private formControlCodeGeneratorService: FormControlCodeGeneratorService,
        private widgetUtilsService: WidgetUtilsService,
        private propService: PropertiesService,
        private iconWidget: MatIconsWidget
    ) {
    }
    getWidgetObj = (objId) => {
        const validators = [
            ValidatorName.REQUIRED, ValidatorName.REQUIRED_MESSAGE
        ];
        const matFormFieldProperties = [
            MatFormFieldAttributeName.LABEL,
            MatFormFieldAttributeName.APPEARANCE,
            MatFormFieldAttributeName.COLOR,
            MatFormFieldAttributeName.FLOAT_LABEL, MatFormFieldAttributeName.TEMP_REF, MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
            MatFormFieldAttributeName.HINT_LABEL, MatFormFieldAttributeName.HINT_MESSAGE,
            MatFormFieldAttributeName.PREFIX_TYPE, MatFormFieldAttributeName.PREFIX_MESSAGE, MatFormFieldAttributeName.PREFIX_ICON,
            MatFormFieldAttributeName.SUFFIX_TYPE, MatFormFieldAttributeName.SUFFIX_MESSAGE, MatFormFieldAttributeName.SUFFIX_ICON,
        ];
        const globalAttributes = [
            GlobalAttributeName.HIDDEN,
            GlobalAttributeName.DRAGGABLE,
            GlobalAttributeName.AUTOFOCUS,
        ];
        const commonAttributes = [
            CommonAttributeName.MAT_OPTGROUP,
            CommonAttributeName.OPT_GROUP_LABEL,
            CommonAttributeName.OPTGROUP_DISABLE,
            CommonAttributeName.OPTIONS,
            CommonAttributeName.OPTION_DISPLAY_KEY, CommonAttributeName.SELECTED_VALUE_KEY,
            CommonAttributeName.OPTION_DISABLE, CommonAttributeName.OPTION_ID,
            CommonAttributeName.VALUE, CommonAttributeName.MAT_SELECT_TRIGGER,
            CommonAttributeName.TYPE_AHEAD_DEBOUNCE_INTERVAL, CommonAttributeName.PANELCLASS,
            CommonAttributeName.DISABLE_OPTION_CENTERING, CommonAttributeName.DISABLE_RIPPLE,
            CommonAttributeName.MULTIPLE,
            CommonAttributeName.DISABLED,
            CommonAttributeName.ARIALABEL, CommonAttributeName.ARIA_LABELLEDBY,

        ]
        const defaultValues = [];
        defaultValues[MatFormFieldAttributeName.APPEARANCE] = "fill";
        defaultValues[MatFormFieldAttributeName.LABEL] = "Type";
        defaultValues[ValidatorName.REQUIRED] = false;
        defaultValues[ValidatorName.READONLY] = false;
        defaultValues[CommonAttributeName.OPTIONS] = [];
        defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
        defaultValues[GlobalAttributeName.CUSTOM_NAME] = "select" + objId;
        defaultValues[CommonAttributeName.DISABLED] = false;
        defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";
        defaultValues[MatFormFieldAttributeName.HIDE_REQUIRED_MARKER] = "false";


        var selectObj: any = {
            ...this.getObj(objId),
            ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
            ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
            ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
            ...this.attributeService.getObjectKeysForAttributes(matFormFieldProperties, defaultValues),
            id: objId
        };
        const tags = this.getTags();
        let nTags = { ...tags };
        delete nTags['iconSuffix'];
        delete nTags['iconPrefix'];
        let iconObj = JSON.parse(JSON.stringify({ ...this.iconWidget.getIconObjNested(objId) }));
        let iconProps1 = JSON.parse(JSON.stringify(iconObj.properties));
        let iconAccess1 = JSON.parse(JSON.stringify(iconObj.accessibility));
        let iconBehavior1 = JSON.parse(JSON.stringify(iconObj.behavior));
        let iconProps2 = JSON.parse(JSON.stringify(iconObj.properties));
        let iconAccess2 = JSON.parse(JSON.stringify(iconObj.accessibility));
        let iconBehavior2 = JSON.parse(JSON.stringify(iconObj.behavior));
        const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
        const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);

        for (let index = 0; index < globalAttributesObjectArray.length; index++) {
            const element = globalAttributesObjectArray[index];
            if (element.name === "customName") {
                element.value = "select" + objId;
            }
            if (element.name === "customId") {
                element.value = objId;
            }
        }
        selectObj.properties = [
            ...selectObj.properties,
            ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
            ...(this.attributeService.getGlobalTags(objId, nTags) as []),
            ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
            ...(this.styleService.getTagEvents(objId, tags) as []),
            ...this.propService.getNestedWidgetProps(iconProps1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconBehavior1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconAccess1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconProps2, objId, 'IconPrefix'),
            ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'IconPrefix'),
            ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'IconPrefix'),
        ];
        selectObj.properties.push(this.propService.getFormControlProperty(objId, selectObj.type, 'selectedProps'))
        selectObj.validation = this.attributeService.getValidators(validators, objId);
        selectObj.behavior = [
            ...(selectObj.behavior || []),
            ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
            ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

        ];
        selectObj.accessibility = [
            ...(selectObj.accessibility || []),
            ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

        ];
        selectObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
        PROPERTY_TYPES.forEach(prop => {
            selectObj[prop]?.forEach(element => {
                element.variable = { ...defaultVariableData };
            });
        });
        selectObj.properties.forEach((prop, i) => {
            if (prop.changeableKey === "iconTypeIconPrefix") {
                selectObj[prop.changeableKey] = prop.value;
            }
            if (prop.changeableKey === "iconTypeIconSuffix") {
                selectObj[prop.changeableKey] = prop.value;
            }
            if (prop.changeableKey == "iconIconPrefix") {
                prop.value = null;
            }
            if (prop.changeableKey == "iconIconSuffix") {
                prop.value = null;
            }
            if (prop.changeableKey == "customIdOptions" && prop.propType == 'globalProp') {
                selectObj.properties.splice(i, 1);
            }

        });
        selectObj['suffixType'] = "span";
        selectObj['prefixType'] = "span";
        return selectObj;
    }
    getWidgetForSideBar(objId, heading?: HeadingEnum) {
        return {
            sideBarToolData: {
                image: "arrow_drop_down_circle",
                label: "Select",
            },
            formField: true,
            type: "select",
            id: objId
        }
    }
    getCode(field: any, type: any, formGroup: any, heading?: HeadingEnum) {
        field['tags'] = this.getTags();
        return `
    <mat-form-field class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, 'MatFormField')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatFormField')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatFormField')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatFormField')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'floatLabel')}
        ${this.codeGeneratorUtilsService.addColorAttribute(field)}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'requireMarker', 'matFormFieldProperties', 'hideRequiredMarker')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'floatLabel', 'matFormFieldProperties', 'floatLabel')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hintLabel', 'matFormFieldProperties', 'hintLabel')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'appearance', 'matFormFieldProperties', 'appearance')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'draggable', 'behavior', 'draggable')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'hidden', 'behavior', 'hidden')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}>
        ${this.addLabelSelect(field)}
        <mat-select
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
        ${this.formControlCodeGeneratorService.addValidationAttribute(field)}
        ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'panelClass', 'properties', 'panelClass')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'placeholder', 'properties', 'placeholder')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaDescribedby')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'errorStateMatcher')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableripple', 'properties', 'disableRipple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'typeaheadDebounceInterval', 'properties', 'typeaheadDebounceInterval')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'errorStateMatcher')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'compareWith', 'properties', 'compareWith')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'sortComparator', 'properties', 'sortComparator')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'readonly', 'properties', 'readonly')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'multiple', 'properties', 'multiple')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disableOptionCentering', 'properties', 'disableOptionCentering')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'disabled', 'properties', 'disabled')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'required', 'validation', 'required')}
        ${this.codeGeneratorUtilsService.returnbindedAttribute(field, 'autofocus', 'behavior', 'autofocus')}
          ${this.codeGeneratorUtilsService.addFormAttr(field)}>${this.addSelectTrigger(field)}${this.childCodeGeneratorUtilsService.createOptGroupOROptionsStr(field, 'select', this.getTags())}
        </mat-select>
        ${this.formControlCodeGeneratorService.addMatHint(field,'start')}
        ${this.formControlCodeGeneratorService.addMatHint(field,"end")}
        ${this.formControlCodeGeneratorService.addAdvSuffix(field,this.getTags())}${this.formControlCodeGeneratorService.addAdvPrefix(field,this.getTags())}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>`;
    }
    private getObj(objId) {
        return {
            id: objId,
            customId: objId,
            name: "select",
            type: "select",
            inputType: "text",
            class: "",
            matOptGroup: [],
            optGroupLabel: "",
            options: [],
            disabled:false,
            value: [],
            width: null,
            color: null,
            fontSize: null,
            onChange: null,
            formField: true,
            formControl: 'select' + objId,
            backgroundcolor: null,
            multiple: false,
            tagStyle: "MatFormField",
            tagEvent: "Select",
            tagGlobal: "MatFormField",
            generateFormControl: true,
            bindedFormControl:null,
            validation: [],
            properties: [
                {
                    name: "tagGlobal",
                    type: "select",
                    label: "Global props for tag",
                    value: "MatFormField",
                    changeableKey: "tagGlobal",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    propType: "globalChangerProp",
                    options: [
                        { tagLabel: "Select", tagName: "Mat-select" },
                        { tagLabel: "MatFormField", tagName: "Mat-form-field" },
                        { tagLabel: "Label", tagName: "Mat-label" },
                        { tagLabel: "Options", tagName: "Mat-option" },
                        { tagLabel: "OptGroup", tagName: "Mat-optGroup" },
                        { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
                        { tagLabel: "Trigger", tagName: "Mat-trigger" },
                        { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
                        { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
                        { tagLabel: "Error", tagName: "Mat-error" },
                    ],
                },
                {
                    name: "disabled",
                    type: "checkbox",
                    label: "Disabled",
                    value: false,
                    changeableKey: "disabled",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "selectedProps",
                    variable: { ...defaultVariableData },
                },

                {
                    name: "errorStateMatcher",
                    value: "",
                    label: "Error State Matcher",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "errorStateMatcher",
                    id: objId,
                    from: "rightSideBar",
                    formArray: false,
                    propType: "selectedProps",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "placeholder",
                    value: "",
                    label: "placeholder",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "placeholder",
                    id: objId,
                    from: "rightSideBar",
                    formArray: false,
                    propType: "selectedProps",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "compareWith",
                    value: [],
                    label: "compareWith",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "compareWith",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    options: [],
                    optionDisplayKey: 'item.name',
                    selectedValueKey: 'item.name',
                    propType: "selectedProps",
                },
                {
                    name: "sortComparator",
                    value: [],
                    label: "Sort Comparator",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "sortComparator",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    options: [],
                    optionDisplayKey: "item.name",
                    selectedValueKey: "item.name",
                    propType: "selectedProps",
                },
                {
                    name: "openedChange",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "openedChange",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "openedChange",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "selectEvent",
                },
                {
                    name: "selectionChange",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "selectionChange",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "selectionChange",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "selectEvent",
                },
                {
                    name: "tagStyle",
                    type: "select",
                    label: "Styles for tag",
                    value: "MatFormField",
                    changeableKey: "tagStyle",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    propType: "styleChangerProp",
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    options: [
                        { tagLabel: "MatFormField", tagName: "Mat-form-field" }, { tagLabel: "Label", tagName: "Mat-label" }, { tagLabel: "Select", tagName: "Mat-select" }, { tagLabel: "Options", tagName: "Mat-option" },
                        { tagLabel: "OptGroup", tagName: "Mat-optGroup" }, { tagLabel: "Trigger", tagName: "Mat-select-trigger" }, { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" }, { tagLabel: "Error", tagName: "Mat-error" }, { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
                        { tagLabel: "SpanPrefix", tagName: "Prefix-span" }, { tagLabel: "IconSuffix", tagName: "Suffix-icon" }, { tagLabel: "IconPrefix", tagName: "Prefix-icon" }]
                },
                {
                    name: "tagEvent",
                    type: "select",
                    label: "Events for tag",
                    value: "Select",
                    changeableKey: "tagEvent",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    propType: "eventChangerProp",
                    options: [
                        { tagLabel: "Select", tagName: "Mat-select" },
                        { tagLabel: "MatFormField", tagName: "Mat-form-field" },
                        { tagLabel: "Label", tagName: "Mat-label" },
                        { tagLabel: "Options", tagName: "Mat-option" },
                        { tagLabel: "OptGroup", tagName: "Mat-optGroup" },
                        { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
                        { tagLabel: "Trigger", tagName: "Mat-trigger" },
                        { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
                        { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
                        { tagLabel: "IconSuffix", tagName: "Suffix-icon" },
                        { tagLabel: "IconPrefix", tagName: "Prefix-icon" },
                        { tagLabel: "Error", tagName: "Mat-error" },
                    ],
                },
            ],
            behavior: [],
            accessibility: [],
            matFormFieldProperties: [
                {
                    name: "matFormFieldColor",
                    value: "primary",
                    label: "Mat Form Field Color",
                    type: "select",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "matFormFieldColor",
                    id: objId,
                    from: "rightSideBar",
                    options: [null, "primary", "accent", "warn"],
                    propType: "formField",
                    variable: {
                        variableType: "",
                        variableData: "",
                        apiUrl: "",
                        requestType: "",
                        variableName: "",
                        serviceName: "",
                        methodName: "",
                        parameter: "",
                    },
                },
            ]
        };
    }
    getTags() {
        return {
            matFormField: {
                cssClassName: ".select-matFormField-",
                type: "container",
                tagName: "MatFormField",
            },
            label: {
                cssClassName: ".select-label-",
                type: "simple",
                tagName: "Label",
            },
            select: {
                cssClassName: ".select-",
                type: "simple",
                tagName: "",
            },
            options: {
                cssClassName: ".select-options-",
                type: "simple",
                tagName: "Options",
            },
            optGroup: {
                cssClassName: ".select-optgroup-",
                type: "simple",
                tagName: "OptGroup",
            },
            matHintLeft: {
                cssClassName: ".input-matLeftHint-",
                type: "simple",
                tagName: "MatHintLeft",
            },
            matHintRight: {
                cssClassName: ".input-matRightHint-",
                type: "simple",
                tagName: "MatHintRight",
            },
            spanSuffix: {
                cssClassName: ".select-spanSuffix-",
                type: "simple",
                tagName: "SpanSuffix",
            },
            spanPrefix: {
                cssClassName: ".select-spanPrefix-",
                type: "simple",
                tagName: "SpanPrefix",
            },
            iconSuffix: {
                cssClassName: ".select-iconSuffix-",
                type: "simple",
                tagName: "IconSuffix",
            },
            iconPrefix: {
                cssClassName: ".select-iconPrefix-",
                type: "simple",
                tagName: "IconPrefix",
            },
            error: {
                cssClassName: ".select-error-",
                type: "simple",
                tagName: "Error",
            },
            trigger: {
                cssClassName: ".select-trigger-",
                type: "simple",
                tagName: "Trigger",
            }

        }
    }
    getRenderingProps() {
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
            "styleTrigger",
            "classTrigger",
            "matSelectTrigger",
            "disableOptionCentering",
            "multiple",
            "typeaheadDebounceInterval",
            "panelClass",
            "dir",
            "matOptGroup",
            "classOptGroup",
            "styleOptGroup",
            "optGroupLabel",
            "optGroupDisable",
            "styleOptions",
            "classOptions",
            "disabledOption",
            "options",
            "selectedValueKey",
            "optionDisplayKey",
            "customIdOptions",
            "placeholder",
            "value",
            "formControl",
            "iconPrefix",
            "iconSuffix",
            //validation
            "required",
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
            .concat(widgetBaseClass.getWidgetProps('icon', 'IconPrefix'))
            .concat(widgetBaseClass.getWidgetProps('icon', 'IconSuffix'))
            .concat(widgetBaseClass.getEventAttributes(this.getTags()))
            .concat(widgetBaseClass.getStyleAttributes(this.getTags()))
            .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
    }
    getPanels() {
        return [
            {
                name: 'Mat Select',
                propType: 'selectedProps',
                value: [],
            },
            {
                name: 'Mat Form Field',
                propType: 'formField',
                value: [],
            },
            {
                name: 'General',
                propType: 'globalProp',
                value: [],
            },
            {
                name: 'Validations',
                propType: 'validation',
                value: [],
            },
            {
                name: 'Behavior',
                propType: 'behavior',
                value: [],
            },
            {
                name: 'Accessibility',
                propType: 'accessibility',
                value: [],
            },
        ]

    }
    addLabelSelect(field) {
        let str = '';
        if (field.label) {
            str += `<mat-label
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Label')}${field.id} ${field.classLabel ? field.classLabel : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Label')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Label')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Label')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Label')}
      >${this.codeGeneratorUtilsService.addBindedLabels(field, "label", "matFormFieldProperties")}</mat-label>`;
        }
        return str.trim();
    }
    addSelectTrigger(field) {

        let str = '';
        if (field && field.matSelectTrigger && field.properties.find(prop => prop.name === "matSelectTrigger") &&
            field.properties.find(prop => prop.name === "matSelectTrigger").variable
            && field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData) {
            if (field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableType === "expression") {
                if (field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.indexOf('{{') >= 0
                    && field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.indexOf('}}') >= 0) {
                    let ans = this.codeGeneratorUtilsService.expToHTML(field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData.trim());
                    str += `<mat-select-trigger
          ${this.codeGeneratorUtilsService.addStyle(field, 'Trigger')}
          class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}"
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Trigger')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Trigger')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Trigger')}
          >{{${ans}}}</mat-select-trigger>`

                }
                else
                    str += `<mat-select-trigger
           ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Trigger')}
           ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Trigger')}
               ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Trigger')}  ${this.codeGeneratorUtilsService.addStyle(field, 'Trigger')}  class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">{{${field.properties.find(prop => prop.name === "matSelectTrigger").variable.variableData}}}</mat-select-trigger>`
            }
            else str += `<mat-select-trigger
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Trigger')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Trigger')}
          ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Trigger')}  ${this.codeGeneratorUtilsService.addStyle(field, 'Trigger')}  class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">{{${field['matSelectTrigger']}}}</mat-select-trigger>`
        }
        else if (field.matSelectTrigger) {
            str += `<mat-select-trigger
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Trigger')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Trigger')}
           ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Trigger')}   ${this.codeGeneratorUtilsService.addStyle(field, 'Trigger')}  class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Trigger')}${field.id} ${field.classTrigger ? field.classTrigger : ''}">${field.matSelectTrigger}</mat-select-trigger>`;
        }
        return str.trim();
    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "select-matFormField-",
            "select-label-",
            "select-",
            "select-options-",
            "select-optgroup-",
            "input-matLeftHint-",
            "input-matRightHint-",
            "select-spanSuffix-",
            "select-spanPrefix-",
            "select-iconSuffix-",
            "select-iconPrefix-",
            "select-error-",

        ]
        return classes.map(cls => { return cls + id });
    }
}