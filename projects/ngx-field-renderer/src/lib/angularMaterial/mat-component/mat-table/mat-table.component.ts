import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { FieldConfig } from '../../field.interface';
import { UntypedFormGroup } from '@angular/forms';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';
@Component({
  selector: 'app-mat-table',
  templateUrl: './mat-table.component.html',

  styles: ['table.mat-elevation-z8.mat-table{ width: 100% }']
})
export class MatTableComponent implements OnInit {
  field: FieldConfig;
  group: UntypedFormGroup;
  dataSource: any;
  col:any;
  @ViewChild('column') column: ElementRef;
  headers:any=[];
  mainColumns=[];
  displayedColumns=[];
  pageData: any = {};
  variableList:any=[];
  customStyle;
  customStyleMatCell;
  customStyleMatHeaderCell;
  customStyleMatFooterCell;
  customStyleMatNoDataRow;
  customStyleFilter;
  customStyleMatPaginator;


  constructor(    
    public service: ServiceService, private variableService: VariableService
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
  @ViewChild(MatSort) sort: MatSort;

  ngOnInit() {
    if(this.field && this.field.dataSource && this.field.dataSource.length>0)
    this.dataSource = new MatTableDataSource(this.field.dataSource);

    this.field.mainColumns = this.service.constructColumnObject(this.field);
    this.field.mainHeaders = this.service.constructMainHeadersArray(this.field.mainColumns);
    this.field.mainFooters = this.service.constructMainFootersArray(this.field.mainColumns);
    let mainHeadersFooters=this.service.constructAdditionalHeadersFootersObject(this.field);
    this.field.mainHeadersFooters=mainHeadersFooters;
    this.field.mainHeadersRow=this.service.constructAdditionalHeaderRow(mainHeadersFooters);
    this.field.mainFootersRow=this.service.constructAdditionalFooterRow(mainHeadersFooters);
    // this.dataSource = new MatTableDataSource(this.field.dataSource);
    // if(this.field){
    //   this.constructColumnObject(this.field);
    //   this.constructObjHeaderArray(this.field);
    //   if(this.mainColumns.length>0){
       
    //     this.displayedColumns=this.mainColumns.map(item=>{
    //       return item.keyValue;
    //     }).filter(res=>res!==''|| res!==undefined);
    //  }
    // } 
    this.setStyles(this.field,'matTable');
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
  setField(field){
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
    this.setStyles(this.field,'matTable');

    // this.field.headers= this.service.constructObjHeaderArray(this.field);
    if(this.field && this.field.dataSource && this.field.dataSource.length>0){
      this.dataSource = new MatTableDataSource(this.field.dataSource);
    }
    this.field.mainColumns = this.service.constructColumnObject(this.field);
    this.field.mainHeaders = this.service.constructMainHeadersArray(this.field.mainColumns);
    this.field.mainFooters = this.service.constructMainFootersArray(this.field.mainColumns);
    let mainHeadersFooters=this.service.constructAdditionalHeadersFootersObject(this.field);
    this.field.mainHeadersFooters=mainHeadersFooters;
    this.field.mainHeadersRow=this.service.constructAdditionalHeaderRow(mainHeadersFooters);
    this.field.mainFootersRow=this.service.constructAdditionalFooterRow(mainHeadersFooters);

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
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    if(this.dataSource){
      this.dataSource.filter = filterValue.trim().toLowerCase();
    }
  }
  @ViewChild(MatPaginator) paginator: MatPaginator;

  ngAfterViewInit() {
    if(this.dataSource){
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    }

  }
  drop(event: CdkDragDrop<string[]>) {
    if(this.field.mainHeaders && this.field.mainHeaders.length>0){
      moveItemInArray(this.field.mainHeaders, event.previousIndex, event.currentIndex);
    }
    // if(this.field.columnArrayHeader && this.field.columnArrayHeader.length>0){
    //   moveItemInArray(this.field.columnArrayHeader, event.previousIndex, event.currentIndex);
    // }
    // if(this.field.columns && this.field.columns.length>0){
    //   moveItemInArray(this.field.columns, event.previousIndex, event.currentIndex);
    // }
    // if(this.field.bindKey && this.field.bindKey.length>0){
    //   moveItemInArray(this.field.bindKey, event.previousIndex, event.currentIndex);
    // }

  }

}
