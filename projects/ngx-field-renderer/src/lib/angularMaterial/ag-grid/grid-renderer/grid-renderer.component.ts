import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { GridOptions } from 'ag-grid-enterprise';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';
import { FieldRendererComponent } from '../field-renderer/field-renderer.component';
import { AllModules, Module } from '@ag-grid-enterprise/all-modules';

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
  // frameworkComponents;
  field: any;
  group: UntypedFormGroup;
  pageData={};
  draggedArray: FieldConfig[] = [];
  frameworkComponents={
    "fieldRendererComponent":FieldRendererComponent
  }
  context; 
  columnDefs1=[];
  constructor(
    public service: ServiceService,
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
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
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
  updateRowData(){
    let dragArrayElement = this.service.findObjID(this.draggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.draggedArray, parseInt(this.field.id), 'value');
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
    if(changeableKey==='rowData'){
      this.updateRowData();
    }
    else{
      let dragArrayElement = this.service.findObjID(this.draggedArray, parseInt(this.field.id), 'value');
      if(dragArrayElement===undefined || dragArrayElement===null){
        dragArrayElement = this.service.findObj(this.draggedArray, parseInt(this.field.id), 'value');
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
  setField(field) {
    this.field = field;
    this.setPropsForFieldRenderer('rowData');
    this.setPropsForFieldRenderer('frameworkComponents');
    this.setPropsForFieldRenderer('context');

    this.setStyles(this.field,'agGrid');  
      
  }
  onGridReady(params) {
    this.gridApi = params.api;
    // this.rowData =this.rowData;
    this.gridColumnApi = params.columnApi;

  }
  


}
