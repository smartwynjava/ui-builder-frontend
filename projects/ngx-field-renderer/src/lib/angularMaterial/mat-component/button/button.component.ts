import { Component, HostListener, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES, WidgetService } from '../../../provider/materialDataObj';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { ReplaySubject } from 'rxjs';
import { GeneralEvents } from '../../../provider/data/generalEvents';
import { environment } from '../../../environments/environment';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styles: [`
    .fxflexfillClass{
      min-width:100%;
      min-height:100%;
      height:100%;
      width:100%;
      margin:0px;
    }
    .bg-color{
      background-color: #22303c !important;
      color: white !important;
      margin-left: 64px !important;
      margin-bottom: 15px !important;
    }
    .bg-color-tab{
      background-color: #22303c !important;
      color: white !important;
      margin-left: 50px !important;
    }
    .bg-color-nav{
      background-color: #22303c !important;
      color: white !important;
      margin-left: 27px !important;
    }
  `]
})
export class ButtonComponent extends GeneralEvents implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  field: any;
  group: UntypedFormGroup;
  draggedArray: any = [];
  customStyles:any;
  applyFxFlexFill:boolean=false;
  pageData: any = {};
  customStyle: any;
  customStyleIconButton: any;
  variableList:any=[];
  objectIcon;
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
  }
  setSuffixOrPrefix(field) {
    let fieldKeys=Object.keys(field);
    this.objectIcon={};
    this.objectIcon['customStyle']=this.customStyleIconButton;

      fieldKeys?.forEach(element => {
          if(element.includes("IconButton")){
            let key=element;
            key=key.replace('IconButton','')
            this.objectIcon[key]=field[element];
          }
    });
  }
  
  constructor(
    public service: ServiceService,
    private widgetService: WidgetService,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,
  ) { 
    super(service);
  }
  @HostListener('window:resize', ['$event'])
  onResize(event) {
    // this.applyClass = this.fxFillService.shouldApplyClass(field, event.target.innerWidth);
    //this.fclass['fxflexfillClass'] = this.fxFlexFillClass.matchScreen(this.field,event.target.innerWidth);
  }
  
  fclass;
  
  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      // if(this.field.class){
      //   this.fclass[this.field.class] = true;
      // }
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      if(this.field.from!=="rightSideBar"){
        this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
          this.variableList=res;
        })
      }
    }
    this.customStyles = {
      'color':this.field?.fontColor,
      'font-style':this.field?.fontStyle,
      'font-family':this.field?.fontFamily,
      'font-size.px':this.field?.fontSize,
      'height.px':this.field?.height,
      'min-height.px':this.field?.minHeight,
      'max-height.px':this.field?.maxHeight,
      'min-width.px': this.field?.minWidth,
      'max-width.px': this.field?.maxWidth,
      'width': '-webkit-fill-available',
      'text-align':this.field?.textAlign,
      'display':this.field?.display,
      'cursor':this.field?.cursor,
      'border': this.field?.border,
      'border-width': this.field?.borderWidth,
      'border-color': this.field?.borderColor,
      'border-style': this.field?.borderStyle,
      'border-radius': this.field?.borderRadius,
      'margin.px':this.field?.margin?this.field?.margin+'':'0', 
      'margin-left.px':this.field?.marginLeft+'',
      'margin-right.px':this.field?.marginRight+'',
      'margin-bottom.px':this.field?.marginBottom+'',
      'margin-top.px':this.field?.marginTop+'',
      'padding.px':this.field?.padding?this.field?.padding+'':'0',
      'padding-left.px':this.field?.paddingLeft+'',
      'padding-right.px':this.field?.paddingRight+'',
      'padding-bottom.px':this.field?.paddingBottom+'',
      'padding-top.px':this.field?.paddingTop+'',
      'background':this.field?.background,
      'background-color':this.field?.backgroundcolor,
      'background-image':this.field?.backgroundimage,
      'background-repeat':this.field?.backgroundrepeat, 
      'background-attachment':this.field?.backgroundattachment,
      'background-position':this.field?.backgroundposition,
      'background-size':this.field?.backgroundsize,
    }
    this.setStyles(this.field, 'button');
    this.setSuffixOrPrefix(this.field);
  }
  addCell(array, field) {
    if (field.name === 'grid' || field.name === 'accordion' || field.name === "stepper" || field.name === "tabGroup" || field.name === "tabNav") {
      array.forEach(element => {
        if ((element.type === 'form') || (element.type === 'grid') || (element.type === 'gridTile')) {
          this.addCell(element.value, field);
        }
      //  console.log('addcell method ===>', element, this.service.draggedArrayMouseDownElement);
        if (element.id === this.service.draggedArrayMouseDownElement.id) {
          let objId = new Date().getTime();
        //  console.log('element this.service.draggedArrayMouseDownElement====>>>', element, this.service.draggedArrayMouseDownElement);
          if (element.type === 'grid') {
            element.value.push({value: [], cols: 1, type: 'gridTile', rows: 1, colColor: 'lightblue', id: objId, properties: [
              {
                name: "cellCol",
                value: 1,
                label: "Column width",
                type: "input",
                inputType: "number",
                changeableKey: "cols",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                componentType: 'grid',
                propType: 'attribute'
              },
              {
                name: "cellRow",
                value: 1,
                label: "Rows",
                type: "input",
                inputType: "number",
                changeableKey: "rows",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                componentType: 'grid',
                propType: 'attribute'
              }
            ]});
          } else if (element.type === 'accordion') {
            element.value.push({ type: 'expansionPanel', 
              id: objId,
              name: 'expansionPanel', 
              matPanelTitle: null,
              matPanelDescription: null, 
              value: [],
              properties: [{
                name: "matPanelTitle",
                value: null,
                label: "Mat Panel Title",
                type: "input",
                inputType: "text",
                linkVariable: false,
                changeableKey: "matPanelTitle",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: 'attribute'
              },
              {
                name: "matPanelDescription",
                value: null,
                label: "Mat Panel Description",
                type: "input",
                inputType: "text",
                linkVariable: false,
                changeableKey: "matPanelDescription",
                id: objId,
                from: "rightSideBar",
                readonly: false,
                propType: 'attribute'
              }]
            })
          }
          else if(element.type === 'stepper'){
            let stepper = this.widgetService.getStepObj(objId);
            element.value.push(stepper);
          }
          else if(element.type === 'tabGroup'){
            let tab = this.widgetService.getTabObj(objId+2);
            if(element.tabOrNav=="tabNav"){
              tab['childType']="nav";
            }
            element.value.push(tab);
          }
        }
      });
    }
  }
  onClick(array,field,event){
    if (field.from !== 'rightSideBar' && environment.library) {
      if(field?.onClick){
        field?.onClick?.functionCB(...field?.onClick?.parameters,event);
      }
    }
    else if(field.from !== 'rightSideBar' && !environment.library){
      return;
    }
    else{
      if (!this.service.draggedArrayMouseDownElement) {
        this.service.openSnackBar('Please select grid first!', 'close');
        return;
      }
      this.addCell(array, field);
      this.service.draggedArray.next(this.draggedArray);
    }
  }
  setField(field) {
    if(field.from!=="rightSideBar" && !environment.library){
      PROPERTY_TYPES.forEach(prop=>{
      if(field[prop] && field[prop].length>0){
        field[prop].forEach(element => {
          this.field=this.setVariable(field,prop,element.changeableKey);
        });
      }
      })
    }
    else{
      this.field = field;
    }
    this.setStyles(this.field, 'button');
    this.setSuffixOrPrefix(this.field);
  }
  getVariable(id){ 
    if(this.service.variableList.length>0){
      return this.service.variableList.find(vr=>vr.id===id);
    }
  }
  // onclick() {
  //   this.field.onClickCB
  // }
  setVariable(field,findProp,prop){
    let fProp= field[findProp].find(p=>p.changeableKey===prop);
    let id;
    if( fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType==="exVariable"){
      id=fProp.variable.variableData.id;
      let variable = this.getVariable(id);
      if(variable && fProp.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
        field[prop]=this.service.getValueOfVariable(variable,fProp.value).actualValue;
      }
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
  }
}



