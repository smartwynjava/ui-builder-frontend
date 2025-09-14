import { Component, OnInit, ChangeDetectorRef, HostListener, ElementRef, ViewChild, } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { NgxDndEvent } from '../../../model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { filter, take, takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { FxFLexFillClass } from '../../../provider/fxFlexFillClass';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';


@Component({
  selector: 'app-mat-card',
  templateUrl: './mat-card.component.html',
  styleUrls: ['./mat-card.component.scss']
})

export class MatCardComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  containerElements = ['form', 'grid', 'flexLayout', 'gridTile'];
  field: any;
  group: UntypedFormGroup;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: any = null;
  resize: any = {};
  fxlayout: any;
  fxlayoutalign: any;
  fxlayoutHeader: any;
  fxlayoutalignHeader: any;
  fxlayoutContent: any;
  fxlayoutalignContent: any;
  fxlayoutAction: any;
  fxlayoutalignAction: any;
  fxlayoutFooter: any;
  fxlayoutalignFooter: any;
  fxlayoutGroup: any;
  fxlayoutalignGroup: any;
  preview:boolean=false;
  dndClass={};
  selectedControl = {};
  pageData: any = {};
  variableList:any=[];
  customStyle={};
  customStyleContent={};
  customStyleHeader={};
  customStyleFooter={};
  customStyleAction={};
  customStyleGroup={};
  customStyleTitle={};
  customStyleSubTitle={};
  customStyleAvatar={};
  customStyleCardImage={};
  customStyleGroupImage={};
  
  constructor(
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    private fxFlexFillClass: FxFLexFillClass,
    private variableService: VariableService,

  ) { 
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res => {
        this.variableList=res;
      })
    }
  }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.draggedArray = success;
      });
      this.service.selectedField.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
        this.selectedField = selectedField;
        this.resize = {};
        this.selectedControl ={};
        if (this.selectedField && this.selectedField.field){
          this.resize[selectedField.field.id] = true;
          this.selectedControl[selectedField.field.id] = true;
        }
      });
    }
    this.group = this.createControl();
    
    if(this.from==="preview"){
      this.preview=false;
      this.dndClass['dnd-container-card'] = this.preview;

    }
    else{
      this.preview=true;
      this.dndClass['dnd-container-card'] = this.preview;
    }
    this.setStyles(this.field);
    // this.service.setStyles(this.field,'card');
  }
  setStyles(field: any) {
    let tags = this.service.getTagsArr('card');
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
  }
  container(field){
    if(field){
      if(['flexLayout','grid','matTable','card','sideNav','accordion','matExpansionPanel','tab','form','tabGroup','stepper'].includes(field.type)){
        return true;
      }
      else{
        return false
      }
    }
  }
  // async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
  //   this.group = await this.createControl();
  //   this.service.draggedArray.next(this.draggedArray);
  //   // this.selectControl(dropResult.value);
  //   this.service.pushInUndoArray(this.draggedArray);

  //   this.service.selectedField.next({ field: dropResult.value });
  //   this.service.draggedArrayMouseDownElement = dropResult.value;
  //   this.service.selectedTab.next('property');
  // }
  getFieldStyle(controlField: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(controlField.type) ? '100%' : '',
    };
  }
  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    this.applyDragElement(this.draggedArray, dropResult);
    this.group = this.createControl();
    if(dropResult.value.type=='button'){
       this.service.checkStep(this.draggedArray,false,dropResult)
       
     }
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

  private createControl() {
    let group = this.fb.group({});
    this.field.value.forEach(element => {
     group=this.service.addControl(element.value, group);
    });
    return group;
  }
  // deleteGridControl(field: FieldConfig, controlField: FieldConfig) {
  //   this.spliceMethod(this.draggedArray, field, controlField);
  //   this.service.draggedArray.next(this.draggedArray);
  // }
   // to delete child component
   delete(controlField: FieldConfig) {
    this.spliceMethod(this.draggedArray, this.field, controlField);
    this.service.draggedArray.next(this.draggedArray);
  }
  // private spliceMethod(mainArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
  //   for (let i = 0; i < mainArray.length; i++) {
  //     if (mainArray[i].type === 'form' || mainArray[i].type === 'grid' || mainArray[i].type === 'gridTile' || mainArray[i].type === "card" || mainArray[i].type === "cardContent" || mainArray[i].type === "cardAction") {
  //       this.spliceMethod(mainArray[i].value, field, controlField);
  //       mainArray[i].value = mainArray[i].value.filter((item) => {
  //         return item.id !== controlField.id;
  //       })
  //     }
  //   }
  //   return mainArray;
  // }
  // private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
  //   
  //   for (let i = 0; i < draggedArray.length; i++) {
  //     if (draggedArray[i].type === 'form' || draggedArray[i].type === 'grid' || draggedArray[i].type === 'gridTile' || draggedArray[i].type==="card") {
  //       this.spliceMethod(draggedArray[i].value, field, controlField);
  //     }
      // if(["cardContent","cardActions","cardHeader","cardFooter"].includes(draggedArray[i].type)){
      //   draggedArray[i].value = draggedArray[i].value.filter((item) => {
      //     return item.id !== controlField.id;
      //   })
      // }
     
  //   }
  //   return draggedArray;
  // }
  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig, controlField: FieldConfig) {
    
    for (let i = 0; i < draggedArray.length; i++) {
      if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card','stepper','step','accordion','matExpansionPanel'].includes(draggedArray[i].type)) {
        this.spliceMethod(draggedArray[i].value, field, controlField);
      }
      if(["cardContent","cardAction","cardHeader","cardFooter","cardGroup"].includes(draggedArray[i].type)){
        draggedArray[i].value = draggedArray[i].value.filter((item) => {
          return item.id !== controlField.id;
        })
      }
      // else{

      //   if (draggedArray[i].id === field.id) {
      //     for (let j = 0; j < draggedArray[i].value.length; j++) {
      //       if (draggedArray[i].value[j].id === controlField.id) {
      //         draggedArray[i].value.splice(j, 1)
      //       }
      //     }
      //   }
      // }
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
    this.field.value?.forEach(element => {
      if(element.type==="cardContent"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, event.target.innerWidth,'Content');
      }
      else if(element.type==="cardAction"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, event.target.innerWidth,'Action');
      }
      else if(element.type==="cardHeader"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, event.target.innerWidth,'Header');
      }
      else if(element.type==="cardFooter"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, event.target.innerWidth,'Footer');
      }
      else if(element.type==="cardGroup"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, event.target.innerWidth,'Group');
      }
      else{
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
      }
      element.value?.forEach(val=>{
        this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, event.target.innerWidth);
      })
    });
  }
  fxlayoutheader;
  fxlayoutheaderxs;
  fxlayoutheadersm;
  fxlayoutheadermd;
  fxlayoutheaderlg;
  fxlayoutheaderxl;
  fxlayoutheaderltsm;
  fxlayoutheaderltmd;
  fxlayoutheaderltlg;
  fxlayoutheaderltxl;
  fxlayoutheadergtxs;
  fxlayoutheadergtsm;
  fxlayoutheadergtmd;
  fxlayoutheadergtlg;

  fxlayoutalignheader;
  fxlayoutalignheaderxs;
  fxlayoutalignheadersm;
  fxlayoutalignheadermd;
  fxlayoutalignheaderlg;
  fxlayoutalignheaderxl;
  fxlayoutalignheaderltsm;
  fxlayoutalignheaderltmd;
  fxlayoutalignheaderltlg;
  fxlayoutalignheaderltxl;
  fxlayoutalignheadergtxs;
  fxlayoutalignheadergtsm;
  fxlayoutalignheadergtmd;
  fxlayoutalignheadergtlg;
  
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

  fxlayoutaction;
  fxlayoutactionxs;
  fxlayoutactionsm;
  fxlayoutactionmd;
  fxlayoutactionlg;
  fxlayoutactionxl;
  fxlayoutactionltsm;
  fxlayoutactionltmd;
  fxlayoutactionltlg;
  fxlayoutactionltxl;
  fxlayoutactiongtxs;
  fxlayoutactiongtsm;
  fxlayoutactiongtmd;
  fxlayoutactiongtlg;

  fxlayoutalignaction;
  fxlayoutalignactionxs;
  fxlayoutalignactionsm;
  fxlayoutalignactionmd;
  fxlayoutalignactionlg;
  fxlayoutalignactionxl;
  fxlayoutalignactionltsm;
  fxlayoutalignactionltmd;
  fxlayoutalignactionltlg;
  fxlayoutalignactionltxl;
  fxlayoutalignactiongtxs;
  fxlayoutalignactiongtsm;
  fxlayoutalignactiongtmd;
  fxlayoutalignactiongtlg;
  
  fxlayoutfooter;
  fxlayoutfooterxs;
  fxlayoutfootersm;
  fxlayoutfootermd;
  fxlayoutfooterlg;
  fxlayoutfooterxl;
  fxlayoutfooterltsm;
  fxlayoutfooterltmd;
  fxlayoutfooterltlg;
  fxlayoutfooterltxl;
  fxlayoutfootergtxs;
  fxlayoutfootergtsm;
  fxlayoutfootergtmd;
  fxlayoutfootergtlg;

  fxlayoutalignfooter;
  fxlayoutalignfooterxs;
  fxlayoutalignfootersm;
  fxlayoutalignfootermd;
  fxlayoutalignfooterlg;
  fxlayoutalignfooterxl;
  fxlayoutalignfooterltsm;
  fxlayoutalignfooterltmd;
  fxlayoutalignfooterltlg;
  fxlayoutalignfooterltxl;
  fxlayoutalignfootergtxs;
  fxlayoutalignfootergtsm;
  fxlayoutalignfootergtmd;
  fxlayoutalignfootergtlg;

  fxlayoutgroup;
  fxlayoutgroupxs;
  fxlayoutgroupsm;
  fxlayoutgroupmd;
  fxlayoutgrouplg;
  fxlayoutgroupxl;
  fxlayoutgroupltsm;
  fxlayoutgroupltmd;
  fxlayoutgroupltlg;
  fxlayoutgroupltxl;
  fxlayoutgroupgtxs;
  fxlayoutgroupgtsm;
  fxlayoutgroupgtmd;
  fxlayoutgroupgtlg;

  fxlayoutaligngroup;
  fxlayoutaligngroupxs;
  fxlayoutaligngroupsm;
  fxlayoutaligngroupmd;
  fxlayoutaligngrouplg;
  fxlayoutaligngroupxl;
  fxlayoutaligngroupltsm;
  fxlayoutaligngroupltmd;
  fxlayoutaligngroupltlg;
  fxlayoutaligngroupltxl;
  fxlayoutaligngroupgtxs;
  fxlayoutaligngroupgtsm;
  fxlayoutaligngroupgtmd;
  fxlayoutaligngroupgtlg;

  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  setFxLayoutAlign(field:any,container:string){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if( field['fxLayoutAlignh'+container]!==undefined && field['fxLayoutAlignv'+container]===undefined){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignh'+container];
        }
        else if( field['fxLayoutAlignv'+container]!==undefined && field['fxLayoutAlignh'+container]===undefined){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignv'+container];
        }
        else if(field['fxLayoutAlignh'+container]!==undefined && field['fxLayoutAlignv'+container]!==undefined){
          this['fxlayoutalign'+container.toLowerCase()]=field['fxLayoutAlignh'+container] + ' ' + field['fxLayoutAlignv'+container];
        }
         else {
          this['fxlayoutalign'+container.toLowerCase()]=undefined;
        }
      }
      else if( field['fxLayoutAlignh'+container+fieldName]!==undefined && field['fxLayoutAlignv'+container+fieldName]===undefined){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignh'+container+fieldName];
      }
      else if( field['fxLayoutAlignv'+container+fieldName]!==undefined && field['fxLayoutAlignh'+container+fieldName]===undefined){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignv'+container+fieldName];
      }
      else if(field['fxLayoutAlignh'+container+fieldName]!==undefined && field['fxLayoutAlignv'+container+fieldName]!==undefined){
        this['fxlayoutalign'+container.toLowerCase()+variableName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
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
  @ViewChild('cardd') card: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.card) {
      this.card.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
    }
  }

  setField(field) {
    if(environment.library){
      this.from="preview";
    }
    console.log(field);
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
    this.setDataAndStyle();
    this.setStyles(this.field);
    this.setFxLayoutAlign(this.field,'');
    this.setFxLayoutAlign(this.field,'Footer');
    this.setFxLayoutAlign(this.field,'Header');
    this.setFxLayoutAlign(this.field,'Content');
    this.setFxLayoutAlign(this.field,'Action');
    this.setFxLayoutAlign(this.field,'Group');

    this.setFxLayout(this.field,'');
    this.setFxLayout(this.field,'Footer');
    this.setFxLayout(this.field,'Header');
    this.setFxLayout(this.field,'Content');
    this.setFxLayout(this.field,'Group');


    this.field.value?.forEach(element => {
      if(element.type==="cardContent"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, window.innerWidth,'Content');
      }
      else if(element.type==="cardAction"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, window.innerWidth,'Action');
      }
      else if(element.type==="cardHeader"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, window.innerWidth,'Header');
      }
      else if(element.type==="cardFooter"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, window.innerWidth,'Footer');
      }
      else if(element.type==="cardGroup"){
        this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreenCard(element, window.innerWidth,'Group');
      }
      else{
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
      } 
      element.value?.forEach(val=>{
        this.applyFxFlexFillMap[val.id] = this.fxFlexFillClass.matchScreen(val, window.innerWidth);
      })
    });
    // if(this.field.class){
    //   this.dndClass[this.field.class] = true;
    // }
    // this.field.value?.forEach(element => {
    //   this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, window.innerWidth);
    // });
    }

    getVariable(id){ 
      if(this.service.variableList.length>0){
        return this.service.variableList.find(vr=>vr.id===id);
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
    resetItems(){
      this.service.selectedTab.next('');
    }
}
