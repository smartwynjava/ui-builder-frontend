import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { GridOptions } from 'ag-grid-enterprise';
import { ServiceService } from 'src/app/provider/service.service';
import { FieldConfig } from '../../field.interface';
import { FieldRendererComponent } from '../field-renderer/field-renderer.component';
import { AllModules, Module } from '@ag-grid-enterprise/all-modules';
import { environment } from 'src/environments/environment';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';

@Component({
  selector: 'app-grid-renderer',
  templateUrl: './grid-renderer.component.html',
  styleUrls: ['./grid-renderer.component.scss']
})
export class GridRendererComponent implements OnInit {
public modules: Module[] = AllModules;
   gridApi;
   gridColumnApi;
   gridOptions;
   icons;
   defaultColDef;
   customStyle;
   sizeViewport;
  // frameworkComponents;
  field: any;
  group: UntypedFormGroup;
  pageData:any={};
  draggedArray: FieldConfig[] = [];
  from;
  frameworkComponents={
    "fieldRendererComponent":FieldRendererComponent
  }
  context; 
  columnDefs1=[];
  constructor(
    public service: ServiceService,
    private customStylingService: WidgetsCustomStylingService,
    private variableService: VariableService,
    private objectUtilService: ObjectUtilService,

  ) { 
    this.service.currentPageDataForNotes.subscribe((pageData:any) => {
      this.pageData=pageData.pageData;
    });
    this.context={
      componentParent: this
    }
    
  }
  setStyles(field: any,type:any) {
    let tags = this.service.getTagsArr(type);
    tags.forEach(tag=>{
      if(tag.tagName==''){
        this['customStyle']=this.customStylingService.setStylesMainWidget(field, tag.tagName, true)
      }
      else{
        this['customStyle'+tag.tagName]=this.customStylingService.setStylesMainWidget(field, tag.tagName, false)
      }
    })
  }
  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe(success => {
      this.draggedArray = success;
    });
    this.setPropsForFieldRenderer('rowData');
    this.setPropsForFieldRenderer('frameworkComponents');
    this.setPropsForFieldRenderer('context');
 
    this.setStyles(this.field,'agGrid')
  
  }
  updateRowDataPreview(){
    if(this.field){
      let fIndex = this.field.properties.findIndex(p=>p.changeableKey=='rowData');
      this.field.properties[fIndex].readonly=true;
      this.field.properties[fIndex].value='rowData'+this.field.id;
      this.field.properties[fIndex]['variable'] = {
        variableType: 'expression',
        variableData: 'rowData'+this.field.id
      };
      this.field.rowData=[];
      this.field.rowData.push({data:""});
    };
  }
  updateRowData(){
    let dragArrayElement = this.objectUtilService.findObjID(this.draggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.draggedArray, parseInt(this.field.id), 'value');
    }
    if(dragArrayElement){
      let fIndex = dragArrayElement.properties.findIndex(p=>p.changeableKey=='rowData');
      dragArrayElement.properties[fIndex].readonly=true;
      dragArrayElement.properties[fIndex].value='rowData'+this.field.id;
      dragArrayElement.properties[fIndex]['variable'] = {
        variableType: 'expression',
        variableData: 'rowData'+this.field.id
      };
      dragArrayElement.rowData=[];
      dragArrayElement.rowData.push({data:""});
      this.service.draggedArray.next(this.draggedArray);
    };
  }
  
  
  updatePropsForFieldRenderer(changeableKey){
    if(this.from === "preview"){
      if(changeableKey==='rowData'){
        this.updateRowDataPreview();
      }
      else{
        if(this.field){
          let fIndex = this.field.properties.findIndex(p=>p.changeableKey==changeableKey);
          this.field.properties[fIndex].readonly=true;
          this.field.properties[fIndex].value=changeableKey+this.field.id;
          this.field.properties[fIndex]['variable'] = {
            variableType: 'expression',
            variableData: changeableKey+this.field.id
          };
          if(changeableKey!=='context'){
            this.field[changeableKey]=this[changeableKey];
          }
        };
      }
    }
    else{
      if(changeableKey==='rowData'){
        this.updateRowData();
      }
      else{
        let dragArrayElement = this.objectUtilService.findObjID(this.draggedArray, parseInt(this.field.id), 'value');
        if(dragArrayElement===undefined || dragArrayElement===null){
          dragArrayElement = this.objectUtilService.findObj(this.draggedArray, parseInt(this.field.id), 'value');
        }
        if(dragArrayElement){
          let fIndex = dragArrayElement.properties.findIndex(p=>p.changeableKey==changeableKey);
          dragArrayElement.properties[fIndex].readonly=true;
          dragArrayElement.properties[fIndex].value=changeableKey+this.field.id;
          dragArrayElement.properties[fIndex]['variable'] = {
            variableType: 'expression',
            variableData: changeableKey+this.field.id
          };
          if(changeableKey!=='context'){
            dragArrayElement[changeableKey]=this[changeableKey];
          }
          this.service.draggedArray.next(this.draggedArray);
        };
      }
    }
  }
  setPropsForFieldRenderer(changeableKey){
    if(((changeableKey==='rowData' && (!this.field[changeableKey] || this.field[changeableKey].length<=0))
     && this.field.colDefs && this.field.colDefs.length>0) || 
     (changeableKey!=='rowData' && this.field.colDefs && this.field.colDefs.length>0)){
      this.field.colDefs.forEach((col,index)=>{
        if(col.cellRenderer=="fieldRendererComponent"){
          this.updatePropsForFieldRenderer(changeableKey);
        }
        if(col.children && col.children.length>0){
          col.children.forEach(child=>{
            if(child.cellRenderer=='fieldRendererComponent'){
              this.updatePropsForFieldRenderer(changeableKey);
            }
          })
        }
      })
    }
  }
 
  
  setColDefAdvanced(){
    // this.service.ctrltmp = this.field.controls;
    if(this.field.advanced && this.field.colDefs && this.field.colDefs.length>0){
      this.field.colDefs.forEach((def,index) => {
        def.cellRenderer = 'fieldRendererComponent';
        if(this.field.controls && this.field.controls.length<=0){
          this.field.controls=[];
        }
        if((this.field.controls.length>0 && this.field.controls[index] && this.field.controls[index].length<=0) || (this.field.controls && !this.field.controls[index])){
          this.field.controls[index]=[];
        }
        def.cellRendererParams={
          value:{
            control: this.field.controls[index],
            // // control: index,
            // index:index,
            // id:this.field.id
          }
        }
        // this.service.updateColAgGrid(this.draggedArray,this.field.controls[index],this.field.id,index);
        // this.service.draggedArray.next(this.draggedArray);
      });
    }
    else if(!this.field.advanced && this.field.colDefs && this.field.colDefs.length>0){
      this.field.colDefs.forEach(def => {
        delete def.cellRenderer 
        delete def.cellRendererParams
      });
      this.field.controls=[];
    }
  }
  variableList;
  setField(field) {
    // this.field = field;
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
    this.setPropsForFieldRenderer('rowData');
    this.setPropsForFieldRenderer('frameworkComponents');
    this.setPropsForFieldRenderer('context');

    this.setStyles(this.field,'agGrid');  
      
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
  onGridReady(params) {
    this.gridApi = params.api;
    // this.rowData =this.rowData;
    this.gridColumnApi = params.columnApi;

  }
  


}
