import { Injectable } from "@angular/core";
import { GlobalAttributeName, CommonAttributeName, PropertiesSubType, defaultVariableData, ImgAttributeName, MatFormFieldAttributeName, AttributeService } from "./data/attributes.service";
import { ImageWidget } from "./data/image/image";
import { MatIconsWidget } from "./data/mat-icon";
import { StyleService } from "./data/styles.service";
import { PROPERTY_TYPES } from "./materialDataObj";


@Injectable({
  providedIn: 'root'
})
export class WidgetUtilsService {
  constructor(
    private attributeService: AttributeService,
    private styleService: StyleService,
    public imageWidget: ImageWidget,
    ) { }

  // move it into iconWidget.ts once that is refactored and converted into a service 
  
  getImageObj(objId){
    const globalAttributes = [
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
      GlobalAttributeName.HIDDEN,
      GlobalAttributeName.SPELLCHECK,
      GlobalAttributeName.TRANSLATE,
      GlobalAttributeName.DRAGGABLE,

    ];
    const ImageAttributes = [
      ImgAttributeName.DIRECTIVE,
      ImgAttributeName.MATLISTAVATAR,
      ImgAttributeName.ALT
    ]
    const commonAttributes = [
      CommonAttributeName.ROLE,
    ]
    const defaultValues = [];
    defaultValues[GlobalAttributeName.CUSTOM_NAME]="img"+objId;
    //defaultValues[ImgAttributeName.CUSTOM_ID]=objId;
   // defaultValues[CommonAttributeName.ROLE] = 'img'

    const imgObj: any = {
      ...this.imageWidget.getImageObj(objId),
      ...this.attributeService.getObjectKeysForAttributes(globalAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(commonAttributes, defaultValues),
      ...this.attributeService.getObjectKeysForAttributes(ImageAttributes, defaultValues),
      id: objId
    };
    const tags = this.imageWidget.getTags()
    const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(globalAttributes, objId);
    const commonAttributesObjectArray = this.attributeService.getCommonAttributes(commonAttributes, objId);
    const imageAttributesObjectArray = this.attributeService.getImageAttributes(ImageAttributes, objId);
   // let formAttributesObjectArray = this.attributeService.getFormFieldAttributes(formFieldAttr, objId);
    for (let index = 0; index < globalAttributesObjectArray.length; index++) {
      const element = globalAttributesObjectArray[index];
      if(element.name==="customId"){
        element.value=objId;
      }
    }
   /* for (let index = 0; index < formAttributesObjectArray.length; index++) {
      if (formAttributesObjectArray[index].changeableKey === "templateRef") {
        formAttributesObjectArray[index].propType = 'attribute';
      }
    }*/
    imgObj.properties = [
      ...imgObj.properties,
      ...this.attributeService.getSourceField(objId,"Source", "source", "src", "imgSource", "img", true),
      ...globalAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...commonAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
    //  ...formAttributesObjectArray,
      ...imageAttributesObjectArray.filter(attr => attr.propType !== PropertiesSubType.BAHAVIOR && attr.propType !== PropertiesSubType.ACCESSIBILITY),
      ...(this.styleService.getFlexLayoutStylesSimple(objId, ".image-", "") as []),
      ...(this.styleService.getTagEvents(objId,tags) as []),
    ];
    imgObj.behavior = [
      ...(imgObj.behavior || []),
      ...globalAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.BAHAVIOR),
    ];
    imgObj.accessibility = [
      ...(imgObj.accessibility || []),
      ...commonAttributesObjectArray.filter(attr => attr.propType === PropertiesSubType.ACCESSIBILITY),
    ];
    return imgObj;

  }
  getImgSourceFormCtrlValue(field): string {
    let str = '';
    let value = field.value;
    if (value) {
      if (typeof value === 'string') {
        str = value;
      } if (value.url) {
        str = value.url;
      }
    }
    return str;
  }
}