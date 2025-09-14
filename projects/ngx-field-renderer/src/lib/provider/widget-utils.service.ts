import { Injectable } from "@angular/core";
import { GlobalAttributeName, CommonAttributeName, PropertiesSubType, defaultVariableData, AttributeService } from "./data/attributes.service";
import { MatIconsWidget } from "./data/mat-icon";
import { StyleService } from "./data/styles.service";
export enum PropertyType {
  properties = "properties",
  matFormFieldProperties = "matFormFieldProperties",
  validation = "validation",
  behavior = "behavior",
  accessibility = "accessibility",
  inputs = "inputs",
  outputs = "outputs"
}

export const PROPERTY_TYPES = Object.keys(PropertyType);

@Injectable({
  providedIn: 'root'
})
export class WidgetUtilsService {
  constructor(private attributeService: AttributeService, private styleService: StyleService) { }

  // move it into iconWidget.ts once that is refactored and converted into a service 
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
      ...MatIconsWidget.getIconObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      id: objId // Already in object?
    }
    const tags = MatIconsWidget.getTags()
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
}