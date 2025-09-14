import { Component, OnInit } from '@angular/core';
import { FieldConfig } from '../../field.interface';
import { UntypedFormGroup } from '@angular/forms';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-ng-container',
  template: `
    <ng-container *ngIf="field.value.length>0">
     {{field.value}}
    </ng-container>
  `,
  styles: []
})

export class NgContainerComponent implements OnInit {

  field: FieldConfig;
  group: UntypedFormGroup;
  mainDraggedArray: any = [];
  pageData: any = {};
  variableList:any=[];
  constructor(
    public service: ServiceService,
    private variableService: VariableService,
  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res => {
      //   this.variableList=res;
      // })
    }
   }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
    }
  }
  setField(field){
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
  async changeVal(event, field) {
    if(environment.library){
      return;
    }
    console.log('ng-container field',field);
    console.log('ng-container event', event);
  //   if (field.from !== "rightSideBar") {
  //     return;
  //   }
  //   if (field.grid) {
  //     await this.service.manageControlProperty(this.mainDraggedArray, field, event);
  //     this.service.draggedArray.next(this.mainDraggedArray);
  //     return;
  //   }
  //   await this.service.changeValFromPropertyTab(this.mainDraggedArray, event, field);
  //   this.service.draggedArray.next(this.mainDraggedArray);
  }

}
