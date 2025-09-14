import { Injectable } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { Observable, ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FieldConfig } from '../angularMaterial/field.interface';
import { VariableService } from '../components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { ControlService } from './control.service';
import { defaultVariableData } from './data/attributes.service';
import { PROPERTY_TYPES } from './materialDataObj';
import { ServiceService } from './service.service';
import { ObjectUtilService } from './utils/object-util.service';

@Injectable({
  providedIn: 'root'
})
export class CustomComponentRendererUtilService {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  variableList = [];
  constructor(
    private controlService: ControlService,
    private service: ServiceService,
    private objectUtilService: ObjectUtilService,
    private fb : UntypedFormBuilder,
    private variableService: VariableService
  ) { }
  getCurrentPageControls(field, form, control) {
    return new Observable(observer=>{
      if(field){
        this.controlService.getControlsByPageId(field.pid).pipe(takeUntil(this.destroyed$)).subscribe(res => {
          if (res.length) {
            control = JSON.parse(res[0].controlDescription);
            this.updateControlsInputsOutputs(field,control);
            form = this.createControl(control);
            observer.next({
              control: control,
              field: field,
              form: form
            })
          }
        }, error => {
        });
      }
    })
  }
  updateControlsInputsOutputs(field,control){
    ['inputs','outputs'].forEach(prop=>{
      field[prop]?.forEach(element => {
        this.updateControls(control, element)
      });
    })
  }
  updateControls(array,field){
    let element;
    array.forEach(element2 => {
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','toolbar','toolbarRow','tabGroup','tab','matList'].includes(element2.type)) {   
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
          element = this.setNestedPageControls(element,field);
        }    
        else { 
          PROPERTY_TYPES.forEach(prop=>{
            element[prop]?.forEach(p => {
              if(p.variable && p.variable.variableData && p.variable.variableType==="exVariable"){
                if(p.variable.variableData.id===field.varId){
                  if(field.variable && field.variable.variableData && field.variable.variableType==="exVariable"){
                    let variable = this.getVariable(field.variable.variableData.id,field.variable.variableData.pageId);
                    if(variable && variable.isList==="true" && p.variable.variableData.isList==="true" && !['restApi','serviceVariable'].includes(variable.targetAction)){
                      let vIndex = this.objectUtilService.findIndexFromList(p.value);
                      if(this.objectUtilService.objectOrList(field.value).type==="simple"){
                        let expression = this.attachIndexes(field.value,vIndex);
                        element[p.changeableKey] = this.service.getValueOfVariable(variable,expression).actualValue;
                      }
                    }
                    else if(variable && field.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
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
      }
    });
  }
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }
  attachIndexes(value: any, vIndex: number) {
    return value.replace(/}}/g,vIndex+'}}');
  }
  
  setNestedPageControls(element: any,field) {
    //page->page 
    ['inputs','outputs'].forEach(property=>{
      element[property]?.forEach(input => {
        if(input.variable && input.variable.variableData && input.variable.variableType==="exVariable"){
          if(input.variable.variableData.id===field.varId){
            if(field.variable && field.variable.variableData && field.variable.variableType==="exVariable"){
              let variable = this.getVariable(field.variable.variableData.id,field.variable.variableData.pageId);
              if(variable && variable.isList==="true" && input.variable.variableData.isList==="true" && !['restApi','serviceVariable'].includes(variable.targetAction)){
                let vIndex = this.objectUtilService.findIndexFromList(input.value);
                if(this.objectUtilService.objectOrList(field.value).type==="simple"){
                  let expression = this.attachIndexes(field.value,vIndex);
                  element[input.changeableKey] = this.service.getValueOfVariable(variable,expression).actualValue;
                  input.variable = field.variable
                  input.value = this.service.getValueOfVariable(variable,expression).actualValue;
                }
              }
              else if(variable && variable && field.value && !['restApi','serviceVariable'].includes(variable.targetAction)){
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
  getVariable(id,pid){ 
    this.variableService.getVariablesByPageId(pid).subscribe(res => {
      this.variableList=res;
    })
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
    }
  }
  getVariableByList(varList,id){
    if(varList.length>0){
      return varList.find(vr=>vr.id===id);
    }
  }
  setVariable(field,findProp,prop, variableList){
    let fProp= field[findProp].find(p=>p.changeableKey===prop);
    let id;
    if( fProp && fProp.variable && fProp.variable.variableData && fProp.variable.variableType==="exVariable"){
      id=fProp.variable.variableData.id;
      let variable = this.getVariableByList(variableList,id);
      // let variable;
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
  updateOutputs(field:any, otherVariables){
    if(otherVariables && otherVariables.length>0){
      if(field.outputs && field.outputs.length>0){
        field.outputs.forEach((output,index) => {
          let prop = otherVariables.find(v=>v.variableName==output.name);
          if(!prop){
            field.outputs.splice(index,1);
            field.outputs = field.outputs.filter(prop => {
              if (prop) {
                return prop;
              }
            });
          }
        });
        otherVariables.forEach(variable => {
          if(field.outputs){
            let prop1 = field?.outputs.find(p=>p.name===variable.variableName);
            if(!prop1){
              //add new property to field.inputs
              field.outputs.push(this.getOutputsFromVariable(variable,field));
              field.outputs = field.outputs.filter(prop => {
                if (prop) {
                  return prop;
                }
              });
            }
          }
        });
        field.outputs = field.outputs.filter(output=>Object.keys(output).length > 0)
      }
    }
    return field;
  }
  updateInputs(field: any, otherVariables){
    //assuming no same name variables are there
    //handle type change also
    if(otherVariables && otherVariables.length>0){
      if(field.inputs){
        field.inputs.forEach((element,index) => {
          let prop = otherVariables.find(v=>v.variableName==element.name);
          if(prop){
            if((element.variableType==="objectStructuredList" && prop.variableType!=="objectStructured") || (element.variableType==="objectStructuredList" && prop.variableType==="objectStructured" && prop.isList!=="true")){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop => {
                if (prop) {
                  return prop;
                }
              });;
            }
            else if(element.variableType!=="objectStructuredList"  && element.variableType!==prop.variableType ){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop => {
                if (prop) {
                  return prop;
                }
              });
            } 
            else if(element.variableType!=="objectStructuredList"  && element.variableType===prop.variableType && element.list==="list" && prop.isList!=="true"){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop => {
                if (prop) {
                  return prop;
                }
              });;
            } 
            else if(element.variableType!=="objectStructuredList"  && element.variableType===prop.variableType && element.list!=="list" && prop.isList==="true"){
              field.inputs.splice(index,1);
              field.inputs = field.inputs.filter(prop => {
                if (prop) {
                  return prop;
                }
              });;
            } 
          }
          if(!prop){
            field.inputs.splice(index,1);
            field.inputs = field.inputs.filter(prop => {
              if (prop) {
                return prop;
              }
            });;
          }
        });
      }
      otherVariables.forEach(variable => {
        if(field.inputs){
          let prop1 = field?.inputs.find(p=>p.name===variable.variableName);
          if(!prop1){
            //add new property to field.inputs
            field.inputs.push(this.getInputsFromVariable(variable,field));
            field.inputs = field.inputs.filter(prop => {
              if (prop) {
                return prop;
              }
            });;
          }
        }
      });
      field.inputs = field.inputs.filter(input=>Object.keys(input).length > 0)
    }
    return field;
  }
  getOutputsFromVariable(variable: any, page: any){
    let prop={};
    if(variable.targetAction==="output"){
      prop={
        name: variable.variableName,
        value: {
          name: null,
          arguments: {},
        },
        varId:variable.id,
        label: variable.variableName,
        type: "events",
        inputType: "text",
        linkVariable: false,
        changeableKey: variable.variableName,
        id: page.id,
        from: "rightSideBar",
        readonly: false,
        propType: "generalEvent",
        options:[],
        variable:{...defaultVariableData},
      }
    }
    return prop;
  }
  getInputsFromVariable(variable,page){
    let prop:any={};
    if(variable.targetAction==="input"){
      if(["string","objectStructured"].includes(variable.variableType) && variable.isList==="true"){
        prop={
          name: variable.variableName,
          value: null,
          varId:variable.id,
          label: variable.variableName,
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType==="objectStructured"?variable.variableType+'List':variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: true,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:"list"
        }
      }
      else if(["objectStructured"].includes(variable.variableType) && variable.isList==="false"){
        prop={
          name: variable.variableName,
          value: null,
          varId:variable.id,
          label: variable.variableName,
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: true,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:"list"
        }
      }
      else if(["objectJson"].includes(variable.variableType)){
        prop={
          name: variable.variableName,
          value: null,
          varId:variable.id,
          label: variable.variableName,
          type: "input",
          inputType: "text",
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: true,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:"list"
        }
      }
      else if(variable.variableType==="string" && variable.isList==="false"){
        prop={
          name: variable.variableName,
          value: null,
          label: variable.variableName,
          type: "input",
          varId:variable.id,
          inputType: "text",
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: false,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:false
        }
      }
      else if(variable.variableType==="number" && variable.isList==="false"){
        prop={
          name: variable.variableName,
          value: null,
          label: variable.variableName,
          type: "input",
          inputType: "number",
          varId:variable.id,
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: false,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:false
        }
      }
      else if(variable.variableType==="number" && variable.isList==="true"){
        prop={
          name: variable.variableName,
          value: null,
          label: variable.variableName,
          type: "input",
          inputType: "number",
          varId:variable.id,
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: true,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:"list"
        }
      }
      else if(["boolean"].includes(variable.variableType) && variable.isList==="true"){
        prop={
          name: variable.variableName,
          value: false,
          label: variable.variableName,
          type: "checkbox",
          varId:variable.id,
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: true,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:"list"
        }
      }
      else if(variable.variableType==="boolean" && variable.isList==="false"){
        prop={
          name: variable.variableName,
          value: null,
          label: variable.variableName,
          type: "checkbox",
          varId:variable.id,
          linkVariable: true,
          changeableKey: variable.variableName,
          variableType: variable.variableType,
          id: page.id,
          from: "rightSideBar",
          readonly: false,
          propType: "attribute",
          variable:{...defaultVariableData},
          list:false
        }
      }
    }
    if(prop.propType){
      prop.propType = "pageInputs";
    }
    return prop;
  }
}
