import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ControlService } from '../../../provider/control.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-component-renderer',
  templateUrl: './component-renderer.component.html',
  styleUrls: ['./component-renderer.component.scss']
})
export class ComponentRendererComponent implements OnInit {
  field:any;
  from:any;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  html: any = '';
  preview:boolean=false;
  pageData: any = {};
  control: any = [];
  form: UntypedFormGroup;
  group: UntypedFormGroup;
  currentpageData={};
  variableList:any=[];
  otherVariables:any=[];
  mainDraggedArray=[];
  constructor(
    private service: ServiceService,
    protected sanitizer: DomSanitizer,
    private fb: UntypedFormBuilder,
    private controlService: ControlService
  ) {
    if(this.from==="preview"){
      this.preview=true;
    }
    else{
      this.preview=false
    }
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.service.currentPageDataForNotes.subscribe((pageData:any) => {
      this.currentpageData=pageData.pageData;
    });
    this.service.getVariableList(this.currentpageData).then(res=>{
      this.variableList=res;
    });
    if(this.field){
      this.service.getVariableListOthers(this.field).then(res=>{
        this.otherVariables=res;
        this.field=this.updateInputs(this.field);
        this.field=this.updateOutputs(this.field);
      })
    }
   }

  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }

  getParamData(field) {
    this.getCurrentPageControls(this.field)
  }

  getCurrentPageControls(field) {
    if(field){
      this.controlService.getControlsByPageId(field.pid).pipe(takeUntil(this.destroyed$)).subscribe(res => {
        if (res.length) {
          this.control = JSON.parse(res[0].controlDescription);
          ['inputs','outputs'].forEach(prop=>{
            field[prop]?.forEach(element => {
              this.updateControls(this.control, element)
            });
          })
          this.form = this.createControl(this.control);
          this.field = field;
        }
      }, error => {
      });
    }
  }
  ngOnInit(): void {
    // this.getParamData(this.field);
    // this.updateDraggedArray(this.field);
  }
  updateDraggedArray(field){
    let dragArrayElement = this.service.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.service.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
    }
    if(dragArrayElement){
      dragArrayElement=field;
      this.service.draggedArray.next(this.mainDraggedArray);
    }
  }
  setField(field){
    this.service.getVariableListOthers(field).then(res=>{
      this.otherVariables=res;
      field=this.updateInputs(field);
      field=this.updateOutputs(field);
    })
    this.field = field;
    this.getParamData(this.field);
  }
  updateOutputs(field:any){
    if(this.service.otherVariables && this.service.otherVariables.length>0){
      if(field.outputs && field.outputs.length>0){
        field.outputs.forEach((output,index) => {
          let prop = this.service.otherVariables.find(v=>v.variableName==output.name);
          if(!prop){
            field.outputs.splice(index,1);
            field.outputs = field.outputs.filter(prop=>prop!=={});
          }
        });
        this.service.otherVariables.forEach(variable => {
          if(field.outputs){
            let prop1 = field?.outputs.find(p=>p.name===variable.variableName);
            if(!prop1){
              //add new property to field.inputs
              field.outputs.push(this.service.getOutputsFromVariable(variable,field));
              field.outputs = field.outputs.filter(prop=>prop!=={});
            }
          }
        });
      }
    }
    return field;
  }
  updateInputs(field: any){
    //assuming no same name variables are there
    //handle type change also
    if(this.service.otherVariables && this.service.otherVariables.length>0){
      if(field.inputs){
        field.inputs.forEach((element,index) => {
          let prop = this.service.otherVariables.find(v=>v.variableName==element.name);
          if(prop){
            if((element.variableType==="objectStructuredList" && prop.variableType!=="objectStructured") || (element.variableType==="objectStructuredList" && prop.variableType==="objectStructured" && !prop.isList)){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop=>prop!=={});
            }
            else if(element.variableType!==prop.variableType && element.list!==prop.isList){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop=>prop!=={});
            } 
          }
          if(!prop){
            field.inputs.splice(index,1);
            field.inputs = field.inputs.filter(prop=>prop!=={});
          }
        });
      }
      this.service.otherVariables.forEach(variable => {
        if(field.inputs){
          let prop1 = field?.inputs.find(p=>p.name===variable.variableName);
          if(!prop1){
            //add new property to field.inputs
            field.inputs.push(this.service.getInputsFromVariable(variable,field));
            field.inputs = field.inputs.filter(prop=>prop!=={});
          }
        }
      });
    }
    return field;
  }
    setGroup(group){
      this.form=group;
    }
  updateControls(array,field){
    let element;
    array.forEach(element2 => {
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup','tab'].includes(element2.type)) {   
        this.updateControls(element2.value, field)
      }
      if(element2.type==="card"){
        element2.value.forEach(element1 => {
          this.updateControls(element1.value,field);
        });
      }
      if(element2.type==="sideNav"){
        element2.value.forEach(element1 => {
          this.updateControls(element1.value,field);
        });
      }
      if(element2.type==="matExpansionPanel"){
        element2.value.forEach(element1 => {
          this.updateControls(element1.value,field);
        });
      }
      //element is one of the prop of nested page
      //field=>variableproperty to set
      if(element2){
        element = {...element2};
        if(element.type==="page"){ 
          element=this.setNestedPageControls(element,field);
        }
       
        else {
          
          PROPERTY_TYPES.forEach(prop=>{
            element[prop]?.forEach(p => {
              if(p.variable && p.variable.variableData && p.variable.variableType==="exVariable"){
                if(p.variable.variableData.id===field.varId){
                  if(field.variable && field.variable.variableData && field.variable.variableType==="exVariable"){
                    let variable = this.getVariable(field.variable.variableData.id);
                    if(variable && field.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
                      element[p.changeableKey]=this.service.getValueOfVariable(variable,field.value).actualValue;
                    }
                  }
                  else if(field.variable && field.variable.variableData && field.variable.variableType==="expression"){
                    element[p.changeableKey]=field.variable.variableData;
                  }
                  else{
                    element[p.changeableKey]=field.value;
                  }
                }
              }
            });
          })
  
          
        }
      }
     
      if (element) {
        let index=array.findIndex(arr=>arr.id===element.id);
        array[index]=element;
        // this.control = [...this.control]
      }
      // }
    });
  }
  
  setNestedPageControls(element: any,field) {
    //page->page 
    ['inputs','outputs'].forEach(property=>{
      element[property]?.forEach(input => {
        if(input.variable && input.variable.variableData && input.variable.variableType==="exVariable"){
          if(input.variable.variableData.id===field.varId){
            if(field.variable && field.variable.variableData && field.variable.variableType==="exVariable"){
              let variable = this.getVariable(field.variable.variableData.id);
              if(variable && field.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
                element[input.changeableKey]=this.service.getValueOfVariable(variable,field.value).actualValue;
                input.value = this.service.getValueOfVariable(variable,field.value).actualValue;
                input.variable = field.variable
              }
            }
            else if(field.variable && field.variable.variableData && field.variable.variableType==="expression"){
              element[input.changeableKey]=field.variable.variableData;
              input.value = field.variable.variableData;
              input.variable.variableData = field.variable.variableData;

            }
            else{
              element[input.changeableKey]=field.value;
              input.value = field.value;
              input.variable.variableData = null;
            }
          }
        }
      });
    })
    return element;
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
