import { Injectable } from "@angular/core";
import { FieldConfig, Viewport } from "src/app/angularMaterial/field.interface";
import { ComponentMapperService } from "../../component-mapper";
import { StyleParserUtilService } from "./style-parser-util.service";
import { ViewportService } from "src/app/components/sidebar/right-sidebar/viewport.service";
import { GenerateCssService } from "../../generate-css.service";
import { concatMap } from "rxjs/operators";
import { of } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class StyleParserService {

  allBreakpoints: Viewport[] = [];

  constructor(
    private styleParserUtil: StyleParserUtilService,
    private viewportService: ViewportService,
    private generateCssService: GenerateCssService,
    private componentMapper: ComponentMapperService
  ) { }

  setCssClassStyles(field: FieldConfig, cssData, projectId) {
    return this.viewportService.getViewportsByProjectId(projectId).pipe(
      concatMap((res) => {
        this.allBreakpoints = res;
        return of(this.updateField(field, cssData));
      })
    );
  }

  updateField(field, cssData: string) {
    // let cssData = css?.value;
    for (let index = 0; index < this.allBreakpoints?.length; index++) {
      const breakpoint = this.allBreakpoints[index];
      let bpCss = this.getBreakpointBody(this.allBreakpoints, breakpoint, cssData);
      let classes = this.componentMapper.componentMapper[field.type]?.getClasses(field.id);
      if (bpCss && classes?.length > 0) {
        let styles: { tag: string, styles: any }[] = this.getStylesOfBreakpoint(bpCss, classes, field);
        styles?.forEach(style => {
          if (style.tag === "") {
            style.tag = field.type;
          }
          if (!field?.css) {
            field.css = {};
          }
          if (field?.css[style.tag]) {
            field.css[style.tag][breakpoint?.width.toString()] = { ...field.css[style.tag][breakpoint?.width], ...style?.styles };
          }
          if (!field?.css[style.tag]) {
            field.css[style.tag] = {};
            field.css[style.tag][breakpoint?.width.toString()] = { ...field.css[style.tag][breakpoint?.width], ...style?.styles };
          }
        });
      }
    }

    return field;
  }

  getBreakpointBody(breakpoints: Viewport[], breakpoint: Viewport, currentCssData: string) {
    if (breakpoint?.width?.toString() == "1440") {
      let defaultCssData: string = currentCssData;
      breakpoints?.forEach((bp, i) => {
        let bpCss: string = this.generateCssService.getBreakpointStartingCss(bp);
        if (defaultCssData.indexOf(bpCss) > -1 && bp?.width?.toString() !== "1440") {
          defaultCssData = this.removeBodyMediaQuery(defaultCssData, bpCss);
        }
      })
      return defaultCssData;
    }
    else {
      let currentBpCss: string = this.generateCssService.getBreakpointStartingCss(breakpoint);
      if (currentBpCss && currentCssData?.indexOf(currentBpCss) > -1) {
        return this.extractCssBodyMediaQuery(currentCssData, currentBpCss);
      }
    }
  }

  removeBodyMediaQuery(str: string, media: string) {
    let start = str.indexOf(`${media}{`) + `${media}{`.length;
    if (start < 0) {
      start = str.indexOf(`${media}{`) + `${media}{`.length;
    }
    let end = start;
    let bracketsCount = 1;
    while (bracketsCount > 0 && end < str.length) {
      if (str[end] === "{") {
        bracketsCount++;
      } else if (str[end] === "}") {
        bracketsCount--;
      }
      end++;
    }
    return str.replace(str.substring(start - `${media}{`.length, end).trim(), '');
  }

  extractCssBodyMediaQuery(str: string, media: string): string {
    let start = str.indexOf(`${media}{`) + `${media}{`.length;
    if (start < 0) {
      start = str.indexOf(`${media}{`) + `${media}{`.length;
    }
    let end = start;
    let bracketsCount = 1;
    while (bracketsCount > 0 && end < str.length) {
      if (str[end] === "{") {
        bracketsCount++;
      } else if (str[end] === "}") {
        bracketsCount--;
      }
      end++;
    }
    return str.substring(start, end - 1).trim();
  }

  getStylesOfBreakpoint(css, classes, draggedArrayObj: FieldConfig) {
    let styles: { tag: string, styles: any }[] = [];
    if (classes.length) {
      classes.forEach((cssClass) => {
        if (css.includes(cssClass)) {
          let sIndex = css.indexOf(cssClass);
          let lIndex = css.indexOf('}', sIndex);
          var newStr = css.substring(sIndex + cssClass.length + 1, lIndex);
          let classTofind = this.styleParserUtil.getClassfromStr(cssClass);
          let tagName = this.styleParserUtil.getTagFromClass(draggedArrayObj.type, classTofind);
          var obj: any = {}
          let bgProp = ['backgroundPosition', 'backgroundSize', 'backgroundAttachment', 'backgroundRepeat'];
          let borderProps = ['radius', 'border', 'borderTop', 'borderRight', 'borderBottom', 'borderLeft'];
          var properties = newStr.split(';');
          properties.forEach((property) => {
            if (property) {
              var tup = [];
              if (this.styleParserUtil.isSpecialProperty(property)) {
                tup = this.styleParserUtil.splitSpecialProp(property);
              } else {
                tup = property?.trim()?.split(':');
              }
              if (tup?.length >= 1) {
                obj[tup[0]?.trim()] = tup[1]?.trim();
              }
            }
          });
          let field = {};
          Object.keys(obj).forEach(key => {
            let propKey = key?.trim();
            let cKey = this.styleParserUtil.getCssChangeableKey(propKey);
            if (key && obj[key]) {
              if (cKey == 'textShadow') {
                field[cKey] = this.styleParserUtil.getTextShadowValue(obj[key].trim());
              }
              else if (cKey == 'boxShadow') {
                field[cKey] = this.styleParserUtil.getBoxShadowValue(obj[key].trim());
                //field[cKey + tagName] = this.getShadowValue(obj[key].trim());
              }
              else if (cKey == 'transform') {
                field[cKey] = this.styleParserUtil.getTransformValue(obj[key].trim(), field, '');
              }
              else if (cKey == 'transition') {
                field[cKey] = this.styleParserUtil.getTransitionValue(obj[key].trim(), field, '');
              }
              else if (['filter', 'backdropFilter'].includes(cKey)) {
                field[cKey] = this.styleParserUtil.getFilterValue(obj[key].trim());
              }
              else if (cKey == 'backgroundImage') {
                this.styleParserUtil.setBackgroundValue(obj, field, '');
              }
              else if (cKey == 'flex') {
                this.styleParserUtil.setFlexChildValue(obj, field, '');
              }
              else if (borderProps.includes(cKey)) {
                if (obj['border-radius']) {
                  this.styleParserUtil.setRadiusProperties(obj, field, '')
                }
                this.styleParserUtil.setBorderProperties(obj, field, '')
              }
              else if (!(bgProp.includes(cKey)) && !(borderProps.includes(cKey))) {
                field[cKey] = obj[key]?.trim();
              }
            }
          })
          styles.push({
            tag: tagName,
            styles: field
          }
          )
        }
      });
    }
    return styles;
  }
}