import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-heading',
  templateUrl: './heading.component.html',
  styles: []
})
export class HeadingComponent implements OnInit {

  field: FieldConfig;
  from: any;
  draggedArray: FieldConfig[] = [];
  selectedField: FieldConfig;
  customStyle: any = {};
  pageData: any = {};
  variableList:any=[];
  constructor(
    private variableService: VariableService,
    public service: ServiceService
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
  setStyles(field: any) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag=>{
      if(tag.tagName=='' && this['customStyle']){
        this['customStyle']=this.service.setStyles(field,tag.tagName)
      }
      else{
        this['customStyle'+tag.tagName]=this.service.setStyles(field,tag.tagName)
      }
    })
  }
  ngOnInit() {
    this.setStyles(this.field)
  }
  @ViewChild('heading') heading: ElementRef;

  setDataAndStyle() {
    if (this.field.dataAttr && this.heading) {
      this.heading.nativeElement.setAttribute(`data-`+this.field.dataAttr, this.field.dataValue);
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
    this.setDataAndStyle();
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
}

