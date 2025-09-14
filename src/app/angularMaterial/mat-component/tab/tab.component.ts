import { ChangeDetectorRef, Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { ResizeEvent } from 'angular-resizable-element';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { FxFLexFillClass } from 'src/app/provider/fxFlexFillClass';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ServiceService } from 'src/app/provider/service.service';
import { environment } from 'src/environments/environment';
import { FieldConfig } from '../../field.interface';
import { idGeneratorService } from 'src/app/provider/utils/id-generator.service';

@Component({
  selector: 'app-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.scss']
})
export class TabComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: FieldConfig;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  preview:boolean=false;
  dndClass={};
  pageData: any = {};
  variableList:any=[];
  constructor(  public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,
    private idGenerator: idGeneratorService
  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
     
    }
   }

  ngOnInit(): void {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
        this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, window.innerWidth);
        this.field.value?.forEach(element => {
          element.value?.forEach(val=>{
            this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, window.innerWidth);
          })
        });
      });
      this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        console.log('selectedField',selectedField);
        this.selectedField = this.service.selectedField;
        this.resize = {};
        if (this.selectedField) {
          this.resize[this.selectedField.id] = true;
        }
        console.log(this.resize);
      });
    }
    this.group = this.createControl();
    
    if(this.from==="preview"){
      this.preview=false;
      this.dndClass['dnd-container'] = this.preview;

    }
    else{
      this.preview=true;
      this.dndClass['dnd-container'] = this.preview;
    }
  }
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if(dropResult.value.type==="page"){
      dropResult.value.id = this.idGenerator.generateNumericId();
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
  private applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.isFormField = true;
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }
  selectControl(field: FieldConfig) {
    if(environment.library){
      return;
    }
    if(this.from!=='preview'){
      if (this.service.mouseDownBubbled) {
        return;
      }
      this.service.mouseDownBubbled = true;
      this.service.draggedArrayMouseDownElement = field;
      this.service.selectedField = field;
      this.service.selectedFieldSubject.next(null);
      this.service.selectedTab.next('property');  
    }
  }

  private createControl() {
    let group = this.fb.group({});
    this.field.value.forEach(element => {
     group=this.service.addControl(element.value, group);
    });
    return group;
  }
  deleteGridControl(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }
  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','stepper','step','accordion','toolbar','matExpansionPanel','sideNav'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if(["cardContent","cardAction","cardHeader","cardFooter","sideNavLeft","sideNavRight","sideNavContainer"].includes(draggedArray[i].type)){
        draggedArray[i].value = draggedArray[i].value.filter((item) => {
          return item.id !== controlField.id;
        })
      }
      else{

        if (draggedArray[i].id === field.id) {
          for (let j = 0; j < draggedArray[i].value.length; j++) {
            if (draggedArray[i].value[j].id === controlField.id) {
              draggedArray[i].value.splice(j, 1)
            }
          }
        }
      }
    }
    return draggedArray;
  }
  resizeItem(event, field, dArray) {
    dArray.forEach(element => {
      // console.log('element', element);
      if (element.id === field.id) {
        if (event.edges.right || event.edges.left) {
          element.width = event.rectangle.width;
          element.properties.find(prop=>prop.changeableKey==='width').value=event.rectangle.width;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['row', 'row-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.bottom) {
          element.height = element.height + event.edges.bottom;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.bottom;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        if (event.edges.top) {
          element.height = element.height + event.edges.top;
          element.properties.find(prop=>prop.changeableKey==='height').value=element.height + event.edges.top;

          if (this.field && this.field.fxLayout && this.field.fxLayout.includes(' ') &&  ['column', 'column-reverse'].includes(this.field.fxLayout.split(' ')[0])) {
            element.fxFlex = undefined;
          }
        }
        this.cd.detectChanges();
        this.service.draggedArray.next(this.draggedArray);
      } else if (Array.isArray(element.value)) {
        // console.log('element data array');
        this.resizeItem(event, field, element.value);
      }
    });
  }

  onResizeEnd(event: ResizeEvent, field) {
    this.resizeItem(event, field, this.draggedArray);
  }
  applyFxFlexFillMap: any  = {};

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, event.target.innerWidth);
    this.field.value?.forEach(element => {
      element.value?.forEach(val=>{
        this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, event.target.innerWidth);
      })
    });
  }
  @ViewChild('tab1') sidenav: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.sidenav) {
      this.sidenav.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }
  fxlayoutcontent;
  fxlayoutcontentxs;
  fxlayoutcontentsm;
  fxlayoutcontentmd;
  fxlayoutcontentlg;
  fxlayoutcontentxl;
  fxlayoutcontentltsm;
  fxlayoutcontentltmd;
  fxlayoutcontentltlg;
  fxlayoutcontentltxl;
  fxlayoutcontentgtxs;
  fxlayoutcontentgtsm;
  fxlayoutcontentgtmd;
  fxlayoutcontentgtlg;
  fxlayoutaligncontent;
  fxlayoutaligncontentxs;
  fxlayoutaligncontentsm;
  fxlayoutaligncontentmd;
  fxlayoutaligncontentlg;
  fxlayoutaligncontentxl;
  fxlayoutaligncontentltsm;
  fxlayoutaligncontentltmd;
  fxlayoutaligncontentltlg;
  fxlayoutaligncontentltxl;
  fxlayoutaligncontentgtxs;
  fxlayoutaligncontentgtsm;
  fxlayoutaligncontentgtmd;
  fxlayoutaligncontentgtlg;

  fxlayout;
  fxlayoutxs;
  fxlayoutsm;
  fxlayoutmd;
  fxlayoutlg;
  fxlayoutxl;
  fxlayoutltsm;
  fxlayoutltmd;
  fxlayoutltlg;
  fxlayoutltxl;
  fxlayoutgtxs;
  fxlayoutgtsm;
  fxlayoutgtmd;
  fxlayoutgtlg;
  fxlayoutalign;
  fxlayoutalignxs;
  fxlayoutalignsm;
  fxlayoutalignmd;
  fxlayoutalignlg;
  fxlayoutalignxl;
  fxlayoutalignltsm;
  fxlayoutalignltmd;
  fxlayoutalignltlg;
  fxlayoutalignltxl;
  fxlayoutaligngtxs;
  fxlayoutaligngtsm;
  fxlayoutaligngtmd;
  fxlayoutaligngtlg;
  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  setFxLayoutAlign(field,container:string){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutAlignh'+container] && field['fxLayoutAlignv'+container]){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignh'+container] + ' ' + field['fxLayoutAlignv'+container];
        }
        else if( field['fxLayoutAlignh'+container] && field['fxLayoutAlignv'+container]===undefined){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignh'+container];
        }
        else if( field['fxLayoutAlignv'+container] && field['fxLayoutAlignh'+container]===undefined){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignv'+container];
        } else {
          this['fxlayoutalign'+container.toLowerCase()]=undefined;
        }
      }
      else if(field['fxLayoutAlignh'+container+fieldName] && field['fxLayoutAlignv'+container+fieldName]){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
      }
      else if( field['fxLayoutAlignh'+container+fieldName] && field['fxLayoutAlignv'+container+fieldName]===undefined){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignh'+container+fieldName];
      }
      else if( field['fxLayoutAlignv'+container+fieldName] && field['fxLayoutAlignh'+container+fieldName]===undefined){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignv'+container+fieldName];
      }
      else {
        this['fxlayoutalign'+container.toLowerCase()+variableName]=undefined;
      }
    }
  }
  setFxLayout(field,container){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutDir'+container] && field['wrapping'+container]){
          if(field['wrapping'+container]==='normal'){
            this['fxlayout'+container.toLowerCase()]=field['fxLayoutDir'+container] 
          }
          else
          this['fxlayout'+container.toLowerCase()]=field['fxLayoutDir'+container] + ' ' + field['wrapping'+container];
        }
        else if( field['fxLayoutDir'+container] && field['wrapping'+container]===undefined){
          this['fxlayout'+container.toLowerCase()]=field['fxLayoutDir'+container];
        }
        else if( field['wrapping'+container] && field['fxLayoutDir'+container]===undefined){
          this['fxlayout'+container.toLowerCase()]=field['wrapping'+container];
        }
        else if( field['fxLayoutDir'+container]){
          this['fxlayout'+container.toLowerCase()]=field['fxLayoutDir'+container];
        }
        else{
          this['fxlayout'+container.toLowerCase()]=undefined;
        }
      }
      else if(field['fxLayoutDir'+container+fieldName] && field['wrapping'+container+fieldName]){
        if(field['wrapping'+container+fieldName]==='normal'){
          this['fxlayout'+container.toLowerCase()+variableName]=field['fxLayoutDir'+container+fieldName]
        }
        else
        this['fxlayout'+container.toLowerCase()+variableName]=field['fxLayoutDir'+container+fieldName] + ' ' + field['wrapping'+container+fieldName];
      }
      else if( field['wrapping'+container+fieldName] && field['fxLayoutDir'+container+fieldName]===undefined){
        this['fxlayout'+container.toLowerCase()+variableName]=field['wrapping'+container+fieldName];
      }
      else if( field['fxLayoutDir'+container+fieldName] && field['wrapping'+container+fieldName]===undefined){
        this['fxlayout'+container.toLowerCase()+variableName]=field['fxLayoutDir'+container+fieldName];
      }
      else if(field['fxLayoutDir'+container+fieldName]){
        this['fxlayout'+container.toLowerCase()+variableName]=field['fxLayoutDir'+container+fieldName];
      }
      else{
        this['fxlayout'+container.toLowerCase()+variableName]=undefined;
      }
    }
  }
  setField(field) {
    console.log('tab field >> >>',field);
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
    if(this.field.class){
      this.dndClass[this.field.class] = true;
    }
    this.setFxLayoutAlign(this.field,'Content');
    this.setFxLayoutAlign(this.field,'');
    this.setFxLayout(this.field,'Content');
    this.setFxLayout(this.field,'');
    this.applyFxFlexFillMap[this.field.id] = this.fxFlexFillClass.matchScreen(this.field, window.innerWidth);
    this.field.value?.forEach(element => {
      element.value?.forEach(val=>{
        this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, window.innerWidth);
      })
    });
    this.setDataAndStyle();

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
      // fProp.variable=
      return field;
    }
    else{
      return field;
    }
  }

}
