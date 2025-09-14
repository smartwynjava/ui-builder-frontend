import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { VariableService } from '../../../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-radio',
  templateUrl: './radio.component.html',
  styles: []
})
export class RadioComponent implements OnInit {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  field: FieldConfig;
  group: UntypedFormGroup;
  mainDraggedArray: any = [];
  variableBind: any; 
  fxlayout: any;
  fxlayoutalign: any;
  pageData: any = {};
  variableList:any=[];
  customStyle: any;
  customStyleRadioGroup: any;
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
  constructor(
    public service: ServiceService,
    private variableService: VariableService
  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      this.variableService.getVariablesByPageId(this.pageData?.pid).subscribe(res=>{
        this.variableList=res;
      })
    }
   }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
      this.clearAndLoadVariableBind();
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if(field){
          this.selectedField = field.field;
        }
      })
    }
    this.setStyles(this.field, 'radioButton')
  }
  clearAndLoadVariableBind() {
    this.variableBind = '';
    if(this.field.from!=="rightSideBar"){
      return;
    }
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
    }
    if(dragArrayElement){
      for (const type of PROPERTY_TYPES) {
        let properties;
        if(dragArrayElement[type] && this.field.label === "Value"){
          if(dragArrayElement.variable){
            if (dragArrayElement.variable.variableType === "expression") {
              this.variableBind= dragArrayElement.variable.variableData;
              break;

            } else {
              let obj = dragArrayElement[type].find(prop=>prop.label === "Value");
              this.variableBind= obj.value;
              break;

            }
          }
        }
        else if (dragArrayElement[type]) {
          properties = dragArrayElement[type].find(prop => prop.label === this.field.label);
          if (properties) {
            this.variableBind = this.getVariableBindValue(dragArrayElement[type], this.field.label);
            break;
          }
        }
      }
    }
  }
  private getVariableBindValue(propsArray: any[], label) {
    const formFieldIndex = propsArray.findIndex(val => val.label === label);
    if (propsArray[formFieldIndex].variable) {
      if (propsArray[formFieldIndex].variable.variableType === "expression") {
        return propsArray[formFieldIndex].variable.variableData;
      } else {
        return propsArray[formFieldIndex].value;
      }
    } else {
      return '';
    }
  }



  
  async changeValue(event, field) {
    if(environment.library){
      return;
    }
    if (field.from !== "rightSideBar") {
      return;
    }
    if(field.parentId>=0 && field.columnIndex>=0){
      //agGrid=>columnfield
      this.service.updateColdefControlsValue(this.mainDraggedArray,event.value,field,this.selectedField);
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    else {
      // console.log('event ==>>', event.value);
      await this.service.changeValFromPropertyTab(this.mainDraggedArray, event.value, field);
      // if(this.field.pickerOrRange){
      //   this.service.currentSelectedField.pipe().subscribe((field: any) => {
      //     this.selectedField=field.field;
      //   })
  
      //   this.service.selectedField.next(this.selectedField);
      // }
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    
  }
  selectedField:any;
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
    
    this.fxlayout = this.field.fxLayoutDir +' '+this.field.wrapping;
    this.fxlayoutalign = this.field.fxLayoutAlignh+' '+this.field.fxLayoutAlignv;
    this.setFxLayout(this.field);
    this.setFxLayoutAlign(this.field);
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

  responsiveSuffixesVariableName=['','xs','sm','md','lg','xl','ltsm','ltmd','ltlg','ltxl','gtxs','gtsm','gtmd','gtlg'];
  responsiveSuffixes=['','Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  setFxLayoutAlign(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutAlignh'] && field['fxLayoutAlignv']){
          this['fxlayoutalign']=field['fxLayoutAlignh'] + ' ' + field['fxLayoutAlignv'];
        }
        else if( field['fxLayoutAlignh'] && field['fxLayoutAlignv']===undefined){
          this['fxlayoutalign']=field['fxLayoutAlignh'];
        }
        else if( field['fxLayoutAlignv'] && field['fxLayoutAlignh']===undefined){
          this.fxlayoutalign=field['fxLayoutAlignv'];
        } else {
          this.fxlayoutalign=undefined;
        }
      }
      else if(field['fxLayoutAlignh'+fieldName] && field['fxLayoutAlignv'+fieldName]){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName] + ' ' + field['fxLayoutAlignv'+fieldName];
      }
      else if( field['fxLayoutAlignh'+fieldName] && field['fxLayoutAlignv'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignh'+fieldName];
      }
      else if( field['fxLayoutAlignv'+fieldName] && field['fxLayoutAlignh'+fieldName]===undefined){
        this['fxlayoutalign'+variableName]=field['fxLayoutAlignv'+fieldName];
      }
      else {
        this['fxlayoutalign'+variableName]=undefined;
      }
    }
  }
  setFxLayout(field){
    for (let index = 0; index < this.responsiveSuffixesVariableName.length; index++) {
      const variableName = this.responsiveSuffixesVariableName[index];
      const fieldName = this.responsiveSuffixes[index];
      if(variableName===''|| fieldName===''){
        if(field['fxLayoutDir'] && field['wrapping']){
          this['fxlayout']=field['fxLayoutDir'] + ' ' + field['wrapping'];
        }
        else if( field['fxLayoutDir'] && field['wrapping']===undefined){
          this['fxlayout']=field['fxLayoutDir'];
        }
        else if( field['wrapping'] && field['fxLayoutDir']===undefined){
          this['fxlayout']=field['wrapping'];
        }
        else if( field['fxLayoutDir']){
          this['fxlayout']=field['fxLayoutDir'];
        }
        else{
          this['fxlayout']=undefined;
        }
      }
      else if(field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName] + ' ' + field['wrapping'+fieldName];
      }
      else if( field['wrapping'+fieldName] && field['fxLayoutDir'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['wrapping'+fieldName];
      }
      else if( field['fxLayoutDir'+fieldName] && field['wrapping'+fieldName]===undefined){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName];
      }
      else if(field['fxLayoutDir'+fieldName]){
        this['fxlayout'+variableName]=field['fxLayoutDir'+fieldName];
      }
      else{
        this['fxlayout'+variableName]=undefined;
      }
    }
  }

}
