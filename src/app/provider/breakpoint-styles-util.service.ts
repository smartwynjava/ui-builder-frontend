import { Injectable } from "@angular/core";
import { FieldConfig, Viewport } from "../angularMaterial/field.interface";
import { ObjectUtilService } from "./utils/object-util.service";
import { ViewportService } from "../components/sidebar/right-sidebar/viewport.service";
import { ActivatedRoute } from "@angular/router";

@Injectable({
    providedIn: 'root'
})
export class BreakpointStylesUtilService {
    breakpoints: Viewport[] = [];
    paramData: any;
    constructor(
        private objectUtilService: ObjectUtilService,
        private viewportService: ViewportService,
        private activatedRoute: ActivatedRoute,
    ) {
        this.getParamData();
        if (this.paramData.id) {
            this.viewportService.getViewportsByProjectId(this.paramData.id).subscribe(res => {
                this.breakpoints = res;
            }) 
        }
    }

    getSpecificBreakpointStyles(field: FieldConfig, tag: string, breakpoint: Viewport): any {
        let defaultBPWidth: string = this.getDefaultBreakpoint();
        let bpStyles = this.getStylesForTagAndBreakpointID(field, tag, breakpoint?.width?.toString());
        if (defaultBPWidth === breakpoint?.width?.toString()) {
            return bpStyles;
        }
        let defaultBpStyles = this.getStylesForTagAndBreakpointID(field, tag, defaultBPWidth);
        return { ...defaultBpStyles, ...bpStyles };

    }

    getStylesForTagAndBreakpointID(field: FieldConfig, tag: string, breakpointWidth: string): any {
        if (tag == "") {
            tag = field?.type;
        }
        if (field?.css?.[tag]?.[breakpointWidth]) {
            return this.objectUtilService.copyObject(field.css[tag][breakpointWidth]);
        }
        return null;
    }

    getDefaultBreakpoint(): string {
        return this.breakpoints?.length > 0 ? this.breakpoints?.find(bp => bp.width?.toString() == "1440")?.width?.toString() : '1440';
    }
    getParamData() {
        this.activatedRoute.params.subscribe(param => {
          this.paramData = param;
        });
      }
}