import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormArray, UntypedFormControl, ControlContainer, UntypedFormBuilder } from "@angular/forms";
import { FieldConfig } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AttchVariableModalComponent } from 'src/app/shared/components/attch-variable-modal/attch-variable-modal.component';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { defaultVariableData } from 'src/app/provider/data/attributes.service';
import { tableWidget } from 'src/app/provider/data/table';
import { element } from 'protractor';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';

@Component({
  selector: 'app-form-array',
  templateUrl: './form-array.component.html',
  styles: ['.linkbtn{background: transparent;border: 0;}']
})
export class FormArrayComponent implements OnInit {
  //field.properties have all the components
  
  field: FieldConfig;
  group: UntypedFormGroup;
  items: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  variableBind:any='';
  show: boolean=true;

  index: number;

  form:UntypedFormGroup;
  // sticky:FormControl=new FormControl(false);
  constructor(
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    public matDialog: MatDialog,
    private fb: UntypedFormBuilder,

  ) {
    this.service.currentPageDataForNotes.subscribe(success => {
      this.currentPageInfo = success;
    });
   }

  ngOnInit() {
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    // 
      // this.updateDraggedArray(this.mainDraggedArray,this.field,this.field);
      // this.service.draggedArray.next(this.mainDraggedArray);
      
    
    this.items = this.group.get(this.field.arrayName) as UntypedFormArray;
    // this.formGroupMap={};
    // this.form.reset();
    // this.clearAndLoadVariableBind();
    // this.show=true;
  }
  connectVariable() {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    this.openModal({valueOrCheck: 'input', property: this.field});
  }
  openModal(data) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    dialogConfig.position =  {top: '5%'}
    dialogConfig.data ={ valueOrCheck: data.valueOrCheck, property: this.field};
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind();
      this.show=true;
    })
  }
  clearAndLoadVariableBind() {
    this.variableBind = '';
    let dragArrayElement = this.objectUtilService.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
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
  clearBinding(){
    this.show=false;
    let dragArrayElement = this.objectUtilService.findObjID(this.mainDraggedArray, parseInt(this.field.id), 'value');
    if(dragArrayElement===undefined  || dragArrayElement===null){
      dragArrayElement = this.objectUtilService.findObj(this.mainDraggedArray, parseInt(this.field.id), 'value');
    } 
    let simpleElement = dragArrayElement;
    let propElement, matPropElement ,validationElement,behaviorElement;
    if(dragArrayElement.properties){
      propElement= dragArrayElement.properties.find(prop => prop.label === this.field.label);
    }
    else if(dragArrayElement.matFormFieldProperties){
      matPropElement = dragArrayElement.matFormFieldProperties.find(mat => mat.label === this.field.label);
    }
    else if (dragArrayElement.validation){
      validationElement = dragArrayElement.validation.find(val => val.label === this.field.label);
    }
    else if(dragArrayElement.behavior){
      behaviorElement = dragArrayElement.behavior.find(val => val.label === this.field.label);
    }
    
    let optionAttrs=["separatorKeyCodes","allOptions","filteredOptions"];
    
    this.field.value=null;
    if(propElement){
      if(propElement.changeableKey==="value"){
        simpleElement.value=null;
        simpleElement.variable.variableData=null;
      } 
      else if(optionAttrs.includes(propElement.changeableKey) && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
        simpleElement[propElement.changeableKey]=[];
        propElement.value=null;
        propElement.variable.variableData=null;
      }
      else if((propElement.changeableKey==="options") && propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
        simpleElement[propElement.changeableKey]=[];
   propElement.value=null;
   propElement.variable.variableData=null;
        if(simpleElement['selectedValueKey'] && simpleElement['optionDisplayKey'] && simpleElement['value']){
         
          simpleElement['selectedValueKey']=null;
          simpleElement['optionDisplayKey']=null;
          simpleElement['value']=null;
          dragArrayElement.properties.find(p=>p.name==='selectedValueKey').value=null;
          if (dragArrayElement.properties.find(p=>p.name==='selectedValueKey').variable.variableData){
            dragArrayElement.properties.find(p=>p.name==='selectedValueKey').variable.variableData=null
          };
          dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').value=null;
          if (dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').variable.variableData){
            dragArrayElement.properties.find(p=>p.name==='optionDisplayKey').variable.variableData=null
          };
          dragArrayElement.properties.find(p=>p.name==='value').value=null;
          if (dragArrayElement.properties.find(p=>p.name==='value').variable.variableData){
            dragArrayElement.properties.find(p=>p.name==='value').variable.variableData=null
          };
       
        }
      } 
      else if(propElement.variable && (propElement.variable.variableData!==null && propElement.variable.variableData!=="" && propElement.variable.variableData!==undefined)){
        simpleElement[propElement.changeableKey]=null;
        propElement.value=null;
        propElement.variable.variableData=null;
        propElement.readonly=false;
        
      }
    }
    else if(matPropElement){
      simpleElement[matPropElement.changeableKey]=null;
      matPropElement.value=null;
      matPropElement.variable.variableData=null;
      matPropElement.readonly=false;

    }
    else if(validationElement){
      simpleElement[validationElement.changeableKey]=null;
      validationElement.value=null;
      validationElement.variable.variableData=null;
      validationElement.readonly=false;
    }
    else if(behaviorElement){
      simpleElement[behaviorElement.changeableKey]=null;
      behaviorElement.value=null;
      behaviorElement.variable.variableData=null;
      behaviorElement.readonly=false;
      
    }
    if(propElement && (["options","separatorKeyCodes","allOptions","filteredOptions"].includes(propElement.changeableKey)) && propElement.variable && (propElement.variable.variableData===null || propElement.variable.variableData===undefined || propElement.variable.variableData===""))
    {
      
      this.show = true;
    }
    else{
      this.show=false;
      this.field.readonly = false;
    }
    this.service.selectedField = dragArrayElement;
    this.service.selectedFieldSubject.next(null);
    this.service.draggedArray.next(this.mainDraggedArray);
    this.clearAndLoadVariableBind();

  }
  
  
  
  chnageValue(field) {
    const valueArray = [];
    this.group.value[field.arrayName].forEach((item:any) => {
      if(item['keyName'])
      valueArray.push(item['keyName']);
    })

    if (field.grid) {
      this.service.manageControlProperty(this.mainDraggedArray, field, []);
      // ======================= grid ==========================
      return;
    }
    this.changeValFromPropertyTab(valueArray, field);
  }
  
  changeValFromPropertyTab(event, field) {
    if (field.from !== "rightSideBar") {
      return;
    }
    let element1;
    this.mainDraggedArray.forEach(element => {
      if (element.id === field.id) {
        element1={...element};
        element1[field.changeableKey] = event;
        element1['bindKey'] = this.group.get(this.field.arrayName).value;
        
        const propIndex = element1.properties.findIndex(
          x => x.name === field.name
        );
        if (propIndex >= 0) {
          element1.properties[propIndex]["value"] = this.group.get(this.field.arrayName).value;
        }
      }
    });
    if(element1){
      let index = this.mainDraggedArray.findIndex(arr=>arr.id===element1.id);
      this.mainDraggedArray[index]=element1;
    }
    this.service.draggedArray.next(this.mainDraggedArray);
  }
  applyOuterClass(arrayName){
    if(['Columns'].includes(arrayName)){
      return true;
    }
    else if(['additionalHeadersFooters','header'].includes(arrayName)){
      return false;
    }
  }
  applyLegendClass(arrayName){
    if(['Columns','header'].includes(arrayName)){
      return true;
    }
    else if(['additionalHeadersFooters'].includes(arrayName)){
      return false;
    }
  }
  applyBkClass(arrayName){
    if(['Columns','header'].includes(arrayName)){
      return false;
    }
    // else if(['additionalHeadersFooters',,'Columns'].includes(arrayName)){
    //   return false;
    // }
    else
    return true;
  }
  applyHeaderClass(arrayName){
    if(['header'].includes(arrayName)){
      return true;
    }
    else
    return false;
  }
  applyColumnClass(arrayName){
    if(['Columns'].includes(arrayName)){
      return true;
    }
    else
    return false;
  }
  returnName(arrayName){
    if(['header'].includes(arrayName)){
      return 'header/footer'+'-'+this.index;
    }
    else if(['additionalHeadersFooters'].includes(arrayName)){
      return '';
    }
    else{
      return arrayName;
    }
  }
  generateOutput(event,index,innerIndex){
    
    //now construct an object
    event.field.value=event.value;
    if(!['header'].includes(this.field.arrayName)){
      // this.index=index;
      
      let i = this.field.properties[index].findIndex(prop=>prop.name===event.field.name);
      this.field.properties[index][i]=event.field;
    }
    else{
      // this.index=index;
      this.field.properties[index][innerIndex]=event.field;
    }
  

    this.updateDraggedArray(this.mainDraggedArray,this.field,this.field);
      this.service.draggedArray.next(this.mainDraggedArray);

  }

  // changeVal(array,event,field){
  //   if(field && event){
  //     let element1;
  //     array.forEach(element => {
  //       if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion'].includes(element.type)) {   
  //         this.changeVal(element.value,event,field)
  //       }
  //       if(element.type==="card"){
  //         element.value.forEach(element1 => {
  //           this.changeVal(element1.value,event, field);
  //         });
  //       }
  //       if(element.type==="matExpansionPanel"){
  //         element.value.forEach(element1 => {
  //           this.changeVal(element1.value,event, field);
  //         });
  //       }
  //       if(element.id==field.id){
  //         element1 = {...element};
  //         if(['keyName'].includes(field.changeableKey) && field.formArray==true){
  //           if(element1.properties && element1.properties.find(prop=>prop.changeableKey==='columns')){
  //             let propIndex = element1.properties.findIndex(prop=>prop.changeableKey==='columns');
  //             if(this.index!==undefined){
  //               if(element1.properties[propIndex].properties[this.index].find(prop=>prop.changeableKey==="keyName")){
  //                 let fpropIndex = element1.properties[propIndex].properties[this.index].findIndex(prop=>prop.changeableKey==="keyName");
  //                 element1.properties[propIndex].properties[this.index][fpropIndex] = {...event};
  //               }
  //             }
  //           }
  //         }
  //         else if(element1.properties && element1.properties.find(prop=>prop.changeableKey===field.changeableKey)){
  //           let propIndex = element1.properties.findIndex(prop=>prop.changeableKey===field.changeableKey);
  //           element1.properties[propIndex]= {...event};
  //         }
  //       }
  //     });
  //     if(element1){
  //       let index = array.findIndex(arr=>arr.id===element1.id);
  //       array[index]=element1;
  //     }
  //   }

  // }

  remove(field, i) {
    // this.items = this.group.get(field.arrayName) as FormArray;
    // this.items.removeAt(i);
    // this.chnageValue(field);
    field.properties.splice(i,1);
    
    this.updateDraggedArray(this.mainDraggedArray,field,this.field);
    this.service.draggedArray.next(this.mainDraggedArray);
    this.createForm(field);

  }
  displayedColumns=[];

  headers=[];
  
  
  mainColumns=[];
  
  
  add(field) {

    let props=[...field.props];
    props.forEach(prop=>{
      prop['id'] = field.id;
    })
    field.properties = JSON.parse(JSON.stringify([...field.properties, ...[props]]));
    
    this.updateDraggedArray(this.mainDraggedArray, field, this.field);
    this.service.draggedArray.next(this.mainDraggedArray);
    this.createForm(field);
    
  }
  
  updateDraggedArray(array, event, field){
    if(field && event){
      let element1;
      array.forEach(element => {
        if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion'].includes(element.type)) {   
          this.updateDraggedArray(element.value,event,field)
        }
        if(element.type==="card"){
          element.value.forEach(element1 => {
            this.updateDraggedArray(element1.value,event, field);
          });
        }
        if(element.type==="matExpansionPanel"){
          element.value.forEach(element1 => {
            this.updateDraggedArray(element1.value,event, field);
          });
        }
        if(element.id==field.id){
          element1 = {...element};
          if(['header'].includes(field.changeableKey) && field.formArray==true){
            if(element1.properties && element1.properties.find(prop=>prop.changeableKey==='additionalHeadersFooters')){
              let propIndex = element1.properties.findIndex(prop=>prop.changeableKey=='additionalHeadersFooters');
              if(this.index!==undefined){
                if(element1.properties[propIndex].properties[this.index].find(prop=>prop.changeableKey===field.changeableKey)){
                  let fpropIndex = element1.properties[propIndex].properties[this.index].findIndex(prop=>prop.changeableKey===field.changeableKey);
                  element1.properties[propIndex].properties[this.index][fpropIndex] = {...event};
                }
              }
            }
          }
          else if(element1.properties && element1.properties.find(prop=>prop.changeableKey===field.changeableKey)){
            let propIndex = element1.properties.findIndex(prop=>prop.changeableKey===field.changeableKey);
            element1.properties[propIndex]= {...event};
          }
        }
      });
      if(element1){
        // this.headers= this.service.constructObjHeaderArray(element1);
        this.mainColumns = this.service.constructColumnObject(element1);
        element1['mainColumns']=this.mainColumns.filter(res=>res!==null && res!==undefined);
        element1['mainHeaders']=this.service.constructMainHeadersArray(this.mainColumns);
        element1['mainFooters']=this.service.constructMainFootersArray(this.mainColumns);
        let mainHeadersFooters=this.service.constructAdditionalHeadersFootersObject(element1)
        element1['mainHeadersFooters']=mainHeadersFooters;
        element1['mainHeadersRow']=this.service.constructAdditionalHeaderRow(mainHeadersFooters);
        element1['mainFootersRow']=this.service.constructAdditionalFooterRow(mainHeadersFooters);
        let index = array.findIndex(arr=>arr.id===element1.id);
        array[index]=element1;
      }
    }
  }
  private createNewForm(): UntypedFormGroup {
    return new UntypedFormGroup({
      'keyName': new UntypedFormControl(''),
      'keyValue': new UntypedFormControl(''),
      'footerKeyValue': new UntypedFormControl(''),
      'cssClassFriendlyName': new UntypedFormControl(''),
      'sticky':new UntypedFormControl(''),
      'stickyEnd':new UntypedFormControl(''),
      'sort':new UntypedFormControl(''),
      'draggable':new UntypedFormControl('')
    })
  }
  // returnFA(props){
  //   if(props){
  //     let faProps=[];
  //     props.forEach(prop => {
  //       if(prop.formArray===true && prop.type==="formArray"){
  //         faProps.push(prop);
  //       }
  //     });
  //     return faProps;
  //   }
  // }
  formGroupMap=new Map();
 
  createForm(field){
    const group = this.fb.group({});
    if(field && field.properties){
      field.properties.forEach((arr,index) => {
        const group = this.fb.group({});
        arr.forEach(prop => {
          const control = this.fb.control(prop.value);
          group.addControl(prop.name, control);
        });
        
        this.formGroupMap[index]=group;
      });
    }
    
    // return group;
  }
  setField(field){
    this.field = field;
    // this.formGroupMap={};
   
    this.createForm(field);
  }
  setGroup(grp){
    this.form=grp;
  }
}
