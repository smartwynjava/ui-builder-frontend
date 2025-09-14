import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import { FieldConfig, Viewport } from 'src/app/angularMaterial/field.interface';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';
import { ServiceService } from 'src/app/provider/service.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';

@Component({
  selector: 'app-menu-item-component',
  templateUrl: './menu-item.component.html'
})
export class MenuItemComponent implements OnInit {
  @Input() items: any[];
  @Input() field: any = {};
  @Input() customStyleMatMenu: any;
  @Input() customStyleMatMenuItem: any;
  @ViewChild('childMenu', {static: true}) public childMenu: any;
  customStyleIconButton: any;
  customStylePostIconButton: any;
  objectIcon;
  viewport: Viewport;
  objectRightIcon;
  constructor(
    public router: Router,
    public service: ServiceService,
    private breakpointStyleUtil: BreakpointStylesUtilService,
    private customStylingService: WidgetsCustomStylingService,
  ) {
  }

  ngOnInit() {
    this.setSuffixOrPrefix(this.field);
    this.setRightIcon(this.field);
    console.log(this.items);

  }
  setSuffixOrPrefix(field) {
    let fieldKeys = Object.keys(field);
    this.objectIcon = {};
    this.objectRightIcon = {};
    this.objectIcon['customStyle'] = this.customStyleIconButton;
    fieldKeys?.forEach(element => {
      if (!element.includes("Post") && !element.includes("post")) {
        if (element.includes("IconButton")) {
          let key = element;
          key = key.replace('IconButton', '')
          this.objectIcon[key] = field[element];
        }
      }
    });
  }
  
  setRightIcon(field) {
    let fieldKeys = Object.keys(field);
    this.objectRightIcon = {};
    this.objectRightIcon['customStyle'] = this.customStylePostIconButton;
    fieldKeys?.forEach(element => {
      if (element.includes("PostIcon")) {
        let key = element;
        key = key.replace('PostIconButton', '');
        this.objectRightIcon[key] = field[element];
      }
    });
  }
  evaluate(item, expression){
    try {
      expression = eval(expression);
    } catch {
    }
    return expression;
  }
  evaluateChild(item: any, expression: string): boolean {
    try {
      const result = eval(expression);
      return !!result && result.length > 0;
    } catch {
      return false;
    }
  }
  setSelectedViewport(viewport: Viewport){
    this.viewport = viewport;
    if(this.field){
      this.setStylesBasedOnViewPort(this.field, this.viewport);
      this.setSuffixOrPrefix(this.field);
      this.setRightIcon(this.field);
    }
  }
  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }
}
