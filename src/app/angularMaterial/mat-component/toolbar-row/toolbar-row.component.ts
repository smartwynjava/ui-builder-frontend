import { ChangeDetectorRef, Component, ElementRef, HostListener, OnInit, ViewChild } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
import { ServiceService } from "src/app/provider/service.service";
import { PROPERTY_TYPES, WidgetService } from "src/app/provider/materialDataObj";
import { FxFLexFillClass } from "src/app/provider/fxFlexFillClass";
import { ReplaySubject } from "rxjs";
import { GeneralEvents } from "src/app/provider/data/generalEvents";
import { environment } from "src/environments/environment";
import { VariableService } from "src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service";
import { ResizeEvent } from "angular-resizable-element";
import { takeUntil } from "rxjs/operators";
import { NgxDndEvent } from "src/app/model/ngx-dnd.model";
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";


@Component({
  selector: 'app-toolbar-row',
  templateUrl: './toolbar-row.component.html',
  styleUrls: ['./toolbar-row.component.scss']
})
export class ToolbarRowComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  fxlayout: any;
  fxlayoutalign: any;
  selectedField: any = null;
  resize: any = {};
  applyFxFlexFillMap: any  = {};
  pageData: any = {};
  dndClass = {};
  variableList:any=[];
  customStyles: { color: any; "font-style": any; "font-family": any; "font-size": any; height: any; "min-height": any; "max-height": any; "min-width": any; "max-width": any; width: string; "text-align": any; display: any; cursor: any; border: any; "border-width": any; "border-color": any; "border-style": any; "border-radius": any; margin: number; "margin-left": number; "margin-right": number; "margin-bottom": number; "margin-top": number; padding: number; "padding-left": number; "padding-right": string; "padding-bottom": string; "padding-top": string; background: any; "background-color": any; "background-image": any; "background-repeat": any; "background-attachment": any; "background-position": any; "background-size": any; "text-shadow": any; };
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
    });
  }
  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private variableService: VariableService,
    private fxFlexFillClass : FxFLexFillClass,
    private customStylingService: WidgetsCustomStylingService,
    private idGenerator: idGeneratorService
  ) { 
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
    }
  }
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag=>{
      if(tag.tagName==''){
        this['customStyle']=this.customStylingService.setStylesMainWidget(field, tag.tagName, false)
      }
      else{
        this['customStyle'+tag.tagName]=this.customStylingService.setStylesMainWidget(field, tag.tagName, true)
      }
    })
  }
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.service.selectedField.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = selectedField;
        this.resize = {};
        if (this.selectedField && this.selectedField.field){
          this.resize[selectedField.field.id] = true;
        }
      });
    }
    this.group = this.createControl();
    this.customStyles = {
      color: this.field?.color,
      "font-style": this.field?.fontStyle,
      "font-family": this.field?.fontFamily,
      "font-size": this.field?.fontSize,
      height: this.field?.height,
      "min-height": this.field?.minHeight,
      "max-height": this.field?.maxHeight,
      "min-width": this.field?.minWidth,
      "max-width": this.field?.maxWidth,
      width: "-webkit-fill-available",
      "text-align": this.field?.textAlign,
      display: this.field?.display,
      cursor: this.field?.cursor,
      border: this.field?.border,
      "border-width": this.field?.borderWidth,
      "border-color": this.field?.borderColor,
      "border-style": this.field?.borderStyle,
      "border-radius": this.field?.borderRadius,
      margin: this.field?.margin,
      "margin-left": this.field?.marginLeft,
      "margin-right": this.field?.marginRight,
      "margin-bottom": this.field?.marginBottom,
      "margin-top": this.field?.marginTop,
      padding: this.field?.padding,
      "padding-left": this.field?.paddingLeft,
      "padding-right": this.field?.paddingRight + "",
      "padding-bottom": this.field?.paddingBottom + "",
      "padding-top": this.field?.paddingTop + "",
      background: this.field?.background,
      "background-color": this.field?.backgroundcolor,
      "background-image": this.field?.backgroundimage,
      "background-repeat": this.field?.backgroundrepeat,
      "background-attachment": this.field?.backgroundattachment,
      "background-position": this.field?.backgroundposition,
      "background-size": this.field?.backgroundsize,
      "text-shadow": this.field["textShadow"],
    };
    this.setStyles(this.field, "toolbarRow");
  }
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if(dropResult.value.type==="page"){
      dropResult.value.id = this.idGenerator.generateNumericId()
      dropResult.value.inputs?.forEach(element => {
        element.id=dropResult.value.id;
      });
      dropResult.value.outputs?.forEach(element => {
        element.id=dropResult.value.id;
      });
      dropResult.value.properties?.forEach(element => {
        if(element.changeableKey==="customId"){
          element.value = dropResult.value.id;
          dropResult.value.customId=dropResult.value.id;
        }
        if(element.cssClass){
          element=this.service.updateCssClass(element,dropResult.value.id);
        }
        element.id=dropResult.value.id;
      });
    }
    this.applyDragElement(this.draggedArray, dropResult);
    this.group = this.createControl();
      this.service.draggedArray.next(this.draggedArray);
      this.selectControl(dropResult.value);
  }

  private createControl() {
    const group = this.fb.group({});
    return this.service.addControl(this.field.value, group);
  }

  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile","stepper","toolbar"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }

  // to select child of container
  selectControl(field: FieldConfig) {
    if(this.from!=="preview"){
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField.next({ field });
      this.service.selectedTab.next('property');
    }
  }

  // to delete child component
  deleteFormControl(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }

  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','cardContent','cardAction','cardFooter','cardHeader','stepper','step','accordion','toolbar','toolbarRow','matExpansionPanel'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if (draggedArray[i].id === field.id) {
        for (let j = 0; j < draggedArray[i].value.length; j++) {
          if (draggedArray[i].value[j].id === controlField.id) {
            draggedArray[i].value.splice(j, 1)
          }
        }
      }
    }
    return draggedArray;
  }

  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;
          if (['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;
          if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.top;
          if (['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        this.cd.detectChanges();
        this.service.draggedArray.next(this.draggedArray);
      } else if (Array.isArray(element.value)) {
        this.resizeItem(event, field, element.value);
      }
    });
  }

  onResizeEnd(event: ResizeEvent, field) {
    this.resizeItem(event, field, this.draggedArray);
  }

  setField(field) {
    if(environment.library){
      this.from="preview";
    }
    if(field.from!=="rightSideBar" && !environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
        this.variableList=res;
        PROPERTY_TYPES.forEach(prop=>{
        if(field[prop] && field[prop].length>0){
          field[prop].forEach(element => {
            this.field=this.setVariable(field,prop,element.changeableKey);
          });
        }
        })
      })
    }
    else{
      this.field = field;
    }
    this.group = this.createControl();
    this.fxlayout = this.field.fxLayoutDir + ' ' + this.field.wrapping;
    this.fxlayoutalign = this.field.fxLayoutAlignh + ' ' + this.field.fxLayoutAlignv;
    this.field.value?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    });
  }
  getVariable(id){ 
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
    }
  }
  setVariable(field,findProp,prop){
    let fProp= field[findProp].find(p=>p.changeableKey===prop);
    let id;
    if( fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType==="exVariable"){
      id=fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if(variable && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      return field;
    }
    else{
      return field;
    }
  }
}