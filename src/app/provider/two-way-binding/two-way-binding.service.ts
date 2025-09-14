import { Injectable } from "@angular/core";
import { ServiceService } from "../service.service";
import { FieldConfig } from "src/app/angularMaterial/field.interface";
import { TableCssUtilService } from "../data/extTable/table-css-util.service";
import { StyleParserService } from "../code-parser/style-parser/style-parser.service";

@Injectable({
    providedIn: 'root'
})
export class TwoWayBindingService {

    constructor(
        private styleParser: StyleParserService,
        private service: ServiceService,
        private tableCssUtil: TableCssUtilService
    ) { }

    async saveCss(draggedArr: FieldConfig[], cssData: string, projectId) {
        for (let index = 0; index < draggedArr?.length; index++) {
            let dElement: FieldConfig = draggedArr[index];
            if (this.service.simpleContainerWidgets.includes(dElement.type)) {
                draggedArr[index].value = await this.saveCss(dElement.value, cssData, projectId);
            }
            if (this.service.complexContainerWidgets.includes(dElement.type)) {
                for (let j = 0; j < dElement?.value?.length; j++) {
                    const element = dElement?.value[j];
                    dElement.value[j].value = await this.saveCss(element.value, cssData, projectId);
                }
            }
            if (dElement?.type === "table") {
                dElement = this.tableCssUtil.updateControlsTemplateCellHeader(dElement, cssData, projectId);
                dElement = await this.tableCssUtil.updateControlsTemplates(dElement, cssData, projectId);
            }
            await this.styleParser?.setCssClassStyles(dElement, cssData, projectId).subscribe(res => { });
        }
        return draggedArr;
    }
}