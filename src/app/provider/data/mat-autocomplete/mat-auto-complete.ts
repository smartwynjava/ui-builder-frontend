import { IWidget } from '../IWidget';
import { AttributeService, CommonAttributeName, GlobalAttributeName, MatFormFieldAttributeName, PropertiesSubType, ValidatorName, defaultVariableData } from '../attributes.service';
import { widgetBaseClass } from '../widgetBaseClass';
import { HeadingEnum } from '../headings/headings';
import { StyleService } from '../styles.service';
import { CodeGeneratorUtilsService } from '../../code-generator/code-generator-utils.service';
import { EventsCodeGeneratorService } from '../../code-generator/events-code-generator.service';
import { GlobalPropertiesCodeGeneratorService } from '../../code-generator/global-properties-code-generator.service';
import { FlexPropertiesCodeGeneratorService } from '../../code-generator/flex-properties-code-generator.service';
import { Injectable } from '@angular/core';
import { PROPERTY_TYPES } from '../../materialDataObj';
import { PropertiesService } from '../properties.service';
import { FormControlCodeGeneratorService } from '../../code-generator/form-control-code-generator.service';
import { WidgetUtilsService } from '../../widget-utils.service';
import { MatIconsWidget } from '../mat-icon';

@Injectable({ providedIn: 'root' })
export class MatAutoCompleteWidget implements IWidget {
    count: number = 0;
    constructor(
        private styleService: StyleService,
        private attributeService: AttributeService,
        private codeGeneratorUtilsService: CodeGeneratorUtilsService,
        private eventsCodeGeneratorService: EventsCodeGeneratorService,
        private globalPropertiesCodeGeneratorService: GlobalPropertiesCodeGeneratorService,
        private flexPropertiesCodeGeneratorService: FlexPropertiesCodeGeneratorService,
        private formControlCodeGeneratorService: FormControlCodeGeneratorService,
        private propService: PropertiesService,
        private iconWidget: MatIconsWidget,
        private widgetUtilsService: WidgetUtilsService
    ) { }
    getWidgetObj = (objId) => {
        const validators = [
            ValidatorName.REQUIRED,
            ValidatorName.REQUIRED_MESSAGE
        ];
        const matFormFieldProperties = [
            MatFormFieldAttributeName.LABEL,
            MatFormFieldAttributeName.APPEARANCE,
            MatFormFieldAttributeName.COLOR,
            MatFormFieldAttributeName.FLOAT_LABEL,
            MatFormFieldAttributeName.TEMP_REF,
            MatFormFieldAttributeName.HIDE_REQUIRED_MARKER,
            MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT,
            MatFormFieldAttributeName.HINT_MESSAGE,
            MatFormFieldAttributeName.HINT_LABEL,
            MatFormFieldAttributeName.PREFIX_TYPE,
            MatFormFieldAttributeName.PREFIX_MESSAGE,
            MatFormFieldAttributeName.PREFIX_ICON,
            MatFormFieldAttributeName.SUFFIX_TYPE,
            MatFormFieldAttributeName.SUFFIX_MESSAGE,
            MatFormFieldAttributeName.SUFFIX_ICON,

        ];
        const globalAttributes = [
            GlobalAttributeName.HIDDEN,
            GlobalAttributeName.DRAGGABLE,
            GlobalAttributeName.AUTOFOCUS,
        ];
        const commonAttributes = [
            CommonAttributeName.PANELCLASS,
            CommonAttributeName.DISABLED,
            CommonAttributeName.DISABLE_RIPPLE,
            CommonAttributeName.ARIALABEL,
            CommonAttributeName.ARIA_LABELLEDBY

        ]

        const defaultValues = [];
        defaultValues[MatFormFieldAttributeName.APPEARANCE] = 'fill';
        defaultValues[MatFormFieldAttributeName.LABEL] = 'Type';
        defaultValues[ValidatorName.REQUIRED] = false;
        defaultValues[ValidatorName.READONLY] = false;
        defaultValues[CommonAttributeName.OPTIONS] = [];
        defaultValues[GlobalAttributeName.CUSTOM_NAME] = 'autocomplete' + objId;
        defaultValues[GlobalAttributeName.CUSTOM_ID] = objId;
        defaultValues[CommonAttributeName.DISABLED] = false;
        defaultValues[MatFormFieldAttributeName.HINT_MESSAGE_ALIGNMENT] = "end";



        var autoCompleteObj: any = {
            ...this.getObj(objId),
            ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
            ...this.attributeService.getObjectKeysForAttributes(validators, defaultValues),
            ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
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
            if (element.name === "customName" || element.name === "formControl") {
                element.value = "autocomplete" + objId;
            }
            if (element.name === "formControl") {
                autoCompleteObj[element.name] = autoCompleteObj.type + objId;
            }
        }
        autoCompleteObj.properties = [
            ...autoCompleteObj.properties,
            ...(this.attributeService.getGlobalTags(objId, nTags) as []),
            ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
            ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
            ...(this.styleService.getTagEvents(objId, tags) as []),
            ...this.propService.getNestedWidgetProps(iconProps1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconBehavior1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconAccess1, objId, 'IconSuffix'),
            ...this.propService.getNestedWidgetProps(iconProps2, objId, 'IconPrefix'),
            ...this.propService.getNestedWidgetProps(iconBehavior2, objId, 'IconPrefix'),
            ...this.propService.getNestedWidgetProps(iconAccess2, objId, 'IconPrefix'),
        ];
        autoCompleteObj.properties.push(this.propService.getFormControlProperty(objId, autoCompleteObj.type, 'matAutoCompleteProp'));
        autoCompleteObj.validation = this.attributeService.getValidators(validators, objId);
        autoCompleteObj.behavior = [
            ...(autoCompleteObj.behavior || []),
            ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
            ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),

        ];
        autoCompleteObj.accessibility = [
            ...(autoCompleteObj.accessibility || []),
            ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),

        ];
        autoCompleteObj.matFormFieldProperties = this.attributeService.getFormFieldAttributes(matFormFieldProperties, objId);
        PROPERTY_TYPES.forEach(prop => {
            autoCompleteObj[prop]?.forEach(element => {
                element.variable = { ...defaultVariableData };
            });
        });
        autoCompleteObj.properties.forEach(prop => {
            if (prop.changeableKey === "iconTypeIconPrefix") {
                autoCompleteObj[prop.changeableKey] = prop.value;
            }
            if (prop.changeableKey === "iconTypeIconSuffix") {
                autoCompleteObj[prop.changeableKey] = prop.value;
            }
            if (prop.changeableKey == "iconIconPrefix") {
                prop.value = ''
            }
            if (prop.changeableKey == "iconIconSuffix") {
                prop.value = ''
            }
            if (prop.changeableKey == "disabled" && prop.propType == "selectedProps") {
                prop.propType = 'behavior'
            }

        });
        autoCompleteObj['suffixType'] = "span";
        autoCompleteObj['prefixType'] = "span";
        return autoCompleteObj;
    }

    getWidgetForSideBar(objId, heading?: HeadingEnum) {
        return {
            sideBarToolData: {
                image: "post_add",
                label: "Auto Complete"
            },
            formField: true,
            type: "autoComplete",
            id: objId
        }
    }
    getCode(field: any, type: any, formGroup: any, heading?: HeadingEnum) {
        field['tags'] = this.getTags();
        return `
    <mat-form-field
     class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'MatFormField')}${field.id} ${field.classMatFormField ? field.classMatFormField : ''}"
     ${this.codeGeneratorUtilsService.addStyle(field, 'MatFormField')}
     ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatFormField')}
     ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatFormField')}
     ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatFormField')}
        ${this.codeGeneratorUtilsService.addTemplateRefAttr(field)}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'floatLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'matFormFieldColor')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hintLabel')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'appearance')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'draggable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'hidden')}
        ${this.codeGeneratorUtilsService.addHideRequireMarkerAtteribute(field)}>${this.getLabel(field)}
      <input
      matInput
      [matAutocomplete]="auto"
      class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), 'Input')}${field.id} ${field.classInput ? field.classInput : ''}"
      ${this.codeGeneratorUtilsService.addStyle(field, 'Input')}
      ${this.eventsCodeGeneratorService.generateEventString(field, '', 'Input')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'Input')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'Input')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'placeholder')}
      ${this.formControlCodeGeneratorService.addValidationAttribute(field)}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'step')}
      ${this.formControlCodeGeneratorService.generateFormControlStr(field, type)}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autofocus')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'minLength')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'maxLength')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'pattern')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'role')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabel')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'ariaLabelledby')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'spellcheck')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'contenteditable')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'autocomplete')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'activeOption')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'optionSelections')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'panelClosingActions')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'connectedTo')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'panelOpen')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'position')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'readonly')}
        type="${field.inputType}"
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'required')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'size')}>
        <mat-autocomplete
        class="${this.codeGeneratorUtilsService.getClassFromTag(this.getTags(), '')}${field.id} ${field.class ? field.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(field, '')}
        ${this.eventsCodeGeneratorService.generateEventString(field, '', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', '')}
        ${this.classAuto(field)}
        ${this.addautoActiveFirstOption(field)}
         #auto="matAutocomplete"
         ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'classList')}
         ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'disableRipple')}
         ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'displayWith')}
         ${this.codeGeneratorUtilsService.returnExpressionAttribute(field, 'panelWidth')}
         >${this.createOptGroupOROptionsStr(field, 'select', this.getTags())}
        </mat-autocomplete>
        ${this.formControlCodeGeneratorService.addMatHint(field, 'start')}
        ${this.formControlCodeGeneratorService.addMatHint(field, 'end')}
        ${this.formControlCodeGeneratorService.addAdvSuffix(field, this.getTags())}${this.formControlCodeGeneratorService.addAdvPrefix(field, this.getTags())}${this.formControlCodeGeneratorService.addErrorMarkup(field, type, formGroup)}
        </mat-form-field>`;
    }
    getLabel(field) {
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
    createOptGroupOROptionsStr(data, type, tagList) {
        let html = "";
        if (data.matOptGroup && data.matOptGroup.length > 0) {
            let index = data.properties.findIndex(prop => prop.changeableKey === 'matOptGroup')
            // let index2 = data.properties.findIndex(prop => prop.changeableKey === 'optGroupLabel')
            // let index3 = data.properties.findIndex(prop => prop.changeableKey === 'optGroupDisable')

            html = `<mat-optgroup
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'OptGroup')}${data.id} ${data.classOptGroup ? data.classOptGroup : ''}"
      ${this.codeGeneratorUtilsService.addStyle(data, 'OptGroup')}
      ${this.eventsCodeGeneratorService.generateEventString(data, '', 'OptGroup')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'OptGroup')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'OptGroup')}
      *ngFor="let group of ${data.properties[index].variable.variableData.variableName}"
        ${data.optGroupLabel ? (`[label]="${data.optGroupLabel}"`) : ''}
        ${data.optGroupDisable ? `[disabled]="${data.optGroupDisable}"` : ''}>
      ${this.getGroupOptions(data, type, tagList)}
      </mat-optgroup>`    }
        if (!data.matOptGroup) {
            let variableData = data.properties.find(prop => prop.changeableKey === 'options')?.variable?.variableData;
            if (type === 'select' && data.name !== 'radioButton' &&
                (variableData?.targetAction === "serviceVariable" || variableData?.targetAction === "restApi")) {
                html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')}
        *ngFor="let item of ${variableData.variableName}"
        ${this.codeGeneratorUtilsService.getStrProp(data, 'customIdOptions', 'id')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'disabledOptions', 'disabled')}
        >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
            }
            if (type === 'radio' && data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "restApi")) {
                let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
                html = `<mat-radio-button
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelRadio')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
      ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
      ${this.eventsCodeGeneratorService.generateEventString(data, '', '')}
      ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', '')}
      ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', '')}
      class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, '')}${data.id} ${data.class ? data.class : ''}"
      ${this.codeGeneratorUtilsService.addStyle(data, '')}
      ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.eventsCodeGeneratorService.generateEventString(data, 'RadioButton', '')} >{{${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}}}</mat-radio-button>`;
            }
            else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
                let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
                if (type == 'select') {
                    html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        *ngFor="let item of ${optionss}"
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'customIdOptions', 'id')}
        ${this.codeGeneratorUtilsService.getStrProp(data, 'disabledOptions', 'disabled')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} >${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}</mat-option>`;
                }
                else if (type == 'radio') {
                    html = `<mat-radio-button
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaLabelledbyRadio')}
        ${this.codeGeneratorUtilsService.returnExpressionAttribute(data, 'ariaDescribedbyRadio')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', '')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', '')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', '')}
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, '')}${data.id} ${data.class ? data.class : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, '')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of ${optionss}" ${this.eventsCodeGeneratorService.generateEventString(data, 'RadioButton', '')} >{{${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}}}</mat-radio-button>`;
                }
            }
        }
        return html;
    }
    getGroupOptions(data, type, tagList) {
        let html = '';
        if (type === 'select' && data.properties.find(prop => prop.changeableKey === 'options') && data.properties.find(prop => prop.changeableKey === 'options').variable && data.properties.find(prop => prop.changeableKey === 'options').variable.variableData && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "serviceVariable" || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.targetAction === "restApi")) {
            let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
            let opt = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
            html = `<mat-option
        class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
        ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
        ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
        ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')}  *ngFor="let item of group[${optionss ? optionss : "'" + opt + "'"}]">{{${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}}}</mat-option>`;
        }
        else if (data.options.length !== 0 && data.properties.find(prop => prop.changeableKey === 'options').variable && (data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== '' || data.properties.find(prop => prop.changeableKey === 'options').variable.variableData !== null)) {
            let optionss = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData.variableName;
            let opt = data.properties.find(prop => prop.changeableKey === 'options').variable.variableData;
            if (type == 'select') {
                html = `<mat-option
          class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'Options')}${data.id} ${data.classOptions ? data.classOptions : ''}"
          ${this.codeGeneratorUtilsService.addStyle(data, 'Options')}
          ${this.eventsCodeGeneratorService.generateEventString(data, '', 'Options')}
          ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(data, '', 'Options')}
          ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(data, '', 'Options')}
          ${this.codeGeneratorUtilsService.getStrValue(data, 'selectedValueKey')} *ngFor="let item of group[${optionss ? optionss : "'" + opt + "'"}]">{{${this.codeGeneratorUtilsService.getStrDisplay(data, 'optionDisplayKey')}}}</mat-option>`;
            }

        }
        return html;
    }
    addMatHint(field, tagList) {
        let str = '';
        let classStr = `class="${this.codeGeneratorUtilsService.getClassFromTag(tagList, 'MatHint')}${field.id} ${field.classMatHint ? field.classMatHint : ''}" ${this.codeGeneratorUtilsService.addStyle(field, 'MatHint')}    `
        if (field && field.hintMessage && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData) {
            if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableType === "expression") {
                if (field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('{{') >= 0
                    && field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.indexOf('}}') >= 0) {
                    let ans = this.codeGeneratorUtilsService.expToHTML(field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData.trim());
                    str += `<mat-hint ${classStr}
              ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
              ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
              ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${ans}}}</mat-hint>`

                }
                else
                    str += `<mat-hint ${classStr}
             ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
             ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
              ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${field.matFormFieldProperties.find(prop => prop.name === "hintMessage").variable.variableData}}}</mat-hint>`
            }
            else str += `<mat-hint ${classStr}
       ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
       ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}>{{${field['hintMessage']}}}</mat-label>`

        }
        else if (field.hintMessage) {
            str += `<mat-hint ${classStr}
        ${this.globalPropertiesCodeGeneratorService.generateGlobalAttrString(field, '', 'MatHint')}
        ${this.flexPropertiesCodeGeneratorService.generateFlexChildString(field, '', 'MatHint')}
         ${this.eventsCodeGeneratorService.generateEventString(field, '', 'MatHint')}> ${field.hintMessage}</mat-hint>`;
        }
        return str.trim();
    }
    addautoActiveFirstOption(field: any) {
        let str = '';
        if (field.autoActiveFirstOption) {
            str += `autoActiveFirstOption`;
        }
        return str.trim();
    }
    classAuto(field) {
        let str = '';
        if (field.classList) {
            str += ` class="${field.classList}"`
        }
        return str;
    }
    getObj(objId) {
        return {
            id: objId,
            name: "autoComplete",
            value: "",
            from: "",
            label: "autoComplete",
            type: "autoComplete",
            readonly: false,
            class: "",
            options: [],
            width: null,
            color: null,
            fontSize: null,
            onChange: null,
            formField: true,
            customId: objId,
            customName: "autoComplete" + objId,
            formControl: "autoComplete" + objId,
            generateFormControl: true,
            bindedFormControl: null,
            viewValue: null,
            inputType: "text",
            inputValue: "",
            placeholder: "",
            backgroundcolor: null,
            matFormFieldColor: "primary",
            tagEvent: "AutoComplete",
            tagGlobal: "MatFormField",
            disableRipple: false,
            tagStyle: "MatFormField",
            validation: [],
            sideBarToolData: {
                image: "post_add",
                label: "Auto Complete",
            },
            properties: [
                {
                    name: "readonly",
                    type: "checkbox",
                    label: "Read-only",
                    value: false,
                    changeableKey: "readonly",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "matInputProp",
                    variable: { ...defaultVariableData }
                },
                {
                    name: "matOptGroup",
                    value: [],
                    label: "Mat Option Group",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "matOptGroup",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                    list: 'list',
                },
                {
                    name: "options",
                    value: [],
                    label: "Options",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "options",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                    list: 'list',
                },
                {
                    name: "optGroupLabel",
                    value: "",
                    label: "Option Group Label",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "optGroupLabel",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "optGroupDisable",
                    value: "",
                    label: "Option Group Disable",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "optGroupDisable",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "optionDisplayKey",
                    value: [],
                    label: "Option Display Value",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "optionDisplayKey",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "selectedValueKey",
                    value: [],
                    label: "Selected Value Key",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "selectedValueKey",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "value",
                    value: [],
                    label: "Default Value",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "value",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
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
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    propType: "styleChangerProp",
                    options: [{ tagLabel: "AutoComplete", tagName: "Mat-autocomplete" }, { tagLabel: "MatFormField", tagName: "Mat-form-field" }
                        , { tagLabel: "Label", tagName: "Mat-label" }, { tagLabel: "Input", tagName: "MatInput" }, { tagLabel: "Options", tagName: "Mat-option" }
                        , { tagLabel: "OptGroup", tagName: "Mat-optGroup" }, { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" }, { tagLabel: "SpanSuffix", tagName: "Suffix-span" }, { tagLabel: "SpanPrefix", tagName: "Prefix-span" }
                        , { tagLabel: "IconSuffix", tagName: "Suffix-icon" }, { tagLabel: "IconPrefix", tagName: "Prefix-icon" }, { tagLabel: "Error", tagName: "Mat-error" }]
                },
                {
                    name: "tagEvent",
                    type: "select",
                    label: "Events for tag",
                    value: "AutoComplete",
                    changeableKey: "tagEvent",
                    linkVariable: false,
                    from: "rightSideBar",
                    id: objId,
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    propType: "eventChangerProp",
                    options: [
                        { tagLabel: "AutoComplete", tagName: "Mat-autocomplete" },
                        { tagLabel: "MatFormField", tagName: "Mat-form-field" },
                        { tagLabel: "Label", tagName: "Mat-label" },
                        { tagLabel: "Input", tagName: "MatInput" },
                        { tagLabel: "Options", tagName: "Mat-option" },
                        { tagLabel: "OptGroup", tagName: "Mat-optGroup" },
                        { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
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
                    selectedValueKey: 'item.tagLabel',
                    optionDisplayKey: 'item.tagName',
                    propType: "globalChangerProp",
                    options: [
                        { tagLabel: "AutoComplete", tagName: "Mat-autocomplete" },
                        { tagLabel: "MatFormField", tagName: "Mat-form-field" },
                        { tagLabel: "Label", tagName: "Mat-label" },
                        { tagLabel: "Input", tagName: "MatInput" },
                        { tagLabel: "Options", tagName: "Mat-option" },
                        { tagLabel: "OptGroup", tagName: "Mat-optGroup" },
                        { tagLabel: "MatHintLeft", tagName: "Mat-hint-left" },
                        { tagLabel: "MatHintRight", tagName: "Mat-hint-right" },
                        { tagLabel: "SpanSuffix", tagName: "Suffix-span" },
                        { tagLabel: "SpanPrefix", tagName: "Prefix-span" },
                        { tagLabel: "Error", tagName: "Mat-error" },
                    ],
                },

                {
                    name: "closed",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "closed",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "closed",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "autoComEvent",
                },
                {
                    name: "openedE",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "opened",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "openedE",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "autoComEvent",
                },
                {
                    name: "optionActivated",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "optionActivated",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "optionActivated",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "autoComEvent",
                },
                {
                    name: "optionSelected",
                    value: {
                        name: null,
                        arguments: {},
                    },
                    label: "optionSelected",
                    type: "events",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "optionSelected",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    propType: "autoComEvent",
                },

                {
                    name: "inputType",
                    value: "text",
                    label: "Type",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "inputType",
                    id: objId,
                    from: "rightSideBar",
                    options: [
                        "color",
                        "date",
                        "datetime-local",
                        "email",
                        "month",
                        "number",
                        "password",
                        "search",
                        "tel",
                        "text",
                        "time",
                        "url",
                        "week",
                    ],
                    propType: "matInputProp",
                },
                {
                    name: "placeholder",
                    value: "Username",
                    label: "placeholder",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "placeholder",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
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
                {
                    name: "activeOption",
                    value: null,
                    label: "activeOption",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "activeOption",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
                },
                {
                    name: "optionSelections",
                    value: null,
                    label: "optionSelections",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "optionSelections",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
                },
                {
                    name: "panelClosingActions",
                    value: null,
                    label: "panelClosingActions",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "panelClosingActions",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
                },
                {
                    name: "autocomplete",
                    value: null,
                    label: "autocomplete",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "autocomplete",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "connectedTo",
                    value: null,
                    label: "connectedTo",
                    type: "input",
                    inputType: "text",
                    linkVariable: true,
                    changeableKey: "connectedTo",
                    id: objId,
                    from: "rightSideBar",
                    readonly: false,
                    propType: "matInputProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "autocompleteDisabled",
                    type: "checkbox",
                    label: "Disable AutoComplete",
                    value: false,
                    changeableKey: "autocompleteDisabled",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "matInputProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "panelOpen",
                    type: "checkbox",
                    label: "panelOpen",
                    value: false,
                    changeableKey: "panelOpen",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "matInputProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "position",
                    value: "auto",
                    label: "position",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "position",
                    id: objId,
                    from: "rightSideBar",
                    options: ["auto", "above", "below"],
                    propType: "matInputProp",
                },
                {
                    name: "filteredOptions",
                    value: [],
                    label: "filteredOptions",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "filteredOptions",
                    id: objId,
                    from: "rightSideBar",
                    readonly: true,
                    formArray: false,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                    list: 'list',
                },
                {
                    name: "filterFunc",
                    value: null,
                    label: "filter",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    functype: true,
                    changeableKey: "filterFunc",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    optionDisplayKey: 'item.name',
                    selectedValueKey: 'item.name',
                    propType: "matAutoCompleteProp",
                },
                {
                    name: "autoActiveFirstOption",
                    type: "checkbox",
                    label: "autoActiveFirstOption",
                    value: false,
                    changeableKey: "autoActiveFirstOption",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "disableRipple",
                    type: "checkbox",
                    label: "disableRipple",
                    value: false,
                    changeableKey: "disableRipple",
                    linkVariable: true,
                    from: "rightSideBar",
                    id: objId,
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "classList",
                    value: null,
                    label: "classList",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "classList",
                    id: objId,
                    from: "rightSideBar",
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
                {
                    name: "displayWith",
                    value: null,
                    label: "displayWith",
                    type: "select",
                    inputType: "text",
                    linkVariable: false,
                    changeableKey: "displayWith",
                    id: objId,
                    from: "rightSideBar",
                    options: [],
                    optionDisplayKey: 'item.name',
                    selectedValueKey: 'item.name',
                    propType: "matAutoCompleteProp",
                },
                {
                    name: "panelWidth",
                    value: null,
                    label: "panelWidth",
                    linkVariable: true,
                    type: "input",
                    inputType: "text",
                    changeableKey: "panelWidth",
                    id: objId,
                    from: "rightSideBar",
                    propType: "matAutoCompleteProp",
                    variable: { ...defaultVariableData },
                },
            ],
            behavior: [
            ],
            accessibility: [],
        }
    }
    getTags() {
        return {
            matFormField: {
                cssClassName: ".autocomplete-matFormField-",
                type: "container",
                tagName: "MatFormField",
            },
            label: {
                cssClassName: ".autocomplete-label-",
                type: "simple",
                tagName: "Label",
            },
            input: {
                cssClassName: ".autocomplete-input-",
                type: "simple",
                tagName: "Input",
            },
            autoComplete: {
                cssClassName: ".autocomplete-",
                type: "simple",
                tagName: "",
            },
            options: {
                cssClassName: ".autocomplete-options-",
                type: "simple",
                tagName: "Options",
            },
            optGroup: {
                cssClassName: ".autocomplete-optGroup-",
                type: "simple",
                tagName: "OptGroup",
            },
            matHint: {
                cssClassName: ".autocomplete-matHint-",
                type: "simple",
                tagName: "MatHint",
            },
            spanSuffix: {
                cssClassName: ".autocomplete-spanSuffix-",
                type: "simple",
                tagName: "SpanSuffix",
            },
            spanPrefix: {
                cssClassName: ".autocomplete-spanPrefix-",
                type: "simple",
                tagName: "SpanPrefix",
            },
            iconSuffix: {
                cssClassName: ".autocomplete-iconSuffix-",
                type: "simple",
                tagName: "IconSuffix",
            },
            iconPrefix: {
                cssClassName: ".autocomplete-iconPrefix-",
                type: "simple",
                tagName: "IconPrefix",
            },
            error: {
                cssClassName: ".autocomplete-error-",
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
            "autocomplete",
            "classInput",
            "styleInput",
            "autoActiveFirstOption",
            "classList",
            "panelWidth",
            "autocompleteDisabled",
            "inputType",
            //validation
            "required",
            "requiredMesssage",
            "minLengthMessage",
            "maxLengthMessage",
            "patternMessage",
            "styleError",
            "classError",
            "pattern",
            "max",
            "min",
            "step",
            "icon",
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
        // .concat(widgetBaseClass.getFlexAttributes(this.getTags()));
    }
    getPanels() {
        return [
            {
                name: 'Mat Autocomplete',
                propType: 'matAutoCompleteProp',
                value: [],
            },
            {
                name: 'Mat Input',
                propType: 'matInputProp',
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
                name: 'Behaviour',
                propType: 'behavior',
                value: [],
            },
            {
                name: 'Accessibility',
                propType: "accessibility",
                value: [],
            },
        ]

    }

    getClasses(id: string): string[] {
        let classes: string[] = [
            "autocomplete-matFormField-",
            "autocomplete-label-",
            "autocomplete-input-",
            "autocomplete-",
            "autocomplete-options-",
            "autocomplete-optGroup-",
            "autocomplete-matHint-",
            "autocomplete-spanSuffix-",
            "autocomplete-spanPrefix-",
            "autocomplete-iconSuffix-",
            "autocomplete-iconPrefix-",
            "autocomplete-error-"
        ]
        return classes.map(cls => { return cls + id });
    }
}
