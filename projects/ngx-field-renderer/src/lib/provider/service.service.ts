import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable , ReplaySubject, Subject} from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { environment } from "../environments/environment";
import { MatSnackBar } from "@angular/material/snack-bar";
import { PROPERTY_TYPES, WidgetService } from './materialDataObj';
import { AngularMaterialData } from './angularMaterialData';
import { CssContentObj } from './cssContentObj';
import { UntypedFormGroup, UntypedFormBuilder, Validators, AbstractControl, RadioControlValueAccessor } from '@angular/forms';
import { FieldConfig} from '../angularMaterial/field.interface';
import { StyleService } from "./data/styles.service";
import { HeadingEnum, HeadingWidget } from './data/headings';
import { NgxDndEvent } from "../model/ngx-dnd.model";
import { defaultVariableData } from "./data/attributes.service";
import { CardWidget } from "./data/card";
import { type } from "os";
import { InputWidget } from "./data/input";
import { NgxSpinnerService } from "ngx-spinner";
import { buttonWidget } from "./data/button";
import { checkboxWidget } from "./data/checkbox";
import { ChipListWidget } from "./data/chiplist";
import { formWidget } from "./data/form";
import { ImageWidget } from "./data/image";
import { MatDividerWidget } from "./data/mat-divider";
import { tableWidget } from "./data/table";
import { MatSelectWidget } from "./data/mat-select";
import { TextAreaWidget } from "./data/textarea";
import { MatAutoCompleteWidget } from "./data/mat-auto-complete";
import { MatSlideToggleWidget } from "./data/mat-slide-toggle";
import { DatePickerWidget } from "./data/datepicker";
import { AccordionWidget } from "./data/accordion";
import { StepperWidget } from "./data/stepper";
import { MatProgressSpinnerWidget } from "./data/mat-progress-spinner";
import { MatIconsWidget } from "./data/mat-icon";
import { MatRadioBtnWidget } from "./data/mat-radio-button";
import { ContainerWidget } from "./data/container";
import { PanelWidget } from "./data/panel";
import { StepWidget } from "./data/step";
import { sideNavWidget } from "./data/sideNav";
import { agGridWidget } from "./data/agGrid";
import { PropertiesService } from "./data/properties.service";

import {  tabWidget } from "./data/tab";
import { tabGroupWidget } from "./data/mat-tab-group";
import { resolve } from "dns";
import { FieldRendererComponent } from "../angularMaterial/ag-grid/field-renderer/field-renderer.component";

declare var $: any;

@Injectable({
  providedIn: "root"
})
export class ServiceService {
  ctrltmp: any;
  
  applyDragElement(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    dropResult.value.formField = true;
    if (dropResult.value.type === 'input') {
      const newObj = this.widgetService.getWidgetWithDefaultConfig('input');
      const index = draggedArray.findIndex(e => e.id === dropResult.value.id);
      if(index > -1) {
        draggedArray.splice(index, 1, newObj)
        dropResult.value = newObj;
      }
    }
    draggedArray.forEach(element => {
      if (["flexLayout", "form", "grid", "gridTile"].includes(element.type)) {
        this.applyDragElement(element.value, dropResult);
      }
    });
  }

  constructColumnDefObject(field: any, callOnce?) {
    let mainColumns=[];
    if(field.columnDefs.length>0){
      field.columnDefs.forEach(def=>{
        //def.name, def.type , def.extendedProps
        let colobj={};
        def.extendedProps?.forEach(extprop=>{
          
          if(extprop.type!=='propsArr'){
            if(callOnce && extprop.changeableKey=="advanced"){
              if(extprop.value){
                colobj['cellRenderer']="fieldRendererComponent";
                colobj['cellRendererParams']={
                  value:{
                    controls:extprop.controls?extprop.controls:[]
                  }
                }
              }
            }
            else{
              if(extprop && extprop.linkVariable && extprop.variable 
                && extprop.variable.variableData &&
                extprop.variable.variableType==="exVariable"){
                  colobj[extprop.name]=this.findValueVar(extprop.variable,extprop.value);
                }
                else if(extprop && extprop.value){
                  colobj[extprop.name]=extprop.value;
                }    
            }
          }
          else{
            let colReturned = this.constructColumnDefObject(extprop,true);
            colobj[extprop.name]=colReturned.length>0?colReturned:'';
            if(colobj[extprop.name]===''){
              delete colobj[extprop.name];
            }
          }
          
        });
        if(colobj!==undefined && colobj!=={} && Object.entries(colobj).length !== 0){
          mainColumns.push(colobj);
        }
      })
    }
    return mainColumns;
  }
  // checkfunctionProps(field,key: string) {
  //   let columnobj = field.properties.find(prop=>prop.changeableKey==='columns');
  //   if(columnobj){
  //     return columnobj.props.find(prop=>prop.changeableKey===key).functype;
  //   }
  // }
  checkfunctionProps(key,props){
    return props.find(prop=>prop.changeableKey===key).functype;
  }
  removeTypesFromVariable(value: any): any {
    if(Array.isArray(value)){
      //objectlist
      value.forEach(
        (obj:any)=>{
          let keys = Object.keys(obj);
          keys.forEach((key:any)=>{
            if(key.includes('keyType')){
              delete obj[key];
            }
          })
        }
      )
    }
    else if(typeof(value)==="object"){
      //object
      let keys = Object.keys(value);
      keys.forEach((key:any)=>{
        if(key.includes('keyType')){
          delete value[key];
        }
      })
    }
    return value;
  }
  getVariableBindValueAgGrid(gridField){
    if (gridField.variable) {
      if (gridField.variable.variableType === "expression") {
        return gridField.variable.variableData;
      } else {
        return gridField.value;
      }
    } else {
      return '';
    }
  }
  updateDraggedArrayAndSetColDefs(array,field,coldefs){
    if(field){
      let element1;
      array.forEach(element => {
        if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion'].includes(element.type)) {   
          this.updateDraggedArrayAndSetColDefs(element.value,field,coldefs)
        }
        if(element.type==="card"){
          element.value.forEach(element1 => {
            this.updateDraggedArrayAndSetColDefs(element1.value,field,coldefs);
          });
        }
        if(element.type==="matExpansionPanel"){
          element.value.forEach(element1 => {
            this.updateDraggedArrayAndSetColDefs(element1.value,field,coldefs);
          });
        }
        if(element.id==field.id){
          element1 = {...element};
         
          if(element1.properties && element1.properties.find(prop=>prop.changeableKey===field.changeableKey)){
            let propIndex = element1.properties.findIndex(prop=>prop.changeableKey===field.changeableKey);
            element1.properties[propIndex]= {...field};
          }
        }
      });
      if(element1){
        element1['colDefs'] = coldefs;
        let index = array.findIndex(arr=>arr.id===element1.id);
        array[index]=element1;
      }
    }
  }
  checkColumnProp(properties,index,field: FieldConfig) {
    if(properties.find(p=>p.changeableKey==='columns') && properties.find(p=>p.changeableKey==='columns').columnDefs 
    && properties.find(p=>p.changeableKey==='columns').columnDefs[index] && properties.find(p=>p.changeableKey==='columns').columnDefs[index]?.extendedProps?.find(p=>p.changeableKey===field.changeableKey) ){
      return true;
    }
    else {
      return false;
    }
  }
  findColumnProp(props,field){
    for (let i = 0; i < props.length; i++) {
      const element = props[i];
      if(element.changeableKey==field.changeableKey){
        return true;
      }
    }
    return false;
  }
  checkColumnProperty(type,field: FieldConfig) {
   if(type=='agGrid'){
     let props = [
      ...this.propService.getColDefProps(field.id)
    ]
    if(field.changeableKey=="advanced"){
      return false;
    }
    else
     return this.findColumnProp(props,field);
   }
  }
  upgradeColDefs(coldefs,index,field,value){
    if(coldefs.length>0 && coldefs[index] && coldefs[index][field.changeableKey]){
      coldefs[index][field.changeableKey]=value;
    }
    else if(coldefs.length>0 && coldefs[index] && coldefs[index][field.changeableKey]===undefined){
      coldefs[index][field.changeableKey]=value;
    }
    else{
      let obj={};
      obj[field.changeableKey]=value;
      coldefs[index]=obj;
    }
    coldefs.forEach((obj:any)=>{
      let keys = Object.keys(obj);
      keys.forEach(key=>{
        if(obj[key]==null){
          delete obj[key];
        }
      })
    })
    return coldefs;
  }
  
  getClassFromTag(type: any, tag: string) {
    let tags = this.getTagsArr(type);
    return tags.find(t=>t.tagName===tag).cssClassName.replace(/\./,'');
  }
  
  router = new BehaviorSubject("");
  currentRouter = this.router.asObservable();
  selectedField = new BehaviorSubject<any>(null);
  currentSelectedField = this.selectedField.asObservable();
  selectedTab = new BehaviorSubject("tools");
  currentSelectedTab = this.selectedTab.asObservable();
  newVariablesList = [];
  newModifiedVariableList = [];
  draggedArray = new BehaviorSubject([]);
  currentDraggedArray = this.draggedArray.asObservable();
  completeDraggedArray: any;
  completeDraggedArrayBk: any[]=[];
  pageDataForNotes = new BehaviorSubject({ pageData: null, pageType: 'oldPage' });
  currentPageDataForNotes = this.pageDataForNotes.asObservable();
  variableData = new BehaviorSubject([]);
  currentVariableData = this.variableData.asObservable();
  constrolExistOrNot: any = 'no';
  currentControlId: any = '';
  currentProjectPageList: any = [];
  draggedArrayMouseDownElement: any;
  preview = new BehaviorSubject("design");
  currentpreview = this.preview.asObservable();
  redoArray: any = [];
  undoArray: any = [];
  currentField: any = [];
  nodeToObj: any = [];
  projectData: any;
  parameterPassingObject:BehaviorSubject<any>;
  mouseDownBubbled = false;
  fieldReadOnly = false;
  source: any;
  sourcePretty: any;
  css: any;
  methodsList = [];
  generateCode = new BehaviorSubject<any>('');
  generateCompData = this.generateCode.asObservable();
  

  cssData = new BehaviorSubject<any>('');
  scriptData = new BehaviorSubject<any>('');
  currentScriptData = this.scriptData.asObservable();
  // for form
  controlArrayNotInclude = ['grid', 'gridTile', 'form', 'button'];
  controlObj = { scriptControls: { controlArray: [], formScript: '' }, dragggedArrayControl: [] }
  variableList: any = [];
  otherVariables:any = [];
  variableListObs: BehaviorSubject<any>;

  eventList = ['dateChange','dateInput','onClick', 'onDbClick', 'onMouseDown', 'onMouseUp', 'onMouseOver', 'onMouseOut', 'onMouseWheel',
  'onMouseMove', 'onKeyDown', 'onKeyUp', 'onChange', 'onCheckboxChange', 'onKeyPress', 'onToggleChange',
  'onBlur', 'onInputChange', 'onFocus', 'onInput', 'onCopy', 'onCut', 'onPaste', 'onIndeterminateChange',
  'onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll', 'oncontextmenu',     'oninvalid', 'onSearch', 'onSelect',
  'dateInput', 'dateChange','compareWith','onSubmit','contentChanged','backdropClick',
  'toggleChange', 'openedChange', 'selectionChange', 'openedE', 'closed','closedE',,'optionSelected', 
  'optionActivated', 'changeR', 'changeC','page', 
  'closedStream', 'openedStream', 'monthSelected', 'yearSelected', 'viewChanged', 'selectionChange' ,'animationDone',
  'interacted', 'autoActiveFirstOption','changeT','changeChip','classList', 'disableRipple', 'panelWidth', 'displayWith','activeOption','optionSelections', 'panelClosingActions', 'connectedTo', 'afterCollapse','afterExpand'
];
globalList = ['*ngIf','customId','customName','customLabel','forForm','dir','title','hidden','accessKey','dataAttr','dataValue','dirname','lang','translate','tabindex', 'spellcheck'];
styleProptypes=[
  {
    type:'generalStyle',
    arrName:'general',
  },
  {
    type:'textStyle',
    arrName:'text'
  },
  {
    type:'backStyle',
    arrName:'background'
  },
  {
    type:'sizeStyle',
    arrName:'sizeStyle'
  },
  {
    type:'borderStyle',
    arrName:'border'
  },
  {
    type:'marginStyle',
    arrName:'margin'
  },
  {
    type:'paddingStyle',
    arrName:'padding'
  },
  {
    type:'paddingStyle',
    arrName:'padding'
  },
  {
    type:'style',
    arrName:'style'
  },
  
]
eventsProptypes=[
  {
    type:'generalEvent',
    arrName:'generalEvent',
  },
  {
    type:'keyboardEvent',
    arrName:'keyboardEvent'
  },
  {
    type:'mouseEvent',
    arrName:'mouseEvent'
  },
  {
    type:'dragEvent',
    arrName:'dragEvent'
  },
  {
    type:'formEvent',
    arrName:'formEvent'
  },
  {
    type:'clipboardEvent',
    arrName:'clipboardEvent'
  },
]
globalProptypes = [
  {
    type:'globalProp',
    arrName:'globalProp'
  },
];

flexProptypes = [
  {
    type:'fxFlexFill',
    arrName:'containerfxFlexFillStyle'
  },
  {
    type:'fxFlex',
    arrName:'containerfxFlexStyle'
  },
  {
    type:'fxFlexOrder',
    arrName:'containerfxFlexOrderStyle'
  },
  {
    type:'fxFlexOffset',
    arrName:'containerfxFlexOffsetStyle'
  },
  {
    type:'fxFlexAlign',
    arrName:'containerfxFlexAlignStyle'
  },
]
  form:any;
  widgetValueKeys = {
    input: 'value',
    select: 'value',
    checkbox: 'value',
    textArea: 'value',
    datePicker: 'dateValue',
    chiplist: 'value',
  }

  constructor(
    public http: HttpClient,
    public snackBar: MatSnackBar,
    public widgetService: WidgetService,
    private angularMaterialData: AngularMaterialData,
    private cssContentObj: CssContentObj,
    private fb: UntypedFormBuilder,
    private styleService: StyleService,
    private SpinnerService: NgxSpinnerService,
    private propService : PropertiesService,
    private inputWidget: InputWidget
  ) {
    this.parameterPassingObject = new BehaviorSubject<any>("");
    this.variableListObs = new BehaviorSubject<any>("");
    this.currentDraggedArray.subscribe(success => {
      this.completeDraggedArray = success;
      this.completeDraggedArrayBk = [...success];
      this.widgetService.resetWidgetList();
    });
    this.currentSelectedField.subscribe(selectedField => {
      this.currentField = selectedField;
    });
  }
  setStyles(field: FieldConfig, tagName: string) {
    return {
      'overflow':field['overflow'+tagName],
      'width.px': field['width'+tagName],
      'min-width.px': field['minWidth'+tagName],
      'max-width.px': field['maxWidth'+tagName],
      'margin-left.px': field['marginLeft'+tagName],
      'margin-top.px': field['marginTop'+tagName],
      'margin-right.px': field['marginRight'+tagName],
      'margin-bottom.px': field['marginBottom'+tagName],
      'margin.px':field['margin'+tagName],
      'padding-left.px': field['paddingLeft'+tagName],
      'padding-top.px': field['paddingTop'+tagName],
      'padding-right.px': field['paddingRight'+tagName],
      'padding-bottom.px': field['paddingBottom'+tagName],
      'padding.px':field['padding'+tagName],
      'display': field['display'+tagName],
      'cursor': field['cursor'+tagName],
      'border': field['border'+tagName] + ' ',
      'border-radius.px': field['borderRadius'+tagName],
      'border-color': field['borderColor'+tagName] + ' ',
      'border-width.px': field['borderWidth'+tagName],
      'border-style': field['borderStyle'+tagName] + ' ',
      'background': field['background'+tagName] + ' ',
      'background-color': field['backgroundcolor'+tagName] + ' ',
      'background-image': field['backgroundimage'+tagName] + ' ',
      'background-size': field['backgroundsize'+tagName] + ' ',
      'background-repeat': field['backgroundrepeat'+tagName] + ' ',
      'background-attachment': field['backgroundattachment'+tagName] + ' ',
      'background-position': field['backgroundposition'+tagName] + ' ',
      'height.px': field['height'+tagName],
      'min-height.px': field['minHeight'+tagName],
      'max-height.px': field['maxHeight'+tagName],
      'font-style': field['fontStyle'+tagName],
      'font-size.px': field['fontSize'+tagName],
      'color': field['fontColor'+tagName],
      'text-align': field['textAlign'+tagName],
      'font-family':field['fontFamily'+tagName],
      'font-weight':field['fontWeight'+tagName]
    }
  }
  
  extractVariables(pid,projId) {
    this.getApi('page/get-script-string' + `?pageId=${pid}`, 1).pipe().subscribe(success => {
      if (success.status === 200) {
        this.getVars(success.body.data,pid,projId);
      }
    });
  }
  getMethodsFromScript(script){
    return new Promise((resolve,reject)=>{
      this.postApi('page/return-method-names', script, {}).pipe().subscribe(success => {
        if (success.status === 200) {
          resolve(success?.body?.classes[0]?.fields);
        }
        else {
          reject(null);
        }
      }, error => {
         reject(null);
      })
    })
  }
  getVarsFromScript(script){
    return new Promise((resolve,reject)=>{
      this.postApi('page/return-method-names', script, {}).pipe().subscribe(success => {
        if (success.status === 200) {
          resolve(success?.body?.classes[0]?.fields);
        }
        else {
          reject(null);
        }
      }, error => {
         reject(null);
      })
    })

  }
  getVars(string,pid,projId) {
    
    this.postApi('page/return-method-names', string, {}).pipe().subscribe(success => {
      
      this.getVariableList(this.getCurrentPageData()).then(res=>{
        this.variableList=res;
      })
      if (success.status === 200) {

        if(success.body){
          let response = success.body;
          this.newVariablesList=[];
          this.newVariablesList = response?.classes[0]?.fields;
          this.methodsList = response?.classes[0]?.methods;
          this.newModifiedVariableList=[];
          
          this.parseVariablesListFromScript(pid,projId);
          console.log(this.newModifiedVariableList);
          this.addVariablesToList(this.newModifiedVariableList);
          
        }
        // this.updatePageDataAndVariableList();
      } else {
        // this.functionArray = null;
      }
    }, error => {
      // this.functionArray = null;
    })
  }
  updatePageDataAndVariableList() {
    // this.pageDataForNotes.next({ pageData: this.getCurrentPageData(), pageType: 'oldPage' });
    this.variableData.next(this.newModifiedVariableList);
    this.getVariableList(this.getCurrentPageData()).then(res=>{
      this.variableList=res;
    });
  }
  addVariablesToList(varList: any[]) {
    varList.forEach(variable=>{
      let existingVariable = this.checkExistingVariable(variable.variableName);
      if(Object.entries(existingVariable).length>0){
        //compare with existing one and replace that
        this.replaceExistingVariable(existingVariable,variable);
      }
      else if(this.variableList?.find(element=>element.variableName !==variable.variableName)){
       this.addNewVariable(variable);
      }
    });
    this.variableList?.forEach((element,index) => {
      // if(!['serviceVariable','restApi'].includes(element.targetAction)){
        let existOrNot = this.checkModifiedVariableList(varList,element);
        if(!existOrNot){
          this.deleteVariable(element);
          

        }
      // }
    });
    
  }
  deleteVariable(variable) {
    this.deleteApi('variable/' + variable.id, 1).subscribe(success => {
      this.openSnackBar('Internal server error!', 'close');
      
    }, error => {
      
      if (error.status === 200) {
        this.openSnackBar('variable removed successfully!', 'close');
        this.updatePageDataAndVariableList();
        
      } else {
        this.openSnackBar(this.returnError(error).msg, 'close');
        
      }
    });
  }
  checkModifiedVariableList(varList,element){
    let flag=false;
    varList?.forEach(variable => {
      if(variable.variableName===element.variableName){
        flag = true;
        return flag;
      }
    });
    return flag;
  }
  addNewVariable(variable){
    this.postApi('variable', variable, 1).subscribe(success => {
      
      console.log('success add new variable', success);
      if (success.status === 200) {
        if(!variable.id){
          this.newModifiedVariableList.find(vari=>vari.variableName==variable.variableName).id=success.body.id;
        }
        this.updatePageDataAndVariableList();
        this.openSnackBar(`variable with id = '${success.body.id}' added successfully`, 'close');
        this.addAnimation('add-new-variable', 'animated shake');
        
       
      } else {
        this.openSnackBar(success.body.message, 'close');
        this.addAnimation('add-new-variable', 'animated shake');
        
      }
    }, error => {
      this.openSnackBar('error while saving variable', 'close');
      this.addAnimation('add-new-variable', 'animated shake');
      
    });
  }
  parseVariablesListFromScript(pid,projId){
    
    this.newVariablesList?.forEach(variable => {
      let vari = this.parseVariableFromScript(variable,pid,projId);
      if(Object.entries(vari).length>0 && 
      this.newModifiedVariableList.findIndex(vari1=>vari1.variableName==vari.variableName)<0){
        this.newModifiedVariableList.push(vari);
      }
    });
  }
  primitiveDataTypes=['string','number','boolean','date'];
  parseVariableFromScript(variable: any,pid,projId): any {
    let newVar:any={};
    if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Output"){
      newVar = this.createOutputVariables(variable,pid,projId);
    }
    else if(variable.type && variable.type.base){
      //list
      if(this.primitiveDataTypes.includes(variable.type.base.basicName)){
        //list simple
        newVar = this.createSimpleListTypeObject(variable,pid,projId);
      }
      else{
        if(variable.type && variable.type.base?.basicName==="any"){
          //compare the name with the old one //check if existing
          let oldVar:any = this.checkExistingVariable(variable.name);
          if(Object.entries(oldVar).length>0){
            //there is an existing variable present;
            if(oldVar.variableType==="objectStructured"){
              newVar = this.getObjStructListVariable(oldVar,variable,pid,projId);    
            }
            else if(oldVar.variableType==="objectJson"){
              //jsonObj
              newVar = this.getJsonVariable(variable,pid,projId,oldVar);
            }
          }
          else{
            //new variable //assuming them to be of jsontype
            newVar = this.getJsonVariable(variable,pid,projId);
          }
        }
      }
    }
    else if(variable.type && variable.type.basicName==="any"){
       //compare the name with the old one //check if existing
       let oldVar:any = this.checkExistingVariable(variable.name);
       if(Object.entries(oldVar).length>0){
         //there is an existing variable present;
         if(oldVar.variableType==="objectStructured"){
           newVar = this.getObjStructVariable(oldVar,variable,pid,projId);
         }
         else if(oldVar.variableType==="objectJson"){
          newVar = this.getJsonVariable(variable,pid,projId,oldVar);
        }
       }
       else{
        //new variable //assuming them to be of jsontype
        newVar = this.getJsonVariable(variable,pid,projId);
      }
    }
    else if(variable.type && this.primitiveDataTypes.includes(variable.type.basicName)){
      if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Input"){
        newVar.targetAction="input";
      }
      else{
        newVar.targetAction="model";
      }
      newVar.variableName=variable.name;
      newVar.variableType=variable.type.basicName;
      newVar.variableScope="view";
      newVar.projectId=projId;
      newVar.pageId=pid;
      newVar.objectValue = JSON.stringify([{keyName:"dataValue"}]);
      newVar.isList = "false";
      newVar.dataValue = JSON.stringify([{dataValue:variable.valueConstraint.value}])
    }
    else if(!variable.type || variable.type==null){
      //deal with ts or rest variables
      let oldVar:any = this.checkExistingVariable(variable.name);
      if(Object.entries(oldVar).length>0){
        if(oldVar.targetAction==="restApi"){
          let method = this.methodsList.find(method=>method.name.replace('get','').trim()===variable.name);
          if(method){
            //assumption => we have generated methods for getting ts and rs variables that methodname contains variable name
            // assumption is that user cannot change the function name
            newVar = this.getMethodTextDetails(method,oldVar,pid,projId);

          }
        }
        else if(oldVar.targetAction === "serviceVariable"){
          let method = this.methodsList.find(method=>method.name.replace('get','').trim()===variable.name);
          if(method){
            //assumption => we have generated methods for getting ts and rs variables that methodname contains variable name
            // assumption is that user cannot change the function name
            newVar = this.getMethodTextDetailsService(method,oldVar,pid,projId);

          }
        }
      }
    }
    return newVar;
  }
  findResponseBody(str:any){
    let fStr='';let count1=0,count2=0;
    for(let i=0;i<str.length;i++){
     if(str[i]==='('){
       fStr+=str[i];
       count1++
   
      //  stack.push([]);
    }
     else if(str[i]===')'){
      fStr+=str[i]
      //  strs += stack.pop().join("");
       count2++;
     }
     else if(str[i]!=='(' && str[i]!==')' && count1!=count2 ){
      //  stack.peek()?.push(str[i]);
      fStr+=str[i];
     }
    }
    console.log(fStr.split(')(')[0]+')');
    return fStr.split(')(')[0]+')';
  }
  tsDataExtractor(str:any,name){
    let obj:any={};
    let body = str.slice(str.indexOf('{')+1,str.lastIndexOf('}'));
    console.log(body);
    let upperPart=body.slice(0,body.indexOf(name));
    obj['functionBody']=upperPart;
    let other = body.slice(body.indexOf(name)+name.length,body.length-1);
    obj['params']=this.findResponseBody(other);
    obj['respBody']=other.slice(other.indexOf(obj['params'])+obj['params'].length,other.length);
  
    return obj;
  }
  getMethodTextDetails(method: any,oldVar,pid,projId) {
    if(method && method.text){
      let text = method.text;
      let sName = 'service';
      try {
        const sNameArr = oldVar.serviceName.split('/');
        sName = sNameArr[sNameArr.length - 1].split('.')[0] + 'Service';
      } catch(e){}
      let obj = this.tsDataExtractor(text.replace(/\n/g,''),'this.'+sName+'.'+oldVar.methodName);
      let params = this.getParamsForRestVar(obj['params']);
      let headers:any,param:any,body:any;
      if(params.length && params.length>=3){
        headers=params[0].replace(/'/g,'"');
        param = params[1].replace(/'/g,'"');
        body = params[2].replace(/'/g,'"');
      }
      else if(params.length && params.length>=2){
        headers=params[0].replace(/'/g,'"');
        param = params[1].replace(/'/g,'"');
      }
      let newHeader=[];
      if(this.IsJsonString(headers)){
        let parsedObj=JSON.parse(headers);
        if(parsedObj.length && parsedObj.length>0){
          parsedObj.forEach(element => {
              let parm:any={};
              parm['key']=Object.keys(element);
              parm['value']=Object.values(element);
              newHeader.push(parm);
            });
        }
        else{
          //object
          let objArr = Object.entries(parsedObj);
          objArr.forEach(obj=>{
            let parm:any={};
            parm['key']=obj[0];
            parm['value']=obj[1];
            newHeader.push(parm);      
            })
        }
      }
      let newParam=[];
      if(this.IsJsonString(param)){
        let parsedObj=JSON.parse(param);
        if(parsedObj.length && parsedObj.length>0){
          parsedObj.forEach(element => {
              let parm:any={};
              parm['key']=Object.keys(element);
              parm['value']=Object.values(element);
              newParam.push(parm);
            });
        }
        else{
          //object
          let objArr = Object.entries(parsedObj);
          objArr.forEach(obj=>{
            let parm:any={};
            parm['key']=obj[0];
            parm['value']=obj[1];
            newParam.push(parm);      
            })
        }
      }
      let apireq = {
        pageId: pid,
        projectId: projId,
        targetAction: oldVar.targetAction,
        variableName: oldVar.variableName,
        variableScope: oldVar.variableScope,
        apiURL: oldVar.apiURL,
        dataValue: oldVar.dataValue,
        objectValue: oldVar.objectValue,
        apiMethod: oldVar.apiMethod,
        serviceName: oldVar.serviceName,
        methodName: oldVar.methodName,
        requestParams: param?this.IsJsonString(param)?JSON.stringify(newParam):param:'',
        requestHeaders: headers?this.IsJsonString(headers)?JSON.stringify(newHeader):headers:'',
        requestBody: body?body:'',
        functionBody:obj.functionBody?obj.functionBody:'',
        responseBody:obj.respBody?obj.respBody:''

      };
      return apireq;

    }

  }
  getMethodTextDetailsService(method: any,oldVar,pid,projId) {
    if(method && method.text){
      let text = method.text;
      let sName = 'service';
      try {
        const sNameArr = oldVar.serviceName.split('/');
        sName = sNameArr[sNameArr.length - 1].split('.')[0] + 'Service';
      } catch(e){}
      let obj = this.tsDataExtractor(text,'this.'+sName+'.'+oldVar.methodName);
      let params = this.getParamsForRestVar(obj['params']);
      let oldParams =  JSON.parse(oldVar.parameters); 
      let newParams=[];
      if(params.length){
        for(let i=0;i<params.length;i++){
          let param={};
          params[i]=params[i].replace(/'/g,'"');
          // if(typeof(params[i])===undefined){
          //   param['parameterType']=null;
          // }
          // else{
          //   if(params[i].includes(`"`)){
          //     param['parameterType']="string"; 
          //     param['parameterValue']=params[i]; 
          //   }
          //   else if(!params[i].includes(`"`) && this.isNumber(params[i])){
          //     param['parameterType']="number";  
          //     param['parameterValue']=params[i].replace(/\"/g,'').trim();

          //   }
          //   else if(param[i]===true || param[i]===false){
          //     param['parameterType']="boolean";  
          //     param['parameterValue']=params[i].replace(/\"/g,'').trim();

          //   }
          //   else if(!params[i].includes(`"`)){
          //     param['parameterType']=null;  
          //     param['parameterValue']=params[i].replace(/\"/g,'').trim();

          //   }
          //   else
          //   param['parameterType']=typeof(params[i]);
          //   param['parameterValue']=params[i].replace(/\"/g,'').trim();

          // }
          param['parameterName']=oldParams[i].parameterName;
          param['parameterType']=oldParams[i].parameterType;
          param['parameterValue']=params[i];
          newParams.push(param);
        }
      }
      let apireq = {
        pageId: pid,
        projectId: projId,
        targetAction: oldVar.targetAction,
        variableName: oldVar.variableName,
        variableScope: oldVar.variableScope,
        apiURL: oldVar.apiURL,
        apiMethod: oldVar.apiMethod,
        serviceName: oldVar.serviceName,
        methodName: oldVar.methodName,
        parameters: JSON.stringify(newParams),
        functionBody:obj.functionBody?obj.functionBody:'',
        responseBody:obj.respBody?obj.respBody:''

      };
      return apireq;

    }

  }
  getParamsForRestVar(param: any) {
    let str = `function dummy${param}{}`;
    let args = str.match(/(?:async|function)\s*.*?\(([^)]*)\)/)?.[1] ||
  // arrow functions with multiple arguments  like `(arg1,arg2) => {}`
      str.match(/^\s*\(([^)]*)\)\s*=>/)?.[1] ||
  // arrow functions with single argument without parens like `arg => {}`
      str.match(/^\s*([^=]*)=>/)?.[1]
    let final= args?.split(',').map(function(arg) {
      // Ensure no inline comments are parsed and trim the whitespace.
      return arg.replace(/\/\*.*\*\//, '').trim();
    }).filter(function(arg) {
      // Ensure no undefined values are added.
      return arg;
    });
    
    let start:any;let end:any;
    final?.forEach((f,index)=>{
      if(f.includes('[')){
        start=index;
      }
      else if(f.includes(']')){
        end=index;
      }
    }); 
    if(start!==undefined && end!==undefined){
      let ff='';
      for (let i=start; i<=end;i++){
        if(final){
          if(i==end-1){
          ff+=final[i]+',';
          }
          else{
          ff+=final[i];
          }
        }
      }
      if(final && start>=0){
      console.log(ff)
      final[start]=ff;
      for (let i=start+1; i<=end;i++){
        if(final){
          delete final[i];
        }
      }
      }
    }
    final=final?.filter(f=>f!==undefined||f!==null);
    let startO:any;let endO:any;
    final?.forEach((f,index)=>{
      if(f.includes('{') && !f.includes('}')){
        startO=index;
      }
      else if(f.includes('}') && !f.includes('{')){
        endO=index;
      }
    });
    console.log(startO,endO)
    if(startO!==undefined && endO!==undefined){
      let ff='';
      for (let i=startO; i<=endO;i++){
        if(final){
          if(i==endO-1){
          ff+=final[i]+',';
          }
          else{
          ff+=final[i];
          }
        }
      }
      if(final && startO>=0){
      console.log(ff)
      final[startO]=ff;
      for (let i=startO+1; i<=endO;i++){
        if(final){
          delete final[i];
        }
      }
      }
    }
    final=final?.filter(f=>f!==undefined||f!==null); 
    return final;
  }
  getJsonVariable(variable: any, pid: any, projId: any, oldVar?){
    let newVar: any = {};
    if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Input"){
      newVar.targetAction="input";
    }
    else{
      newVar.targetAction="model";
    }
    let newObjectKeys;let newDataValue;
    if(variable.valueConstraint.value.length>0){
      newObjectKeys = Object.keys(variable.valueConstraint.value[0])
      newDataValue = variable.valueConstraint.value;
    }
    else{
       newObjectKeys = Object.keys(variable.valueConstraint.value)
       newDataValue = variable.valueConstraint.value;
    }
    newVar.variableName=variable.name;
    newVar.variableType=oldVar?oldVar.variableType:"objectJson";
    newVar.variableScope="view";
    newVar.projectId=projId;
    newVar.pageId=pid;
    newVar.objectValue = JSON.stringify(newObjectKeys);
    newVar.isList = variable.valueConstraint.value.length>0?"true":"false";
    newVar.dataValue = JSON.stringify(JSON.stringify(newDataValue));  
    return newVar;
  }
  createOutputVariables(variable: any, pid: any, projId: any) {
    let newVar: any = {};
    newVar.variableName=variable.name;
    newVar.variableScope="view";
    newVar.projectId=projId;
    newVar.pageId=pid;
    newVar.isList = "false";
    newVar.targetAction = "output";
    return newVar;
    }
  getObjStructVariable(oldVar: any, variable: any, pid: any, projId: any): any {
    let newVar: any = {};
    if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Input"){
      newVar.targetAction="input";
    }
    else{
      newVar.targetAction="model";
    }
    let newObjectKeys = this.getObjectKeysObjStruct(variable.valueConstraint.value)
    let newDataValue = this.getDataValueObjStruct(variable.valueConstraint.value);
    newVar.variableName=variable.name;
    newVar.variableType=oldVar.variableType;
    newVar.variableScope="view";
    newVar.projectId=projId;
    newVar.pageId=pid;
    newVar.objectValue = JSON.stringify(newObjectKeys);
    newVar.isList = "false";
    newVar.dataValue = JSON.stringify([newDataValue])  
    return newVar;
  }
  getDataValueObjStruct(value1: any) {
    let value={...value1};
    let keys = Object.keys(value);
    keys.forEach(key=>{
      let type = typeof(value[key]);
      value['keyType'+key]=type;
      if(value[key]=='null' || value[key]=="null"){
        value[key]=null;
      }
    })    
    console.log(value);
    return value;
    }
  
  getObjectKeysObjStruct(value: any) {
    let keys = Object.keys(value);
    let objKeys=[],objKey={};
    keys.forEach(key=>{
      objKey={};
      let type = typeof(value[key]);
      objKey['keyName']=key
      objKey['keyType']=type;
      objKeys.push(objKey);
    });
    return objKeys;
  }
 
  getObjStructListVariable(oldVar: any, variable: any, pid: any, projId: any) {
    let newVar: any = {};
    if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Input"){
      newVar.targetAction="input";
    }
    else{
      newVar.targetAction="model";
    }
    let newObjectKeys = this.getObjectKeysObjStructList(variable.valueConstraint.value)
    let newDataValue = this.getDataValueObjStructList(variable.valueConstraint.value);
    newVar.variableName=variable.name;
    newVar.variableType=oldVar.variableType;
    newVar.variableScope="view";
    newVar.projectId=projId;
    newVar.pageId=pid;
    newVar.objectValue = JSON.stringify(newObjectKeys);
    newVar.isList = "true";
    newVar.dataValue = JSON.stringify(newDataValue)  
    return newVar;
  }
  getDataValueObjStructList(value1: any) {
    // let dataValue={};
    let value=[...value1];
    if(value.length>0){
      value.forEach(element => {
        //element=>obj
        let keys = Object.keys(element);
        keys.forEach(key=>{
          let type = typeof(element[key]);
          element['keyType'+key]=type;
          if(element[key]=='null' || element[key]=="null"){
            element[key]=null;
          }
        })
      });
    }
    console.log(value);
    return value;
  }
  getObjectKeysObjStructList(value: any) {
    let dataValue={};
    if(value.length>0){
        //element=>obj
        let keys = Object.keys(value[0]);
        let objKeys=[],objKey={};
        keys.forEach(key=>{
          objKey={};
          let type = typeof(value[0][key]);
          objKey['keyName']=key
          objKey['keyType']=type;
          objKeys.push(objKey);
        });
        return objKeys;
    }
    // console.log(value);
    // return value;
  }
  createSimpleListTypeObject(variable: any,pid,projId): any {
    let newVar: any = {};
    if(variable){
      if(variable.decorators && variable.decorators[0] && variable.decorators[0].name=="Input"){
        newVar.targetAction="input";
      }
      else{
        newVar.targetAction="model";
      }
      newVar.variableName=variable.name;
      newVar.variableType=variable.type.base.basicName;
      newVar.variableScope="view";
      newVar.projectId=projId;
      newVar.pageId=pid;
      newVar.objectValue = JSON.stringify([{keyName:"dataValue"}]);
      newVar.isList = "true";
      newVar.dataValue = JSON.stringify(variable.valueConstraint.value)
    }
    return newVar;
  }
  replaceExistingVariable(oldVar, newVar) {
    this.deleteApi('variable/' + oldVar.id, 1).subscribe(success => {
      this.openSnackBar('Internal server error!', 'close');
    }, error => {
      if (error.status === 200) {
        this.openSnackBar('variable removed successfully!', 'close');
        this.addNewVariable(newVar);
        // this.updatePageDataAndVariableList();
      } else {
        this.openSnackBar(this.returnError(error).msg, 'close');
      }
    });
  }
  checkExistingVariable(name: any) {
    let obj={};
    this.variableList?.forEach(oldVar => {
      if(oldVar.variableName===name){
        obj = oldVar;
      }
    });
    return obj;
  }
  getVariableList(pageData){
    return new Promise((resolve, reject) => {
      if(!pageData || (pageData && pageData.pid===undefined)){
        resolve([]);
      }
      this.getApi('variable/details/' + pageData.pid, 1).subscribe(success => {
        if (success.status === 200) {
          this.variableList = success.body;
          resolve(this.variableList);
        } else {
          this.variableList = [];
          resolve(this.variableList);

        }
      }, error => {
        this.variableList = [];
        resolve(this.variableList);

      });
    
    })
  }
  getVariableListOthers(pageData){
    return new Promise((resolve, reject) => {
      if(!pageData && !pageData.pid){
        resolve([]);
      }
      this.getApi('variable/details/' + pageData.pid, 1).subscribe(success => {
        if (success.status === 200) {
          this.otherVariables = success.body;
          resolve(this.otherVariables);
        } else {
          this.otherVariables = [];
          resolve(this.otherVariables);

        }
      }, error => {
        this.otherVariables = [];
        resolve(this.otherVariables);

      });
    
    })
  }
  getOutputsFromVariable(variable: any, page: any){
    let prop={};
    if(variable.targetAction==="output"){
      prop={
        name: variable.variableName,
        value: null,
        varId:variable.id,
        label: variable.variableName,
        type: "select",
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
    let prop={};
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
    return prop;
  }

checkStep(draggedArr,inStep,dropResult: NgxDndEvent<FieldConfig>){
  draggedArr.forEach(element => {
    if(element.type=='step' ||element.type=='stepper'){
      this.checkStep(element.value,true,dropResult);
    }
    else if(element.type=='form' || element.type=='card' ||element.type=='flexLayout'){
      this.checkStep(element.value,inStep,dropResult);
    }
    else if(element.type=='button' && inStep){
      element.insideStep=true;
      element.properties.forEach(element1 => {
        if(element1.changeableKey=='matStepperNext' ||element1.changeableKey=='matStepperPrevious'){
          element1.insideStep=true;
        }
        
      });
    }
    else if(element.type=='button' && !inStep){
      element.insideStep=false;
      element.properties.forEach(element1 => {
        if(element1.changeableKey=='matStepperNext' ||element1.changeableKey=='matStepperPrevious'){
          element1.insideStep=false;
          element1.value=false;
          dropResult.value.matStepperPrevious=false;
          dropResult.value.matStepperNext=false;
        }
        
      });
    }
  });
  // this.draggedArray.next(draggedArr);
}
  getHTML(pageData) {
    let html = "";

    if (pageData.controlDescription) {
      const controlData = JSON.parse(
        pageData.controlDescription
      );
      return this.angularMaterialData.getHTML(controlData);
    } else {
      return html;
    }
  }
  evaluateNgIf(field,changeableKey){
    if(field && field.properties){
      let prop=field.properties.find(prop=>prop.changeableKey===changeableKey);
      if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"){
        let value = prop.variable.variableData.trim();
        let exp = this.expToHTML(value);
        return this.evalSafe(exp);
      }
      else if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType!=="exVariable" && prop.value!==""){     
        return this.evalSafe(prop.value);
      }
      else if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable"){
        let value = JSON.parse(prop.variable.variableData.dataValue)[0].dataValue;
        // let flag = this.expToHTML(value);

          return this.evalSafe(value);
        
      }
      else if(field && field[changeableKey] && field[changeableKey]!=="" && field[changeableKey]!==null){     
        return this.evalSafe(field.ngIF);
      }
      else return true;
    }
    else return true;
  }
  evaluate(field) {
    // eval(condition) will evaluate javascript code and execute it.
    if(field && field.properties){
      let prop=field.properties.find(prop=>prop.changeableKey==="ngIF");
      if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="expression"){
        let value = prop.variable.variableData.trim();
        let exp = this.expToHTML(value);
        return this.evalSafe(exp);
      }
      else if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType!=="exVariable" && prop.value!==""){     
        return this.evalSafe(prop.value);
      }
      else if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType==="exVariable"){
        let value = JSON.parse(prop.variable.variableData.dataValue)[0].dataValue;
        // let flag = this.expToHTML(value);

          return this.evalSafe(value);
        
      }
      else if(field && field.ngIF && field.ngIF!=="" && field.ngIF!==null){     
        return this.evalSafe(field.ngIF);
      }
      else return true;
    }
    else return true;
  }

  evalSafe(exp: string) {
    try {
      const s = eval(exp);
      return s;
    } catch {
      return exp;
    }
  }
  getIconObject(nodeArray,htmlData,existingObj,tag){
    let matData = this.widgetService.getObjFromNode(nodeArray.localName);
        let attributes = this.getElementAttrs(nodeArray, htmlData);
        if(existingObj && existingObj['iconType'+tag]){
          matData['iconType'] = existingObj['iconType'+tag];
          attributes.push({name:'iconType',isBindable:false,value:existingObj['iconType'+tag]});
        }
        let attributes1;
        if(nodeArray.textContent.indexOf('{{')>=0 && nodeArray.textContent.indexOf('}}')>=0){
          let simplifiedValue = nodeArray.textContent.slice(nodeArray.textContent.indexOf('{{')+2,
          nodeArray.textContent.indexOf('}}'));
          attributes1 = [{name: 'icon',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

        }
        else{
          attributes1 = [{name: 'icon',isBindable:false, value: nodeArray.textContent.replace(/^\s+|\s+$/g, '').trim()}];

        }
        attributes = attributes.concat(attributes1);
        // if(nodeArray[i].innerHTML != '') {
        // attributes.push({'name': "icon", 'isBindable': false, 'value': nodeArray[i].innerHTML.replace(/[\n]/g,'')})
        // }
        this.setInputProperties(matData, attributes,existingObj);
        matData.properties = this.propService.getNestedWidgetProps(matData.properties,matData.id,tag)
        matData.behavior = this.propService.getNestedWidgetProps(matData.behavior,matData.id,tag)
        matData.accessibility = this.propService.getNestedWidgetProps(matData.accessibility,matData.id,tag)
        return matData;
  }
  getButtonObject(nodeArray,htmlData,existingObj,tag){
      let matData = this.widgetService.getObjFromNode('buttonNested');
      let attributes = this.getElementAttrs(nodeArray, htmlData);
      if(nodeArray.childNodes && nodeArray.childNodes.length>0){
        for (let index = 0; index < nodeArray.childNodes.length; index++) {
          const child = nodeArray.childNodes[index];
          if(child.localName==="mat-icon"){
            let attributes1;
          if(child.innerHTML.indexOf('{{')>=0 && child.innerHTML.indexOf('}}')>=0){
            let simplifiedValue = child.innerHTML.slice(child.innerHTML.indexOf('{{')+2,
            child.innerHTML.indexOf('}}'));
            attributes1 = [{name: 'icon',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

          }
          else{
            attributes1 = [{name: 'icon',isBindable:false, value: child.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];

          }
          
          this.setInputProperties(matData, attributes1,existingObj);
      
        }
        }
      }
      let x=nodeArray.childNodes[2]?2:0;
      if(matData['label'] && nodeArray.childNodes[x]){
        let attributes1;
        if(nodeArray.childNodes[x].textContent.indexOf('{{')>=0 && nodeArray.childNodes[x].textContent.indexOf('}}')>=0){
          let simplifiedValue = nodeArray.childNodes[x].textContent.slice(nodeArray.childNodes[x].textContent.indexOf('{{')+2,
          nodeArray.childNodes[x].textContent.indexOf('}}'));
          attributes1 = [{name: 'label',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

        }
        else{
          attributes1 = [{name: 'label',isBindable:false, value: nodeArray.childNodes[x].textContent.replace(/^\s+|\s+$/g, '').trim()}];

        }
        this.setInputProperties(matData, attributes1,existingObj);
      }
      this.setInputProperties(matData, attributes,existingObj);
      matData.properties = this.propService.getNestedWidgetProps(matData.properties,matData.id,tag)
      matData.behavior = this.propService.getNestedWidgetProps(matData.behavior,matData.id,tag)
      return matData;
      
  }
  deleteTypesfromStr(dataValue: any) {
    let str="";
    let obj = JSON.parse(dataValue);
    obj?.forEach(element => {
      let keys=Object.keys(element);
      keys.forEach(key=>{
        if(key.includes('keyType')){
          delete element[key];
        }
      })
    }); 
    str=JSON.stringify(obj);
    return str;
  }

  getCSS(pageData) {
    var css = "";
    this.cssContentObj.finalCssString = '';
    if (pageData.controlDescription) {
      const controlData = JSON.parse(
        pageData.controlDescription
      );
      // const controlData = JSON.parse(pageData.controlDescription);
      
      console.log("pageData", pageData);
      for (let i = 0; i < controlData.length; i++) {
        console.log('controlData[i] ===>>', controlData[i]);
        const element = controlData[i];
        css = this.cssContentObj.getCssContent(element);
      }

    }
    if(css.indexOf('{')+1=== css.indexOf('}')){
      //empty
      return this.cssContentObj.finalCssString='';
    }
    else
    return css;
  }

  findObj(arr: any[], itemId: number, nestingKey: string) {
    return arr.reduce((a, item) => {
      if (a) {
        return a
      };
      if(typeof item.customId == 'number'){
        if (item.customId == itemId) {
          return item;
        }
      }
      if(typeof item.customId == 'string'){
        if (item.customId == itemId.toString()) {
          return item;
        }
      }

      if (item[nestingKey] && typeof item[nestingKey] == 'object') {
        return this.findObj(item[nestingKey], itemId, nestingKey);
      }
    }, null)
  };
  findObjID(arr: any[], itemId: number, nestingKey: string) {
    return arr.reduce((a, item) => {
      if (a) {
        return a
      };
      if (item.id == itemId) {
        return item;
      }
      if (item[nestingKey] && typeof item[nestingKey] == 'object') {
        return this.findObjID(item[nestingKey], itemId, nestingKey);
      }
    }, null)
  };
  splitCss(css:string,cssdata:string,draggedArray){
    let startindex=0, endIndex=0;
    let strPart1='',strPart2='';
    let prev = '', current = '';
    css=css.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g,'');;
    cssdata=cssdata.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g,'');
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(element.properties){
        for(let i=0;i<element.properties.length;i++){
          if(css.indexOf(element.properties[i].cssClass)>=0){
            startindex=css.indexOf(element.properties[i].cssClass);
            endIndex= css.indexOf(`}`,startindex)+2;
            strPart1+=css.slice(startindex,endIndex);
            break;
          }
        }
      }
    }
    strPart2=css.replace(strPart1, cssdata);
    return{part1:strPart1,part2:strPart2}
  }
  resetCssArr(arr){
    arr.forEach(widget => {
      widget = this.resetCssProps(widget);
    });
    return arr;
  }
  resetCssProps(matData){
    let propTypes= Object.keys(this.cssProps);
    // let allCssProps = matData?.properties.filter(prop=>propTypes.includes(prop.propType) && prop.name!=='class');
    matData?.properties.filter(prop=>propTypes.includes(prop.propType) && prop.name!=='class')?.forEach(existProp => {
          matData[existProp.changeableKey]=null;
          existProp.value = null;
      });
    return matData
  }
  setCSSforwidget(matData,existingObj) {
    let propTypes= Object.keys(this.cssProps);
    let allCssProps = existingObj?.properties.filter(prop=>propTypes.includes(prop.propType) && prop.name!=='class');
    matData.properties.forEach(matProp => {
      allCssProps?.forEach(existProp => {
        if(existProp.changeableKey===matProp.changeableKey){
          matData[existProp.changeableKey]=existProp.value;
          matProp.value = existProp.value;
        }
      });
    });
    return matData
  }
  // start converting markup string to object
  async convertMarkupToObject(htmlData, scriptData, variableList) {
    this.nodeToObj = [];
    let parser = new DOMParser();
    let parseTohtml = parser.parseFromString(htmlData, 'text/html');
    let bodyChildNode = parseTohtml.childNodes
    let bodyChildNode1
    bodyChildNode.forEach(element => {
      if(element.nodeName=='HTML'){
        element.childNodes.forEach(element1=>{
          if(element1.nodeName=='BODY'){
            bodyChildNode1=element1.childNodes;
          }
        });
      }
    });
    
    if (bodyChildNode1.length) {
      this.nodeToObj= await this.getChildrens(bodyChildNode1, this.nodeToObj, htmlData)
    }
    if( scriptData ){
     await this.manageScriptDataToObj(this.nodeToObj, scriptData, variableList).then(res=>{
       this.nodeToObj = res;
     });
    }
    
    const group = this.fb.group({});
    this.form=this.addControl(this.nodeToObj, group);

    this.draggedArray.next(this.nodeToObj);
   
  }
  setOptionsForAllSelectProps(newProps,options){
    newProps.forEach(prop => {
      if(prop.functype){
        prop.options = options;
      }
    });
    return newProps;
  }
  functionProps=['keyCreator','equals','tooltipValueGetter','suppressKeyboardEvent'];
  scriptValueSet(valuetoset,nodeObj,obj){
    if(valuetoset){
      nodeObj.colDefs = valuetoset?.valueConstraint?.value;
      //update column definition of rsb
      
      // let existColumnObj = {...obj.properties.find(prop=>prop.changeableKey==='columns')};
      let existColumnObj;
      existColumnObj = JSON.parse(JSON.stringify({...obj.properties.find(prop=>prop.changeableKey==='columns')}));
      // let propsArr = [...existColumnObj.props];
      valuetoset?.valueConstraint?.value.forEach((value,index) => {
        //object =>value
        let columnObject = {...nodeObj.properties.find(prop=>prop.changeableKey==='columns')};
        let keys = Object.keys(value);
        let newProps = [...columnObject.props];
        keys.forEach(async key=>{
          if(newProps.find(prop=>prop.changeableKey===key)){
            if(newProps.find(prop=>prop.changeableKey===key).functype){
              newProps.find(prop=>prop.changeableKey===key).options=existColumnObj.props.find(prop=>prop.changeableKey===key).options;
              if(value[key].indexOf('this.')>=0){
                value[key]=value[key].replace('this.','').trim();
              }
              newProps.find(prop=>prop.changeableKey===key).value=value[key];
            }
            else{
              newProps.find(prop=>prop.changeableKey===key).value=value[key];
            }
            let oldProp=existColumnObj.properties[index]?.find(prop=>prop.changeableKey===key);
            if(oldProp){
              newProps.find(prop=>prop.changeableKey===key).linkVariable = oldProp.linkVariable;
              newProps.find(prop=>prop.changeableKey===key).readonly = oldProp.readonly;
              newProps.find(prop=>prop.changeableKey===key).list = oldProp.list;
              newProps.find(prop=>prop.changeableKey===key).variable = oldProp.variable;
            }
          }
        });
        if(existColumnObj.properties[index]){
          newProps = this.setOptionsForAllSelectProps(newProps,existColumnObj.properties[index].find(prop=>prop.changeableKey==='keyCreator').options);
        }
        if(newProps.length>0){
          // nodeObj.properties.find(prop=>prop.changeableKey==='columns').props = [...existColumnObj.props];
          // nodeObj.properties.find(prop=>prop.changeableKey==='columns').props = [...propsArr];
          nodeObj.properties.find(prop=>prop.changeableKey==='columns').props = JSON.parse(JSON.stringify([...existColumnObj.props]));
          nodeObj.properties.find(prop=>prop.changeableKey==='columns').properties = JSON.parse(JSON.stringify([...nodeObj.properties.find(prop=>prop.changeableKey==='columns').properties, ...[newProps]]));
        }
      });
      return nodeObj;
    }
  }
  manageScriptDataAgGrid(nodeObj,script,obj){
    return new Promise((resolve,reject)=>{
      this.getVarsFromScript(script).then((list:any)=>{
        if((list && list.length<=0) || !list){//no variables
          resolve(nodeObj);
        }
        if(list && list.length>0){
          let nametofind = 'colDefs'+obj.id;
          let valuetoset = list.find(element=>element.name===nametofind);
          if(valuetoset){
            // nodeObj = this.scriptValueSet1(valuetoset,nodeObj,obj,script);
            let options;
            this.getmethods(script).then(res=>{
              options=res;
              let oldObj =  JSON.parse(JSON.stringify({...obj.properties.find(prop=>prop.changeableKey==='columns')}));
              this.setColDef(valuetoset?.valueConstraint?.value,nodeObj,options,oldObj).then(res=>{
                nodeObj = res;
                resolve(nodeObj);
              });
            })
          }
        }

      });

    })
  }
  setColDef(valuefromScript,newNodeObj,methods,oldColObj){
    return new Promise( (resolve,reject)=>{
      if(valuefromScript){
        // newNodeObj.colDefs=valuefromScript;
        let colField = newNodeObj.properties.find(pro=>pro.changeableKey==='columns');
        this.setColDefProperties(valuefromScript,colField,methods,oldColObj).then(res=>{
          colField = res;
          newNodeObj['colDefs'] = this.constructColumnDefObject(colField,true);
          resolve(newNodeObj);
        });
      }
      else
      resolve(newNodeObj);
    })
  }
  setAdvPropFromScript(extProps,controls){
    let propIndex=extProps.findIndex(p=>p.changeableKey==='advanced');
    if(extProps[propIndex]){
      extProps[propIndex].value=true;
      extProps[propIndex]['controls']=controls;
    }
    return extProps;
  }
  searchProperties(control,prop){
    let foundControl;
    for (let i = 0; i < PROPERTY_TYPES.length; i++) {
      const proptype = PROPERTY_TYPES[i];
      if(control[proptype] && control[proptype].length>0){
        foundControl= control[proptype].find(p=>p.changeableKey===prop);
        if(foundControl){
          break;
        }
      }
    }
    return foundControl;
  }
  setInsideTheControl(control){
    PROPERTY_TYPES.forEach((type:any)=>{
      if(control[type] && control[type].length>0){
        control[type].forEach(c=>{
          c.parentId=control.parentId;
          c.columnIndex=control.columnIndex;
        })
      }
    });
    return control;
  }
  findControlInControl(controlsArr, control){
    let setElement;
    if(controlsArr.length>0){
      for (let index = 0; index < controlsArr.length; index++) {
        const element = controlsArr[index];
        if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup'].includes(element.type)) {   
          this.findControlInControl(element.value,control)
        }
        if(element.type==="card"){
          element.value.forEach(element1 => {
           this.findControlInControl(element1.value,control);
          });
        }
        if(element.type==="tab"){
          element.value.forEach(element1 => {
           this.findControlInControl(element1.value,control);
          });
        }
        if(element.type==="sideNav"){
          element.value.forEach(element1 => {
           this.findControlInControl(element1.value,control);
          });
        }
        if(element.type==="matExpansionPanel"){
          element.value.forEach(element1 => {
            this.findControlInControl(element1.value,control);
          });
        }
        if(element.id===control.id){
          setElement=control;
        }
      }
      if (setElement) {
        let index=controlsArr.findIndex(arr=>arr.id == setElement.id);
        controlsArr[index]=setElement;
      }
    }
    // return controlsArr;
  }
  
  getControlObject(control, parentId,methods) {
    return new Promise(async (resolve, reject) => {
      let localName = this.widgetService.getWidgetlocalName(control.type)
      let newControl = this.widgetService.getObjFromNode(localName);
      newControl.parentId = parentId;
      newControl.columnIndex = control['columnIndex'];
      newControl = this.setInsideTheControl(newControl);
      if (this.containerWidgets.includes(newControl.type) && control.value && Array.isArray(control.value) && control.value.length > 0) {
        //deal with container inside objects/controls here
        let subControls = [];
        for (const subControl of control.value) {
          await this.getControlObject(subControl, parentId,methods).then(res => {
            subControls.push(res);
          })
        }
        newControl.value = subControls;
      }
      //deal with simple objects here and deal with container props here
      let keys = Object.keys(control);
      for (const key of keys) {
        if ((!Array.isArray(control[key]))) {
          if (control[key]) {
            for (const proptype of PROPERTY_TYPES) {
              if (newControl[proptype] && newControl[proptype].length > 0) {
                let fcIndex = newControl[proptype].findIndex(p => p.changeableKey === key);
                if (fcIndex >= 0) {
                  if (newControl[proptype][fcIndex].type !== "events"
                    && control[key] !== true && control[key] !== false && !this.isNumber(control[key])
                    && control[key].indexOf('this.') >= 0) {
                    //variable attached
                    // let variable;
                    let variableName = control[key].replace('this.', '').trim();
                    if (variableName.indexOf('[') >= 0) {
                      variableName = variableName.slice(0, variableName.indexOf('['));
                    }
                    else if (variableName.indexOf('.') >= 0) {
                      variableName = variableName.slice(0, variableName.indexOf('.'));
                    }
                    const variable = <any>await this.getVariableByName(variableName);
                    if (variable) {
                      let varDetails = this.getValueOfVariable(variable, control[key].replace('this.', '').trim());
                      newControl[proptype][fcIndex].value = varDetails.matValue;
                      let newVar = {
                        variableType: 'exVariable',
                        variableData: variable,
                        pipes: []
                      };
                      newControl[key] = varDetails.actualValue;
                      newControl[proptype][fcIndex].variable = newVar;
                      newControl[proptype][fcIndex].readonly = true;
                    }
                    else {
                      newControl[key] = control[key];
                      newControl[proptype][fcIndex].value = control[key];
                    }
                  }
                  else {
                    if (newControl[proptype][fcIndex].type === "events") {
                      //handle event callbacks here.
                      let event = JSON.parse(JSON.stringify(control[key]));
                      let nameOfFunc = event.functionCB.replace('this.', '').trim();
                      newControl[proptype][fcIndex].options = methods;
                      let func = newControl[proptype][fcIndex].options.find(option=>option.name===nameOfFunc);
                      let bodyFunc = this.getBodyOfFunction(func.text);
                      let args = func.arguments.map(arg=>{
                        return arg.name;
                      });
                      newControl[key]={
                        functionCB: 'this.'+func.name,
                        body:bodyFunc,
                        args:args,
                        parameters : event?.parameters
                      }
                      newControl[proptype][fcIndex].value = {
                        name: func.name,
                        arguments : func.arguments,
                        parameters: event?.parameters
                      };
                    }
                    else {
                      newControl[key] = control[key];
                      newControl[proptype][fcIndex].value = control[key];
                    }
                  }
                }
              }
            }

          }
        }
      }
      // await keys.forEach(async key=>{
      // })
      resolve(newControl);
    })
    // return newControl;
  }
  getAndSetControls(scriptControls,parentId,methods){
    return new Promise(async (resolve,reject)=>{
      let finalControls=[];
      for (const control of scriptControls) {
        await this.getControlObject(control,parentId,methods).then(res=>{
          finalControls.push(res);
        })
      }
      resolve(finalControls);
    })
    // return finalControls;
  }
  //assuming newNodeObj is new column field
  setColDefProperties(valuefromScript,newNodeObj,methods,oldColObj){
    return new Promise(async (resolve,reject)=>{
      for(let index=0;index<valuefromScript.length;index++){
        let col = valuefromScript[index];

        let newExtProps = [...this.propService.getColDefProps(newNodeObj.id)];
        let props = Object.keys(col);
        for(let i=0;i<props.length;i++){
          let prop = props[i];
          let property=newExtProps.find(p=>p.changeableKey===prop);
          if(property){
            if(property.type!=='propsArr'){
              let advIndex = oldColObj.columnDefs[index]?.extendedProps?.findIndex(p=>p.changeableKey==='advanced');
              let oldAdvProp = oldColObj.columnDefs[index]?.extendedProps[advIndex];
              if(['cellRenderer','cellRendererParams'].includes(property.changeableKey) && oldAdvProp?.value){
                let controlsFromScript=[];
                if(col['cellRendererParams'] && col['cellRendererParams']?.value?.controls?.length>0){
                  controlsFromScript = col['cellRendererParams']?.value?.controls;
                }
                await this.getAndSetControls(controlsFromScript,property.id,methods).then((res:any)=>{
                  controlsFromScript = res;
                 })
                // if(controlsFromScript?.length>0){
                //   controlsFromScript?.forEach(control=>{
                //     control.parentId = property.id;
                //     control = this.setInsideTheControl(control);
                //   })
                // }
                newExtProps = this.setAdvPropFromScript(newExtProps,controlsFromScript);
              }
              else{
                let oldProp=oldColObj.columnDefs[index]?.extendedProps?.find(p=>p.changeableKey===prop);
                if(oldProp){
                  property.linkVariable = oldProp.linkVariable;
                  property.readonly = oldProp.readonly;
                  property.list = oldProp.list;
                  property.variable = oldProp.variable;
                }
                if(property.functype){
                    property.options=methods;
                    if(col[prop].indexOf('this.')>=0){
                      col[prop]=col[prop].replace('this.','').trim();
                    }
                    property.value=col[prop];
                }
                if(col[prop]!==true && col[prop]!==false && col[prop] && !this.isNumber(col[prop]) && col[prop].indexOf('this.')>=0 && oldProp){
                  //variable attached
                  let variableName = col[prop].replace('this.','').trim();
                  if(variableName.indexOf('[')>=0){
                    variableName = variableName.slice(0,variableName.indexOf('['));
                  }
                  else if(variableName.indexOf('.')>=0){
                    variableName = variableName.slice(0,variableName.indexOf('.'));
                  }
                  let variable;
                  await this.getVariableByName(variableName).then(res=>{
                    variable = res;
                    if(variable){
                      property.value = this.getValueOfVariable(variable,col[prop].replace('this.','').trim()).matValue;
                      let newVar = {
                        variableType: 'exVariable',
                        variableData: variable,
                        pipes:[]
                      };
                      property.variable = newVar;
                    }
                    else{
                      property.value = oldProp?.value;
                    }
                  });
                  
                }
                else{
                  property.value=col[prop];
                }
              }
            }
            else{
              let oldChildObj = JSON.parse(JSON.stringify({...oldColObj?.columnDefs[index].extendedProps.find(p=>p.changeableKey==='children')}));
              await this.setColDefProperties(col[prop],property,methods,oldChildObj).then(res=>{
                property=res;
              })
            }
          }
        }
        // props.forEach(async prop=>{
        // });
        newExtProps = this.setOptionsForAllSelectProps(newExtProps,methods);
        if(newExtProps.length>0){
          let old = oldColObj?.columnDefs[index]
          if(old){
            newNodeObj.columnDefs.push({
              type:old.type,
              name:old.name,
            })
            newNodeObj.columnDefs[index].extendedProps = JSON.parse(JSON.stringify([...newExtProps]));
          }
          else{
            let i = index+1;
            let newName = newNodeObj.arrayName+i;
            newNodeObj.columnDefs.push({
              type:newNodeObj.arrayName==='Columns'?'simple':'children',
              name:newName,
            })
            newNodeObj.columnDefs[index].extendedProps = JSON.parse(JSON.stringify([...newExtProps]));
          }
        }
      }
      // valuefromScript.forEach(async (col,index)=>{
      // });
      resolve(newNodeObj)
    })
    
  }
  scriptValueSet1(valuetoset,nodeObj,obj,script){
    //obj is existing object from dragged array, nodeObj is the new one, valuetoset is the object from script
    if(valuetoset){
      nodeObj.colDefs = valuetoset?.valueConstraint?.value;
      let options;
      this.getmethods(script).then(res=>{
        options=res;
      })
      let existColumnObj = JSON.parse(JSON.stringify({...obj.properties.find(prop=>prop.changeableKey==='columns')}));
      // nodeObj.properties.find(prop=>prop.changeableKey==='columns').columnDefs = existColumnObj
      valuetoset?.valueConstraint?.value.forEach((value,index) => {
        let newProps = [...this.propService.getColDefProps(nodeObj.id)];
        let keys = Object.keys(value);
        keys.forEach(async key=>{
          if(newProps.find(prop=>prop.changeableKey===key)){
            if(newProps.find(prop=>prop.changeableKey===key).functype){
              newProps.find(prop=>prop.changeableKey===key).options=options;
              if(value[key].indexOf('this.')>=0){
                value[key]=value[key].replace('this.','').trim();
              }
              newProps.find(prop=>prop.changeableKey===key).value=value[key];
            }
            else{
              newProps.find(prop=>prop.changeableKey===key).value=value[key];
            }
            let oldProp=existColumnObj.columnDefs[index]?.extendedProps?.find(prop=>prop.changeableKey===key);
            if(oldProp){
              newProps.find(prop=>prop.changeableKey===key).linkVariable = oldProp.linkVariable;
              newProps.find(prop=>prop.changeableKey===key).readonly = oldProp.readonly;
              newProps.find(prop=>prop.changeableKey===key).list = oldProp.list;
              newProps.find(prop=>prop.changeableKey===key).variable = oldProp.variable;
            }
          }
        })
        newProps = this.setOptionsForAllSelectProps(newProps,options);
        if(newProps.length>0){
          let old = existColumnObj.columnDefs[index]
          nodeObj.properties.find(prop=>prop.changeableKey==='columns').columnDefs.push({
            type:old.type,
            name:old.name,
          })
          nodeObj.properties.find(prop=>prop.changeableKey==='columns').columnDefs[index].extendedProps = JSON.parse(JSON.stringify([...newProps]));
        }
      });
      
     return nodeObj;
    }
  }

  async manageScriptDataToObj(nodeToObj, scriptData, variableList: any[]) {
    for(let i = 0; i < nodeToObj.length; i++) {
      if(nodeToObj[i]){
        if(nodeToObj[i].type==="agGrid"){
          let obj;
          obj=this.findObj(this.completeDraggedArrayBk, Number(nodeToObj[i].customId), 'value');
          if(obj===undefined){
            obj=this.findObj(this.completeDraggedArrayBk, Number(nodeToObj[i].id), 'value');
          }
          if( obj===undefined){
            obj=this.findObjID(this.completeDraggedArrayBk, Number(nodeToObj[i].customId), 'value');
          }
          if(obj) {
          await this.manageScriptDataAgGrid(nodeToObj[i],scriptData,obj).then(res=>{
            nodeToObj[i] = res;
          })
          }
          // continue;
        }
      // const obj = this.findObj(this.completeDraggedArrayBk,nodeToObj[i].customId,"value");
      else if (['form', 'grid', 'gridTile', 'flexLayout','panelContent','panelActions','panelHeader','card',
      'cardContent','cardAction','cardFooter'
      ,'cardHeader','cardGroup','stepper','step','accordion',
      'matExpansionPanel','sideNav','sideNavContainer','sideNavLeft','sideNavRight'].includes(nodeToObj[i].type)) {
        await this.manageScriptDataToObj(nodeToObj[i].value,scriptData,variableList).then(res=>{
          nodeToObj[i].value=res;
        });
      }
      else{
      let obj;
      obj=this.findObj(this.completeDraggedArrayBk, Number(nodeToObj[i].customId), 'value');
      if(obj===undefined){
        obj=this.findObj(this.completeDraggedArrayBk, Number(nodeToObj[i].id), 'value');
      }
      if( obj===undefined){
        obj=this.findObjID(this.completeDraggedArrayBk, Number(nodeToObj[i].customId), 'value');
      }
      if(obj) {
        if(nodeToObj[i].type==="matTable"){
          nodeToObj[i]=this.setupTableObjFromScript(obj,nodeToObj[i],'dataSource');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainHeaders');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainFooters');
          nodeToObj[i]=this.setupTableObjFromScript(obj,nodeToObj[i],'columns');
          nodeToObj[i]=this.setupTableObjFromScript(obj,nodeToObj[i],'additionalHeadersFooters');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainColumns');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainHeadersFooters');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainHeadersRow');
          nodeToObj[i]=this.setupBindKeyTable(obj,nodeToObj[i],'mainFootersRow');

        }
        if(obj.filterFunc){
          nodeToObj[i]['filterFunc']=obj.filterFunc;
          let property = obj.properties.find(prop => prop.name === 'filterFunc');
          nodeToObj[i].properties.find(prop => prop.name === "filterFunc").value = property.value;
        }
        if(obj.filteredOptions){
          nodeToObj[i]['filteredOptions']=obj.filteredOptions;
          let property = obj.properties.find(prop => prop.name === 'filteredOptions');
          nodeToObj[i].properties.find(prop => prop.name === "filteredOptions").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "filteredOptions").variable = property.variable;
          nodeToObj[i].properties.find(prop => prop.name === "filteredOptions").readonly = true;
        }
        if(obj.allOptions && obj.allOptions.length>=0){
          nodeToObj[i]['allOptions']=obj.allOptions;
          let property = obj.properties.find(prop => prop.name === 'allOptions');
          nodeToObj[i].properties.find(prop => prop.name === "allOptions").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "allOptions").variable = property.variable;
          nodeToObj[i].properties.find(prop => prop.name === "allOptions").readonly = true;

          nodeToObj[i]['displayKeyO']=obj.displayKeyO;
          let property1 = obj.properties.find(prop => prop.name === 'displayKeyO');
          nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").value = property1.value;
          nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").variable = property1.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").value && nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").variable && nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "displayKeyO").readonly = false;
          }

          nodeToObj[i]['valueKeyO']=obj.valueKeyO;
          let property2 = obj.properties.find(prop => prop.name === 'valueKeyO');
          nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").value = property2.value;
          nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").variable = property2.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").value && nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").variable && nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "valueKeyO").readonly = false;
          }

        }
        if( Object.keys(this.widgetValueKeys).includes(nodeToObj[i].type)) {
          const key = this.widgetValueKeys[nodeToObj[i].type];
          const property = nodeToObj[i].properties.find(prop => prop.name === key);
        if(key==="inputValue"){
          nodeToObj[i]['value'] = obj['value'];
          nodeToObj[i].variable = obj.variable;

          property.value =obj.properties.find(prop => prop.name === key).value;
          if(property.value && nodeToObj[i].variable && nodeToObj[i].variable.variableData && nodeToObj[i].variable.variableData!=='' ) {
            property.readonly = true;
          } else {
            property.readonly = false;
          }
        }
        else{
          nodeToObj[i][key] = obj[key];
          nodeToObj[i].variable = obj.variable;
          
          property.value =obj.properties.find(prop => prop.name === key).value;
          if(property.value && property.variable && property.variable.variableData && property.variable.variableData!=='' ) {
            property.readonly = true;
          } else {
            property.readonly = false;
          }
        }
        }
        
        if(obj.disabled){
          nodeToObj[i]['disabled']=obj.disabled;
          let property = obj.properties.find(prop => prop.name === 'disabled');
          nodeToObj[i].properties.find(prop => prop.name === "disabled").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "disabled").variable = property.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "disabled").value && nodeToObj[i].properties.find(prop => prop.name === "disabled").variable && nodeToObj[i].properties.find(prop => prop.name === "disabled").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "disabled").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "disabled").readonly = false;
          }
        }
        if(obj.disabledStart){
          nodeToObj[i]['disabledStart']=obj.disabledStart;
          let property = obj.properties.find(prop => prop.name === 'disabledStart');
          nodeToObj[i].properties.find(prop => prop.name === "disabledStart").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "disabledStart").variable = property.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "disabledStart").value && nodeToObj[i].properties.find(prop => prop.name === "disabledStart").variable !== undefined && nodeToObj[i].properties.find(prop => prop.name === "disabledStart").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "disabledStart").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "disabledStart").readonly = false;
          }
        }
        if(obj.disabledEnd){
          nodeToObj[i]['disabledEnd']=obj.disabledEnd;
          let property = obj.properties.find(prop => prop.name === 'disabledEnd');
          nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").variable = property.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").value && nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").variable !== undefined && nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "disabledEnd").readonly = false;
          }
        }
        if(obj.valueStart && obj.pickerOrRange==="dateRangePicker"){
          nodeToObj[i]['valueStart']=obj.valueStart;
          let property = obj.properties.find(prop => prop.name === 'valueStart');
          nodeToObj[i].properties.find(prop => prop.name === "valueStart").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "valueStart").variable = property.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "valueStart").value && nodeToObj[i].properties.find(prop => prop.name === "valueStart").variable !== undefined && nodeToObj[i].properties.find(prop => prop.name === "valueStart").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "valueStart").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "valueStart").readonly = false;
          }
        }
        if(obj.valueEnd && obj.pickerOrRange==="dateRangePicker"){
          nodeToObj[i]['valueEnd']=obj.valueEnd;
          let property = obj.properties.find(prop => prop.name === 'valueEnd');
          nodeToObj[i].properties.find(prop => prop.name === "valueEnd").value = property.value;
          nodeToObj[i].properties.find(prop => prop.name === "valueEnd").variable = property.variable;
          if(nodeToObj[i].properties.find(prop => prop.name === "valueEnd").value && nodeToObj[i].properties.find(prop => prop.name === "valueEnd").variable !== undefined && nodeToObj[i].properties.find(prop => prop.name === "valueEnd").variable.variableData !=="" ) {
            nodeToObj[i].properties.find(prop => prop.name === "valueEnd").readonly = true;
          } else {
            nodeToObj[i].properties.find(prop => prop.name === "valueEnd").readonly = false;
          }
        }
      }
      }
    }}
    return nodeToObj;
  }
  setupBindKeyTable(obj,nodetoobj,property){
    if(obj){
      if(obj[property]){
        nodetoobj[property]=obj[property];
      }
    }
    return nodetoobj;
  }
  setId(property1,id){
    property1.properties?.forEach(element => {
      element.forEach(element1 => {
        if(element1.formArray===true){
          this.setId(element1,id)
        }
        element1.id=id;
      });
    })
  }
  setupTableObjFromScript(obj: any, nodetoobj: any,property:any) {
    if(obj){
      if(obj[property]){
        nodetoobj[property]=obj[property];
        let property1 = obj.properties.find(prop => prop.changeableKey === property);
        if(["columns"].includes(property)){
          nodetoobj.properties.find(prop => prop.changeableKey === property).properties = property1.properties;
          nodetoobj.properties.find(prop => prop.changeableKey === property).props = property1.props;
        }
        if(["additionalHeadersFooters"].includes(property)){
          
          if(property1.properties){
            property1.properties.forEach(element => {
              element?.forEach(p => {
                if(p.formArray){
                  if(p.arrayName==="header"){
                    p.id=nodetoobj.id;
                  }
                  p?.properties?.forEach(prop => {
                    prop.forEach(prope => {
                      prope.id=nodetoobj.id;  
                    });
                  });
                }
                else{
                  p.id=nodetoobj.id;
                }
              });
            });
          }
          nodetoobj.properties.find(prop => prop.changeableKey === property).properties = property1.properties;
          nodetoobj.properties.find(prop => prop.changeableKey === property).props = property1.props;
        }
        nodetoobj.properties.find(prop => prop.changeableKey === property).value = property1.value;
        nodetoobj.properties.find(prop => prop.changeableKey === property).variable = property1.variable;
        if(nodetoobj.properties.find(prop => prop.changeableKey === property).value && nodetoobj.properties.find(prop => prop.changeableKey === property).variable && nodetoobj.properties.find(prop => prop.changeableKey === property).variable.variableData !=="" ) {
          nodetoobj.properties.find(prop => prop.changeableKey === property).readonly = true;
        } else {
          if(['dataSource'].includes(property)){
            nodetoobj.properties.find(prop => prop.changeableKey === property).readonly = true;
            nodetoobj.properties.find(prop => prop.changeableKey === property).list = true;
          }
          else
          nodetoobj.properties.find(prop => prop.changeableKey === property).readonly = false;
        }
      }
    }
    return nodetoobj;

    }
  
  checkEnterpriseProp(gridObj,propsArr){
    let propNames :any = Object.keys(gridObj);
    let flag=false;
    let flagCol = false;
    if(gridObj.colDefs && gridObj.colDefs.length>0){
      for(let i=0;i<gridObj.colDefs.length;i++){
        let colPropName = Object.keys(gridObj.colDefs[i]);
        for (let j = 0; j < colPropName.length; j++) {
          const colprop = colPropName[j];
          if(this.isEnterprisePropCol(propsArr,colprop)){
            flagCol=true;
            break;
          }
          else{
            flagCol=false
          }  
        }
      }
    }

    for(let i=0;i<propNames.length;i++){
      if(this.isEnterpriseProp(gridObj,propNames[i])){
        flag=true;
        break;
      }
      else{
        flag=false
      }  
    }
   
    return flag || flagCol;
  }
  isEnterpriseProp(gridObj,prop){
    if(gridObj.properties?.find(p=>p.changeableKey===prop)?.type==='checkbox'
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.value===true 
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
    else if(gridObj.properties?.find(p=>p.changeableKey===prop)?.type==='checkbox'
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.value===false 
    && gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return false;
    }
    else if(gridObj.properties?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
  }
  isEnterprisePropCol(arr,prop){
   if(arr?.find(p=>p.changeableKey===prop)?.enterprise){
      return true;
    }
  }

  convertToNumber: any = ['column', 'rowHeight', 'marginLeft', 'marginRight', 'marginTop',
    'marginBottom', 'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  removePx: any = ['rowHeight', 'marginLeft', 'marginRight', 'marginTop', 'marginBottom',
    'paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'];
  checkchild = {
    'mat-form-field': ['mat-select', 'input', 'textarea','mat-chip-list','mat-autocomplete', 'mat-date-range-input'],
    'span': ['mat-checkbox', 'mat-slide-toggle'],
    'mat-radio-group': ['mat-radio-button']
  }
  splitFlexPropsCard(name,type){
    if(name.includes('GtXs')){
      let word=name.split('GtXs');
      name=word[0]+type+'GtXs';
    }
    else if(name.includes('GtSm')){
      let word=name.split('GtXs');
      name=word[0]+type+'GtXs';
    }
    else if(name.includes('GtMd')){
      let word=name.split('GtMd');
      name=word[0]+type+'GtMd';
    }
    else if(name.includes('GtLg')){
      let word=name.split('GtLg');
      name=word[0]+type+'GtLg';
    }
    else if(name.includes('LtSm')){
      let word=name.split('LtXs');
      name=word[0]+type+'LtXs';
    }
    else if(name.includes('LtMd')){
      let word=name.split('LtMd');
      name=word[0]+type+'LtMd';
    }
    else if(name.includes('LtLg')){
      let word=name.split('LtLg');
      name=word[0]+type+'LtLg';
    }
    else if(name.includes('LtXl')){
      let word=name.split('LtXl');
      name=word[0]+type+'LtXl';
    }
    else if(name.includes('Xs')){
      let word=name.split('Xs');
      name=word[0]+type+'Xs';
    }
    else if(name.includes('Sm')){
      let word=name.split('Sm');
      name=word[0]+type+'Sm';
    }
    else if(name.includes('Lg')){
      let word=name.split('Lg');
      name=word[0]+type+'Lg';
    }
    else if(name.includes('Xl')){
      let word=name.split('Xl');
      name=word[0]+type+'Xl';
    }
    else if(name.includes('Md')){
      let word=name.split('Md');
      name=word[0]+type+'Md';
    }
    return name;
  }
  updateCssClass(element: any, id: string) { //.card-header-1234
    const classParts = element.cssClass.split('-');
    let idStartIndex = element.cssClass.indexOf(classParts[classParts.length - 1]),
    idEndIndex = element.cssClass.indexOf('.', idStartIndex);
    if(idEndIndex<0){
      idEndIndex = element.cssClass.length;
    }
    let strToChange = element.cssClass.substr(idStartIndex,idEndIndex-(idStartIndex+1));
    element.cssClass = element.cssClass.replace(strToChange, id);
    return element;
  }
  // to generate object from markup
  async getChildrens(nodeArray, nodeToObj, htmlData) {
    let addFilter=false;
    let filterAttributes;
    let ignoreOthers=true;
    let attrPaginator=[];
    for (let i = 0; i < nodeArray.length; i++) {
     if(nodeArray[i].nodeName=='#comment'){
      nodeToObj.push({localName:nodeArray[i].nodeName,type:nodeArray[i].nodeName,nodeName:nodeArray[i].nodeName,nodeValue:nodeArray[i].nodeValue});
      continue
    }
    if(nodeArray[i].nodeName=='#text'){
             continue
    }
      if(nodeArray[i].localName==="ag-grid-angular"){
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i],htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        matData.properties.forEach(prop=>{
          if(prop.functype){
            if(attributes.find(attr=>attr.name===prop.changeableKey)){
              attributes.find(attr=>attr.name===prop.changeableKey).isBindable=false;
              if(attributes.find(attr=>attr.name===prop.changeableKey).value.includes('()')){
                attributes.find(attr=>attr.name===prop.changeableKey).value=attributes.find(attr=>attr.name===prop.changeableKey).value.replace('()','');
              }
            }
          }
        });
        if(existingObj.enterpriseOrNot){
          attributes.push({
            name:'enterpriseOrNot',
            value:existingObj.enterpriseOrNot,
            isBindable:false
          })
        }
        
        let fcIndex = attributes.findIndex(atr=>atr.name=='frameworkComponents');
        let mIndex = matData.properties.findIndex(p=>p.changeableKey==='frameworkComponents');
        if(fcIndex >= 0 && mIndex >= 0){
          if(existingObj && existingObj.colDefs && existingObj.colDefs.length>0){
            existingObj.colDefs.forEach((col,index)=>{
              if(col.cellRenderer=="fieldRendererComponent"){
                matData.properties[mIndex].value='frameworkComponents'+matData.id;
                matData.properties[mIndex].readonly=true;
                matData['frameworkComponents']={
                  "fieldRendererComponent":FieldRendererComponent
                };
                attributes.splice(fcIndex,1);
              }
              if(col.children && col.children.length>0){
                col.children.forEach(child=>{
                  if(child.cellRenderer=="fieldRendererComponent"){
                    matData.properties[mIndex].value='frameworkComponents'+matData.id;
                    matData.properties[mIndex].readonly=true;
                    matData['frameworkComponents']={
                      "fieldRendererComponent":FieldRendererComponent
                    };
                    attributes.splice(fcIndex,1);
                  }
                })
              }
            })
          }
        }
        let cIndex = attributes.findIndex(atr=>atr.name=='context');
        let mCIndex = matData.properties.findIndex(p=>p.changeableKey==='context');
        if(cIndex >= 0 && mCIndex >= 0){
          if(existingObj && existingObj.colDefs && existingObj.colDefs.length>0){
            existingObj.colDefs.forEach((col,index)=>{
              if(col.cellRenderer=="fieldRendererComponent"){
                matData.properties[mCIndex].value='context'+matData.id;
                matData.properties[mCIndex].readonly=true;
                // matData['context']='context'+matData.id;
                attributes.splice(cIndex,1);
              }
              if(col.children && col.children.length>0){
                col.children.forEach(child=>{
                  if(child.cellRenderer=="fieldRendererComponent"){
                    matData.properties[mCIndex].value='context'+matData.id;
                    matData.properties[mCIndex].readonly=true;
                    // matData['context']='context'+matData.id;
                    attributes.splice(cIndex,1);
                  }
                })
              }
            })
          }
        }
        let rIndex = attributes.findIndex(atr=>atr.name=='rowData');
        let mRIndex = matData.properties.findIndex(p=>p.changeableKey==='rowData');
        if(rIndex >= 0 && mRIndex >= 0){
          if(existingObj && existingObj.colDefs && existingObj.colDefs.length>0){
            existingObj.colDefs.forEach((col,index)=>{
              if(col.cellRenderer=="fieldRendererComponent" && existingObj.rowData?.length>0 && existingObj.rowData[0]?.data==''){
                matData.properties[mRIndex].value='rowData'+matData.id;
                matData.properties[mRIndex].readonly=true;
                matData['rowData']=[];
                matData['rowData'].push({data:""});
                attributes.splice(rIndex,1);
              }
              if(col.children && col.children.length>0  && existingObj.rowData?.length>0 && existingObj.rowData[0]?.data==''){
                col.children.forEach(child=>{
                  if(child.cellRenderer=="fieldRendererComponent"){
                    matData.properties[mRIndex].value='rowData'+matData.id;
                    matData.properties[mRIndex].readonly=true;
                    matData['rowData']=[];
                    matData['rowData'].push({data:""});
                    attributes.splice(rIndex,1);
                  }
                })
              }
            })
          }
        }
        this.setInputProperties(matData,attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName.includes('app-')){
        let matData;
        let attributes = this.getElementAttrs(nodeArray[i],htmlData);
        let inputs = this.getElementInputs(nodeArray[i],htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if(existingObj){
          matData = {...existingObj};
          matData['id']=new Date().getTime();
          matData['cssString']="";
          ['properties','inputs','outputs'].forEach(prop=>{
            matData[prop]?.forEach(p => {
              if(p){
                p.id=matData['id'];
                if(p.cssClass)
                this.updateCssClass(p,matData['id']);
                if(p.changeableKey=="customId"){
                  p.value=matData['id'];
                  matData['customId']=p.value;
                }
                else{
                  p.value=null;
                  matData[p.changeableKey]=null;
                }
              }
            });
          })
          
          this.setInputProperties(matData, inputs,existingObj);
          this.setInputProperties(matData, attributes,existingObj);
          nodeToObj.push(matData);
        }
        continue;
      }

      if (nodeArray[i].localName === 'mat-expansion-panel-header') {

        continue;
      }
      if (nodeArray[i].localName === 'mat-step') {
        let matData = this.widgetService.getObjFromNode("mat-step"),
          child = nodeArray[i].childNodes;
        let attributes = this.getElementAttrsStep(nodeArray[i], htmlData);
        if(!attributes.find(attr => attr.name === "formControl")){
          matData['formControl']=null;
          matData['properties'].find(p=>p.changeableKey=='formControl').value=null;
        } 
        if(!attributes.find(attr => attr.name === "stepControl")){
          matData['stepControl']=null;
          matData['properties'].find(p=>p.changeableKey=='stepControl').value=null;
        } 
        if (attributes.find(attr => attr.name === "formControl") && attributes.find(attr => attr.name === "stepControl" && attr.value.includes('$any'))) {
          let stepcontrolIndex = attributes.findIndex(attr => attr.name === "stepControl");
          let fIndex = attributes.findIndex(attr => attr.name === "formControl")
          attributes[stepcontrolIndex].value = attributes[fIndex].value;
          attributes.splice(fIndex,1);
          matData['formControl']=null;
          matData['properties'].find(p=>p.changeableKey=='formControl').value=null;
        }
        
        if (attributes.find(attr => attr.name === "editable") === undefined) {
          matData['editable'] = false;
          matData['properties'].find(prop => prop.changeableKey === 'editable').value = false;
          // attributes.push({name:'editable',value:false,isBindable:false});
        }

        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if (existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        //getbutton text for next and prev buttons

        matData.value = [];
        let attr

        for (let j = 0; j < child.length; j++) {
          if (child[j].nodeName == "#text") {
            continue
          }
          if (child[j].nodeName == "#comment") {
            continue
          }
          let childObj = this.widgetService.getObjFromNode(child[j].localName);
          let attr = this.getElementAttrsStep(child[j], htmlData);//matStepperNext
          if (child[j] && child[j].localName === "ng-template" && attr.find(attr => attr.name === "matStepContent")) {
            matData['matStepContent'] = true;
            matData.properties.find(prop => prop.name === "matStepContent").value = true;
            let child1 = child[j].childNodes;
            for (let j = 0; j < child1.length; j++) {
              if (child1[j].nodeName == "#text") {
                continue
              }
              if (child1[j].nodeName == "#comment") {
                matData.value.push({ type: child1[j].nodeName, localName: child1[j].nodeName, nodeName: child1[j].nodeName, nodeValue: child1[j].nodeValue });
                continue
              }
              let childObj = this.widgetService.getObjFromNode(child1[j].localName);
              let attr = this.getElementAttrsStep(child1[j], htmlData);//matStepperNext
              if (child1[j].localName === "ng-template" && attr.find(attr => attr.name === "matStepperIcon")) {
                let iconObj = child1[j].children[0];
                // let iconAttr = this.getElementAttrsIcon(iconObj, htmlData);
                let attributes1;
                if(iconObj.innerHTML.indexOf('{{')>=0 && iconObj.innerHTML.indexOf('}}')>=0){
                  let simplifiedValue = iconObj.innerHTML.slice(iconObj.innerHTML.indexOf('{{')+2,
                  iconObj.innerHTML.indexOf('}}'));
                  attributes1 = [{name: 'iconIconStep',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
    
                }
                else{
                  attributes1 = [{name: 'iconIconStep',isBindable:false, value: iconObj.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
    
                }
                let iconAttr = this.getElementAttrs(iconObj,htmlData);
    
                iconAttr=this.addClassAttr(iconAttr,'IconStep');
                iconAttr=this.addStyleAttr(iconAttr,'IconStep');
                iconAttr = this.addEventAttr(iconAttr,'IconStep');
                iconAttr = this.addGlobalAttr(iconAttr,'IconStep');
                iconAttr = this.addFlexAttr(iconAttr,'IconStep');
                  let index1=attributes1.findIndex(a=>a.name=='iconIconStep')
                  if(attributes1[index1].value!=='' && attributes1[index1].value.length>0){
                    iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'fontLigature'})
                  }
                  iconAttr.forEach(attr=>{
                  if(attr.name=='fontSet'){
                    iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'fontGlyph'})
                  }
                  if(attr.name=='svgIcon' ){
                    iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'svgIcon'})
                  }
                })
                iconAttr.forEach(attr=>{
                  if(['matFormFieldColor','fontSet','fontIcon','svgIcon'].includes(attr.name)){
                    attr.name=attr.name+'IconStep';
                  }})
                this.setInputProperties(matData, iconAttr.concat(...attributes1), existingObj);
              }
              else if (child1[j].localName !== "ng-template") {
                let childChildren = [];
                childChildren.push(child1[j]);
                let val = [];
                if (childChildren.length) {
                  val = await this.getChildrens(childChildren, val, htmlData);
                }
                matData.value.push(val[0]);
              }
            }
          }
          else if (child[j].localName === "ng-template" && attr.find(attr => attr.name === "matStepLabel")) {
            let atr = [];
            atr.push({ name: 'matStepLabel', value: true, isBindable: false });
            if (child[j].innerHTML.indexOf('{{') >= 0 && child[j].innerHTML.indexOf('}}') >= 0) {
              let simplifiedValue = child[j].innerHTML.slice(child[j].innerHTML.indexOf('{{') + 2,
                child[j].innerHTML.indexOf('}}')).trim();
              atr.push({ name: 'label', isBindable: true, value: simplifiedValue });

            }
            else {
              atr.push({ name: 'label', isBindable: false, value: child[j].innerHTML });

            }
            atr = atr.concat([...this.getElementAttrs(child[j], htmlData) as []]);
            this.setInputProperties(matData, atr, existingObj);
          }
          if (child[j].nodeName == "#comment") {
            matData.value.push({ type: child[j].nodeName, localName: child[j].nodeName, nodeName: child[j].nodeName, nodeValue: child[j].nodeValue });
            continue;
          }
          if (child[j].nodeName == "#text") {
            continue;
          }
          if (child[j].localName === "ng-template" && attr.find(attr => attr.name === "matStepperIcon")) {
            let iconObj = child[j].children[0];
            let iconAttr = this.getElementAttrs(iconObj, htmlData);
            // let iconAttr = this.getElementAttrsIcon(iconObj, htmlData);
            let attributes1;
            if(iconObj.innerHTML.indexOf('{{')>=0 && iconObj.innerHTML.indexOf('}}')>=0){
              let simplifiedValue = iconObj.innerHTML.slice(iconObj.innerHTML.indexOf('{{')+2,
              iconObj.innerHTML.indexOf('}}'));
              attributes1 = [{name: 'iconIconStep',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

            }
            else{
              attributes1 = [{name: 'iconIconStep',isBindable:false, value: iconObj.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];

            }
          //  let iconAttr = this.getElementAttrs(iconObj,htmlData);

            iconAttr=this.addClassAttr(iconAttr,'IconStep');
            iconAttr=this.addStyleAttr(iconAttr,'IconStep');
            iconAttr = this.addEventAttr(iconAttr,'IconStep');
            iconAttr = this.addGlobalAttr(iconAttr,'IconStep');
            iconAttr = this.addFlexAttr(iconAttr,'IconStep');
              let index1=attributes1.findIndex(a=>a.name=='iconIconStep')
              if(attributes1[index1].value!=='' && attributes1[index1].value.length>0){
                iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'fontLigature'})
              }
              iconAttr.forEach(attr=>{
              if(attr.name=='fontSet'){
                iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'fontGlyph'})
              }
              if(attr.name=='svgIcon' ){
                iconAttr.push({name: 'iconTypeIconStep',isBindable:false, value: 'svgIcon'})
              }
            })
            iconAttr.forEach(attr=>{
              if(['matFormFieldColor','fontSet','fontIcon','svgIcon'].includes(attr.name)){
                attr.name=attr.name+'IconStep';
              }})
            this.setInputProperties(matData, iconAttr.concat(...attributes1), existingObj)
          }
          else if (child[j].localName !== "ng-template") {
            let childChildren = [];
            childChildren.push(child[j]);
            let val = [];
            if (childChildren.length) {
              val = await this.getChildrens(childChildren, val, htmlData);
            }
            matData.value.push(val[0]);
          }
        }
        this.setInputProperties(matData, attributes, existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-stepper') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName),
        child = nodeArray[i].childNodes;
        let attributes = this.getElementAttrsStepper(nodeArray[i],htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        matData.value=[];
        for(let j=0; j<child.length; j++) {
          if(child[j].nodeName=='#comment'){
            matData.value.push({type:child[j].nodeName,localName:child[j].nodeName,nodeName:child[j].nodeName,nodeValue:child[j].nodeValue});
            continue;
          }
          if(child[j].nodeName=='#text'){
            continue;
          }
          let childObj = this.widgetService.getObjFromNode(child[j].localName);
          let childChildren=[];
          childChildren.push(child[j]);
          let val=[];
          if(childChildren.length){
            val= await this.getChildrens(childChildren, val, htmlData);
          }
          matData.value.push(val[0]);

          // matData.value.push(childObj);
        }
        this.setInputProperties(matData,attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName ==='mat-tab'){

        let matData=this.widgetService.getObjFromNode(nodeArray[i].localName);
        let tabAttr=this.getElementAttrs(nodeArray[i],htmlData);
        // tabAttr=this.addStyleAttr(tabAttr,"Tab");
        // tabAttr=this.addClassAttr(tabAttr,"Tab");
        // tabAttr=this.addGlobalAttr(tabAttr,"Tab");
        // tabAttr=this.addFlexAttr(tabAttr,"Tab");
        tabAttr.forEach(attr=>{
          if(attr.name=='label'){
            attr.name='textLabel'
          }
        });
        const existingObjId = tabAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        let children=nodeArray[i].childNodes;
        if(children){
          children.forEach(async element => {
            if(!(["#text","#comment"].includes(element.nodeName))){
              if(element.localName=="ng-template" && this.getElementAttrs(element,htmlData).find(a=>a.name=='matTabLabel')){
                tabAttr.push({name: 'matTabLabel',isBindable:false, value: true});
                let childd=element.childNodes;

                    let val:any=[];
                    await this.getChildrens(childd,val,htmlData);
                    if(val[0]){
                      matData.value[0].value.push(val[0]);
                    }

              }
              if(element.localName=="ng-template" && this.getElementAttrs(element,htmlData).find(a=>a.name=='matTabContent')){
                  let childd=element.childNodes;
                  tabAttr.push({name: 'matTabContent',isBindable:false, value: true});
                  childd.forEach(async element1=>{
                    if(!(["#text"].includes(element1.nodeName))){
                    let val:any=[];
                    await  this.getChildrens([element1],val,htmlData);
                    if(val[0]){
                      matData.value[1].value.push(val[0]);

                    }
                    }
                  })

              }
              if(element.localName!=="ng-template"){
               
                  let val:any=[];
                   await this.getChildrens([element],val,htmlData);
                  if(val[0]){
                    matData.value[1].value.push(val[0]);
                  }
                 
              

              }
            }
          });
        }
        this.setInputProperties(matData, tabAttr,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-tab-group') {
        let matData=this.widgetService.getObjFromNode(nodeArray[i].localName);
        matData.value=[];
        let tabGroupAttr=this.getElementAttrs(nodeArray[i],htmlData);
        tabGroupAttr.forEach(element=>{
          if(element.name=="matFormFieldColor"){
            element.name="color";
          }});
        const existingObjId = tabGroupAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        for(let j =0;j<nodeArray[i].children.length;j++){
          if(nodeArray[i].children[j].localName == 'mat-tab'){
            let matData=this.widgetService.getObjFromNode("mat-tab");
            let tabAttr = this.getElementAttrs(nodeArray[i].children[j], htmlData);
            const existingObjId = tabAttr.find(attr => attr.name === 'customId');
            let existingObj;
            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
             this.setInputProperties(matData,tabAttr,existingObj)
          }
        }
        this.setInputProperties(matData, tabGroupAttr,existingObj);
        let children=nodeArray[i].childNodes;
        if(children){
          children.forEach(element => {
            if(!(["#text","#comment"].includes(element.nodeName))){
              let val:any=[];
              this.getChildrens([element],val,htmlData);
              matData.value.push(val[0]);
            }
          });
        }
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'nav'){
        let matData=this.widgetService.getObjFromNode("mat-tab-group");
        matData.value=[];
        matData['tabOrNav']="tabNav";
        let navGroupAttr=this.getElementAttrs(nodeArray[i],htmlData);
        navGroupAttr=this.addStyleAttr(navGroupAttr,"TabNav")
        navGroupAttr=this.addClassAttr(navGroupAttr,"TabNav")
        navGroupAttr=this.addEventAttr(navGroupAttr,"TabNav")
        navGroupAttr=this.addGlobalAttr(navGroupAttr,"TabNav")
        navGroupAttr=this.addFlexAttr(navGroupAttr,"TabNav")
        navGroupAttr.forEach(element=>{
            if(element.name=="matFormFieldColor"){
              element.name="color";
            }
        });
        navGroupAttr.push({name: 'tabOrNav',isBindable:false, value: "tabNav"});
        const existingObjId = navGroupAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        this.setInputProperties(matData, navGroupAttr,existingObj);
        let children=nodeArray[i].childNodes;
        if(children){
          children.forEach(async element => {
            if(!(["#text","#comment"].includes(element.nodeName))){
              let val:any=[];
              await this.getChildrens([element],val,htmlData);
              matData.value.push(val[0]);
            }
          });
        }
        nodeToObj.push(matData);
        continue;

      }
      if(nodeArray[i].localName === 'mat-tab-nav-panel'){
        continue;
      }
      if(nodeArray[i].localName === 'a'){
        let matData=this.widgetService.getObjFromNode("mat-tab");
        matData['childType']='nav';
        let aAttr=this.getElementAttrs(nodeArray[i],htmlData);
        aAttr=this.addStyleAttr(aAttr,"Anchor")
        aAttr=this.addClassAttr(aAttr,"Anchor")
        aAttr=this.addEventAttr(aAttr,"Anchor")
        aAttr=this.addGlobalAttr(aAttr,"Anchor")
        aAttr=this.addFlexAttr(aAttr,"Anchor")
        if(nodeArray[i].innerHTML.indexOf('{{')>=0 && nodeArray[i].innerHTML.indexOf('}}')>=0){
          let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].innerHTML.indexOf('{{')+2,
          nodeArray[i].innerHTML.indexOf('}}'));
          aAttr.push({name: 'label', isBindable:true , value:simplifiedValue.replace(/^\s+|\s+$/g, '').trim()});
        }
        const existingObjId = aAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        this.setInputProperties(matData, aAttr,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-list') {
        nodeToObj.push(this.widgetService.getObjFromNode(nodeArray[i].localName));
        continue;
      }
      if(nodeArray[i].localName === 'mat-divider') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);

        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }

        this.setInputProperties(matData, attributes,existingObj);
        matData['height']= matData['height'] !== null ? matData.height : 25;
        matData['width']= matData['width'] !== null ? matData.width : 200;
        matData['backgroundcolor']= matData['backgroundcolor'] !== null ? matData.backgroundcolor : '#e8e8e8';
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName === 'mat-spinner' || nodeArray[i].localName === 'mat-progress-spinner') {
        
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }

        this.setInputProperties(matData, attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName === 'mat-icon' ) {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
       
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk,Number(existingObjId.value.trim()), 'value');
        }
        if(existingObj && existingObj.iconType){
          matData.iconType = existingObj.iconType;
          attributes.push({name:'iconType',isBindable:false,value:existingObj.iconType});
        }
        let attributes1;
        if(nodeArray[i].textContent.indexOf('{{')>=0 && nodeArray[i].textContent.indexOf('}}')>=0){
          let simplifiedValue = nodeArray[i].textContent.slice(nodeArray[i].textContent.indexOf('{{')+2,
          nodeArray[i].textContent.indexOf('}}'));
          attributes1 = [{name: 'icon',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

        }
        else{
          attributes1 = [{name: 'icon',isBindable:false, value: nodeArray[i].textContent.replace(/^\s+|\s+$/g, '').trim()}];

        }
        attributes = attributes.concat(attributes1);
        // if(nodeArray[i].innerHTML != '') {
        // attributes.push({'name': "icon", 'isBindable': false, 'value': nodeArray[i].innerHTML.replace(/[\n]/g,'')})
        // }
        this.setInputProperties(matData, attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === "mat-expansion-panel") {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName),
          child = nodeArray[i].childNodes;
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if (existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if (existingObj.lazyRendering) {
          matData.lazyRendering = existingObj.lazyRendering;
          matData.properties.find(atr => atr.changeableKey == 'lazyRendering').value = existingObj.properties.find(atr => atr.changeableKey == 'lazyRendering').value;
        }
        for (let j = 0; j < child.length; j++) {
          if (child[j].nodeName == '#text') {
            continue
          }
          if (child[j].nodeName == '#comment') {

            matData.value[0].value.push({ type: child[j].nodeName, localName: child[j].nodeName, nodeName: child[j].nodeName, nodeValue: child[j].nodeValue });

            continue
          }
          if (child[j].localName === "mat-expansion-panel-header") {

            if (child[j].childNodes && child[j].childNodes.length && child[j].childNodes.length > 0) {
              //handle title and subtitle here
              let childd = child[j].childNodes;
              for (let index = 0; index < childd.length; index++) {
                const element = childd[index];
                if (element.nodeName == '#text') {
                  continue;
                }
                if (element.nodeName == '#comment') {
                  matData.value[2].value.push({ type: element.nodeName, localName: element.nodeName, nodeName: element.nodeName, nodeValue: element.nodeValue });

                  continue;
                }
                if (element.localName === "mat-panel-title") {
                  matData['matPanelTitle'] = element.innerHTML;
                  //if it has {{}} then it is binded
                  let attributes1;
                  if (element.innerHTML.indexOf('{{') >= 0 && element.innerHTML.indexOf('}}') >= 0) {
                    let simplifiedValue = element.innerHTML.slice(element.innerHTML.indexOf('{{') + 2,
                      element.innerHTML.indexOf('}}')).trim();
                    attributes1 = [{ name: 'matPanelTitle', isBindable: true, value: simplifiedValue }];

                  }
                  else {
                    attributes1 = [{ name: 'matPanelTitle', isBindable: false, value: element.innerHTML }];

                  }
                  attributes1 = attributes1.concat([...this.getElementAttrs(element, htmlData) as []]);
                  attributes1 = this.addStyleAttr(attributes1, 'PanelTitle');
                  attributes1 = this.addClassAttr(attributes1, 'PanelTitle');
                  attributes1 = this.addEventAttr(attributes1, 'PanelTitle');
                  attributes1 = this.addGlobalAttr(attributes1, 'PanelTitle');
                  attributes1 = this.addFlexAttr(attributes1, 'PanelTitle');
                  this.setInputProperties(matData, attributes1, existingObj)
                }
                else if (element.localName === "mat-panel-description") {
                  matData['matPanelDescription'] = element.innerHTML;
                  let attributes2;
                  if (element.innerHTML.indexOf('{{') >= 0 && element.innerHTML.indexOf('}}') >= 0) {
                    let simplifiedValue = element.innerHTML.slice(element.innerHTML.indexOf('{{') + 2,
                      element.innerHTML.indexOf('}}')).trim();
                    attributes2 = [{ name: 'matPanelDescription', isBindable: true, value: simplifiedValue }];

                  }
                  else {
                    attributes2 = [{ name: 'matPanelDescription', isBindable: false, value: element.innerHTML }];

                  }
                  attributes2 = attributes2.concat([...this.getElementAttrs(element, htmlData) as []]);
                  attributes2 = this.addStyleAttr(attributes2, 'PanelDescription');
                  attributes2 = this.addClassAttr(attributes2, 'PanelDescription');
                  attributes2 = this.addEventAttr(attributes2, 'PanelDescription');
                  attributes2 = this.addGlobalAttr(attributes2, 'PanelDescription');
                  attributes2 = this.addFlexAttr(attributes2, 'PanelDescription');
                  this.setInputProperties(matData, attributes2, existingObj)
                }

              }

            }
            let headerAttr = this.getElementAttrs(child[j], htmlData);
            headerAttr = this.addStyleAttr(headerAttr, 'PanelHeader');
            headerAttr = this.addClassAttr(headerAttr, 'PanelHeader');
            headerAttr = this.addEventAttr(headerAttr, 'PanelHeader');
            headerAttr = this.addGlobalAttr(headerAttr, 'PanelHeader');
            headerAttr = this.addFlexAttr(headerAttr, 'PanelHeader');
            this.setInputProperties(matData, headerAttr, existingObj);
            let childd1: any = [];
            let childd = child[j].childNodes;
            let headerObj = this.widgetService.getObjFromNode(child[j].localName);

            for (let index = 0; index < childd.length; index++) {
              const element = childd[index];
              if (!["mat-panel-title", "mat-panel-description"].includes(element.localName)) {
                childd1.push(element);
              }
            }
            if (childd1.length) {
              headerObj.value = await this.getChildrens(childd1, headerObj.value, htmlData);
            }

            matData.value[2] = headerObj;
          }
          else if (child[j].localName === "ng-template") {
            let childd = [];
            childd = (child[j].childNodes);

            for (let i = 0; i < childd.length; i++) {
              let val = [];
              val = await this.getChildrens(childd[i], val, htmlData);
              matData.value[0].value.push(val[0]);
            }
            this.setInputProperties(matData, this.getElementAttrs(child[j], htmlData), existingObj)
          }
          else if (child[j].localName === "mat-action-row") {
            let attr = this.getElementAttrs(child[j], htmlData);
            let rowObj = await this.widgetService.getObjFromNode(child[j].localName);
            let childChildren = child[j].childNodes;
            if (childChildren.length) {
              rowObj.value = await this.getChildrens(childChildren, rowObj.value, htmlData);
            }
            matData.value[1] = rowObj;
            attr = this.addStyleAttr(attr, 'PanelActions');
            attr = this.addClassAttr(attr, 'PanelActions');
            attr = this.addEventAttr(attr, 'PanelActions');
            attr = this.addGlobalAttr(attr, 'PanelActions');
            attr = this.addFlexAttr(attr, 'PanelActions');
            this.setInputProperties(matData, attr, existingObj)
            // await this.setInputProperties(matData,attr,null);
          }
          else if (child[j].localName !== "ng-template") {
            //content
            let contentObj = await this.widgetService.getObjFromNode('contentPanel');
            //  let childChildren = child[j];
            let childd = [];
            childd.push(child[j]);
            let val = [];
            if (childd.length) {
              val = await this.getChildrens(childd, val, htmlData);
            }
            matData.value[0].value.push(val[0]);
            this.setInputProperties(matData, this.getElementAttrs(child[j].localName, htmlData), existingObj)
          }

        }
        let expAttr = this.getExpAttributes(nodeArray[i],htmlData)
        this.setInputProperties(matData, attributes.concat(expAttr), existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-accordion') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName),
        child = nodeArray[i].childNodes;
        let attributes = this.getElementAttrs(nodeArray[i],htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        for(let j=0; j<child.length; j++) {
          if(child[j].nodeName=="#text"){
            continue;
          }
          if(child[j].nodeName=="#comment"){
            matData.value.push({type:child[j].nodeName,localName:child[j].nodeName,nodeName:child[j].nodeName,nodeValue:child[j].nodeValue});

            continue;
          }
          let childObj = this.widgetService.getObjFromNode(child[j].localName);
          let childChildren=[];
          childChildren.push(child[j]);
          let val=[];
          if(childChildren.length){
            val= await this.getChildrens(childChildren, val, htmlData);
          }
          matData.value.push(val[0]);
        }
        this.setInputProperties(matData,attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if( nodeArray[i].localName==='mat-sidenav-container'){
        let matData = await this.widgetService.getObjFromNode(nodeArray[i].localName);
        let children = nodeArray[i].childNodes, containerAttr=[];
        containerAttr = this.getElementAttrs(nodeArray[i],htmlData);
        let Attr = this.getElementAttrs(nodeArray[i],htmlData).filter(a=>['class','style'].includes(a.name));
        let attributes = this.addStyleAttr(Attr,'SideNav');
         attributes = this.addClassAttr(Attr,'SideNav');
        let allAttr=attributes;
        const existingObjId = containerAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        containerAttr.push({name:'sideNavOrDrawer',isBindable:false,value:'sideNav'});
        containerAttr.push({name:'container',isBindable:false,value:'container'});
        let contentObj = await this.widgetService.getObjFromNode("mat-sidenav-content");
        matData.value[0]=contentObj;
        
        for (let i=0; i < children.length; i++) {
          let child = children[i];
          if(child.nodeName=="#comment"){
            matData.value[0].value.push({type:child.nodeName,localName:child.nodeName,nodeName:child.nodeName,nodeValue:child.nodeValue});
            continue;
          }
          if(child.nodeName=="#text"){
            continue;
          }
          if(!["mat-sidenav","mat-sidenav-content"].includes(child.localName)){
            //deal with simple  here
            matData['addSideNavContent'] = false;
            let childd=[];
            childd.push(child);
            let val=[];
            if (childd.length) {
                val= await this.getChildrens(childd, val, htmlData);
            }
            // cardContentObj.value = await this.getChildrens(child, matData.value[0], htmlData);
            matData.value[0].value.push(val[0]);
          }
          else if (child.localName === 'mat-sidenav') {
            let attr=this.getElementAttrs(child,htmlData);
            if(attr.find(at=>at.name==="position").value==="start"){
              //its first nav
              let attr1=this.getElementAttrsLeft(child,htmlData);
              let attributes = this.addStyleAttr(attr1,'SideNavLeft');
               attributes = this.addClassAttr(attr1,'SideNavLeft');
               attributes = this.addEventAttr(attr1,'SideNavLeft');
               attributes = this.addGlobalAttr(attr1,'SideNavLeft');
               attributes = this.addFlexAttr(attr1,'SideNavLeft');
              allAttr=allAttr.concat(attributes);
              let leftObj = await this.widgetService.getObjFromNode(child.localName+'left');
              matData['addSideNavLeft'] = true;
              let childChildren = child.childNodes;
              if (childChildren.length) {
                leftObj.value = await this.getChildrens(childChildren, leftObj.value, htmlData);
              }
              matData.value[1]=leftObj;
              for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
                if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavLeft') {
                  matData.properties[matPropInd].value = true;
                }
              }
              await this.setInputProperties(matData,attr1,existingObj);
          
            }
            else if(attr.find(at=>at.name==="position").value==="end"){
              //its second nav
              let rightObj = await this.widgetService.getObjFromNode(child.localName+'right');
              let attr1=this.getElementAttrsRight(child,htmlData);
              let attr2=this.getElementAttrsRight(child,htmlData);
              let attributes = this.addStyleAttr(attr2,'SideNavRight');
               attributes = this.addClassAttr(attr2,'SideNavRight');
               attributes = this.addEventAttr(attr2,'SideNavRight');
               attributes = this.addGlobalAttr(attr2,'SideNavRight');
               attributes = this.addFlexAttr(attr2,'SideNavRight');
              allAttr=allAttr.concat(attributes)
              matData['addSideNavRight'] = true;
              let childChildren = child.childNodes;
              if (childChildren.length) {
                rightObj.value = await this.getChildrens(childChildren, rightObj.value, htmlData);
              }
              matData.value[2]=rightObj;
              for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
                if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavRight') {
                  matData.properties[matPropInd].value = true;
                }
              }
              await this.setInputProperties(matData,attr1,existingObj);
            }
          }
          else if (child.localName === 'mat-sidenav-content') {
            let attr1=this.getElementAttrs(child,htmlData);
            let attr2=this.getElementAttrs(child,htmlData);
            let attributes = this.addStyleAttr(attr2,'SideNavContent');
            attributes = this.addClassAttr(attr2,'SideNavContent');
            attributes = this.addEventAttr(attr2,'SideNavContent');
            attributes = this.addGlobalAttr(attr2,'SideNavContent');
            attributes = this.addFlexAttr(attr2,'SideNavContent');
            allAttr=allAttr.concat(attributes);
            attr1.forEach(element => {
              if(element.name.includes('fx')){
                element.name=this.splitFlexPropsCard(element.name,'Content')
              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Content';
              }
              
            });
            let contentObj = await this.widgetService.getObjFromNode(child.localName);
            matData['addSideNavContent'] = true;
            // matData['container']='content';

            let childChildren = child.childNodes;
            if (childChildren.length) {
              contentObj.value = await this.getChildrens(childChildren, contentObj.value, htmlData);
            }
            matData.value[0]=contentObj;
            for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
              if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavContent') {
                matData.properties[matPropInd].value = true;
              }
            }
            await this.setInputProperties(matData,attr1,existingObj);
          
          }
        }
        await this.setInputProperties(matData,allAttr,existingObj);
        await this.setInputProperties(matData,containerAttr,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if( nodeArray[i].localName==='mat-drawer-container'){
        let matData = await this.widgetService.getObjFromNode('mat-sidenav-container');
        let children = nodeArray[i].childNodes, containerAttr=[];
        containerAttr = this.getElementAttrs(nodeArray[i],htmlData);
        let Attr = this.getElementAttrs(nodeArray[i],htmlData);
            Attr = this.addStyleAttr(Attr,'Drawer');
            Attr = this.addClassAttr(Attr,'Drawer');
            Attr = this.addEventAttr(Attr,'Drawer');
            Attr = this.addGlobalAttr(Attr,'Drawer');
            Attr = this.addFlexAttr(Attr,'Drawer');
           let allAttr=Attr;
           const existingObjId = containerAttr.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        containerAttr.push({name:'sideNavOrDrawer',isBindable:false,value:'drawer'});
        containerAttr.push({name:'container',isBindable:false,value:'container'});
        let contentObj = await this.widgetService.getObjFromNode("mat-sidenav-content");
        matData.value[0]=contentObj;
        for (let i=0; i < children.length; i++) {
          let child = children[i];
          if(child.nodeName=="#comment"){
            matData.value[0].value.push({type:child.nodeName,localName:child.nodeName,nodeName:child.nodeName,nodeValue:child.nodeValue});
            continue;
          }
          if(child.nodeName=="#text"){
            continue;
          }
          if(!["mat-drawer","mat-drawer-content"].includes(child.localName)){
            //deal with simple  here
            matData['addSideNavContent'] = false;
            // matData['container']='container';
            let childd=[];
            childd.push(child);
            let val=[];
            if (childd.length) {
                val= await this.getChildrens(childd, val, htmlData);
            }
            // cardContentObj.value = await this.getChildrens(child, matData.value[0], htmlData);
            matData.value[0].value.push(val[0]);
          }
          else if (child.localName === 'mat-drawer') {
            let attr=this.getElementAttrs(child,htmlData);
            if(attr.find(at=>at.name==="position").value==="start"){
              //its first nav
              let attr1=this.getElementAttrsLeft(child,htmlData);
              let attr2=this.getElementAttrsLeft(child,htmlData);
            let attributes = this.addStyleAttr(attr2,'DrawerLeft');
             attributes = this.addClassAttr(attr2,'DrawerLeft');
             attributes = this.addEventAttr(attr2,'DrawerLeft');
             attributes = this.addGlobalAttr(attr2,'DrawerLeft');
             attributes = this.addFlexAttr(attr2,'DrawerLeft');
            allAttr=allAttr.concat(attributes);

              let leftObj = await this.widgetService.getObjFromNode('mat-sidenavleft');
              matData['addSideNavLeft'] = true;
              let childChildren = child.childNodes;
              if (childChildren.length) {
                leftObj.value = await this.getChildrens(childChildren, leftObj.value, htmlData);
              }
              matData.value[1]=leftObj;
              for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
                if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavLeft') {
                  matData.properties[matPropInd].value = true;
                }
              }
              await this.setInputProperties(matData,attr1,existingObj);
          
            }
            else if(attr.find(at=>at.name==="position").value==="end"){
              //its second nav
              let rightObj = await this.widgetService.getObjFromNode('mat-sidenavright');
              let attr1=this.getElementAttrsRight(child,htmlData);
              let attr2=this.getElementAttrsRight(child,htmlData);
            let attributes = this.addStyleAttr(attr2,'DrawerRight');
            attributes = this.addClassAttr(attributes,'DrawerRight');
            attributes = this.addEventAttr(attributes,'DrawerRight');
            attributes = this.addGlobalAttr(attributes,'DrawerRight');
            attributes = this.addFlexAttr(attributes,'DrawerRight');
            allAttr=allAttr.concat(attributes);
              matData['addSideNavRight'] = true;
              let childChildren = child.childNodes;
              if (childChildren.length) {
                rightObj.value = await this.getChildrens(childChildren, rightObj.value, htmlData);
              }
              matData.value[2]=rightObj;
              for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
                if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavRight') {
                  matData.properties[matPropInd].value = true;
                }
              }
              await this.setInputProperties(matData,attr1,existingObj);
            }
          }
          else if (child.localName === 'mat-drawer-content') {
            let attr1=this.getElementAttrs(child,htmlData);
            let attr2=this.getElementAttrs(child,htmlData);
            let attributes = this.addStyleAttr(attr2,'DrawerContent')
            attributes = this.addClassAttr(attr2,'DrawerContent');
            attributes = this.addEventAttr(attr2,'DrawerContent');
            attributes = this.addGlobalAttr(attr2,'DrawerContent');
            attributes = this.addFlexAttr(attr2,'DrawerContent');
            allAttr=allAttr.concat(attributes);
            attr1.forEach(element => {
              if(element.name.includes('fx')){
                element.name=this.splitFlexPropsCard(element.name,'Content')
              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Content';
              }
              
            });
            let contentObj = await this.widgetService.getObjFromNode('mat-sidenav-content');
            matData['addSideNavContent'] = true;
            // matData['container']='content';

            let childChildren = child.childNodes;
            if (childChildren.length) {
              contentObj.value = await this.getChildrens(childChildren, contentObj.value, htmlData);
            }
            matData.value[0]=contentObj;
            for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
              if (matData.properties[matPropInd]['changeableKey'] === 'addSideNavContent') {
                matData.properties[matPropInd].value = true;
              }
            }
            await this.setInputProperties(matData,attr1,existingObj);
          
          }
        }
        await this.setInputProperties(matData,allAttr,existingObj);
        await this.setInputProperties(matData,containerAttr,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-card') {
       let allAttr=this.getElementAttrs(nodeArray[i],htmlData)
        let matData = await this.widgetService.getObjFromNode(nodeArray[i].localName);
        let children = nodeArray[i].childNodes;
         let propEle = [];
        let cardAttr=[];
        cardAttr=this.getElementAttrs(nodeArray[i],htmlData);
        let existingObj;
        const existingObjId = cardAttr.find(attr => attr.name === 'customId');

        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        let cardContentObj1 = await this.widgetService.getObjFromNode("mat-card-content");
        matData.value[0]=cardContentObj1;
        for (let i=0; i < children.length; i++) {
          let child = children[i];
          if(child.nodeName=="#comment"){
            matData.value[0].value.push({type:child.nodeName,localName:child.nodeName,nodeName:child.nodeName,nodeValue:child.nodeValue});
            continue;
          }
          if(child.nodeName=="#text"){
            continue;
          }
          if(!["mat-card-header","mat-card-content","mat-card-actions","mat-card-footer","mat-card-title-group"].includes(child.localName)){
            if(child.localName=="img" && this.getElementAttrs(child,htmlData).find(attr=>['mat-card-image','mat-card-md-image','mat-card-sm-image','mat-card-lg-image','mat-card-xl-image'].includes(attr.name))){
              let attr=this.getElementAttrs(child,htmlData);
              attr.forEach(element => {
                if(element.name=='mat-card-md-image'){
                  element.name='headerDirectiveCardImage';
                  element.value='md';
                }
               else if(element.name=='mat-card-sm-image'){
                  element.name='headerDirectiveCardImage';
                  element.value='sm';
                }
               else if(element.name=='mat-card-lg-image'){
                  element.name='headerDirectiveCardImage';
                  element.value='lg';
                }
               else if(element.name=='mat-card-xl-image'){
                  element.name='headerDirectiveCardImage';
                  element.value='xl';
                }
               else if(element.name=='mat-card-image'){
                  element.name='headerDirectiveCardImage';
                  element.value=' ';
                }
              });
              let src = attr.filter(item => {
                return item.name === 'src'
              });
              let alt = attr.filter(item => {
                return item.name === 'alt'
              });
              attr.forEach(element => {
                if(['src','alt'].includes(element.name)){
                  element.name=element.name+'CardImage'
                }
              });
              let valueSrc = src ? (src.length ? src[0].value : null) : null;
              let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
              matData['srcCardImage'] = valueSrc;
              matData['altCardImage'] = valueAlt;
              attr=this.addClassAttr(attr,'CardImage');
              attr=this.addStyleAttr(attr,'CardImage');
              attr=this.addEventAttr(attr,'CardImage');
              attr=this.addGlobalAttr(attr,'CardImage');
              attr=this.addFlexAttr(attr,'CardImage');
              attr.push({name:'directiveImg',value:true,bindable:false});
              attr.push({name:'src',value:valueSrc,bindable:true});
              attr.push({name:'headerOrGroup',value:'header',bindable:false});
              allAttr=allAttr.concat(attr);
              continue;
            }
            //deal with simple card here
            matData['addContent'] = false;
            let childd=[];
            childd.push(child);
            let val=[];
            if (childd.length) {
                val= await this.getChildrens(childd, val, htmlData);
            }
            // cardContentObj.value = await this.getChildrens(child, matData.value[0], htmlData);
            matData.value[0].value.push(val[0]);
          }
          if (child.localName === 'mat-card-header') {
            let childChildren = child.childNodes;
            let attr=this.getElementAttrs(child,htmlData);
            let attributes =this.getElementAttrs(child,htmlData)
            attributes=this.addStyleAttr(attributes,'Header');
            attributes=this.addClassAttr(attributes,'Header');
            attributes=this.addEventAttr(attributes,'Header');
            attributes=this.addGlobalAttr(attributes,'Header');
            attributes=this.addFlexAttr(attributes,'Header');
            allAttr=allAttr.concat(attributes);
            attr.forEach(element => {
              if(element.name.includes('fx')){
              
                element.name=this.splitFlexPropsCard(element.name,'Header');
              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Header';
              }
            });
            let existingObj;
            const existingObjId = cardAttr.find(attr => attr.name === 'customId');

            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            if(existingObj){
              matData['addHeader'] = existingObj['addHeader'];
              let existingIndex = matData.properties.findIndex(prop=>prop.name === "addHeader");
              let matdataIndex = matData.properties.findIndex(prop=>prop.name==="addHeader");
              matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
            }
            // propEle.push({changeableKey: 'addHeader', value: true});
            for (let j=0; j<childChildren.length; j++) {
              if(childChildren[j].nodeName=="#text"){
                continue;
              }
              if (childChildren[j].localName === 'img' && this.getElementAttrs(childChildren[j], htmlData).find(attr=>attr.name==="mat-card-avatar")) {
                let imgArrtribute = await this.getElementAttrs(childChildren[j], htmlData);
                let imgArr = await this.getElementAttrs(childChildren[j], htmlData);

                let src = imgArrtribute.filter(item => {
                  return item.name === 'src'
                });
                let alt = imgArrtribute.filter(item => {
                  return item.name === 'alt'
                });
                let valueSrc = src ? (src.length ? src[0].value : null) : null;
                let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
                matData['srcAvatar'] = valueSrc;
                matData['altAvatar'] = valueAlt;
                propEle.push({changeableKey: 'srcAvatar', value: valueSrc});
                propEle.push({changeableKey: 'altAvatar', value: valueAlt});
            let attributes = this.addStyleAttr(imgArr,'Avatar');
             attributes = this.addEventAttr(imgArr,'Avatar');
             attributes = this.addGlobalAttr(imgArr,'Avatar');
             attributes = this.addFlexAttr(imgArr,'Avatar');
             attributes.push({name: 'cardAvatar', value: valueSrc});
            allAttr=allAttr.concat(attributes);
              } 
              else if (childChildren[j].localName === 'mat-card-title') {
                propEle.push({changeableKey: 'cardTitle', value: childChildren[j].innerHTML});
                matData['cardTitle'] = childChildren[j].innerHTML;
                let attr=this.getElementAttrs(childChildren[j],htmlData);
                let attributes = this.addStyleAttr(attr,'Title');
                 attributes = this.addClassAttr(attr,'Title');
                 attributes = this.addEventAttr(attr,'Title');
                 attributes = this.addGlobalAttr(attr,'Title');
                 attributes = this.addFlexAttr(attr,'Title');
                allAttr=allAttr.concat(attributes);
              } 
              else if (childChildren[j].localName === 'mat-card-subtitle') {
                propEle.push({changeableKey: 'cardSubtitle', value: childChildren[j].innerHTML});
                matData['cardSubtitle'] = childChildren[j].innerHTML;
                let attr=this.getElementAttrs(childChildren[j],htmlData);
                let attributes = this.addStyleAttr(attr,'SubTitle');
                 attributes = this.addClassAttr(attr,'SubTitle');
                 attributes = this.addEventAttr(attr,'SubTitle');
                 attributes = this.addGlobalAttr(attr,'SubTitle');
                 attributes = this.addFlexAttr(attr,'SubTitle');
                allAttr=allAttr.concat(attributes);
              }
              propEle = propEle.concat([...this.getElementAttrs(childChildren[j],htmlData) as []])
            }
            for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
              for (let propEleInd=0;propEleInd<propEle.length; propEleInd++) {
                if (propEle[propEleInd]['changeableKey'] === matData.properties[matPropInd]['changeableKey']) {
                  matData.properties[matPropInd].value = propEle[propEleInd].value;
                }
              }
            }
            let cardContentObj = await this.widgetService.getObjFromNode(child.localName);
            let childChildren1 = child.childNodes;
            // let old=childChildren1.splice(0,3);
            let childd:any=[];
            for (let index = 0; index < childChildren1.length; index++) {
              const element = childChildren1[index];
              if(!["img","mat-card-title","mat-card-subtitle"].includes(element.localName) ){
                childd.push(element);
              }
              else if(element.localName==="img" && !this.getElementAttrs(element, htmlData).find(attr=>attr.name==="mat-card-avatar")){
                childd.push(element);
              }
              
            }
            if (childd.length) {
              cardContentObj.value = await this.getChildrens(childd, cardContentObj.value, htmlData);
            }
            matData.value[3]=cardContentObj;
            await this.setInputProperties(matData,attr,existingObj);

          } 
          else if (child.localName === 'mat-card-title-group') {
           let childChildren = child.childNodes;
           let attr=this.getElementAttrs(child,htmlData);
           let attr1=this.getElementAttrs(child,htmlData);
           let attributes = this.addStyleAttr(attr1,'Group');
            attributes = this.addClassAttr(attr1,'Group');
            attributes = this.addEventAttr(attr1,'Group');
            attributes = this.addGlobalAttr(attr1,'Group');
            attributes = this.addFlexAttr(attr1,'Group');
           allAttr=allAttr.concat(attributes);
           attr.forEach(element => {
             if(element.name.includes('fx')){
             
               element.name=this.splitFlexPropsCard(element.name,'Group');
             }
             
             if(element.name.includes('fx') &&
             !element.name.includes('Xs') && 
             !element.name.includes('Sm') &&
             !element.name.includes('Md') &&
             !element.name.includes('Lg') &&
             !element.name.includes('Xl') 
             ){
               element.name = element.name+'Group';
             }
           });
           let existingObj;
           const existingObjId = cardAttr.find(attr => attr.name === 'customId');

           if(existingObjId) {
             existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
           }
           if(existingObj){
             matData['addTitleGroup'] = existingObj['addTitleGroup'];
             let existingIndex = matData.properties.findIndex(prop=>prop.name === "addTitleGroup");
             let matdataIndex = matData.properties.findIndex(prop=>prop.name==="addTitleGroup");
             matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
           }
           for (let j=0; j<childChildren.length; j++) {
            if(childChildren[j].nodeName=="#text"){
              continue;
            }
            
             if (childChildren[j].localName === 'img' && this.getElementAttrs(childChildren[j], htmlData).find(attr=>attr.name==="mat-card-md-image")) {
               let imgArrtribute = await this.getElementAttrs(childChildren[j], htmlData);
               let src = imgArrtribute.filter(item => {
                 return item.name === 'src'
               });
               let alt = imgArrtribute.filter(item => {
                 return item.name === 'alt'
               });
               let directive = imgArrtribute.filter(item => {
                 return item.name === 'mat-card-md-image'
               });
               let valueSrc = src ? (src.length ? src[0].value : null) : null;
               let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
               let valueDirective = directive ? (directive.length ? 'md' : null) : null;
               matData['groupDirectiveGroupImage'] = valueDirective;
               matData['srcGroupImage'] = valueSrc;
               matData['altGroupImage'] = valueAlt;
               propEle.push({changeableKey: 'srcGroupImage', value: valueSrc},{changeableKey: 'altGroupImage', value: valueAlt},{changeableKey: 'groupDirectiveGroupImage', value: valueDirective});
               let attr=this.getElementAttrs(childChildren[j],htmlData);
               let attributes = this.addStyleAttr(attr,'GroupImage');
                attributes = this.addClassAttr(attr,'GroupImage');
                attributes = this.addEventAttr(attr,'GroupImage');
                attributes = this.addGlobalAttr(attr,'GroupImage');
                attributes = this.addFlexAttr(attr,'GroupImage');
                attributes.push({name: 'srcGroup', value: valueSrc})
               allAttr=allAttr.concat(attributes);
              }
             if (childChildren[j].localName === 'img' && this.getElementAttrs(childChildren[j], htmlData).find(attr=>attr.name==="mat-card-sm-image")) {
               let imgArrtribute = await this.getElementAttrs(childChildren[j], htmlData);
               let src = imgArrtribute.filter(item => {
                 return item.name === 'src'
               });
               let alt = imgArrtribute.filter(item => {
                 return item.name === 'alt'
               });
               let directive = imgArrtribute.filter(item => {
                 return item.name === 'mat-card-sm-image'
               });
               let valueSrc = src ? (src.length ? src[0].value : null) : null;
               let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
               let valueDirective = directive ? (directive.length ? 'sm' : null) : null;
               matData['groupDirectiveGroupImage'] = valueDirective;
               matData['srcGroupImage'] = valueSrc;
               propEle.push({changeableKey: 'srcGroupImage', value: valueSrc},{changeableKey: 'altGroupImage', value: valueAlt},{changeableKey: 'groupDirectiveGroupImage', value: valueDirective});
               let attr=this.getElementAttrs(childChildren[j],htmlData)
               let attributes = this.addStyleAttr(attr,'GroupImage');
                attributes = this.addClassAttr(attr,'GroupImage');
                attributes = this.addEventAttr(attr,'GroupImage');
                attributes = this.addGlobalAttr(attr,'GroupImage');
                attributes = this.addFlexAttr(attr,'GroupImage');
               allAttr=allAttr.concat(attributes);
             }
             if (childChildren[j].localName === 'img' && this.getElementAttrs(childChildren[j], htmlData).find(attr=>attr.name==="mat-card-lg-image")) {
               let imgArrtribute = await this.getElementAttrs(childChildren[j], htmlData);
               let src = imgArrtribute.filter(item => {
                 return item.name === 'src'
               });
               let directive = imgArrtribute.filter(item => {
                 return item.name === 'mat-card-lg-image'
               });
              let alt = imgArrtribute.filter(item => {
                return item.name === 'alt'
              });
              let valueSrc = src ? (src.length ? src[0].value : null) : null;
              let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
              matData['srcAvatar'] = valueSrc;
              matData['altAvatar'] = valueAlt;
               let valueDirective = directive ? (directive.length ? 'lg' : null) : null;
               matData['groupDirectiveGroupImage'] = valueDirective;
               matData['srcGroupImage'] = valueSrc;
               matData['altGroupImage'] = valueAlt;
               propEle.push({changeableKey: 'srcGroupImage', value: valueSrc},{changeableKey: 'altGroupImage', value: valueAlt},{changeableKey: 'groupDirectiveGroupImage', value: valueDirective});
               let attr=this.getElementAttrs(childChildren[j],htmlData);
               let attributes = this.addStyleAttr(attr,'GroupImage');
                attributes = this.addClassAttr(attr,'GroupImage');
                attributes = this.addEventAttr(attr,'GroupImage');
                attributes = this.addGlobalAttr(attr,'GroupImage');
                attributes = this.addFlexAttr(attr,'GroupImage');
               allAttr=allAttr.concat(attributes);
              }
             if (childChildren[j].localName === 'img' && this.getElementAttrs(childChildren[j], htmlData).find(attr=>attr.name==="mat-card-xl-image")) {
               let imgArrtribute = await this.getElementAttrs(childChildren[j], htmlData);
               let src = imgArrtribute.filter(item => {
                 return item.name === 'src'
               });
               let alt = imgArrtribute.filter(item => {
                 return item.name === 'alt'
               });
               let directive = imgArrtribute.filter(item => {
                 return item.name === 'mat-card-xl-image'
               });
               let valueSrc = src ? (src.length ? src[0].value : null) : null;
               let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;
               let valueDirective = directive ? (directive.length ? 'xl' : null) : null;
               matData['groupDirectiveGroupImage'] = valueDirective;
               matData['srcGroupImage'] = valueSrc;
               matData['altGroupImage'] = valueAlt;
               propEle.push({changeableKey: 'srcGroupImage', value: valueSrc},{changeableKey: 'altGroupImage', value: valueAlt},{changeableKey: 'groupDirectiveGroupImage', value: valueDirective});
               let attr=this.getElementAttrs(childChildren[j],htmlData);
               let attributes = this.addStyleAttr(attr,'GroupImage');
                attributes = this.addClassAttr(attr,'GroupImage');
                attributes = this.addEventAttr(attr,'GroupImage');
                attributes = this.addGlobalAttr(attr,'GroupImage');
                attributes = this.addFlexAttr(attr,'GroupImage');
               allAttr=allAttr.concat(attributes);
              }
          
             else if (childChildren[j].localName === 'mat-card-title') {
               propEle.push({changeableKey: 'cardGroupTitle', value: childChildren[j].innerHTML});
               matData['cardGroupTitle'] = childChildren[j].innerHTML;
               let attr=this.getElementAttrs(childChildren[j],htmlData);
                let attributes = this.addStyleAttr(attr,'Title');
                attributes = this.addClassAttr(attributes,'Title');
                attributes = this.addEventAttr(attributes,'Title');
                attributes = this.addGlobalAttr(attributes,'Title');
                attributes = this.addFlexAttr(attributes,'Title');
                allAttr=allAttr.concat(attributes);
             } 
             else if (childChildren[j].localName === 'mat-card-subtitle') {
               propEle.push({changeableKey: 'cardGroupSubTitle', value: childChildren[j].innerHTML});
               matData['cardGroupSubTitle'] = childChildren[j].innerHTML;
               let attr=this.getElementAttrs(childChildren[j],htmlData);
               let attributes = this.addStyleAttr(attr,'SubTitle');
               attributes = this.addClassAttr(attributes,'SubTitle');
               attributes = this.addEventAttr(attributes,'SubTitle');
               attributes = this.addGlobalAttr(attributes,'SubTitle');
               attributes = this.addFlexAttr(attributes,'SubTitle');
               allAttr=allAttr.concat(attributes);
             }
             propEle = propEle.concat([...this.getElementAttrs(childChildren[j],htmlData) as []])
           }
           for(let matPropInd=0; matPropInd<matData.properties.length; matPropInd++) {
             for (let propEleInd=0;propEleInd<propEle.length; propEleInd++) {
               if (propEle[propEleInd]['changeableKey'] === matData.properties[matPropInd]['changeableKey']) {
                 matData.properties[matPropInd].value = propEle[propEleInd].value;
               }
             }
           }
           let cardContentObj = await this.widgetService.getObjFromNode(child.localName);
           let childChildren1 = child.childNodes;
           let childd:any=[];
           for (let index = 0; index < childChildren1.length; index++) {
             const element = childChildren1[index];
             if(!["img","mat-card-title","mat-card-subtitle"].includes(element.localName) ){
               childd.push(element);
             }
           }
           if (childd.length) {
             cardContentObj.value = await this.getChildrens(childd, cardContentObj.value, htmlData);
           }
           matData.value[4]=cardContentObj;
           await this.setInputProperties(matData,attr,existingObj);
          }
         
          else if(child.localName === 'img' && this.getElementAttrs(child, htmlData).find(attr => attr.name === 'directiveImg')) {
            let imgArrtribute = await this.getElementAttrs(child, htmlData);
            let existingObj;
            let attr=this.getElementAttrs(child,htmlData);
            const existingObjId = cardAttr.find(attr => attr.name === 'customId');

            if(existingObjId) {
            existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            if(existingObj){
              matData['directiveImg'] = existingObj['directiveImg'];
              let existingIndex = matData.properties.findIndex(prop=>prop.name === "directiveImg");
              let matdataIndex = matData.properties.findIndex(prop=>prop.name==="directiveImg");
              matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
            }
            let src = imgArrtribute.filter(item => {
              return item.name === 'src'
            });
            let alt = imgArrtribute.filter(item => {
              return item.name === 'alt'
            });

            let valueSrc = src ? (src.length ? src[0].value : null) : null;
            let valueAlt = alt ? (alt.length ? alt[0].value : null) : null;

            matData['srcCardImage'] = valueSrc;
            matData['altCardImage']= valueAlt;

            propEle.push({changeableKey: 'srcCardImage', value: valueSrc}, {changeableKey: 'altCardImage', value: valueAlt});
            attr=this.addClassAttr(attr,'CardImage');
            attr=this.addStyleAttr(attr,'CardImage');
            attr=this.addEventAttr(attr,'CardImage');
            attr=this.addGlobalAttr(attr,'CardImage');
            attr=this.addFlexAttr(attr,'CardImage');
            await this.setInputProperties(matData,attr,existingObj);
          }
          else if (child.localName === 'mat-card-content') {
            let attr=this.getElementAttrs(child,htmlData);
            let attr1=this.getElementAttrs(child,htmlData);
                let attributes = this.addStyleAttr(attr1,'Content');
                attributes = this.addClassAttr(attributes,'Content');
                attributes = this.addEventAttr(attributes,'Content');
                attributes = this.addGlobalAttr(attributes,'Content');
                attributes = this.addFlexAttr(attributes,'Content');
                allAttr=allAttr.concat(attributes);
            attr.forEach(element => {
              if(element.name.includes('fx')){
                element.name=this.splitFlexPropsCard(element.name,'Content')
 
              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Content';
              }
              
            });
            let cardContentObj = await this.widgetService.getObjFromNode(child.localName);
            let existingObj;
            const existingObjId = cardAttr.find(attr => attr.name === 'customId');

            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            if(existingObj){
              // let addContentAttribute ={name:"addContent",value:"",isBindable:false};
              matData['addContent'] = existingObj['addContent'];
              let existingIndex = matData.properties.findIndex(prop=>prop.name === "addContent");
              let matdataIndex = matData.properties.findIndex(prop=>prop.name==="addContent");
              matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
            }
            // matData['addContent'] = true;
            let childChildren = child.childNodes;
            if (childChildren.length) {
              cardContentObj.value = await this.getChildrens(childChildren, cardContentObj.value, htmlData);
            }
            matData.value[0]=cardContentObj;
            await this.setInputProperties(matData,attr,existingObj);

          } 
          else if (child.localName === 'mat-card-actions') {
            let cardContentObj = this.widgetService.getObjFromNode(child.localName);
            let attr=this.getElementAttrs(child,htmlData);
                let attributes = this.addStyleAttr(attr,'Action');
                 attributes = this.addEventAttr(attr,'Action');
                 attributes = this.addGlobalAttr(attr,'Action');
                 attributes = this.addFlexAttr(attr,'Action');
                allAttr=allAttr.concat(attributes);
            attr.forEach(element => {
              if(element.name.includes('fx')){
                element.name=this.splitFlexPropsCard(element.name,'Action')

              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Action';
              }
            });
            let existingObj;
            const existingObjId = cardAttr.find(attr => attr.name === 'customId');

            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            if(existingObj){

              matData['addActions'] = existingObj['addActions'];
              let existingIndex = matData.properties.findIndex(prop=>prop.name === "addActions");
              let matdataIndex = matData.properties.findIndex(prop=>prop.name==="addActions");
              matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
            }
            let childChildren = child.childNodes;
            if (childChildren.length) {
              cardContentObj.value = await this.getChildrens(childChildren, cardContentObj.value, htmlData);
            }
            matData.value[1]=cardContentObj;
            await this.setInputProperties(matData,attr,existingObj);

          }
          else if (child.localName === 'mat-card-footer') {
            let cardContentObj = this.widgetService.getObjFromNode(child.localName);
            // matData['addFooter'] = true;
            let existingObj;
            const existingObjId = cardAttr.find(attr => attr.name === 'customId');

            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            if(existingObj){
              // let addContentAttribute ={name:"addContent",value:"",isBindable:false};
              matData['addFooter'] = existingObj['addFooter'];
              let existingIndex = matData.properties.findIndex(prop=>prop.name === "addFooter");
              let matdataIndex = matData.properties.findIndex(prop=>prop.name==="addFooter");
              matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
            }
            let attr=this.getElementAttrs(child,htmlData);
                let attributes = this.addStyleAttr(attr,'Footer');
                 attributes = this.addEventAttr(attr,'Footer');
                 attributes = this.addGlobalAttr(attr,'Footer');
                 attributes = this.addFlexAttr(attr,'Footer');
                allAttr=allAttr.concat(attributes);
            attr.forEach(element => {
              if(element.name.includes('fx')){
                element.name=this.splitFlexPropsCard(element.name,'Footer')    
              }
              
              if(element.name.includes('fx') &&
              !element.name.includes('Xs') && 
              !element.name.includes('Sm') &&
              !element.name.includes('Md') &&
              !element.name.includes('Lg') &&
              !element.name.includes('Xl') 
              ){
                element.name = element.name+'Footer';
              }
            });
            let childChildren = child.childNodes;
            if (childChildren.length) {
              cardContentObj.value = await this.getChildrens(childChildren, cardContentObj.value, htmlData);
            }
            matData.value[2]=cardContentObj;
           
            await this.setInputProperties(matData,attr,existingObj);
            
          }
        }
        await this.setInputProperties(matData,allAttr,existingObj);
        await this.setInputProperties(matData,cardAttr,existingObj);
        matData['width']= matData['width'] !== null ? matData.width : 490;
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName === 'mat-chip-list'){
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes=this.getElementAttrsChipList(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if(attributes.findIndex(attr=>attr.name==="matChipListStacked")>=0){
          let indexx=attributes.findIndex(attr=>attr.name==="matChipListStacked");
          attributes[indexx].name="matChipListStacked";
          attributes[indexx].value="true";
          attributes[indexx].isBindable=false;
        }
        for (let index = 0; index < nodeArray[i].childNodes.length; index++) {
          const child = nodeArray[i].childNodes[index];

          if(child.localName==="mat-chip"){
            //ngFor->optionss
            let valueOptionKey=child.innerText;
            let optionsAttributes=[];

            if(valueOptionKey){
              if(valueOptionKey.indexOf(`item['`)>=0){
                // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{'`)+2,valueOptionKey.indexOf(`'}}`) ).trim();
                optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
              }
              else if(valueOptionKey.indexOf(`item[`)>=0){
                // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`}}`) ).trim();
                optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
              }
              else if(valueOptionKey.indexOf(`item["`)>=0){
                // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`}}`) ).trim();
                optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
              }
              else if(valueOptionKey.indexOf('item.')>=0){
                // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item.')+7,valueOptionKey.indexOf('}}') );
                let val=valueOptionKey.slice(valueOptionKey.indexOf('{{')+2,valueOptionKey.indexOf('}}') ).trim();
                optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
              }
              else if(valueOptionKey.indexOf('item')>=0){
                // matData.optionDisplayKey=null;//nokey //only item
                optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:''});
                
              }
              
              else {
                optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:valueOptionKey});
              }

              if(existingObj){
                matData['objectType'] = existingObj['objectType'];
                let existingIndex = matData.properties.findIndex(prop=>prop.name ==='objectType');
                let matdataIndex = matData.properties.findIndex(prop=>prop.name==='objectType');
                matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
              }
              await this.setInputProperties(matData, optionsAttributes,existingObj);
            }
            //innerHTml
           
            let attributesChip=this.getElementAttrsChipList(child, htmlData);
            if(attributesChip.find(attr=>attr.name==="options")){
              //*ngFor="let item of hello"
              let i=attributesChip.findIndex(attr=>attr.name==="options");
              let val= attributesChip[i].value.slice(attributesChip[i].value.trim().indexOf('for item of')+12,attributesChip[i].value.length ).trim();
              attributesChip[i].value=val;
              attributesChip[i].isBindable=true;
              
            }
            await this.setInputProperties(matData, attributesChip,existingObj);
          }
          
        }
        await this.setInputProperties(matData, attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName === 'img' && 
      !this.getElementAttrs(nodeArray[i], htmlData).find(attr => attr.name === 'directiveImg') &&
      !this.getElementAttrs(nodeArray[i], htmlData).find(attr => attr.name.includes('mat-card'))) { 
        let matData;
        matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes=this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if(existingObj){
          matData['src'] = existingObj['src'];
          let existingIndex = matData.properties.findIndex(prop=>prop.name === "src");
          let matdataIndex = matData.properties.findIndex(prop=>prop.name==="src");
          matData['properties'][matdataIndex]=existingObj['properties'][existingIndex];
        }
        await this.setInputProperties(matData, attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'mat-form-field') {
        let child = this.matchChild(nodeArray[i].childNodes, nodeArray[i].localName);
        
        if(child.localName=="input"){
          let inputAttr = this.getElementAttrs(child, htmlData);
          
          if(inputAttr.find(attr=>attr.name==="onKeyUp" && attr.value?.name?.includes("applyFilter"))){
            // ignoreOthers=false;
            filterAttributes= this.getElementAttrs(nodeArray[i],htmlData);
            filterAttributes = this.addStyleAttr(filterAttributes,'Filter');
            addFilter=true;
          }
          else{
            addFilter=false;

          }
        }
        // continue;
      }
      if ((nodeArray[i].localName === 'mat-form-field' || nodeArray[i].localName === 'span') && !addFilter && !this.getElementAttrs(nodeArray[i], htmlData).find(attr => attr.value.parameters == undefined && attr.value.includes('cdk-visually-hidden'))) {
        var child = this.matchChild(nodeArray[i].childNodes, nodeArray[i].localName);
        let datePickerObj,matData, autoCompleteObj;
        if(!child && nodeArray[i].localName === 'span'){
          matData = this.widgetService.getObjFromNode("span");
          let attributes=this.getElementAttrs(nodeArray[i], htmlData);
          const existingObjId = attributes.find(attr => attr.name === 'customId');
          let existingObj;
          if(existingObjId) {
            existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
          }
            matData['text'] = nodeArray[i].innerHTML;
            let attributes1 = [{name: 'text', value: nodeArray[i].innerHTML}];
            this.setInputProperties(matData, attributes1,existingObj); 

            this.setInputProperties(matData, attributes,existingObj);
        }
        if(child && child.localName === "input" &&
        this.getElementAttrs(child,htmlData)
         .find(atr=>atr.name==="matDatepicker")){
          let attributes=this.getElementAttrs(nodeArray[i], htmlData);
          const existingObjId = attributes.find(attr => attr.name === 'customId');
          let existingObj;
          if(existingObjId) {
            existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
          }
          datePickerObj= this.getElementAttrs(child,htmlData)
          .find(atr=>atr.name==="matDatepicker");
          matData = this.widgetService.getObjFromNode("mat-datepicker");
          matData['pickerOrRange']="datePicker";
          matData.properties.find(prop=>prop.name==='pickerOrRange').value='datePicker';
         let dateInputAttr = this.getElementAttrs(child,htmlData).filter(a => a.value.parameters !== undefined);
         dateInputAttr = this.addEventAttr(dateInputAttr,'Input')
         this.setInputProperties(matData,dateInputAttr,existingObj)
        }
        else if( child && child.localName === "mat-date-range-input"){

          matData = this.widgetService.getObjFromNode("mat-datepicker");
          matData['pickerOrRange']="dateRangePicker";
          let attributes=this.getElementAttrs(nodeArray[i], htmlData);
          const existingObjId = attributes.find(attr => attr.name === 'customId');
          let existingObj;
          if(existingObjId) {
            existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
          }
          matData.properties.find(prop=>prop.name==='pickerOrRange').value='dateRangePicker';
          let attr=this.getElementAttrs(child,htmlData);
          attr=this.addClassAttr(attr,"RangeInput");
          attr=this.addStyleAttr(attr,"RangeInput");
          attr=this.addEventAttr(attr,"RangeInput");
          attr=this.addGlobalAttr(attr,"RangeInput");
          attr=this.addFlexAttr(attr,"RangeInput");
          this.setInputProperties(matData,attr,existingObj);

        } 
        else if(child){
          matData = this.widgetService.getObjFromNode(child.localName);
        }
        if(child){
          let attributes = this.getElementAttrs(nodeArray[i], htmlData).concat(this.getElementAttrs(child, htmlData));
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if(child.localName === 'mat-chiplist'){
          let attr = this.getElementAttrs(child, htmlData);
          this.setInputProperties(matData,attr,existingObj)
        }
        if(child.localName === "mat-date-range-input" && child.children && child.children.length!=0){

          for (let index = 0; index < child.children.length; index++) {
            const element = child.children[index]; //two inputs startdate and enddate of rangeinput
           let genInputAttr = this.getElementAttrs(element,htmlData).filter(a => a.value.parameters === undefined)
            let attrStart= this.getRangeInputAttrsStart(element,htmlData).concat(genInputAttr);
            let attrEnd = this.getRangeInputAttrsEnd(element,htmlData).concat(genInputAttr);
            if(attrStart && attrStart.find(atr=>atr.name === "matStartDate")){
              attrStart=this.addStyleAttr(attrStart,"InputStart");
              attrStart=this.addClassAttr(attrStart,"InputStart");
              attrStart=this.addEventAttr(attrStart,"InputStart");
              attrStart=this.addGlobalAttr(attrStart,"InputStart");
              attrStart=this.addFlexAttr(attrStart,"InputStart");
              this.setInputProperties(matData, attrStart,existingObj);
            }
            else if (attrEnd && attrEnd.find(atr=>atr.name === "matEndDate")){
              attrEnd=this.addStyleAttr(attrEnd,"InputEnd");
              attrEnd=this.addClassAttr(attrEnd,"InputEnd");
              attrEnd=this.addEventAttr(attrEnd,"InputEnd");
              attrEnd=this.addGlobalAttr(attrEnd,"InputEnd");
              attrEnd=this.addFlexAttr(attrEnd,"InputEnd");
              this.setInputProperties(matData, attrEnd,existingObj);
            }
          }
        }
        if (child.localName === 'input' || child.localName === 'mat-autocomplete'   || child.localName === 'mat-chip-list' || child.localName === 'mat-select'|| child.localName === 'textarea' || child.localName === "mat-date-range-input"||datePickerObj || autoCompleteObj) {
          for (let k=0;k<nodeArray[i].childNodes.length; k++) {
        //    if(k!>=nodeArray[i].childNodes.length){
          if(nodeArray[i].childNodes[k].nodeName=='#text'){
            continue;
            }
            if(nodeArray[i].childNodes[k].localName === "input" && (matData.type=='autoComplete' || matData.type=='input')) {
              // this.setOptions(child, matData,existingObj,htmlData);
              let autoCompleteAttributes=this.getElementAttrs(nodeArray[i].childNodes[k], htmlData);
              if(matData.type=='autoComplete'){
                autoCompleteAttributes=this.addStyleAttr(autoCompleteAttributes,"Input");
                autoCompleteAttributes=this.addClassAttr(autoCompleteAttributes,"Input");
                autoCompleteAttributes=this.addEventAttr(autoCompleteAttributes,"Input");
                autoCompleteAttributes=this.addGlobalAttr(autoCompleteAttributes,"Input");
                autoCompleteAttributes=this.addFlexAttr(autoCompleteAttributes,"Input");

              }
              this.setInputProperties(matData,autoCompleteAttributes,existingObj);
            }
        
            if(nodeArray[i].childNodes[k].localName === "mat-chip-list" && nodeArray[i].childNodes[k].childNodes && nodeArray[i].childNodes[k].childNodes.length!=0){
            let attributes1=this.getElementAttrsChipList(nodeArray[i].childNodes[k], htmlData);
              if(attributes1.findIndex(attr=>attr.name==="matChipListStacked")>=0){
                let indexx=attributes1.findIndex(attr=>attr.name==="matChipListStacked");
                attributes1[indexx].name="matChipListStacked";
                attributes1[indexx].value="true";
                attributes1[indexx].isBindable=false;
              }
              for (let index = 0; index < nodeArray[i].childNodes[k].childNodes.length; index++) {
                const element = nodeArray[i].childNodes[k].childNodes[index]; 
               //mat-chip starts
                if(element.localName === "mat-chip" ){
                  if(element.childNodes){
                    element.childNodes.forEach(el => {
                      //icon processing starts here
                      if(el.localName === 'mat-icon'){
                        if(matData['icon']!==undefined && el.innerHTML){
    
                          let attributes1;
                          if(el.innerHTML.indexOf('{{')>=0 && el.innerHTML.indexOf('}}')>=0){
                            let simplifiedValue = el.innerHTML.slice(el.innerHTML.indexOf('{{')+2,
                            el.innerHTML.indexOf('}}'));
                            attributes1 = [{name:'icon',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
                            
                          }
                          else{
                            attributes1 = [{name: 'icon',isBindable:false, value: el.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
                            
                          }
                          let attrRemove = this.getElementAttrs(el, htmlData).filter(a => a.name !== '*ngIf');
                          this.setInputProperties(matData, attributes1.concat(attrRemove),existingObj);
                          
                        }
                      }
                      //icon processing ends here
                    })
                  }
                  let valueOptionKey=element.innerText;
                  let optionsAttributes=[];
                  if(valueOptionKey){
                    if(valueOptionKey.indexOf(`item['`)>=0){
                      // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                      let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`']}}`) ).trim();
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:val});
                    }
                   else if(valueOptionKey.indexOf(`item["'`)>=0){
                      // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                      let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`']}}`) ).trim();
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
                    }
                    else if(valueOptionKey.indexOf(`item[`)>=0){
                      // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
                      let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`]}}`) ).trim();
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
                    }
                    else if(valueOptionKey.indexOf('item.')>=0){
                      // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item.')+7,valueOptionKey.indexOf('}}') );
                      let val=valueOptionKey.slice(valueOptionKey.indexOf('{{')+2,valueOptionKey.indexOf('}}') ).trim();
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
                    }
                    else if(valueOptionKey.indexOf('item')>=0){
                      // matData.optionDisplayKey=null;//nokey //only item
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:''});
                      
                    }
                    
                    else {
                      optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:valueOptionKey});
                    }
                    await this.setInputProperties(matData, optionsAttributes,existingObj);
                  }
                  //innerHTml
                  let attributesChip=this.getElementAttrsChip(element, htmlData);
                  //let chipAttr = this.getElementAttrs(element, htmlData)
                  let attr=attributesChip.find(att=>att.name==="selectedValueKey");
                  if(attributesChip&& attr){
                    //remv item again three/four cases here it can be item[dataValue], item.dataValue, item , item[variablename/expression]
                    if(attr.value.indexOf(`item['`)>=0){
                      let val=attr.valuetrim();
                      attr.value=val;
                      attr.isBindable=true;
                    }
                    else if(attr.value.indexOf('item[')>=0){
                      let val=attr.value.trim();
                      attr.value=val;
                      attr.isBindable=true;
                    }
                    else if(attr.value.indexOf('item["')>=0){
                      let val=attr.value.trim();
                      attr.value=val;
                      attr.isBindable=true;
                    }
                    else if(attr.value.indexOf('item.')>=0){
                      let val=attr.value.trim();
                      attr.value=val;
                      attr.isBindable=false;
                    }
                    else if(attr.value.indexOf('item')>=0){
                      let val='';
                      attr.value=val;
                      attr.isBindable=false;
                    }
                    attributesChip.find(att=>att.name==="selectedValueKey").name=attr.name;
                    attributesChip.find(att=>att.name==="selectedValueKey").value=attr.value;
                    attributesChip.find(att=>att.name==="selectedValueKey").isBindable=attr.isBindable;
                  }
                  if(attributesChip.find(attr=>attr.name==="options")){
                    //*ngFor="let item of hello"
                    let i=attributesChip.findIndex(attr=>attr.name==="options");
                    let val= attributesChip[i].value.slice(attributesChip[i].value.trim().indexOf('for item of')+12,attributesChip[i].value.length ).trim();
                    attributesChip[i].value=val;
                    attributesChip[i].isBindable=true;
            
                  }
                  attributesChip = this.addStyleAttr(attributesChip,'Chip');
                  attributesChip =  this.addClassAttr(attributesChip,'Chip');
                  attributesChip =  this.addEventAttr(attributesChip,'Chip');
                  attributesChip =  this.addGlobalAttr(attributesChip,'Chip');
                  attributesChip =  this.addFlexAttr(attributesChip,'Chip');
                  await this.setInputProperties(matData, attributesChip,existingObj);
                }
                //mat-chip ends
                else if (element.localName === "input"){
                  let attributesChipInput = this.getElementAttrsChipList(element, htmlData)
                  attributesChipInput = this.addStyleAttr(attributesChipInput,'ChipInput');
                  attributesChipInput =  this.addClassAttr(attributesChipInput,'ChipInput');
                  attributesChipInput =  this.addEventAttr(attributesChipInput,'ChipInput');
                  attributesChipInput =  this.addGlobalAttr(attributesChipInput,'ChipInput');
                  attributesChipInput =  this.addFlexAttr(attributesChipInput,'ChipInput');
                  this.setInputProperties(matData,attributesChipInput,existingObj);
                }
              }
              let newAttr = this.getElementAttrs(nodeArray[i], htmlData).concat(attributes1);
              this.setInputProperties(matData, newAttr,existingObj);
              let flag=true;
              if(nodeArray[i].childNodes){
                for (let index = 0; index < nodeArray[i].childNodes.length; index++) {
                  const element = nodeArray[i].childNodes[index];
                  if(element.localName==="mat-autocomplete"){
                  matData.objectType='autocomplete';
                  matData.properties.find(p=>p.name==="objectType").value="autocomplete";
                  flag=false;
                  }
                }
              }
              if(flag){
                matData.objectType='input';
                matData.properties.find(p=>p.name==="objectType").value="input";
              }
              // nodeToObj.push(matData);
              continue;
            }
            //autocomplete as a part of chiplist
            if(nodeArray[i].childNodes[k].localName === "mat-autocomplete"){

              let attributesAuto = this.getElementAttrs(nodeArray[i].childNodes[k], htmlData)
              attributesAuto =  this.addEventAttr(attributesAuto,'ChipAutocomplete');
              attributesAuto =  this.addGlobalAttr(attributesAuto,'ChipAutocomplete');
              attributesAuto =  this.addFlexAttr(attributesAuto,'ChipAutocomplete');
              this.setInputProperties(matData,attributesAuto,existingObj)
            }
            if(child.localName === 'mat-select'){ 
              for(let j = 0; j<nodeArray[i].childNodes.length;j++){
                if(nodeArray[i].childNodes[j].localName === 'mat-select'){
                  let selectAttr =  this.getElementAttrs(nodeArray[i].childNodes[j], htmlData)
                  if(nodeArray[i].childNodes[j]){
                    let attributes1 = [];
                    let req = selectAttr.filter(atr => {
                      return atr.name == 'required'
                    })
                    let value = req ? (req.length ? req[0].value : null) : null;
                    
                    attributes1.push({name: 'required',isBindable:false, value: value});
                    attributes1 = attributes1.concat([...this.getElementAttrs(nodeArray[i].childNodes[j],htmlData).filter(attr=>attr.value.parameters !== undefined).concat(selectAttr) as []])
                    this.setInputProperties(matData, attributes1,existingObj);     
                  }
                }
                if(nodeArray[i].childNodes[j].localName === 'mat-error'){
                  let errorAttr =  this.getElementAttrs(nodeArray[i].childNodes[j], htmlData).filter(a => a.name !== '*ngIf')
                    if(nodeArray[i].childNodes[j].innerHTML){
                      let attributes1 = [];
                      if(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[j].innerHTML.indexOf('}}')>=0){
                        let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')+2,
                        nodeArray[i].childNodes[j].innerHTML.indexOf('}}'));
                        attributes1.push({name: 'requiredMessage',isBindable:true, value: simplifiedValue});
                      }
                      else{
                        attributes1.push({name: 'requiredMessage',isBindable:false, value: nodeArray[i].childNodes[j].innerHTML});
                      }
                      let classError = errorAttr.filter(atr => {
                        return atr.name == 'class'
                      })
                      let styleError = errorAttr.filter(atr => {
                        return atr.name == 'style'
                      })
                      let valueClass = classError ? (classError.length ? classError[0].value : null) : null;
                      let valueStyle = styleError ? (styleError.length ? styleError[0].value : null) : null;
                      
                      
                      attributes1.push({name: 'class',isBindable:false, value: valueClass});
                      attributes1.push({name: 'style',isBindable:false, value: valueStyle});
                      attributes1=this.addClassAttr( attributes1,'Error');
                      attributes1=this.addStyleAttr( attributes1,'Error');
                      attributes1=this.addEventAttr( attributes1,'Error');
                      errorAttr=this.addGlobalAttr( errorAttr,'Error');
                      errorAttr=this.addFlexAttr( errorAttr,'Error');
                      this.setInputProperties(matData, attributes1.concat(errorAttr.filter(a => a.name !== '*ngIf')),existingObj);     
                    }
                  }
              }
              this.setOptions(child, matData,existingObj,htmlData);
            }
            if (child.localName === 'mat-chip-list' && nodeArray[i].childNodes[k].localName === "mat-autocomplete") {
              if (existingObj) {
                let attr = this.getElementAttrs(nodeArray[i].childNodes[k], htmlData).filter(atr => atr.value.name == undefined);
                attr = this.addClassAttr(attr, "Label");
                attr = this.addStyleAttr(attr, "Label");
                this.setInputProperties(matData, attr, existingObj);
                continue;
              }
              this.setOptionsFiltered(nodeArray[i].childNodes[k], matData, existingObj, htmlData);
            }
            if (child.localName === 'mat-autocomplete') {
              
              let attributes = this.getElementAttrs(child, htmlData)
              attributes = this.addStyleAttr(attributes, '');
              this.setInputProperties(matData, attributes, existingObj)
              this.setOptions(child, matData, existingObj, htmlData);
            }
            if(child.localName === 'textarea'){
              for (let j = 0; j < nodeArray[i].childNodes.length; j++) {
                if (nodeArray[i].childNodes[j].localName === 'textarea') {
                  let selectAttr = this.getElementAttrs(nodeArray[i].childNodes[j], htmlData)
                  if (nodeArray[i].childNodes[j]) {
                    let attributes1 = [];
                    let req = selectAttr.filter(atr => {
                      return atr.name == 'required'
                    })
                    let value = req ? (req.length ? req[0].value : null) : null;

                    attributes1.push({ name: 'required', isBindable: false, value: value });
                  //  selectAttr = selectAttr.filter(attr => attr.value.parameters !== undefined)
                    this.setInputProperties(matData, attributes1.concat(selectAttr), existingObj);
                  }
                }
                if (nodeArray[i].childNodes[j].localName === 'mat-error') {
                  let errorAttr = this.getElementAttrs(nodeArray[i].childNodes[j], htmlData).filter(a => a.name !== '*ngIf')
                  if (nodeArray[i].childNodes[j].innerHTML) {
                    let attributes1 = [];
                    if (nodeArray[i].childNodes[j].innerHTML.indexOf('{{') >= 0 && nodeArray[i].childNodes[j].innerHTML.indexOf('}}') >= 0) {
                      let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].childNodes[j].innerHTML.indexOf('{{') + 2,
                        nodeArray[i].childNodes[j].innerHTML.indexOf('}}'));
                      attributes1.push({ name: 'requiredMessage', isBindable: true, value: simplifiedValue });
                    }
                    else {
                      attributes1.push({ name: 'requiredMessage', isBindable: false, value: nodeArray[i].childNodes[j].innerHTML });
                    }
                    let classError = errorAttr.filter(atr => {
                      return atr.name == 'class'
                    })
                    let styleError = errorAttr.filter(atr => {
                      return atr.name == 'style'
                    })
                    let valueClass = classError ? (classError.length ? classError[0].value : null) : null;
                    let valueStyle = styleError ? (styleError.length ? styleError[0].value : null) : null;


                    attributes1.push({ name: 'class', isBindable: false, value: valueClass });
                    attributes1.push({ name: 'style', isBindable: false, value: valueStyle });
                    attributes1 = this.addClassAttr(attributes1, 'Error');
                    attributes1 = this.addStyleAttr(attributes1, 'Error');
                    errorAttr = this.addGlobalAttr(errorAttr, 'Error');
                    errorAttr = this.addFlexAttr(errorAttr, 'Error');
                    this.setInputProperties(matData, attributes1.concat(errorAttr), existingObj);
                  }
                }
              }
            }
            if (nodeArray[i].childNodes[k].localName === "mat-datepicker" || nodeArray[i].childNodes[k].localName === "mat-date-range-picker") {
              //for actions place a loop that will extract attributes
              let dateGenAttr = this.getElementAttrs(nodeArray[i].childNodes[k], htmlData).filter(a => a.value.parameters === undefined)
              let datepickerAttributes=this.getPickerAttrs(nodeArray[i].childNodes[k], htmlData).concat(dateGenAttr);
              if(nodeArray[i].childNodes[k].children && nodeArray[i].childNodes[k].children[0] && nodeArray[i].childNodes[k].children[0].children){
              for (let index = 0; index < nodeArray[i].childNodes[k].children[0].children.length; index++) {
                const element = nodeArray[i].childNodes[k].children[0].children[index];
                if(element.localName=='button'){
                  let attr = this.getElementAttrs(element,htmlData);
                  if(attr.find(atr=>atr.name==='matDatepickerApply') || attr.find(atr=>atr.name==='matDateRangePickerApply')){
                    const existingObjId = attr.find(attr => attr.name === 'customId');
                    let existingObj;
                    if(existingObjId) {
                      existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
                    }
                    let buttonObj = this.getButtonObject(element,htmlData,existingObj,'Apply');
                    for (let mIndex = 0; mIndex < matData.behavior.length; mIndex++) {
                      const matdataElement = matData.behavior[mIndex];
                      for (let bIndex = 0; bIndex < buttonObj.behavior.length; bIndex++) {
                        const buttonElement = buttonObj.behavior[bIndex];
                        if(matdataElement.changeableKey === buttonElement.changeableKey){
                          matData.behavior[mIndex] = buttonElement;
                          matData.behavior[mIndex].id=matData.id;
                          matData[buttonElement.changeableKey] = buttonElement.value;
                        }
                        
                      }

                    }
                    for (let mIndex = 0; mIndex < matData.properties.length; mIndex++) {
                      const matdataElement = matData.properties[mIndex];
                      for (let bIndex = 0; bIndex < buttonObj.properties.length; bIndex++) {
                        const buttonElement = buttonObj.properties[bIndex];
                        if(matdataElement.changeableKey === buttonElement.changeableKey){
                          
                          matData.properties[mIndex] = buttonElement;
                          if(['labelApply','btnDirectiveApply','matFormFieldColorApply'].includes(buttonElement.changeableKey)){
                            matData.properties[mIndex].propType="applyButtonProps";
                            matData.properties[mIndex].frequent=true;
                          }
                          matData.properties[mIndex].id=matData.id;
                          matData[buttonElement.changeableKey] = buttonElement.value;
                        }
                        
                      }
                    }
                    attr=this.addStyleAttr(attr,'ButtonApply');
                    // attr=this.addClassAttr(attr,'ButtonApply');
                    attr=this.addEventAttr(attr,'ButtonApply');
                    attr=this.addGlobalAttr(attr,'ButtonApply');
                    attr=this.addFlexAttr(attr,"ButtonApply");
                    this.setInputProperties(matData,attr,existingObj);
                  }
                  attr = this.getElementAttrs(element,htmlData);
                  if(attr.find(atr=>atr.name==='matDatepickerCancel') || attr.find(atr=>atr.name==='matDateRangePickerCancel')){
                    const existingObjId = attr.find(attr => attr.name === 'customId');
                    let existingObj;
                    if(existingObjId) {
                      existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
                    }
                    let buttonObj = this.getButtonObject(element,htmlData,existingObj,'Cancel');
                    for (let mIndex = 0; mIndex < matData.behavior.length; mIndex++) {
                      const matdataElement = matData.behavior[mIndex];
                      for (let bIndex = 0; bIndex < buttonObj.behavior.length; bIndex++) {
                        const buttonElement = buttonObj.behavior[bIndex];
                        if(matdataElement.changeableKey ===buttonElement.changeableKey){
                          matData.behavior[mIndex] = buttonElement;
                          matData.behavior[mIndex].id=matData.id;
                          matData[buttonElement.changeableKey] = buttonElement.value;
                        }
                        
                      }

                    }
                    for (let mIndex = 0; mIndex < matData.properties.length; mIndex++) {
                      const matdataElement = matData.properties[mIndex];
                      for (let bIndex = 0; bIndex < buttonObj.properties.length; bIndex++) {
                        const buttonElement = buttonObj.properties[bIndex];
                        if(matdataElement.changeableKey ===buttonElement.changeableKey){
                          matData.properties[mIndex] = buttonElement;
                          if(['labelCancel','btnDirectiveCancel','matFormFieldColorCancel'].includes(buttonElement.changeableKey)){
                            matData.properties[mIndex].propType="cancelButtonProps";
                            matData.properties[mIndex].frequent=true;
                          }
                          matData.properties[mIndex].id=matData.id;
                          matData[buttonElement.changeableKey] = buttonElement.value;
                        }
                        
                      }
                    }
                    // let cancelAttr=attr;
                    attr=this.addStyleAttr(attr,'ButtonCancel');
                    // attr=this.addClassAttr(attr,'ButtonCancel');
                    attr=this.addEventAttr(attr,'ButtonCancel');
                    attr=this.addGlobalAttr(attr,'ButtonCancel');
                    attr=this.addFlexAttr(attr,"ButtonCancel");
                    this.setInputProperties(matData,attr,existingObj);
                  }

                }
                // let cancelAttr=[], applyAttr=[];
                // cancelAttr=this.getPickerCancelAttrs(element,htmlData);
                // applyAttr=this.getPickerApplyAttrs(element,htmlData);
                // if(cancelAttr.find(attr=>attr.name==='matDatepickerCancel') || cancelAttr.find(attr=>attr.name==='matDateRangePickerCancel')){
                //   if(matData['labelCancel']!==undefined && element.innerHTML){

                //     let attributes1;
                //     if(element.innerHTML.indexOf('{{')>=0 && element.innerHTML.indexOf('}}')>=0){
                //       let simplifiedValue = element.innerHTML.slice(element.innerHTML.indexOf('{{')+2,
                //       element.innerHTML.indexOf('}}'));
                //       attributes1 = [{name:'labelCancel',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
                      
                //     }
                //     else{
                //       attributes1 = [{name: 'labelCancel',isBindable:false, value: element.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
                      
                //     }
                //     this.setInputProperties(matData, attributes1,existingObj);
                    
                //   }
                //   cancelAttr=this.addStyleAttr(cancelAttr,'ButtonCancel');
                //   cancelAttr=this.addClassAttr(cancelAttr,'ButtonCancel');
                //   cancelAttr=this.addEventAttr(cancelAttr,'ButtonCancel');
                //   cancelAttr=this.addGlobalAttr(cancelAttr,'ButtonCancel');
                //   this.setInputProperties(matData,cancelAttr,existingObj);

                // }
                // else if(applyAttr.find(attr=>attr.name==='matDatepickerApply') || applyAttr.find(attr=>attr.name==='matDateRangePickerApply')){
                //   if(matData['labelAction']!==undefined && element.innerHTML){

                //     let attributes1;
                //     if(element.innerHTML.indexOf('{{')>=0 && element.innerHTML.indexOf('}}')>=0){
                //       let simplifiedValue = element.innerHTML.slice(element.innerHTML.indexOf('{{')+2,
                //       element.innerHTML.indexOf('}}'));
                //       attributes1 = [{name: 'labelAction',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
                      
                //     }
                //     else{
                //       attributes1 = [{name: 'labelAction',isBindable:false, value: element.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
          
                //     }
                //     this.setInputProperties(matData, attributes1,existingObj);
                    
                //   }
                //   applyAttr=this.addStyleAttr(applyAttr,"ButtonApply");
                //   applyAttr=this.addClassAttr(applyAttr,"ButtonApply");
                //   applyAttr=this.addEventAttr(applyAttr,"ButtonApply");
                //   applyAttr=this.addGlobalAttr(applyAttr,"ButtonApply");
                //   this.setInputProperties(matData,applyAttr,existingObj);
                // }
              }
            }
            if(nodeArray[i].childNodes[k].localName === "mat-date-range-picker"){
              datepickerAttributes = this.addFlexAttr(datepickerAttributes,"DateRangePicker");
              datepickerAttributes = this.addGlobalAttr(datepickerAttributes,"DateRangePicker");
              datepickerAttributes = this.addEventAttr(datepickerAttributes,"DateRangePicker");
            }
              this.setInputProperties(matData,datepickerAttributes,existingObj);
            }
            if (nodeArray[i].childNodes[k].localName === "mat-datepicker-toggle") {
              //for actions place a loop that will extract attributes
              let genAttr = this.getElementAttrs(nodeArray[i].childNodes[k], htmlData).filter(a => a.value.parameters === undefined)
              let toggleAttributes=this.getToggleAttrs(nodeArray[i].childNodes[k], htmlData).concat(genAttr);
              if(toggleAttributes.find(attr=>attr.name==="matSuffix")){
                let attr=toggleAttributes.find(attr=>attr.name==="matSuffix");
                matData['iconPosition']=attr.name;
                attributes = [{name: 'iconPosition',isBindable:false, value: attr.name}];
                this.setInputProperties(matData, attributes,existingObj);
              }
              else if(toggleAttributes.find(attr=>attr.name==="matPrefix")){
                let attr=toggleAttributes.find(attr=>attr.name==="matPrefix");
                matData['iconPosition']=attr.name;
                attributes = [{name: 'iconPosition',isBindable:false, value: attr.name}];
                this.setInputProperties(matData, attributes,existingObj);
              }
              let childd=nodeArray[i].childNodes[k];
              if (childd.children[0] && childd.children[0].localName==="mat-icon") {
                let attributes = this.getElementAttrs(childd.children[0],htmlData);
                const existingObjId = attributes.find(attr => attr.name === 'customId');
                let existingObj;
                if(existingObjId) {
                  existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
                }
                let iconObj = this.getIconObject(childd.children[0] ,htmlData,existingObj,'Icon');
                    for (let mIndex = 0; mIndex < matData.behavior.length; mIndex++) {
                      const matdataElement = matData.behavior[mIndex];
                      for (let bIndex = 0; bIndex < iconObj.behavior.length; bIndex++) {
                        const iconElement = iconObj.behavior[bIndex];
                        if(matdataElement.changeableKey ===iconElement.changeableKey){
                          matData.behavior[mIndex] = iconElement;
                          matData.behavior[mIndex].id=matData.id;
                          matData[iconElement.changeableKey] = iconElement.value;
                        }
                        
                      }
                    }
                    for (let mIndex = 0; mIndex < matData.properties.length; mIndex++) {
                      const matdataElement = matData.properties[mIndex];
                      for (let bIndex = 0; bIndex < iconObj.properties.length; bIndex++) {
                        const iconElement = iconObj.properties[bIndex];
                        if(matdataElement.changeableKey ===iconElement.changeableKey){
                          matData.properties[mIndex] = iconElement;
                          matData.properties[mIndex].id=matData.id;
                          matData[iconElement.changeableKey] = iconElement.value;
                        }
                        
                      }
                    }
                attributes=this.addStyleAttr(attributes,"IconToggle");
                attributes=this.addStyleAttr(attributes,"IconToggle");
                attributes=this.addEventAttr(attributes,"IconToggle");
                attributes=this.addGlobalAttr(attributes,"IconToggle");
                attributes=this.addFlexAttr(attributes,"IconToggle");
                this.setInputProperties(matData, attributes,existingObj);
              }
              toggleAttributes=this.addClassAttr(toggleAttributes,"DatepickerToggle");
              toggleAttributes=this.addStyleAttr(toggleAttributes,"DatepickerToggle");
              toggleAttributes=this.addEventAttr(toggleAttributes,"DatepickerToggle");
              toggleAttributes=this.addGlobalAttr(toggleAttributes,"DatepickerToggle");
              toggleAttributes=this.addFlexAttr(toggleAttributes,"DatepickerToggle");
              this.setInputProperties(matData,toggleAttributes,existingObj);
            }
            
            if (nodeArray[i].childNodes[k].localName === 'mat-label' && ( child.localName !== 'mat-autocomplete' ||child.localName !== 'mat-chip-list' && child.localName !== 'mat-select' && child.localName !== 'textarea' && child.localName !== 'mat-date-range-input')) {
              
              matData['customLabel'] = nodeArray[i].childNodes[k].innerHTML;
              //if it has {{}} then it is binded
              let attributes;
              if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                attributes = [{name: 'customLabel',isBindable:true, value: simplifiedValue}];

              }
              else{
                attributes = [{name: 'customLabel',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML}];

              }
              attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
              attributes = this.addStyleAttr(attributes,'Label');
              attributes = this.addClassAttr(attributes,'Label');
              attributes = this.addEventAttr(attributes,'Label');
              attributes = this.addGlobalAttr(attributes,'Label');
              attributes = this.addFlexAttr(attributes,'Label');
              this.setInputProperties(matData, attributes,existingObj)
            }
            if (nodeArray[i].childNodes[k].localName === 'mat-label' && (child.localName === 'mat-select' || child.localName === 'textarea' || child.localName === 'mat-chip-list' || child.localName === 'mat-date-range-input' || datePickerObj || child.localName === 'mat-autocomplete')) {
              matData['label'] = nodeArray[i].childNodes[k].innerHTML;
              //if it has {{}} then it is binded
              let attributes;
              if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                nodeArray[i].childNodes[k].innerHTML.indexOf('}}'));
                attributes = [{name: 'label',isBindable:true, value: simplifiedValue}];

              }
              else{
                attributes = [{name: 'label',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML}];
                
              }
              attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
              attributes=this.addClassAttr(attributes,"Label");
              attributes=this.addStyleAttr(attributes,"Label");
              attributes = this.addEventAttr(attributes,'Label');
              attributes = this.addGlobalAttr(attributes,'Label');
              attributes = this.addFlexAttr(attributes,'Label');
              this.setInputProperties(matData, attributes,existingObj)
            }
            if (child.childNodes[0] && child.childNodes[0].localName === 'mat-select-trigger' && child.localName === 'mat-select') {
              let triggerAtrr = this.getElementAttrs(child.childNodes[0], htmlData)
              matData['matSelectTrigger'] = child.childNodes[0].innerHTML;
              let attributes = [];
              if(child.childNodes[0].innerHTML.indexOf('{{')>=0 && child.childNodes[0].innerHTML.indexOf('}}')>=0){
                let simplifiedValue = child.childNodes[0].innerHTML.slice(child.childNodes[0].innerHTML.indexOf('{{')+2,
                child.childNodes[0].innerHTML.indexOf('}}'));
                attributes.push({name: 'matSelectTrigger',isBindable:true, value: simplifiedValue});
              }
              else{
                attributes.push({name: 'matSelectTrigger',isBindable:false, value: child.childNodes[0].innerHTML});
              }
              attributes = attributes.concat([...this.getElementAttrs( child.childNodes[0],htmlData) as []])
              attributes=this.addClassAttr(attributes,'Trigger');
              attributes=this.addStyleAttr(attributes,'Trigger');
              attributes = this.addEventAttr(attributes,'Trigger');
              attributes = this.addGlobalAttr(attributes,'Trigger');
              attributes = this.addFlexAttr(attributes,'Trigger');
              this.setInputProperties(matData, attributes,existingObj)
            }
            if (nodeArray[i].childNodes[k].localName === 'mat-hint') {
              // matData['showHint'] = true;
              matData['hintMessage'] = nodeArray[i].childNodes[k].innerHTML;
              // {name: 'showHint', value: true},
              // let attributes = [{name: 'hintMessage', value: nodeArray[i].childNodes[k].innerHTML}];
              let attributes;
              if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                attributes = [{name: 'hintMessage',isBindable:true, value: simplifiedValue}];

              }
              else{
                attributes = [{name: 'hintMessage',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML}];

              }
              attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
              attributes = this.addStyleAttr(attributes,'MatHint');
              attributes = this.addClassAttr(attributes,'MatHint');
              attributes = this.addEventAttr(attributes,'MatHint');
              attributes = this.addGlobalAttr(attributes,'MatHint');
              attributes = this.addFlexAttr(attributes,'MatHint');
              this.setInputProperties(matData, attributes,existingObj)
            }
            if (nodeArray[i].childNodes[k].localName === 'mat-error' && child.localName !== "mat-date-range-input") {
              let attr = await this.getElementAttrs(nodeArray[i].childNodes[k], htmlData);
              var errorAttributes = [];
              for(let p=0;p<attr.length; p++) {
                if (attr[p].name === '*ngIf') {
                  let attrValue = String(attr[p].value)
                  if (attrValue.includes('required')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                      errorAttributes.push({name: 'requiredMessage',isBindable:true, value: simplifiedValue});

                    }
                    else{
                      errorAttributes.push({name: 'requiredMessage',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});

                    }
                  } else if (attrValue.includes('minlength')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}'));
                      errorAttributes.push({name: 'minLengthMessage',isBindable:true, value: simplifiedValue});
                      
                    }
                    else{
                      errorAttributes.push({name: 'minLengthMessage',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});

                    }
                  } else if (attrValue.includes('maxlength')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}'));
                      errorAttributes.push({name: 'maxLengthMessage',isBindable:true, value: simplifiedValue});

                    }
                    else{
                      errorAttributes.push({name: 'maxLengthMessage',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});
                      
                    }
                    //errorAttributes.push({name: 'maxLengthMessage', value: nodeArray[i].childNodes[k].innerHTML});
                  } else if (attrValue.includes('pattern')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                      errorAttributes.push({name: 'patternMessage',isBindable:true, value: simplifiedValue});
                      
                    }
                    else{
                      errorAttributes.push({name: 'patternMessage',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});

                    }
                  }
                }

              }
              errorAttributes = errorAttributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData).filter(attr=>attr.name=='class') as []])
              errorAttributes = errorAttributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData).filter(attr=>attr.name=='style') as []])
              errorAttributes = errorAttributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData).filter(attr=>attr.name !=='style' && attr.name !=='class' && attr.name !=='*ngIf') as []])
            errorAttributes = this.addStyleAttr(errorAttributes,'Error');
            errorAttributes = this.addClassAttr(errorAttributes,'Error');
            errorAttributes = this.addEventAttr(errorAttributes,'Error');
            errorAttributes = this.addGlobalAttr(errorAttributes,'Error');
            errorAttributes = this.addFlexAttr(errorAttributes,'Error');
              this.setInputProperties(matData, errorAttributes,existingObj)
            }
            if (nodeArray[i].childNodes[k].localName === 'mat-error' && child.localName === 'mat-date-range-input') {
              let attr = await this.getElementAttrs(nodeArray[i].childNodes[k], htmlData);
              var errorAttributes = [];
              for(let p=0;p<attr.length; p++) {
                if (attr[p].name === '*ngIf') {
                  let attrValue = String(attr[p].value)
                  if (attrValue.includes('required') && attrValue.includes('start')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                      errorAttributes.push({name: 'requiredMessageStart',isBindable:true, value: simplifiedValue});
      
                    }
                    else{
                      errorAttributes.push({name: 'requiredMessageStart',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});
      
                    }
                  } 
                  else if (attrValue.includes('required') && attrValue.includes('end')) {
                    if(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[k].innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = nodeArray[i].childNodes[k].innerHTML.slice(nodeArray[i].childNodes[k].innerHTML.indexOf('{{')+2,
                      nodeArray[i].childNodes[k].innerHTML.indexOf('}}')).trim();
                      errorAttributes.push({name: 'requiredMessageEnd',isBindable:true, value: simplifiedValue});
                    }
                    else{
                      errorAttributes.push({name: 'requiredMessageEnd',isBindable:false, value: nodeArray[i].childNodes[k].innerHTML});
                    }
                  } 
                }
              }
              errorAttributes = errorAttributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []]).filter(a=>a.name!=="*ngIf");
              errorAttributes=this.addStyleAttr(errorAttributes,"Error");
              errorAttributes=this.addClassAttr(errorAttributes,"Error");
              errorAttributes = this.addEventAttr(errorAttributes,'Error');
              errorAttributes = this.addGlobalAttr(errorAttributes,'Error');
              errorAttributes = this.addFlexAttr(errorAttributes,'Error');
              this.setInputProperties(matData, errorAttributes,existingObj);
            }
            if (nodeArray[i].childNodes[k].localName === 'span' || nodeArray[i].childNodes[k].localName === 'mat-icon') {
              let attr = await this.getElementAttrs(nodeArray[i].childNodes[k], htmlData);
              for(let y=0; y<attr.length; y++) {
                if (attr[y].name === 'matSuffix') {
                  if (nodeArray[i].childNodes[k].localName === 'mat-icon') {
                    // attributes.push({name: 'suffixType', value: 'mat-icon'});
                    // attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
                    // attributes = this.addStyleAttr(attributes,'IconSuffix');
                    // attributes = this.addEventAttr(attributes,'IconSuffix');
                    // attributes = this.addGlobalAttr(attributes,'IconSuffix');
                    // attributes = this.addFlexAttr(attributes,'IconSuffix');
                    let childIcon =nodeArray[i].childNodes[k];
                      let attributes1;
                    if(childIcon.innerHTML.indexOf('{{')>=0 && childIcon.innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = childIcon.innerHTML.slice(childIcon.innerHTML.indexOf('{{')+2,
                      childIcon.innerHTML.indexOf('}}'));
                      attributes1 = [{name: 'iconIconSuffix',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
        
                    }
                    else{
                      attributes1 = [{name: 'iconIconSuffix',isBindable:false, value: childIcon.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
        
                    }
                    let childAttrs = this.getElementAttrs(childIcon,htmlData);
        
                    childAttrs=this.addClassAttr(childAttrs,'IconSuffix');
                    childAttrs=this.addStyleAttr(childAttrs,'IconSuffix');
                    childAttrs = this.addEventAttr(childAttrs,'IconSuffix');
                    childAttrs = this.addGlobalAttr(childAttrs,'IconSuffix');
                    childAttrs = this.addFlexAttr(childAttrs,'IconSuffix');
                      let index1=attributes1.findIndex(a=>a.name=='iconIconSuffix')
                      if(attributes1[index1].value!=='' && attributes1[index1].value.length>0){
                        childAttrs.push({name: 'iconTypeIconSuffix',isBindable:false, value: 'fontLigature'})
                        childAttrs.push({name: 'iconSuffix',isBindable:false, value: attributes1[index1].value})
                      }
                    childAttrs.forEach(attr=>{
                      if(attr.name=='fontSet'){
                        childAttrs.push({name: 'iconTypeIconSuffix',isBindable:false, value: 'fontGlyph'})
                      }
                      if(attr.name=='svgIcon' ){
                        childAttrs.push({name: 'iconTypeIconSuffix',isBindable:false, value: 'svgIcon'})
                      }
                    })
                    childAttrs.forEach(attr=>{
                      if(['matFormFieldColor','fontSet','fontIcon','svgIcon','defaultColor','inline'].includes(attr.name)){
                        attr.name=attr.name+'IconSuffix';
                      }})
                    //childAttrs = this.addNgIfAttr(child,htmlData,'BtnIcon')
                    attributes1 = attributes1.concat([...childAttrs as []])
                    attributes1.push({name: 'suffixType',isBindable:false, value: 'mat-icon'});
                    this.setInputProperties(matData, attributes1,existingObj);
                


                  } else {
                    matData['suffixMessage'] = nodeArray[i].childNodes[k].innerHTML;
                    let attributes = [{name: 'suffixMessage', value: nodeArray[i].childNodes[k].innerHTML}];
                    attributes.push({name: 'suffixType', value: 'span'});
                    attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
                    attributes = this.addStyleAttr(attributes,'SpanSuffix');
                    attributes = this.addEventAttr(attributes,'SpanSuffix');
                    attributes = this.addGlobalAttr(attributes,'SpanSuffix');
                    attributes = this.addFlexAttr(attributes,'SpanSuffix');
                    this.setInputProperties(matData, attributes,existingObj)
                  }
                }
                if (attr[y].name === 'matPrefix') {
                  // matData['prefixMessage'] = nodeArray[i].childNodes[k].innerHTML;
                  // let attributes = [{name: 'prefixMessage', value: nodeArray[i].childNodes[k].innerHTML}];
                  if (nodeArray[i].childNodes[k].localName === 'mat-icon') {
                    let attributes1=[];
                    // attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
                    // attributes = this.addStyleAttr(attributes,'IconPrefix');
                    // attributes = this.addEventAttr(attributes,'IconPrefix');
                    // attributes = this.addGlobalAttr(attributes,'IconPrefix');
                    // attributes = this.addFlexAttr(attributes,'IconPrefix');

                    let childIcon =nodeArray[i].childNodes[k];
                      
                    if(childIcon.innerHTML.indexOf('{{')>=0 && childIcon.innerHTML.indexOf('}}')>=0){
                      let simplifiedValue = childIcon.innerHTML.slice(childIcon.innerHTML.indexOf('{{')+2,
                      childIcon.innerHTML.indexOf('}}'));
                      attributes1 = [{name: 'iconIconPrefix',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
        
                    }
                    else{
                      attributes1 = [{name: 'iconIconPrefix',isBindable:false, value: childIcon.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];
        
                    }
                    let childAttrs = this.getElementAttrs(childIcon,htmlData);
        
                    childAttrs=this.addClassAttr(childAttrs,'IconPrefix');
                    childAttrs=this.addStyleAttr(childAttrs,'IconPrefix');
                    childAttrs = this.addEventAttr(childAttrs,'IconPrefix');
                    childAttrs = this.addGlobalAttr(childAttrs,'IconPrefix');
                    childAttrs = this.addFlexAttr(childAttrs,'IconPrefix');
                      let index1=attributes1.findIndex(a=>a.name=='iconIconPrefix')
                      if(attributes1[index1].value!=='' && attributes1[index1].value.length>0){
                        childAttrs.push({name: 'iconTypeIconPrefix',isBindable:false, value: 'fontLigature'})
                        childAttrs.push({name: 'iconPrefix',isBindable:false, value: attributes1[index1].value})
                      }
                    childAttrs.forEach(attr=>{
                      if(attr.name=='fontSet'){
                        childAttrs.push({name: 'iconTypeIconPrefix',isBindable:false, value: 'fontGlyph'})
                      }
                      if(attr.name=='svgIcon' ){
                        childAttrs.push({name: 'iconTypeIconPrefix',isBindable:false, value: 'svgIcon'})
                      }
                    })
                    childAttrs.forEach(attr=>{
                      if(['matFormFieldColor','fontSet','fontIcon','svgIcon','defaultColor','inline'].includes(attr.name)){
                        attr.name=attr.name+'IconPrefix';
                      }})
                    attributes1 = attributes1.concat([...childAttrs as []])
                    attributes1.push({name: 'prefixType',isBindable:false, value: 'mat-icon'});
                    this.setInputProperties(matData, attributes1,existingObj);
                



                  } else {
                    let attributes=[];
                    attributes.push({name: 'prefixType', value: 'span'});
                    attributes = attributes.concat([...this.getElementAttrs(nodeArray[i].childNodes[k],htmlData) as []])
                    attributes = this.addStyleAttr(attributes,'SpanPrefix');
                    attributes = this.addEventAttr(attributes,'SpanPrefix');
                    attributes = this.addGlobalAttr(attributes,'SpanPrefix');
                    attributes = this.addFlexAttr(attributes,'SpanPrefix');
                    this.setInputProperties(matData, attributes,existingObj)
                  }
                  // console.log('matData ==>>', matData);
                }
              }
            }
          }
          let attributesFormField =  this.getElementAttrs(nodeArray[i], htmlData);
          attributesFormField = this.addStyleAttr(attributesFormField,'MatFormField');
          attributesFormField = this.addClassAttr(attributesFormField,'MatFormField');
          attributesFormField = this.addEventAttr(attributesFormField,'MatFormField');
          attributesFormField = this.addGlobalAttr(attributesFormField,'MatFormField');
          attributesFormField = this.addFlexAttr(attributesFormField,'MatFormField');
         let attr2= this.getElementAttrs(child, htmlData)
         if(matData.type=="datePicker" && child.localName === 'input'){
           
          attr2= this.addStyleAttr(attr2,'Input');
          attr2 = this.addClassAttr(attr2,'Input');
          attr2 = this.addEventAttr (attr2,'Input');
          attr2 = this.addGlobalAttr(attr2,'Input');
          attr2 = this.addFlexAttr(attr2,'Input');
         }
          this.setInputProperties(matData, attributesFormField.concat(attr2),existingObj);
          nodeToObj.push(matData);

        }
        if( child.localName === 'mat-checkbox'){
          for(let j = 0; j<nodeArray[i].childNodes.length; j++){
          if(nodeArray[i].childNodes[j].localName === 'mat-checkbox'){
          if(matData['label'] && nodeArray[i].childNodes[j].innerHTML){
            let attributes1;
            if(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[j].innerHTML.indexOf('}}')>=0){
              let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')+2,
              nodeArray[i].childNodes[j].innerHTML.indexOf('}}'));
              attributes1 = [{name: 'label',isBindable:true, value: simplifiedValue}];
              
            }
            else{
              attributes1 = [{name: 'label',isBindable:false, value: nodeArray[i].childNodes[j].innerHTML}];

            }
            let checkboxAttr = this.getCheckboxAttrs(nodeArray[i].childNodes[j],htmlData).filter(attr => attr.name == 'changeC' || attr.name == 'onIndeterminateChange')
            this.setInputProperties(matData, attributes1.concat([...checkboxAttr as []]),existingObj);      
          }
        }
        if(nodeArray[i].childNodes[j].localName === 'mat-error'){
        let errorAttr =  this.getElementAttrs(nodeArray[i].childNodes[j], htmlData)
          if(nodeArray[i].childNodes[j].innerHTML){
            let attributes1 = [];
            if(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')>=0 && nodeArray[i].childNodes[j].innerHTML.indexOf('}}')>=0){
              let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].childNodes[j].innerHTML.indexOf('{{')+2,
              nodeArray[i].childNodes[j].innerHTML.indexOf('}}'));
              attributes1.push({name: 'requiredMessage',isBindable:true, value: simplifiedValue});
            }
            else{
              attributes1.push({name: 'requiredMessage',isBindable:false, value: nodeArray[i].childNodes[j].innerHTML});
            }
            let classError = errorAttr.filter(atr => {
              return atr.name == 'class'
            })
            let styleError = errorAttr.filter(atr => {
              return atr.name == 'style'
            })
            let valueClass = classError ? (classError.length ? classError[0].value : null) : null;
            let valueStyle = styleError ? (styleError.length ? styleError[0].value : null) : null;
            
            attributes1.push({name: 'class',isBindable:false, value: valueClass});
            attributes1.push({name: 'style',isBindable:false, value: valueStyle});
            attributes1=this.addClassAttr( attributes1,'Error');
            attributes1=this.addStyleAttr( attributes1,'Error');
            attributes1=this.addEventAttr( attributes1.concat([...this.getElementAttrs(nodeArray[i].childNodes[j],htmlData).filter(attr=>attr.value.parameters !== undefined) as []]),'Error');
            attributes1=this.addGlobalAttr( attributes1.concat([...this.getElementAttrs(nodeArray[i].childNodes[j],htmlData).filter(attr=>attr.value.parameters == undefined) as []]),'Error');
            attributes1=this.addFlexAttr( attributes1,'Error');
            this.setInputProperties(matData, attributes1,existingObj);     
          }
        }
          }
          let attrSpan = this.getElementAttrs(nodeArray[i], htmlData);
          attrSpan=this.addClassAttr(attrSpan,'Span');
          attrSpan=this.addStyleAttr(attrSpan,'Span');
          attrSpan=this.addEventAttr(attrSpan,'Span');
          attrSpan=this.addGlobalAttr(attrSpan,'Span');
          attrSpan=this.addFlexAttr(attrSpan,'Span');
          let attr1
          if(child.localName == 'mat-checkbox'){
            attr1 =this.getElementAttrs(child, htmlData).filter(attr => attr.name !== 'onInputChange')
          }
          else{
            attr1 =this.getElementAttrs(child, htmlData)
          }
          this.setInputProperties(matData, attr1.concat(attrSpan),existingObj);
          nodeToObj.push(matData);
        }
        if( child.localName === 'mat-slide-toggle') { 
          if(matData['label'] && child.innerHTML) {
            let attributes1;
            if(child.innerHTML.indexOf('{{')>=0 && child.innerHTML.indexOf('}}')>=0){
              let simplifiedValue = nodeArray[i].innerHTML.slice(child.innerHTML.indexOf('{{')+2,
              child.innerHTML.indexOf('}}'));
              attributes1 = [{name: 'label',isBindable:true, value: simplifiedValue}];

            }
            else{
              attributes1 = [{name: 'label',isBindable:false, value: child.innerHTML}];

            }
            let toggleAttr = this.getToggleAttributes(child,htmlData)
            this.setInputProperties(matData, attributes1.concat(toggleAttr),existingObj);
            
          }
          let attr1 =this.getElementAttrs(nodeArray[i], htmlData);
          let attr2;

          for(let j=0;j<nodeArray[i].children.length;j++){
            if(nodeArray[i].children[j].localName=="mat-error"){
              let child1=nodeArray[i].children[j];
              if(nodeArray[i].childNodes[j].innerHTML){
                let simplifiedValue = child1.innerHTML.slice(child1.innerHTML.indexOf('{{')+2,
                child1.innerHTML.indexOf('}}'));
             matData.validation.find(a=>a.name=="requiredMessage").value=simplifiedValue;
              }
              attr2=this.getElementAttrs(child1, htmlData).filter(at=> ['class', 'style'].includes(at.name));
              attr2=this.addClassAttr(attr2,'Error');
              attr2=this.addStyleAttr(attr2,'Error');
              attr2=this.getElementAttrs(child1, htmlData).filter(a => a.name !== '*ngIf');
              attr2=this.addEventAttr(attr2,'Error');
              attr2=this.addGlobalAttr(attr2,'Error');
              attr2=this.addFlexAttr(attr2,'Error');
              this.setInputProperties(matData, attr2,existingObj);
              // break;
          }
          }
        attr1=this.addClassAttr(attr1,'Span');
        attr1=this.addStyleAttr(attr1,'Span');
        attr1=this.addEventAttr(attr1,'Span');
        attr1=this.addGlobalAttr(attr1,'Span');
        attr1=this.addFlexAttr(attr1,'Span');

        let Attr=this.getElementAttrs(child, htmlData).filter(attr => attr.name !== 'onInputChange')
        this.setInputProperties(matData, Attr.concat(attr1),existingObj);
          nodeToObj.push(matData);
        }
        
        continue;
      }
      }
      if(nodeArray[i].localName === 'mat-radio-group') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i], htmlData).concat([...this.getRadioGroupAttr(nodeArray[i],htmlData) as []]);
        attributes = this.addStyleAttr(attributes,'RadioGroup');
        attributes =  this.addClassAttr(attributes,'RadioGroup');
        attributes =  this.addEventAttr(attributes,'RadioGroup');
        attributes =  this.addGlobalAttr(attributes,'RadioGroup');
        attributes =  this.addFlexAttr(attributes,'RadioGroup');
        //attributes = this.addNgIfAttr(nodeArray[i], htmlData,'RadioGroup')
   
        const existingObjId = attributes.find(attr => attr.name === 'customIdRadioGroup');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }

        if(existingObj.options.length > 0){
          this.setOptions(nodeArray[i], matData,existingObj,htmlData);
        }
          for(let j=0;j<nodeArray[i].children.length;j++){
            
          if(nodeArray[i].children[j].localName=="mat-radio-button"){
            let child1=nodeArray[i].children[j];
            let attr2;
            attr2=this.getElementAttrs(child1, htmlData).filter(at=> ['class', 'style'].includes(at.name) );
            attr2=this.getElementAttrs(child1, htmlData).filter(at=> !['class', 'style'].includes(at.name));
            this.setInputProperties(matData, attr2,existingObj);
        }
        }
        if(matData['label'] && nodeArray[i].innerHTML){
          let attributes1;
          if(nodeArray[i].innerHTML.indexOf('{{')>=0 && nodeArray[i].innerHTML.indexOf('}}')>=0){
            let simplifiedValue = nodeArray[i].innerHTML.slice(nodeArray[i].innerHTML.indexOf('{{')+2,
            nodeArray[i].innerHTML.indexOf('}}'));
            attributes1 = [{name: 'label',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];
            
          }
          else{
            attributes1 = [{name: 'label',isBindable:false, value: nodeArray[i].innerHTML.replace(/^\s+|\s+$/g, '').trim()}];

          }

          this.setInputProperties(matData, attributes1,existingObj);

        }
        attributes = attributes.concat([...this.getRadioAttrs(nodeArray[i], htmlData) as []]);
        this.setInputProperties(matData, attributes,existingObj);;
        nodeToObj.push(matData);
        continue;
      }

      if (nodeArray[i].localName === 'button') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        if(nodeArray[i].childNodes && nodeArray[i].childNodes.length>0){
          for (let index = 0; index < nodeArray[i].childNodes.length; index++) {
            const child = nodeArray[i].childNodes[index];
            if(child.localName==="mat-icon"){
              let attributes1;
            if(child.innerHTML.indexOf('{{')>=0 && child.innerHTML.indexOf('}}')>=0){
              let simplifiedValue = child.innerHTML.slice(child.innerHTML.indexOf('{{')+2,
              child.innerHTML.indexOf('}}'));
              attributes1 = [{name: 'iconIconButton',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

            }
            else{
              attributes1 = [{name: 'iconIconButton',isBindable:false, value: child.innerHTML.replace(/^\s+|\s+$/g, '').trim()}];

            }
            let childAttrs = this.getElementAttrs(child,htmlData);

            childAttrs=this.addClassAttr(childAttrs,'IconButton');
            childAttrs=this.addStyleAttr(childAttrs,'IconButton');
            childAttrs = this.addEventAttr(childAttrs,'IconButton');
            childAttrs = this.addGlobalAttr(childAttrs,'IconButton');
            childAttrs = this.addFlexAttr(childAttrs,'IconButton');
              let index1=attributes1.findIndex(a=>a.name=='iconIconButton')
              if(attributes1[index1].value!=='' && attributes1[index1].value.length>0){
                childAttrs.push({name: 'iconTypeIconButton',isBindable:false, value: 'fontLigature'})
                childAttrs.push({name: 'iconButton',isBindable:false, value: attributes1[index1].value})
              }
            childAttrs.forEach(attr=>{
              if(attr.name=='fontSet'){
                childAttrs.push({name: 'iconTypeIconButton',isBindable:false, value: 'fontGlyph'})
              }
              if(attr.name=='svgIcon' ){
                childAttrs.push({name: 'iconTypeIconButton',isBindable:false, value: 'svgIcon'})
              }
            })
            childAttrs.forEach(attr=>{
              if(['matFormFieldColor','fontSet','fontIcon','svgIcon'].includes(attr.name)){
                attr.name=attr.name+'IconButton';
              }})
            attributes1 = attributes1.concat([...childAttrs as []])
            this.setInputProperties(matData, attributes1,existingObj);
        
          }
          }
        }
        let x=nodeArray[i].childNodes[2]?2:0;
        if(matData['label'] && nodeArray[i].childNodes[x]){
          let attributes1;
          if(nodeArray[i].childNodes[x].textContent.indexOf('{{')>=0 && nodeArray[i].childNodes[x].textContent.indexOf('}}')>=0){
            let simplifiedValue = nodeArray[i].childNodes[x].textContent.slice(nodeArray[i].childNodes[x].textContent.indexOf('{{')+2,
            nodeArray[i].childNodes[x].textContent.indexOf('}}'));
            attributes1 = [{name: 'label',isBindable:true, value: simplifiedValue.replace(/^\s+|\s+$/g, '').trim()}];

          }
          else{
            attributes1 = [{name: 'label',isBindable:false, value: nodeArray[i].childNodes[x].textContent.replace(/^\s+|\s+$/g, '').trim()}];

          }
          this.setInputProperties(matData, attributes1,existingObj);
        }
        this.setInputProperties(matData, attributes,existingObj);
        let stepperBtn
        existingObj?.properties?.forEach(element => {
          if(element.changeableKey=='matStepperPrevious'|| element.changeableKey=='matStepperNext'){
            stepperBtn=element.insideStep;
          }
        });
        matData.properties.forEach(element => {
          if(element.changeableKey=='matStepperPrevious'|| element.changeableKey=='matStepperNext'){
            element.insideStep=stepperBtn ;
          }
        });
        nodeToObj.push(matData);
        continue;
      }
      if (nodeArray[i].localName === 'div') {
        let matData = await this.widgetService.getObjFromNode('flexLayout');
        let value=[];
        if(nodeArray[i].childNodes){
          matData.value = await this.getChildrens(nodeArray[i].childNodes,value,htmlData);
        }
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
        if(!(attributes.find(attr=>attr.name=="fxFlex"))){
          matData['fxFlex']=null;
          matData.properties.find(prop=>prop.name==="fxFlex").value=null;
        }
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        this.setInputProperties(matData, attributes,existingObj);
        matData['margin'] = matData['margin'] !== null ? matData['margin'] : 10
        matData['padding'] = matData['padding'] !== null ? matData['padding'] : 10
        nodeToObj.push(matData);
        continue;

      }
      if (nodeArray[i].localName === 'form') {
        const matData = await this.widgetService.getObjFromNode('form');
        const value = [];
        if(nodeArray[i].childNodes){
          matData.value = await this.getChildrens(nodeArray[i].childNodes, value, htmlData);
        }
        let attributes = this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        this.setInputProperties(matData, attributes,existingObj);
        matData['width']=matData['width'] !== null ? matData.width  : 768;
        matData['height']=matData['height'] !== null ? matData.height  : 100;
        nodeToObj.push(matData);
        continue;
      // }

      }
      if(Object.values(HeadingEnum).includes(nodeArray[i].localName)){
        if(this.getElementAttrs(nodeArray[i], htmlData).find(attr => attr.value === 'cdk-visually-hidden')) {
          continue;
        }
        let matData;
        matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let attributes=this.getElementAttrs(nodeArray[i], htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        matData['text'] = nodeArray[i].innerHTML;
        // if it has {{}} then it is binded
        if(nodeArray[i].innerHTML.indexOf('{{')>=0 && nodeArray[i].innerHTML.indexOf('}}')>=0){
          const simplifiedValue = nodeArray[i].innerHTML.slice(
            nodeArray[i].innerHTML.indexOf('{{')+2,
                                    nodeArray[i].innerHTML.indexOf('}}')
                                  ).trim();
                                  attributes.push({name: 'text',isBindable:true, value: simplifiedValue});
                                }
        else{
          attributes.push({name: 'text',isBindable:false, value: nodeArray[i].innerHTML});
        }
        await this.setInputProperties(matData, attributes,existingObj);
        nodeToObj.push(matData);
        continue;
      }
      if(nodeArray[i].localName === 'mat-paginator'){
        attrPaginator = this.getElementAttrsPaginator(nodeArray[i],htmlData);
        let id:any;
        if(attrPaginator.findIndex(attr=>attr.name==='templateRef')>=0){
          //matPaginatorid
          id = attrPaginator.find(attr=>attr.name==='templateRef').value;
          id=id.replace('MatPaginator','').trim();
          let objTable=nodeToObj[nodeToObj.length-1];
          let index = nodeToObj.length-1;
            const existingObjId = objTable.properties.find(prop=>prop.name==="customId");
            let existingObj;
            if(existingObjId) {
              existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
            }
            
            if(attrPaginator.findIndex(attr=>attr.name==='templateRef' && attr.value.includes(id))>=0){
              attrPaginator.push({name:"addPagination",value:true,isBindable:false});
            }
            else{
              attrPaginator=[];
              attrPaginator.push({name:"addPagination",value:false,isBindable:false});
            }
            attrPaginator = this.addStyleAttr(attrPaginator,'MatPaginator');
            attrPaginator = this.addEventAttr(attrPaginator,'MatPaginator');
            attrPaginator = this.addGlobalAttr(attrPaginator,'MatPaginator');
            attrPaginator = this.addFlexAttr(attrPaginator,'MatPaginator');
            this.setInputProperties(objTable,attrPaginator,existingObj);

            attrPaginator=[];
            nodeToObj[index]=objTable;
          
        }
        continue;

      }
      if (nodeArray[i].localName === 'mat-table') {
        let matData = this.widgetService.getObjFromNode(nodeArray[i].localName);
        let children = nodeArray[i].childNodes;
        let attributes = this.getElementAttrs(nodeArray[i],htmlData);
        const existingObjId = attributes.find(attr => attr.name === 'customId');
        let existingObj;
        if(existingObjId) {
          existingObj = this.findObj(this.completeDraggedArrayBk, Number(existingObjId.value.trim()), 'value');
        }
        
        if(addFilter){
          attributes.push({name:'addFiltering',value:true,isBindable:false});
          attributes = attributes.concat([...filterAttributes] as []);
        }
        let matNoRowDataStr='';
        if(attrPaginator.length && attrPaginator.length>0){
          attrPaginator.push({name:"addPaginator",value:true,isBindable:false});
            this.setInputProperties(matData,attrPaginator,existingObj);
        }
        for(let j=0; j<children.length; j++) {
          if(children[j].localName==="ng-container" && this.getElementAttrs(children[j],htmlData).find(attr=>attr.name==='matColumnDef')){
            //its first ng-container
           
            if(children[j].childNodes && children[j].childNodes.length>0){
              for(let k=0; k<children[j].childNodes.length; k++) {
                if(children[j].childNodes[k].localName==='mat-header-cell'){
                  let attributes = this.getElementAttrs(children[j].childNodes[k],htmlData);
                  attributes = this.addEventAttr(attributes,'MatHeaderCell');
                  attributes = this.addFlexAttr(attributes,'MatHeaderCell');
                  this.setInputProperties(matData,attributes,existingObj);
                }
                if(children[j].childNodes[k].localName==='mat-cell'){
                  let attributes = this.getElementAttrs(children[j].childNodes[k],htmlData);
                  attributes = this.addStyleAttr(attributes,'MatCell');
                  attributes = this.addEventAttr(attributes,'MatCell');
                  attributes = this.addGlobalAttr(attributes,'MatCell');
                  attributes = this.addFlexAttr(attributes,'MatCell');
                  this.setInputProperties(matData,attributes,existingObj);
                }
                if(children[j].childNodes[k].localName==='ng-container'){
                  if(children[j].childNodes[k].childNodes && children[j].childNodes[k].childNodes.length>0){
                    for(let l=0; l<children[j].childNodes[k].childNodes.length; l++) {
                      if(children[j].childNodes[k].childNodes[l].localName==='mat-footer-cell'){
                        let attributes = this.getElementAttrs(children[j].childNodes[k].childNodes[l],htmlData);
                        attributes = this.addStyleAttr(attributes,'MatFooterCell');
                        attributes = this.addClassAttr(attributes,'MatFooterCell');
                        attributes = this.addEventAttr(attributes,'MatFooterCell');
                        attributes = this.addGlobalAttr(attributes,'MatFooterCell');
                        attributes = this.addFlexAttr(attributes,'MatFooterCell');
                        this.setInputProperties(matData,attributes,existingObj);
                      }
                    }
                  }
                  
                }

              }
              let attributes = this.getElementAttrs(children[j],htmlData);
              attributes = this.addStyleAttr(attributes,'MatColumnDef');
              this.setInputProperties(matData,attributes,existingObj);
            }
          }
          if(children[j].localName==="mat-header-row"){
            let attributes1 = this.getElementAttrsMatHeaderRow(children[j],htmlData);
            let index= attributes1.findIndex(atr=>atr.name==="columnArrayNameHeader");
            if(index>=0){
              if(attributes1[index].value.includes('sticky')){
                let values=attributes1[index].value.split(';');
                attributes1[index].value=values[0]?values[0]:null;
                // sticky:'true'
                let value=values[1].split(':');
                if(value[1].includes(`'`)){
                  attributes1.push({name:'matHeaderRowDefSticky',isBindable:true,value:value[1]});
                }
                else if(value[1]!=='true' && value[1]!=="false"){
                  attributes1.push({name:'matHeaderRowDefSticky',isBindable:true,value:value[1].replace(/'/g,'')});
                }
                else{
                  attributes1.push({name:'matHeaderRowDefSticky',isBindable:false,value:value[1]});
                }
              }
            }
            attributes1 = this.addStyleAttr(attributes1,'MatHeaderRow');
            attributes1 = this.addEventAttr(attributes1,'MatHeaderRow');
            attributes1 = this.addGlobalAttr(attributes1,'MatHeaderRow');
            attributes1 = this.addFlexAttr(attributes1,'MatHeaderRow');
            this.setInputProperties(matData,attributes1,existingObj);
          }
          if(children[j].localName==="mat-footer-row"){
            let attributes1 = this.getElementAttrsMatFooterRow(children[j],htmlData);
            let index= attributes1.findIndex(atr=>atr.name==="columnArrayNameFooter");
            if(index>=0){
              if(attributes1[index].value.includes('sticky')){
                let values=attributes1[index].value.split(';');
                attributes1[index].value=values[0];
                // sticky:'true'
                let value=values[1].split(':');
                if(value[1].includes(`'`)){
                  attributes1.push({name:'matFooterRowDefSticky',isBindable:true,value:value[1]});
                }
                else if(value[1]!=='true' && value[1]!=="false"){
                  attributes1.push({name:'matFooterRowDefSticky',isBindable:true,value:value[1].replace(/'/g,'')});
                }
                else{
                  attributes1.push({name:'matFooterRowDefSticky',isBindable:false,value:value[1]});
                }
              }
            }
            attributes1 = this.addStyleAttr(attributes1,'MatFooterRow');
            this.setInputProperties(matData,attributes1,existingObj);
          }
          if(children[j].localName === "tr"){
            let attributes = this.getElementAttrs(children[j],htmlData);
            attributes= this.addStyleAttr(attributes,'MatNoDataRow');
            attributes= this.addClassAttr(attributes,'MatNoDataRow');
            this.setInputProperties(matData,attributes,existingObj);
          }
          if(children[j].localName==="mat-row"){
            let attributes = this.getElementAttrs(children[j],htmlData);
            if(attributes.find(att=>att.name==="matRipple")){
              let index = attributes.findIndex(att=>att.name==="matRipple");
              attributes[index].value=true;
            }

            this.setInputProperties(matData,attributes,existingObj);
          }
          if(children[j].nodeName==='#text' && children[j].data !== '\n  ' 
          && children[j].previousSibling && 
          (children[j].previousSibling?.localName==='mat-row' || children[j].previousSibling?.localName==='mat-footer-row'))
          {
            matNoRowDataStr=children[j].data;
          }
        }

        if(matNoRowDataStr!==''){
          if(matNoRowDataStr.indexOf('{{')>=0 && matNoRowDataStr.indexOf('}}')>=0){
            let simplifiedValue = matNoRowDataStr.slice(matNoRowDataStr.indexOf('{{')+2,
            matNoRowDataStr.indexOf('}}')).trim();
            attributes.push({name:"matNoDataRowMessage",isBindable:true,value:simplifiedValue})
  
          }
          else{
            attributes.push({name:"matNoDataRowMessage",isBindable:false,value:matNoRowDataStr})
  
          }
          // attributes.push({name:"matNoRowDataMessage",isBindable:true,value:val})
        }
        attributes= this.addStyleAttr(attributes,'MatNoDataRow');
        attributes= this.addClassAttr(attributes,'MatNoDataRow');
        attributes= this.addEventAttr(attributes,'MatNoDataRow');
        attributes= this.addGlobalAttr(attributes,'MatNoDataRow');
        attributes= this.addFlexAttr(attributes,'MatNoDataRow');
        this.setInputProperties(matData,attributes,existingObj);
        matData['dataSource']=existingObj['dataSource']
        nodeToObj.push(matData);
        addFilter=false;
        attrPaginator=[];
        continue;
      }
     else if(!addFilter) { 
       
       nodeToObj.push(this.widgetService.getObjFromNode(nodeArray[i].localName));
       if(nodeToObj[0] === undefined){
         return;
       }
      this.setProperties(nodeToObj, this.getElementAttrs(nodeArray[i], htmlData));
      let childNode = nodeArray[i].childNodes;
      if (childNode.length) {
        if (!nodeToObj[i].value) {
          nodeToObj[i]['value'] = [];
        }
        this.getChildrens(childNode, nodeToObj[i].value, htmlData);
      }
    }
    }
    console.log('created node to obj', nodeToObj);
    return nodeToObj;
  }
  addStyleAttr(attr: any[], tag: string) {
    if(attr.find(at=>at.name==='style')){
      let i = attr.findIndex(at=>at.name==='style');
      attr[i].name=attr[i].name+tag;
    }
    return attr;
  }
  addClassAttr(attr: any[], tag: string) {
    if(attr.find(at=>at.name==='class')){
      let i = attr.findIndex(at=>at.name==='class');
      attr[i].name=attr[i].name+tag;
    }
    return attr;
  }
  addEventAttr(attr: any[], tag: string) {
    attr.forEach( attr => {
      for(let i=0;i<this.eventList.length;i++){
        if(attr.name !== undefined && this.eventList[i] === attr.name){
          attr.name = attr.name+tag;
        }
        else if(attr.name !== undefined && attr.name === 'optionSelected'){
          attr.name = attr.name+ 'Chip';
        }
      }
    })
    return attr;
  }
  addGlobalAttr(attr: any[], tag: string) {
    attr.forEach( attr => {
      for(let i=0;i<this.globalList.length;i++){
        if(attr.name !== undefined && this.globalList[i] === attr.name && attr.name == '*ngIf'){
          attr.name="ngIF" + tag;
        }
        else if(attr.name !== undefined && this.globalList[i] === attr.name){
          attr.name = attr.name+tag;
        }
      }
    })
    return attr;
  }
  addFlexAttr(attr: any[], tag: string) {
    attr.forEach( attr => {
      for(let i=0;i<this.flexList.length;i++){
        if(attr.name !== undefined && this.flexList[i] === attr.name){
          attr.name = attr.name+tag;
        }
      }
    })
    return attr;
  }
  behaviourAttributes = ['draggable', 'autocomplete', 'autofocus', 'hidden'];
  accessibilityAttributes = ['aria-label', 'aria-labelledby'];
  validationAttributes = ['readonly', 'required', 'requiredMessage', 'minlengthMessage', 'maxlengthMessage', 'patternMessage','minLength','maxLength','pattern','size'];
  formFieldAttributes = ['requireMarker', 'customLabel', 'suffixMessage', 'prefixMessage', 'hintMessage', 'hintLabel', 'prefixType', 'suffixType', 'appearance', 'label'];
  booleanValue = ['editable','inline', 'disabled', 'selected','disableripple','translate','matChipListStacked','selectable','hideToggle','multi' ,'selectableChip','removable','disabledInput', 'formnovalidate', 'autofocus','readonly','multiple','disableOptionCentering','spellcheck', 'translate','hidden', 'draggable','autofocus','contentEditable','restoreFocus','disabledPicker','opened','touchUi','disabledToggle','requiredStart','requiredEnd','directiveImg','completed','editable','linear','hasError','optional','matHeaderRowDefSticky','matFooterRowDefSticky',
                  'fxFlexFill','fxFlexFillXs','fxFlexFillSm','fxFlexFillMd','fxFlexFillLg','fxFlexFillXl','fxFlexFillLtSm','fxFlexFillLtMd','fxFlexFillLtLg','fxFlexFillLtXl','fxFlexFillGtXs','fxFlexFillGtSm','fxFlexFillGtMd','fxFlexFillGtLg','matStepperNext','matStepperPrevious','matRipple', 'pageDisabled','hidePageSize',
                  'autosize','hasBackdrop','openedLeft','openedRight','autoFocusLeft','autoFocusRight','disableCloseLeft','disableCloseRight','fixedInViewportLeft','fixedInViewportRight',
                  'fxFlexFillContent','fxFlexFillContentXs','fxFlexFillContentSm','fxFlexFillContentMd','fxFlexFillContentLg','fxFlexFillContentXl','fxFlexFillContentLtSm','fxFlexFillContentLtMd','fxFlexFillContentLtLg','fxFlexFillContentLtXl','fxFlexFillContentGtXs','fxFlexFillContentGtSm','fxFlexFillContentGtMd','fxFlexFillContentGtLg',
                  'fxFlexFillHeader','fxFlexFillHeaderXs','fxFlexFillHeaderSm','fxFlexFillHeaderMd','fxFlexFillHeaderLg','fxFlexFillHeaderXl','fxFlexFillHeaderLtSm','fxFlexFillHeaderLtMd','fxFlexFillHeaderLtLg','fxFlexFillHeaderLtXl','fxFlexFillHeaderGtXs','fxFlexFillHeaderGtSm','fxFlexFillHeaderGtMd','fxFlexFillHeaderGtLg',
                  'fxFlexFillAction','fxFlexFillActionXs','fxFlexFillActionSm','fxFlexFillActionMd','fxFlexFillActionLg','fxFlexFillActionXl','fxFlexFillActionLtSm','fxFlexFillActionLtMd','fxFlexFillActionLtLg','fxFlexFillActionLtXl','fxFlexFillActionGtXs','fxFlexFillActionGtSm','fxFlexFillActionGtMd','fxFlexFillActionGtLg',
                  'fxFlexFillFooter','fxFlexFillFooterXs','fxFlexFillFooterSm','fxFlexFillFooterMd','fxFlexFillFooterLg','fxFlexFillFooterXl','fxFlexFillFooterLtSm','fxFlexFillFooterLtMd','fxFlexFillFooterLtLg','fxFlexFillFooterLtXl','fxFlexFillFooterGtXs','fxFlexFillFooterGtSm','fxFlexFillFooterGtMd','fxFlexFillFooterGtLg',
                ];
  simpleAttributes = ['inputType', 'matFormFieldColor','title','dir','templateRef'];
  // to generate unique ids, for validation and to add css classes
  // (when generating array from markup)
  responsiveSuffixes=['Xs','Sm','Md','Lg','Xl','LtSm','LtMd','LtLg','LtXl','GtXs','GtSm','GtMd','GtLg'];
  async getResponsiveFlexProps(matData,attributes,existingObj,type){
    for(let i=0;i<attributes.length;i++){
      for(let j=0;j<this.responsiveSuffixes.length;j++){
      const suffix = this.responsiveSuffixes[j];
        if(attributes[i].name ==='fxLayout'+type+suffix) {
          let fxlayoutArr =  attributes[i].value.split(" ");
          matData['fxLayoutDir'+type+suffix]=fxlayoutArr[0];
          matData = await this.setMatdataPropertyArrayValue(matData,'fxLayoutDir'+type+suffix, fxlayoutArr[0],existingObj);
        }
        if(attributes.find(attr=>attr.name==='wrapping'+type+suffix)){
          matData[attributes[i].name] =   attributes[i].value;
          matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, attributes[i].value,existingObj);
        }
        else if(attributes.findIndex(attr=>attr.name==='wrapping'+type+suffix)<=0){
          if(attributes.findIndex(attr=>attr.name==='fxLayout'+type+suffix)>=0){

            let value=attributes.find(attr=>attr.name==='fxLayout'+type+suffix).value;
            let fxlayoutArr =  value.split(" ");
            let wrapping ={name:'wrapping'+type+suffix, value:fxlayoutArr[1],isBindable: false};
            attributes.push(wrapping);
          }
        }
        if(attributes[i].name === 'fxLayoutAlign'+type+suffix){
          let fxlayoutalign = attributes[i].value.split(" ");
          matData['fxLayoutAlignh'+type+suffix]=fxlayoutalign[0];
          matData = await this.setMatdataPropertyArrayValue(matData,'fxLayoutAlignh'+type+suffix, fxlayoutalign[0],existingObj);
          matData['fxLayoutAlignv'+type+suffix]=fxlayoutalign[1];
          matData = await this.setMatdataPropertyArrayValue(matData,'fxLayoutAlignv'+type+suffix, fxlayoutalign[1],existingObj);
       }
       else if (matData.properties && matData.properties.find(beh=>beh.name===attributes[i].name) && attributes[i].name.includes('fx') && (attributes[i].name.toLowerCase().includes('xs') 
       || attributes[i].name.toLowerCase().includes('sm') ||
       attributes[i].name.toLowerCase().includes('md') ||
       attributes[i].name.toLowerCase().includes('lg') ||
       attributes[i].name.toLowerCase().includes('xl') )) {
         if(attributes[i].isBindable===true){
           this.setVariableData(matData, 'properties', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
             matData=res;
           });
         }
         else{
          this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'properties',existingObj).then(res=>{
             matData=res;
           });
         }
       
   
       }
      }
    }

  }
  async getFlexProperties(matData,attributes,existingObj,type){
    let attr1=[];
    for(let i=0;i<attributes.length;i++){
    if(attributes[i] && attributes[i].name && attributes[i].name.includes('fx') && (attributes[i].name.toLowerCase().includes('xs') 
    || attributes[i].name.toLowerCase().includes('sm') ||
    attributes[i].name.toLowerCase().includes('md') ||
    attributes[i].name.toLowerCase().includes('lg') ||
    attributes[i].name.toLowerCase().includes('xl') )
    ){
      attr1.push(attributes[i]);
      await this.getResponsiveFlexProps(matData,attr1,existingObj,type);
    }
    if(attributes[i].name ==='fxLayout'+type) {
      // console.log('flex attr',attributes);
      let fxlayoutArr =  attributes[i].value.split(" ");
      if(attributes.find(attr => attr.name == 'fxLayout'+type)) {
        console.log(attributes.find(attr => attr.name == 'fxLayout'+type));
        attributes[attributes.findIndex(attr => attr.name == 'fxLayout'+type)].value = fxlayoutArr[0];
        matData['fxLayoutDir'+type]=fxlayoutArr[0];
        matData = await this.setMatdataPropertyArrayValue(matData,'fxLayoutDir'+type, fxlayoutArr[0],existingObj);
        // matData.properties? matData.properties.find(prop=>prop.name==='fxLayoutDir').value=fxlayoutArr[0];
        
      } else {
        let fxlayout ={name:'fxLayout'+type, value:fxlayoutArr[0],isBindable: false};
        attributes.push(fxlayout);
      }
      if(attributes.find(attr => attr.name == 'wrapping'+type)) {
        if(fxlayoutArr.length>1)
        attributes[attributes.findIndex(attr => attr.name == 'wrapping'+type)].value = fxlayoutArr[1]
      } else {
        let wrapping ={name:'wrapping'+type, value:fxlayoutArr[1],isBindable: false};
        attributes.push(wrapping);
      }
    } 
    if(attributes[i].name ==='wrapping'+type){
      matData[attributes[i].name] =   attributes[i].value;
      matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, attributes[i].value,existingObj);
    }
    if(attributes[i].name ==='fxLayoutAlign'+type) {
      matData[attributes[i].name] =   attributes[i].value;
      matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, attributes[i].value,existingObj);

      let fxLayoutAlignArr =  attributes[i].value.split(" ");
      if(attributes.find(attr => attr.name == 'fxLayoutAlignh'+type)) {
        attributes[attributes.findIndex(attr => attr.name == 'fxLayoutAlignh'+type)].value = fxLayoutAlignArr[0];
        matData['fxLayoutAlignh'+type] =  fxLayoutAlignArr[0];
        matData = await this.setMatdataPropertyArrayValue(matData, 'fxLayoutAlignh'+type, fxLayoutAlignArr[0],existingObj);
      } else {
        let fxLayoutAlignh ={name:'fxLayoutAlignh'+type, value:fxLayoutAlignArr[0],isBindable: false};
        attributes.push(fxLayoutAlignh);
        matData['fxLayoutAlignh'+type] =  fxLayoutAlignArr[0];
        matData = await this.setMatdataPropertyArrayValue(matData, 'fxLayoutAlignh'+type, fxLayoutAlignArr[0],existingObj);
      }
      if(attributes.find(attr => attr.name == 'fxLayoutAlignv'+type)) {
        attributes[attributes.findIndex(attr => attr.name == 'fxLayoutAlignv'+type)].value = fxLayoutAlignArr[1]
        matData['fxLayoutAlignv'+type] =  fxLayoutAlignArr[1];
        matData = await this.setMatdataPropertyArrayValue(matData, 'fxLayoutAlignv'+type, fxLayoutAlignArr[1],existingObj);
      } else {
        let fxLayoutAlignv ={name:'fxLayoutAlignv'+type, value:fxLayoutAlignArr[1],isBindable: false}; 
        attributes.push(fxLayoutAlignv);
        matData['fxLayoutAlignv'+type] =  fxLayoutAlignArr[1];
        matData = await this.setMatdataPropertyArrayValue(matData, 'fxLayoutAlignv'+type, fxLayoutAlignArr[1],existingObj);
      }
      console.log(attributes);
    } 
    else if (matData && matData.properties && matData.properties.find(beh=>beh.name===attributes[i].name) && attributes[i].name.includes('fx') && !(attributes[i].name.toLowerCase().includes('xs') 
    || attributes[i].name.toLowerCase().includes('sm') ||
    attributes[i].name.toLowerCase().includes('md') ||
    attributes[i].name.toLowerCase().includes('lg') ||
    attributes[i].name.toLowerCase().includes('xl') )) {

      if(attributes[i].isBindable===true){
        this.setVariableData(matData, 'properties', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
          matData=res;
        });
      }
      else{
       this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'properties',existingObj).then(res=>{
          matData=res;
        });
      }
    

    }
  }
 
  }
  getMethodsThruScript(pid){
    return new Promise((resolve,reject)=>{
      this.getApi('page/get-script-string' + `?pageId=${pid}`, 1).subscribe(success => {
        if (success.status === 200) {
          this.getmethods(success.body.data).then(res=>{
            resolve(res);
          })
        }
      });
    })
  }
  functionResp;
  functionArray;
  getmethods(string) {
    return new Promise((resolve,reject)=>{
      this.postApi('page/return-method-names', string, {}).subscribe(success => {
  
        if (success.status === 200) {
          // this.functionResp = {"functions":[],"classes":[{"name":"np2Component","methods":[{"returnType":null,"name":"ngOnInit","start":388,"end":407,"text":"\r\n\tngOnInit() {\r\n\t}","arguments":[]},{"returnType":null,"name":"fun","start":407,"end":425,"text":"\r\n\r\n\tfun() {\r\n\r\n\t}","arguments":[]}],"typeParameters":[],"typeParameterConstraint":[],"implements":[{"typeName":"OnInit","nameSpace":"","basicName":"OnInit","typeKind":0,"typeArguments":[],"modulePath":""}],"fields":[{"name":"itemForm","type":{"typeName":"FormGroup","nameSpace":"","basicName":"FormGroup","typeKind":0,"typeArguments":[],"modulePath":""},"annotations":[],"valueConstraint":null,"optional":false,"decorators":[]}],"isInterface":false,"decorators":[{"name":"Component","arguments":[{"selector":"app-np2","templateUrl":"./np2.component.html","styleUrls":["./np2.component.css"]}]}],"annotations":[],"extends":[],"moduleName":null,"annotationOverridings":{}}],"aliases":[],"enumDeclarations":[],"imports":{},"_imports":[{"clauses":["Component","OnInit"],"absPathNode":["@angular/core"],"isNodeModule":true}],"name":""};
          this.functionResp = success.body;
          this.functionArray = this.functionResp.functions;
          console.log('functions>>', this.functionResp)
          // adding class methods in functionArray
          this.functionArray = this.functionArray.concat(
            this.functionResp.classes.map((a) => a.methods).reduce((a,b) => a.concat(b)));
            // this.getFieldData();
            resolve(this.functionArray);
  
        } else {
          this.functionArray = null;
          resolve(this.functionArray);
        }
      }, error => {
        this.functionArray = null;
        reject(this.functionArray);
      })
    })
  }
   componentMapper:any = {
    input: this.inputWidget,
    button: buttonWidget,
    select: MatSelectWidget,
    checkbox: checkboxWidget,
    textArea : TextAreaWidget,
    autoComplete : MatAutoCompleteWidget,
    toggle: MatSlideToggleWidget,
    datePicker: DatePickerWidget,
    agGrid: agGridWidget,
    // toolbar: ToolbarWidget,
    matTable: tableWidget,
    // list: ListWidget,
    accordion: AccordionWidget,
     tab: tabWidget,
     tabGroup: tabGroupWidget,
    stepper: StepperWidget,
    // slider: sliderwidget,
    spinner: MatProgressSpinnerWidget,
    icon: MatIconsWidget,
    // progressBar: progressBarWidget,
    form: formWidget,
    image: ImageWidget,
    radioButton: MatRadioBtnWidget,
    card: CardWidget,
    // ngContainer: ContainerWidget,
    // flexLayout: flexLayoutWidget,
    divider: MatDividerWidget,
    img:ImageWidget,
    h1: HeadingWidget,
    h2: HeadingWidget,
    h3: HeadingWidget,
    h4: HeadingWidget,
    h5: HeadingWidget,
    h6: HeadingWidget,
    span: HeadingWidget,
    p: HeadingWidget,
    chiplist:ChipListWidget,
    matExpansionPanel:PanelWidget,
    step:StepWidget,
    sideNav:sideNavWidget,
    flexLayout:ContainerWidget
  };
  tags:any=[];
  getAllTags(){
    let widgets = Object.keys(this.componentMapper);
    widgets.forEach(widget=>{
      if(widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout'){
        this.tags= this.tags.concat([...Object.values(this.componentMapper[widget].getTags(widget)).map((tag:any)=>tag.tagName)]);
      }
      else{
        this.tags= this.tags.concat([...Object.values(this.componentMapper[widget].getTags()).map((tag:any)=>tag.tagName)]);
      }
    })
  }
  getTagClasses(wType){
    let classes=[];
    if( this.componentMapper[wType] === undefined){
      return [];
    }
    else{
      if(wType == 'h1' || wType == 'h2' || wType == 'h3' || wType == 'h4' || wType == 'h5' || wType == 'h6' || wType == 'span' || wType == 'p' || wType == 'flexLayout'){
        classes = classes.concat([...Object.values(this.componentMapper[wType].getTags(wType)).map((tag:any)=>tag.cssClassName)]);
        return classes;
      }
      else{
        classes = classes.concat([...Object.values(this.componentMapper[wType].getTags()).map((tag:any)=>tag.cssClassName)]);
        return classes;
      }
    }
  }
  getTagsArr(widget){
    if(widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout'){
      return (Object.values(this.componentMapper[widget].getTags(widget)) as any[]);
    }
    else{
      return (Object.values(this.componentMapper[widget].getTags()) as any[]);
    }
  }
  getTagClass(widget,tagName){
    if(widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout'){
      return (Object.values(this.componentMapper[widget].getTags(widget)) as any[])
              .find((t:any)=>t.tagName==tagName).cssClassName;
    }
    else{
      return (Object.values(this.componentMapper[widget].getTags()) as any[])
              .find((t:any)=>t.tagName==tagName).cssClassName;
    }
  }
  getTagFromClass(widget,className){
    if(widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout'){
      return (Object.values(this.componentMapper[widget].getTags(widget)) as any[])
              ?.find((t:any)=>t.cssClassName==className)?.tagName;
    }
    else{
      return (Object.values(this.componentMapper[widget].getTags()) as any[])
              ?.find((t:any)=>t.cssClassName==className)?.tagName;
    }
  }
  getTags(widget){
    if(widget == 'h1' || widget == 'h2' || widget == 'h3' || widget == 'h4' || widget == 'h5' || widget == 'h6' || widget == 'span' || widget == 'p' || widget == 'flexLayout'){
      return Object.values(this.componentMapper[widget].getTags(widget));
    }
    else{
      return Object.values(this.componentMapper[widget].getTags());
    }
  }
  
  getClassfromStr(str,id){
    let classActual:any= str.split('-');
    let indexId = classActual.indexOf(id);
    classActual.splice(indexId,1);
    classActual= classActual.join('-');
    classActual='.'+classActual+'-';
    return classActual;
  }
  assignClassToTags(matData,className,classValue,id){
    if(id){
      let classTofind = this.getClassfromStr(className,id);
      let tagName = this.getTagFromClass(matData.type,classTofind);
      if(tagName==''){
        matData['class']=classValue;
        matData.properties.find(prop=>prop.changeableKey==='class').value=classValue;
      }
      if(tagName && matData.properties.find(prop=>prop.changeableKey==='class'+tagName)){
        matData['class'+tagName]=classValue;
        matData.properties.find(prop=>prop.changeableKey==='class'+tagName).value=classValue;
      }
      return matData;
    }
  }
  async setInputProperties(matData, attributes,existingObj) {
    matData = this.setCSSforwidget(matData,existingObj);
    for (let i=0; i<attributes.length; i++) {
      if (attributes[i].name) {
        if(attributes[i].name==="*ngIf"){          
          let attr=attributes[i];
          attr.name="ngIF";
          attr.isBindable=true;
          attr.value=attributes[i].value;
          attributes.push(attr);
        }
        if (attributes[i].name.includes('class')){ 
          let attrValue = attributes[i].value.trim().split(" ");
          if(matData.type==="agGrid" && attrValue.length > 1){
            let classValue = attrValue.slice(2).join(",").replace(/,/gi, " ");
            matData = this.assignClassToTags(matData,attrValue[0],classValue,existingObj?.id);
          }
          else if (attrValue.length > 1) {
            let classValue = attrValue.slice(1).join(",").replace(/,/gi, " ");
           
            matData = this.assignClassToTags(matData,attrValue[0],classValue,existingObj?.id);
            // matData[attributes[i].name] = classValue;
            // matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, classValue,existingObj);
          }
        } else if (attributes[i].name === 'templateRef') {
          const attrValue = attributes[i].value;
          if (attrValue) {
            matData[attributes[i].name] = attrValue;
            matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, attrValue,existingObj);
          }
        } else if (attributes[i].name === 'customId') {
          let attrValue = attributes[i].value.trim().split(" ");
          const objId = new Date().getTime();
          matData['id'] = objId;
          matData = this.setUniqueId(matData, 'id', objId);
          matData['customId']=attrValue[0];
          matData.properties.find(prop=>prop.name==="customId").value=attrValue[0];
          if (attrValue.length > 1) {
            let idValue = attrValue.slice(1).join(",").replace(/,/gi, " ");
            matData[attributes[i].name] = idValue;
            matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, idValue,existingObj);
          }
        } 
        else if(attributes[i].name.includes('Header') && attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'Header');
        }
        else if(attributes[i].name.includes('Footer') && attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'Footer');
        }
        else if(attributes[i].name.includes('Content') && attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'Content');
        }
        else if(attributes[i].name.includes('Action') && attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'Action');
        }
        else if(attributes[i].name.includes('Group') && attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'Group');
        }
        else if(attributes[i].name.includes('fx') && !attributes[i].name.includes('fxFlex')){
            let attr: any=[];
            attr.push(attributes[i]);
            this.getFlexProperties(matData,attr,existingObj,'');
        }       
        else {
          PROPERTY_TYPES.forEach(prop=>{
            if(matData && matData[prop] && matData[prop].find(p=>p.name === attributes[i].name)){
              if(attributes[i].isBindable===true){
                this.setVariableData(matData, prop, attributes[i].name, attributes[i].value?.trim(), existingObj).then(res=>{
                  matData=res;
                });
              }
              else{
               this.simpleValueSet(matData,attributes[i].value,attributes[i].name,prop,existingObj).then(res=>{
                  matData=res;
                });
              }
            }
            else if(matData && matData[prop] && matData[prop].find(p=>p.changeableKey === attributes[i].name)){
              if(attributes[i].isBindable===true){
                this.setVariableData(matData, prop, attributes[i].name, attributes[i].value, existingObj).then(res=>{
                  matData=res;
                });
              }
              else{
               this.simpleValueSet(matData,attributes[i].value,attributes[i].name,prop,existingObj).then(res=>{
                  matData=res;
                });
              }
            }
          })
        //   if(matData.behavior && matData.behavior.find(beh=>beh.name===attributes[i].name)){
        //       //variable can be associates with this field/attribute

        //       if(attributes[i].isBindable===true){
        //         this.setVariableData(matData, 'behavior', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
        //           matData=res;
        //         })
        //       }
        //       else{
        //         this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'behavior',existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }

        //       //return matData;

        //     // matData[attributes[i].name] = (attributes[i].value === 'true'?true:attributes[i].value);
        //   } else if (matData.validation && matData.validation.find(beh=>beh.name===attributes[i].name)) {
            
        //     if(attributes[i].isBindable===true){
        //         this.setVariableData(matData, 'validation', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
        //           matData=res;
        //         })
        //       }
        //       else{
        //         this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'validation',existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }


        //   } else if(matData.matFormFieldProperties && matData.matFormFieldProperties.find(beh=>beh.name===attributes[i].name)){

        //       if(attributes[i].isBindable===true){
        //         this.setVariableData(matData, 'matFormFieldProperties', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
        //           matData=res;
        //         })
        //       }
        //       else{
        //        this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'matFormFieldProperties',existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }

        //   }
        //   else if (matData.inputs && matData.inputs.find(beh=>beh.name===attributes[i].name)) {
             
        //       if(attributes[i].isBindable===true){
        //         this.setVariableData(matData, 'inputs', attributes[i].name, attributes[i].value?.trim(), existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }
        //       else{
        //        this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'inputs',existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }


        //   }
        //   else if (matData.properties && matData.properties.find(beh=>beh.name===attributes[i].name)) {
             
        //       if(attributes[i].isBindable===true){
        //         this.setVariableData(matData, 'properties', attributes[i].name, attributes[i].value?.trim(), existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }
        //       else{
        //        this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'properties',existingObj).then(res=>{
        //           matData=res;
        //         });
        //       }


        //   }

        //   else if (matData.accessibility && matData.accessibility.find(beh=>beh.name===attributes[i].name)) {
            
        //     if(attributes[i].isBindable===true){
        //       this.setVariableData(matData, 'accessibility', attributes[i].name, attributes[i].value.trim(), existingObj).then(res=>{
        //         matData=res;
        //       });
        //     }
        //     else{
        //      this.simpleValueSet(matData,attributes[i].value,attributes[i].name,'accessibility',existingObj).then(res=>{
        //         matData=res;
        //       });
        //     }


        // }
         // matData = await this.setMatdataPropertyArrayValue(matData, attributes[i].name, attributes[i].value);
        }
      }
    }
    let csdata
    this.cssData.subscribe(res=>{
      csdata=res;
      if(csdata && matData){
        matData.cssString=csdata;
      }
    })
    return matData;
  }
  // getVariableList(pageData) {
  //   if (!pageData) {
  //     return;
  //   }
  //   this.getApi(this.endPoints.endPointObj.getPageVariable + pageData.id, 1).subscribe(success => {
  //     if (success.status === 200) {
  //       this.variableList = success.body;
  //       return this.variableList;
  //     } else {
  //       this.variableList = [];
  //       return this.variableList;

  //     }
  //   }, error => {
  //     this.variableList = [];
  //     return this.variableList;

  //   });
  // }
  getCurrentPageData() {
    let pageData1;
    this.currentPageDataForNotes.pipe().subscribe(pageData => {
      
      pageData1 = pageData.pageData;



    });
    return pageData1
  }
  //return variable type and value simplified
  // list  case p[0]
  // object case1 p['sd']
  // object case2 p.sd
  // object list case1 p[0].sd
  // object list case2 p[0]['sd']
  objectOrList(value){
    if(value===false || value===true){
      return {index:'',type:'simple', value:value};
    }
    value=value.trim();
    let regexForlist= /\[[0-9]\]/;
    let simpleObject1=/(\['+[a-zA-Z0-9]+'\])/;
    let simpleObject2=/[.]+[a-zA-Z_-]+\d{0,}/;
    let listObject1 = /\[[0-9]\]+\.+[a-zA-Z_-]+\d{0,}/
    let listObject2=/(\[[0-9]\])(\['+[a-zA-Z0-9]+'\])/;
    if(listObject1.test(value) ){
      //list objet case 1 var[0].key
      let key=value.slice(value.indexOf(`.`)+1, value.length);//key
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf(`[`));
      return {index:index,key:key,type:'objectList',value:val};
    }
    else if(listObject2.test(value) ){
      //list object case 2 var[0]['key']
      let key=value.slice(value.indexOf(`['`)+2, value.indexOf(`']`));//key
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf(`[`));
      return {index:index,key:key,type:'objectList',value:val};

    }
    else if(simpleObject1.test(value)){
      //object case 1
      let index=value.slice(value.indexOf(`['`)+2, value.indexOf(`']`));
      let val= value.slice(0, value.indexOf(`['`));
      return {index:index,type:'object',value:val};
    }

    else if( simpleObject2.test(value)){
      //object case 2
      let index=value.slice(value.indexOf(`.`)+1, value.length);
      let val= value.slice(0, value.indexOf(`.`));
      return {index:index,type:'object',value:val};
    }
    else if(regexForlist.test(value)){
      //list simple
      let index=value.slice(value.indexOf('[')+1, value.indexOf(']'));
      let val= value.slice(0, value.indexOf('['));
      if(Number(index)!=NaN){
        return {index:Number(index),type:'list', value:val};
      }
    }
    else{
      return {index:'',type:'simple', value:value};
    }
  }
  IsJsonString(str) {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  }
  removeBrackets(value){
    let start=value.indexOf("{{");
    let end=value.indexOf("}}",start);
    return value.slice(start+2,end);
  }
  exp: any='';
  expressionCharactors=['+','-','/','%','*','"','||','?','&&','!',':','===','==','>=','<=','>','<','!==','(',')'];
  // expressionCharactors=['+','-','/','%','*','"',`'`,'||','?','&&','!',':','===','==','>=','<=','>','<','!=','(',')','[',']'];
  isString(value){
    if (typeof value === 'string' || value instanceof String)
        return true;
    else
        return false;
  }
  expToHTML(value){
    let notQuotedStr=value.replace(/(["])/g, `'`);
    return notQuotedStr.replace(/{{((['a-z|A-Z|0-9|_[]]*)*)}}/g, "$1")
  }

  isNumber(value: string | number): boolean
  {
     return ((value != null) &&
             (value !== '') &&
             !isNaN(Number(value.toString())));
  }
  checkExpressionOrNot(value){
    let flag;

    for(let i =0; i<this.expressionCharactors.length;i++){
      if(value.includes(this.expressionCharactors[i])){
        flag=true;
        break;
      }
      else if(this.isNumber(value)){
        //it is an expression
        flag=true;
        break;
      }
      else{
        flag=false;
      }
    }
    return flag;

  }
  singleVariableExpressionOrnot(value)
  {
    let flag=true;
    for( let i=0; i<this.expressionCharactors.length; i++){
      if(value.indexOf(this.expressionCharactors[i])>=0){
        flag=false;
      }
    }
    return flag;
  }
  pipedStr='';
  removeBracketsPipes(value){
    if(value.indexOf('{{')>=0 && value.indexOf('}}')>=0 && value.indexOf('|')<0){
      //only a single variable
      return this.removeBrackets(value);
    }
    else if(value.indexOf('{{')<0 && value.indexOf('}}')<0 && value.indexOf('|')<0){
      return value;
    }
    else if(value.indexOf('|')>=0){
      let values=[];
      values[0]= value.slice(0,value.indexOf('|'));
      values[1] = value.slice(value.indexOf('|')+1,value.length);
      this.pipedStr+= this.removeBracketsPipes(values[0])+'|'+this.removeBracketsPipes(values[1]);
      return this.pipedStr;
    }
  }

  setVariableData(matData: any, propType: string, field: string, value: any, existingObj: any): Promise<any> {
    // get variable list for this page;
    return new Promise((resolve, reject) => {
      if(field==="customName"){
        resolve(matData);
      }
      if(existingObj && existingObj[propType].find(prop=>prop.changeableKey===field) && existingObj[propType].find(prop=>prop.changeableKey===field).value){
        if(existingObj[propType].find(prop=>prop.changeableKey===field).variable
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.pipes !== undefined
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.pipes[0]!==null
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.variableType==="exVariable"){
        if(this.removeBrackets(existingObj[propType].find(prop=>prop.changeableKey===field).value)===value){
          //value is same and not changed
          matData[field]=existingObj[field];
          

            //variableExist
            let propObjIndex = matData[propType].findIndex(prop=>prop.changeableKey===field);
            matData[propType][propObjIndex]=existingObj[propType].find(prop=>prop.changeableKey===field);
            matData[propType][propObjIndex].readonly=true;
            resolve(matData);
          }
          else{
            //variable changed

            this.setChangedVariableOrExpresion(matData,propType,field,value?.trim()).then(res=>{
              matData=res;
              resolve(matData);
            })
          }


        }
        else if(existingObj[propType].find(prop=>prop.changeableKey===field).variable
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.variableType==="exVariable"
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.pipes !== undefined
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.pipes[0]!==null){
          //piped variable
          let value1 = existingObj[propType].find(prop=>prop.changeableKey===field).value.trim();
          if(this.removeBracketsPipes(value1)===value){
            //pipedvalue variable not changed
            let propObjIndex = matData[propType].findIndex(prop=>prop.changeableKey===field);
            matData[propType][propObjIndex]=existingObj[propType].find(prop=>prop.changeableKey===field);
            matData[propType][propObjIndex].readonly=true;
            resolve(matData);
          }
          else{
            //pipedValue variable changed
            //variable changed
            this.setChangedVariableOrExpresion(matData,propType,field,value?.trim()).then(res=>{
              matData=res;
              resolve(matData);
            })
          }

        }
        else if( existingObj[propType].find(prop=>prop.changeableKey===field).variable
        && existingObj[propType].find(prop=>prop.changeableKey===field).variable.variableType==="expression"){
          //not a variable it is an expression check if already exists??
          let value1 = existingObj[propType].find(prop=>prop.changeableKey===field).value.trim();

          if(this.expToHTML(value1)===value){
            //expression already exists (not changed)
            let propObjIndex = matData[propType].findIndex(prop=>prop.changeableKey===field);
            matData[field]=value;
            matData[propType][propObjIndex]=existingObj[propType].find(prop=>prop.changeableKey===field);
            matData[propType][propObjIndex].readonly=true;
            resolve(matData);
          }
          else{
            //expression doesnot exists (changed)
            this.setChangedVariableOrExpresion(matData,propType,field,value?.trim()).then(res=>{
              matData=res;
              resolve(matData);
            });
          }
        }
        else{
          //value changed not previous one.
          //now find if the value is variable or not
            this.setChangedVariableOrExpresion(matData,propType,field,value?.trim()).then(res=>{
              matData=res;
              resolve(matData);
            })
        }
      }
      else{
        //value changed not previous one.
        //now find if the value is variable or not
          this.setChangedVariableOrExpresion(matData,propType,field,value?.trim()).then(res=>{
            matData=res;
            resolve(matData);
          })
      }

    });
  }

  /*
  cases=[
    variable cases=[
      case1: variable name changed only, no expression or no pipe is added like variable1-> variable2
      case2: variable name is same and pipe is added, no expression added like variable1-> variable1|pipe1
      case3: variable name is same and pipe is added + expression added like variable1-> variable1+56|pipe1
    ]
    expression cases=[
      case: expression changed like var1+34 -> var1+34+var2 or var1+
    ]
  ]

   */
  /**
   *
   * @param matData
   * @param propType
   * @param field
   * @param value
   * @returns
   */
  setChangedVariableOrExpresion(matData: any, propType: string, field: string, value: any) : Promise<any>{
    return new Promise((resolve, reject) => {
     
      let pipedStr=[];
        //piped variable or expression
        if(value){
          pipedStr= this.splitonPipe(value);//variable or expression is in pipedstr[0]; if pipedstr[1]!==null means there are pipes
          if(!this.checkExpressionOrNot(pipedStr[0])){
            //it is definately not a expression because it contains no charactors of expression
            value=value.replace(/[\(\)']+/g,'').trim();
            let foundVariable;
            this.checkVariableList(pipedStr[0]).then(
              res=>{
              foundVariable=res;
              if(foundVariable!==null){
                //variable found
                //store pipes from pipedstr and variable in the matdata proptype object and update the value
                matData[propType].find(prop=>prop.changeableKey===field).variable.variableType="exVariable";
                matData[propType].find(prop=>prop.changeableKey===field).variable.variableData=foundVariable;
                 //update the value
                 let valuesToSet=this.getValueOfVariable(foundVariable,pipedStr[0]);
                 //valuestoset has values that we will use to set and update values
                if(value.indexOf('|')>=0){
                  //means pipe exists; storing the pipes
                  matData[propType].find(prop=>prop.changeableKey===field).variable.pipes=[];
                  for (let index = 1; index < pipedStr.length; index++) {
                    const element = pipedStr[index];
                    matData[propType].find(prop=>prop.changeableKey===field).variable.pipes.push({pipeName:element});
                  }
                  if(['select','chiplist','autocomplete','matTable'].includes(matData.type)){
                    // matData[field]=foundVariable.variableName;
                    let dataValue= JSON.parse(foundVariable.dataValue);
                    matData[field]=dataValue;
                    matData[propType].find(prop=>prop.changeableKey===field).value=`{{ ${foundVariable.variableName}`+'|'+value.slice(value.indexOf('|')+1, value.length)+`}}`;
                  }
                  else{
                    matData[field]=valuesToSet.actualValue;
                    matData[propType].find(prop=>prop.changeableKey===field).value=valuesToSet.matValue+'|'+value.slice(value.indexOf('|')+1, value.length);
                  }
  
                }//pipe end
               else{
                if(['select','chiplist','autocomplete','matTable'].includes(matData.type)){
                  let dataValue= JSON.parse(foundVariable.dataValue);
                  matData[field]=dataValue;
                  matData[propType].find(prop=>prop.changeableKey===field).value=`{{${foundVariable.variableName}}}`;
                }
                else{
                  matData[field]=valuesToSet.actualValue;
                  matData[propType].find(prop=>prop.changeableKey===field).value=valuesToSet.matValue;
                }
               }
                matData[propType].find(prop=>prop.changeableKey===field).readonly=true;
                resolve(matData);
              }
              else{
                //variable doesnot exists; we have to now consider it as an expression
                matData[propType].find(prop=>prop.changeableKey===field).variable.variableType="expression";
                // matData[propType].find(prop=>prop.changeableKey===field).variable.variableData=;
                //  it should be equal to value we are going to set with pipes or not
                // we are getting var here we have to change it to {{var}} and then append pipes with it without caring about anything else
                value=value.replace(/[||]{2}/g,"//");
                if(value.indexOf('|')>=0){
                  value=value.replace(/[//]{2}/g,"||");
                  //there are pipes
                  let pipedValue = '|'+value.slice(value.indexOf('|')+1, value.length);
                  matData[propType].find(prop=>prop.changeableKey===field).variable.variableData='{{'+pipedStr[0]+'}}'+pipedValue;
                  matData[field]=pipedStr[0];
                  matData[propType].find(prop=>prop.changeableKey===field).value='{{'+pipedStr[0]+'}}'+pipedValue;
                }
                else{
                  matData[propType].find(prop=>prop.changeableKey===field).variable.variableData='{{'+pipedStr[0]+'}}';
                  matData[field]=pipedStr[0];
                  matData[propType].find(prop=>prop.changeableKey===field).value='{{'+pipedStr[0]+'}}'
                }
                matData[propType].find(prop=>prop.changeableKey===field).readonly=true;
                resolve(matData);
  
              }
  
            })//checkvariable end
  
          }//end of variable binding case
          else{
            //here the pipedstr is expression
            //tokenize
  
            this.tokens=[];
            this.tokens=this.tokenizeExpression(pipedStr[0]);
  
            let joinedStr=this.joinTokenArray(this.tokens);
            console.log("joinedstr",joinedStr);
            matData[propType].find(prop=>prop.changeableKey===field).variable.variableType="expression";
            value=value.replace(/[||]{2}/g,"//");
            if(value.indexOf('|')>=0){
              //piped expression
              let pipedValue = '|'+value.slice(value.indexOf('|')+1, value.length);
              value=value.replace(/[//]{2}/g,"||");
              matData[propType].find(prop=>prop.changeableKey===field).variable.variableData=joinedStr+pipedValue;
              matData[field]=joinedStr;
              matData[propType].find(prop=>prop.changeableKey===field).value=joinedStr+pipedValue;
            }
            else{
              matData[propType].find(prop=>prop.changeableKey===field).variable.variableData=joinedStr;
              matData[field]=joinedStr;
              matData[propType].find(prop=>prop.changeableKey===field).value=joinedStr;
            }
            matData[propType].find(prop=>prop.changeableKey===field).readonly=true;
            resolve(matData);
          }

        }  

    });//end promise

  }
  isNum(v) {
    return !isNaN(parseFloat(v)) && isFinite(v)
  }
  operators = ['=', '+', '-', '*', '/', '>', '<', '>=', '<=', '==', '!==','(',')','||','&&','!','?','===',':','[',']', '"]'];
  isOp(v) {
    for (var i = 0; i < this.operators.length; i++) {
        if (this.operators[i] == v) return true
    }
    return false
  }
  isAlpha(v){
    let reg=/[A-Za-z]/;
    if(v==''){
      return false;
    }
    else if(reg.test(v)){
      return true;
    }
    else
    return false;
  }
  /*
  if ' is found iterate the string to another '
  and store it in a variable and push it in token array
  then update the actual index of array
   */
  tokens:any=[];
  tokenizeExpression(str: string) {
    str = str.trim()
    var s = ''
    for (var index = 0; index < str.length; index++) {
        s += str[index];
        const peek = str[index + 1] || '';
        if (this.isNum(s.trim()) && !this.isNum(peek)) {
            this.tokens.push({ type: 'NUM', value: s.trim() })
            s = ''
        }
        if(this.isAlpha(s.trim()) && !this.isAlpha(peek) && !this.isNum(peek)){
          this.tokens.push({ type: 'VAR', value: s.trim() })
          s = ''
        }
        if (this.isOp(s.trim()) && !this.isOp(peek)) {
            this.tokens.push({ type: 'OP', value: s.trim() })
            s = ''
        }
        if (s.trim()===`'`){
          let str1=s;
          let j=0;
          for (j = index+1; str[j]!==`'`; j++) {
            // const element = str[j];
            str1+=str[j];
          }
          index=j+1;
          this.tokens.push({type: 'STR', value: str1+`'`});
          s = '';
        }

    }
    return this.tokens
  }
   //returns splitted array on the basis of a single pipe | not on double pipe||
   // tree||tre2|pip
  splitonPipe(value){
     value=value.trim();
     let splitArray=[];
    let s='';
    let str='';
    for (let i =0; i<value.length; i++){
      str += value[i];
      s=value[i];
      const peek = value[i + 1] || '';
      const peek1 = value[i - 1] || '';

      if (s==='|' && peek!=='|' && peek1!=='|'){
        str= str.replace(/[||]{2}/g,"//");
        str=str.replace('|','');
        str = str.replace(/[//]{2}/g,"||");
        splitArray.push(str.trim());
        str='';
        s='';
      }
      if ((i===value.length-1) && peek!=='|' && peek1!=='|'){
        str= str.replace(/[||]{2}/g,"//");
        str=str.replace('|','');
        str = str.replace(/[//]{2}/g,"||");
        splitArray.push(str.trim());
        str='';
        s='';
      }
    }
    if(splitArray===[]){
      splitArray.push(value);
      return splitArray;
    }
    else
    return splitArray;
  }
  joinTokenArray(tokens:any[]){
    let str='';

    for (var index = 0; index < tokens.length; index++) {
      let element = tokens[index];
      if(element.type==='VAR' && (element.value.toLowerCase()!=="true" && element.value.toLowerCase()!=="false")){
        str+=element.value;
      }
      else if(element.type==='VAR' && (element.value.toLowerCase()==="true" || element.value.toLowerCase()==="false")){
        str+=element.value;
      }
      else if( element.type==='STR'|| element.type==='OP' || element.type==='NUM' ){
        str+=element.value;
      }

    }//endfor
    return str;

    }
    isNumeric(value: string){
    return !new RegExp(/[^\d]/g).test(value.trim());
    }
  getValueOfVariable(foundVariable: any, value: any) {
    const objOrList = this.objectOrList(value);
  
    if(objOrList.type==="simple"){
      let dataValue;
      if(foundVariable.variableType==="objectJson"){
        dataValue= JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
      dataValue= JSON.parse(foundVariable.dataValue);
      let actual  = dataValue[0].dataValue;
      if(actual==undefined)
      {actual  = dataValue}
      let mat = '{{'+objOrList.value+'}}';
      return {
        actualValue:actual,
        matValue:mat
      }
    }
    else if(objOrList.type==="object"){
      // field is fieldname
      let dataValue;
      if(foundVariable.variableType==="objectJson"){
        dataValue= JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
      dataValue= JSON.parse(foundVariable.dataValue);
      let keys = JSON.parse(foundVariable.objectValue);
      let actual;
      let key;
      if(dataValue.length && dataValue.length>0){
        for(let c = 0; c < dataValue.length; c++){
          for (let j = 0; j < keys.length; j++) {
            if(dataValue[c]===objOrList.index){
              let x= keys[j].keyName;
              key=keys[j].keyName;
              actual=dataValue[c][x];
            }
          }
        }
      }
      else{
        if(this.isNumeric(objOrList.index))actual=dataValue[keys[objOrList.index].keyName];
        else actual=dataValue[objOrList.index]
      }
      
      let mat='{{'+foundVariable.variableName+'['+key+']'+'}}';
      return {
        actualValue:actual,
        matValue:mat
      }
    }
    else if(objOrList.type==="list"){
      let dataValue;
      if(foundVariable.variableType==="objectJson"){
        dataValue= JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
      dataValue= JSON.parse(foundVariable.dataValue);
      let actual= dataValue[objOrList.index]?.dataValue;
      let mat='{{'+foundVariable.variableName+'['+objOrList.index+']'+'}}';
      return {
        actualValue:actual,
        matValue:mat
      }
    }
    else if( objOrList.type === "objectList"){
      let dataValue;
      if(foundVariable.variableType==="objectJson"){
        dataValue= JSON.parse(JSON.parse(foundVariable.dataValue));
      }
      else
      dataValue = JSON.parse(foundVariable.dataValue);
      let keys = JSON.parse(foundVariable.objectValue);
      let key=0;
      let index=0; let actual;
      actual=dataValue[objOrList.index][objOrList.key];
      let mat='{{'+foundVariable.variableName+'['+objOrList.index+']'+`['`+objOrList.key+`']`+'}}';
      return {
        actualValue:actual,
        matValue:mat
      }
    }
  }
  checkVariableList(value: any) {
    return new Promise((resolve,reject) => {
      const pgData = this.getCurrentPageData();
      let flag:boolean; let newValue='';
      if(pgData){
        if(value.indexOf('[')>=0 || value.indexOf('.')>=0){
          //object or list
          //split it
          newValue=value.slice(0,value.indexOf('['));
        }
        else {
          newValue=value;
        }
        this.getVariablesList(pgData).then(res=>{
          this.variableList=res;
          for (let index = 0; index < this.variableList.length; index++) {
            const element = this.variableList[index];
            if(element.variableName===newValue){
              flag=true;
              resolve(element);
            }
            else{
              flag=false;
            }

          }//endFor
          if(flag===false)
          resolve(null);//no variable found
        })//end variablelist get

      }//end if pgdata
    })//end promise
  }//end func
  simpleValueSet(matData: any, value: any, field: string, propType: string, existingObj):Promise<any> {
    return new Promise(async (resolve, reject) => {
    if(propType==="behavior") {
      matData[field] = value === 'true' || value === true || value === '' ? true : false;
    } else if(propType==="validation"){
      if (field === 'readonly' || field === 'required' ) {
        matData[field] = value === 'true' || value === true || value===""? true : false;
      } else {
        matData[field] = value;
      }
    }
    else if(propType === 'properties'){
      if(field === "opened" && matData.type==="matExpansionPanel"){
        let index = this.booleanValue.findIndex(p=>p==="opened");
        this.booleanValue.splice(index,1);
      }
      if(this.booleanValue.includes(field)){
        matData[field] = value === 'true' || value === true || value === '' ? true : false;
      } else {
        if(field === "comparisonEnd" || field ==="comparisonStart"){
          matData[field]=existingObj[field];
        }
        else
        matData[field] = value;
      // }
      }
    }
    else if(['matFormFieldProperties','accessibility','inputs'].includes(propType)){
      matData[field] = value;
    }
    matData = await this.setMatdataPropertyArrayValue(matData, field, value,existingObj);
    resolve(matData);
  });
}
getVariablesList(pgData: any) :Promise<any> {
    return new Promise((resolve, reject) => {

    if (!pgData) {
      resolve(null);
    }
    this.getApi('variable/details/' + pgData.id, 1).subscribe(success => {
      if (success.status === 200) {
        this.variableList = success.body;
        resolve(this.variableList);
      } else {
        this.variableList = [];
        resolve(this.variableList);
      }
    }, error => {
      this.variableList = [];
      resolve(this.variableList);
    });
  });
  }





  keyForLoop = PROPERTY_TYPES;
  setUniqueId(matData, key, value) {
    if (matData['customName']) {
      matData['customName'] = matData.type+value;
    }
    if (matData['formControl']) {
      matData['formControl'] = matData.type+value;
    }
    PROPERTY_TYPES.forEach(prop=>{
      if(matData[prop]){
        matData[prop].forEach(element => {
          element.id=value;
          if(element.changeableKey==='columns' && matData.type==='agGrid'){
            element = this.setUniqueIdAgGrid(element,value);
          }
          if(element.cssClass){
            element=this.updateCssClass(element,value);
          }
        });
      }
    })
    return matData;
  }
  setUniqueIdAgGrid(element,value){
    element.props?.forEach(prop => {
      prop.id = value;
    });
    if(element.columnDefs.length>0){
      element.columnDefs.forEach(props => {
        props?.forEach(prop => {
          prop.id = value
        });
      });
    }
    return element;
  }

  // to set different type of the properties
  setMatdataPropertyArrayValue(matData, attrName, value, existingObj) {
    if (matData.behavior && matData.behavior.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.behavior.length; j++) {
          if (matData.behavior[j].changeableKey === attrName) {
            matData.behavior[j].value = ((value == 'true' || value == true || value==="")?true:false);
          }
      }
    } else if(matData.validation && matData.validation.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.validation.length; j++) {
          if (matData.validation[j].changeableKey === attrName) {
            if (attrName === 'readonly' || attrName === 'required') {
              matData.validation[j].value = ((value == 'true' || value == true || value==="")?true:false);
            } else {
              matData.validation[j].value = value;
            }
          }
      }
    }
    else if(matData.accessibility && matData.accessibility.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.accessibility.length; j++) {
          if (matData.accessibility[j].changeableKey === attrName) {
            matData.accessibility[j].value = value;
          }
        }
    } 
    else if(matData.inputs && matData.inputs.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.inputs.length; j++) {
          if (matData.inputs[j].changeableKey === attrName) {
            matData.inputs[j].value = value;
          }
        }
    } 
    else if(matData.outputs && matData.outputs.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.outputs.length; j++) {
          if (matData.outputs[j].changeableKey === attrName) {
            matData.outputs[j].value = value;
          }
        }
    } 
    else if (matData.matFormFieldProperties && matData.matFormFieldProperties.find(prop=>prop.changeableKey===attrName)) {

          for (let j=0; j<matData.matFormFieldProperties.length; j++) {
            if (matData.matFormFieldProperties[j].changeableKey === attrName) {
              if (attrName === 'requireMarker') {
                matData.matFormFieldProperties[j].value = (value === 'true'? true:false);
              } else {
                matData.matFormFieldProperties[j].value = value;
              }
          }
        }
      } 
    else if (matData.properties && matData.properties.find(prop=>prop.changeableKey===attrName)) {
        for (let j=0; j<matData.properties.length; j++) {
          if (matData.properties[j].changeableKey === attrName) {
            if(attrName === "opened" && matData.type==="matExpansionPanel"){
              let index = this.booleanValue.findIndex(p=>p==="opened");
              this.booleanValue.splice(index,1);
             }
            if (this.booleanValue.includes(attrName)) {
              matData.properties[j].value = ((value == '' || value == true || value == "true")?true:false);
              if(attrName=='matStepperNext'||attrName=='matStepperPrevious'){
                matData.properties[j].insideStep=matData.properties[j].value;
                matData.properties[j+1].insideStep=matData.properties[j].value;
              }
              
            } else {
                if(attrName === "comparisonEnd" || attrName === "comparisonStart"){
                  matData.properties[j].value = existingObj.properties[j].value;
                }
                else
                matData.properties[j].value = value;
              // }
            }
          }
        }
      }
 
    return matData;
  }

  matchChild(childNodeArray, nodeName) {
    var matchedChild;
    if (childNodeArray) {
      for (let i = 0; i < childNodeArray.length; i++) {
        if (this.checkchild[nodeName]) {
          for (let j = 0; j < this.checkchild[nodeName].length; j++) {
            if (childNodeArray[i].localName === this.checkchild[nodeName][j]) {
              matchedChild = childNodeArray[i]
              if(childNodeArray[i].localName==="mat-chip-list"){
                return matchedChild;
              }
            }
          }
        }
      }
    }
    return matchedChild;
  }

  async setOptions(child, matData,existingObj,htmlData) {
    var option = [];
    let optionsAttributes=[];
    for (let k = 0; k < child.childNodes.length; k++) {
      if(child.childNodes[k].localName === 'mat-optgroup'){
        this.setOptions(child.childNodes[k], matData,existingObj,htmlData) 
        let attr=this.getElementAttrs(child.childNodes[k],htmlData);

        for(let i=0 ; i<attr.length;i++){
           if(attr[i].name=='options') {
             attr[i].name='matOptGroup';
             attr[i].isBindable=true;
             attr[i].value=attr[i].value.replace("let group of " ,"");
           }
           if(attr[i].name=='label') {
             attr[i].name='optGroupLabel';
             attr[i].value=attr[i].value;
             attr[i].isBindable=true;
             if(!attr[i].value ||attr[i].value==null)
             attr[i].value='';
           }
           if(attr[i].name=='disabled') {
             attr[i].name='optGroupDisable';
             attr[i].value=attr[i].value;

             attr[i].isBindable=true;
             if(!attr[i].value ||attr[i].value==null)
             attr[i].value=undefined;
           }
        }
        //loop end
        attr=this.addClassAttr(attr,"OptGroup");
        attr=this.addStyleAttr(attr,"OptGroup");
        attr = this.addEventAttr(attr,'OptGroup');
        attr = this.addGlobalAttr(attr,'OptGroup');
        attr = this.addFlexAttr(attr,'OptGroup');
        await this.setInputProperties(matData, attr,existingObj);
      }
      if (child.childNodes[k].localName === 'mat-option' || child.childNodes[k].localName === 'mat-radio-button') {
        //inner text can be {{item[dataValue]}} the changeable item here is dataValue possible values {{item}} {{item[dataValue]}} {{item.dataValue}} {{item[variableName/expression]}}
        //we will pick that and store it in optionDisplayKey
        //we will send data to input propeeties setting after getting attributes
        let valueOptionKey=child.childNodes[k].innerText;
        if(valueOptionKey){
          if(valueOptionKey.indexOf(`item['`)>=0){
          // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
          let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`}}`)).trim();
          optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf(`item["`)>=0){
          // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
          let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`}}`)).trim();
          optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf(`item[`)>=0){
            // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
            let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`}}`) ).trim();
            optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf('item.')>=0){
            // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item.')+7,valueOptionKey.indexOf('}}') );
            let val=valueOptionKey.slice(valueOptionKey.indexOf('{{')+2,valueOptionKey.indexOf('}}') ).trim();
            optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf('item')>=0){
            // matData.optionDisplayKey=null;//nokey //only item
            optionsAttributes.push({name:"optionDisplayKey", isBindable:false, value:''});

          }
          else {
            optionsAttributes.push({name:"optionDisplayKey", isBindable:true, value:valueOptionKey});
          }
          await this.setInputProperties(matData, optionsAttributes,existingObj)
          if(existingObj){
            let accessList = ['ariaDescribedbyRadio', 'ariaLabelledbyRadio', 'ariaLabelRadio'];
            for(let index = 0; index < accessList.length; index++){
            matData[accessList[index]] = existingObj[accessList[index]];
            let existingIndex = matData.accessibility.findIndex(prop=>prop.name ===accessList[index]);
            let matdataIndex = matData.accessibility.findIndex(prop=>prop.name===accessList[index]);
            matData['accessibility'][matdataIndex]=existingObj['accessibility'][existingIndex];
            }
          }
        }
        let attr=this.getElementAttrs(child.childNodes[k],htmlData);
        // get ngValue and ngfor values ngvalue->selectedValueKey --> name:selectedValueKey value: 'item[dataValue]'
        //  ngfor->options --> name: options value: 'for item of hello'
        //there are only two attr so i think so there is no need for a loop
        for(let i = 0; i<attr.length; i++){
        if(attr && attr[i] && attr[i].name==='selectedValueKey'){
          //remv item again three/four cases here it can be item[dataValue], item.dataValue, item , item[variablename/expression]
          if(attr[i].value.indexOf(`item['`)>=0){
            let val=attr[i].value.trim();
            attr[i].value=val;
            attr[i].isBindable=true;
          }
          else if(attr[i].value.indexOf(`item["`)>=0){
            let val=attr[i].value.trim();
            attr[i].value=val;
            attr[i].isBindable=false;
          }
          else if(attr[i].value.indexOf('item[')>=0){
            let val=attr[i].value.trim();
            attr[i].value=val;
            attr[i].isBindable=true;
          }
          else if(attr[i].value.indexOf('item.')>=0){
            let val=attr[i].value.trim();
            attr[i].value=val;
            attr[i].isBindable=true;
          }
          else if(attr[i].value.indexOf('item')>=0){
            let val='';
            attr[i].value=val;
            attr[i].isBindable=false;
          }
        }
        if(attr && attr[i] && attr[i].name==='options'){ //isbindable must be true for this
          //hello cn be a variable, expression, or listofobj, simplelist
          let val //= attr[1].value.slice(attr[2].value.trim().indexOf('for item of')+12,attr[2].value.length ).trim();
          val = attr[i].value.slice(attr[i].value.trim().indexOf('for item of')+12,attr[i].value.length ).trim();
          attr[i].value=val;
          attr[i].isBindable=true;
        }
      }
        console.log("attrrbutes for mat-option>>", attr);
        attr=this.addStyleAttr(attr,"Options");
        attr=this.addClassAttr(attr,"Options");
        attr = this.addEventAttr(attr,'Options');
        attr = this.addGlobalAttr(attr,'Options');
        attr = this.addFlexAttr(attr,'Options');
        await this.setInputProperties(matData, attr,existingObj)
      }
    }
    return matData;
  }
  async setOptionsFiltered(child, matData,existingObj,htmlData) {
    var option = [];
    let optionsAttributes=[];
    for (let k = 0; k < child.childNodes.length; k++) {
      if (child.childNodes[k].localName === 'mat-option' ) {
        //inner text can be {{item[dataValue]}} the changeable item here is dataValue possible values {{item}} {{item[dataValue]}} {{item.dataValue}} {{item[variableName/expression]}}
        //we will pick that and store it in optionDisplayKey
        //we will send data to input propeeties setting after getting attributes
        let valueOptionKey=child.childNodes[k].innerText;
        if(valueOptionKey){
          if(valueOptionKey.indexOf(`item['`)>=0){
          // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
          let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{'`)+2,valueOptionKey.indexOf(`']}}`) ).trim();
          optionsAttributes.push({name:"displayKeyF", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf(`item[`)>=0){
            // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
            let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`]}}`) ).trim();
            optionsAttributes.push({name:"displayKeyF", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf(`item["`)>=0){
            // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item[')+7,valueOptionKey.indexOf(']}}') );
            let val=valueOptionKey.slice(valueOptionKey.indexOf(`{{`)+2,valueOptionKey.indexOf(`]}}`) ).trim();
            optionsAttributes.push({name:"displayKeyF", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf('item.')>=0){
            // matData.optionDisplayKey= valueOptionKey.slice(valueOptionKey.indexOf('{{item.')+7,valueOptionKey.indexOf('}}') );
            let val=valueOptionKey.slice(valueOptionKey.indexOf('{{')+2,valueOptionKey.indexOf('}}') ).trim();
            optionsAttributes.push({name:"displayKeyF", isBindable:true, value:val});
          }
          else if(valueOptionKey.indexOf('item')>=0){
            // matData.optionDisplayKey=null;//nokey //only item
            optionsAttributes.push({name:"displayKeyF", isBindable:false, value:''});

          }

          else {
            optionsAttributes.push({name:"displayKeyF", isBindable:false, value:valueOptionKey});
          }
          await this.setInputProperties(matData, optionsAttributes,existingObj)
        }
        let attr=this.getElementAttrsAuto(child.childNodes[k],htmlData);
        // get ngValue and ngfor values ngvalue->selectedValueKey --> name:selectedValueKey value: 'item[dataValue]'
        //  ngfor->options --> name: options value: 'for item of hello'
        //there are only two attr so i think so there is no need for a loop
        if(attr && attr[0] && attr[0].name==='valueKeyF'){
          //remv item again three/four cases here it can be item[dataValue], item.dataValue, item , item[variablename/expression]
          if(attr[0].value.indexOf(`item['`)>=0){
            let val=attr[0].value.trim();
            attr[0].value=val;
            attr[0].isBindable=true;
          }
          else if(attr[0].value.indexOf('item[')>=0){
            let val=attr[0].value.trim();
            attr[0].value=val;
            attr[0].isBindable=true;
          }
          else if(attr[0].value.indexOf('item["')>=0){
            let val=attr[0].value.trim();
            attr[0].value=val;
            attr[0].isBindable=true;
          }
          else if(attr[0].value.indexOf('item.')>=0){
            let val=attr[0].value.trim();
            attr[0].value=val;
            attr[0].isBindable=true;
          }
          else if(attr[0].value.indexOf('item')>=0){
            let val='';
            attr[0].value=val;
            attr[0].isBindable=false;
          }
        }
        if(attr && attr[1] && attr[1].name==='filteredOptions'){ //isbindable must be true for this
          //hello cn be a variable, expression, or listofobj, simplelist
          let val= attr[1].value.slice(attr[1].value.trim().indexOf('for item of')+12,attr[1].value.length ).trim();
          attr[1].value=val;
          attr[1].isBindable=true;
        }
        await this.setInputProperties(matData, attr,existingObj)
        return matData;
      }
    }
  }
  buttonDirective = ['mat-button', 'mat-raised-button', 'mat-flat-button', 'mat-stroked-button', 'mat-icon-button',
  'mat-fab', 'mat-mini-fab']
  dataAttrProcessing(attr){

    if(attr.name.indexOf('data-')>=0){
      return[{
      name:this.getKey('dataAttr', attr.value),
      isBindable:false,
      value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
      },{
        name:this.getKey('dataValue', attr.value),
        isBindable:false,
        value: attr.value
      }]
    }
  }
  getToggleAttrs(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyToggle(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        })
      }
    }
    )
    return attributes;

  }
  getPickerAttrs(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyPicker(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        });
      }
    }
    )
    return attributes;

  }
  getPickerApplyAttrs(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyApply(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        });
      }
    }
    )
    return attributes;

  }
  getPickerCancelAttrs(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyCancel(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        });
      }
    }
    )
    return attributes;

  }
  getRangeInputAttrsStart(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKeyRangeInputStart(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyRangeInputStart(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        });
      }
    }
    )
    return attributes;

  }
  getRangeInputAttrsEnd(el, htmlData){
    let attributes=[];
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getKeyRangeInputEnd(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } else {
        attributes.push({
          name: this.getKeyRangeInputEnd(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
        });
      }
    }
    )
    return attributes;

  }
  getElementInputs(el, htmlData){
    let attributes=[];
    if(el){
      [].slice.call(el.attributes).forEach(attr => {
        if(!this.getKey(attr.name,attr.value)){
          if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')>=0){
            //event
            attributes.push({
              name:attr.name.replace('(','').replace(')','').trim(),
              isBindable:false,
              value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
            });
          } 
          else{
            attributes.push({
              name:attr.name.indexOf('[')>=0?attr.name.replace('[','').replace(']','').trim():attr.name,
              isBindable:this.checkbindableInputs(attr.name),
              value: attr.value
            })
          }
        }
      });
      return attributes;
    }
  }
  checkbindableInputs(name){
    if(name.indexOf('[')>=0 && name.indexOf(']')>=0){
      return true;
    }
    else{
      return false;
    }
  }
  getRadioAttrs(el, htmlData){
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyRadio('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyRadio('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyRadio(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
      
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
        
          attributes.push({
            name:this.getKeyRadio(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyRadio(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.name=="when"?attr.value.slice(0,attr.value.indexOf('(')): attr.value
          })
        }
      }
    });
    return attributes;
    }
  }
  getElementAttrs(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
      
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKey(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKey(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.name=="when"?attr.value.slice(0,attr.value.indexOf('(')): attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }
  getCheckboxAttrs(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getCheckboxKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } 
    });
    return attributes;
    }
    
  }
  getRadioGroupAttr(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getRadioGroupKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } 
    });
    return attributes;
    }
    
  }
  getToggleAttributes(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getToggleKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } 
    });
    return attributes;
    }
    
  }
  getCheckboxKey(name:string,value){
    const obj = {
      '(change)':'changeC',
      '(indeterminatechange)':'onIndeterminateChange',
    }
    return obj[name];
  }
  getRadioGroupKey(name:string,value){
    const obj = {
      '(change)':'changeRadioG',
    }
    return obj[name];
  }
  getExpAttributes(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
        //event
        attributes.push({
          name:this.getExpKey(attr.name, attr.value),
          isBindable:false,
          value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
        });
      } 
    });
    return attributes;
    }
    
  }
  getExpKey(name:string,value){
    const obj = {
      '(opened)':'openedE',
      '(closed)':'closedE'
    }
    return obj[name];
  }
  getToggleKey(name:string,value){
    const obj = {
      '(change)':'changeT',
      '(togglechange)':'toggleChange',
    }
    return obj[name];
  }
  getParams(funStr: string) {
    funStr = funStr.slice(funStr.indexOf('(') + 1, funStr.indexOf(')'));
    return funStr.split(',');
  }

  getElementAttrsLeft(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyLeft('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyLeft('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyLeft(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyLeft(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyLeft(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.name=="when"?attr.value.slice(0,attr.value.indexOf('(')): attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }
  getElementAttrsRight(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyRight('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyRight('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyRight(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyRight(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyRight(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.name=="when"?attr.value.slice(0,attr.value.indexOf('(')): attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }
  getElementAttrsPaginator(el, htmlData) {
    let attributes=[];
    if(el){
    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyPaginator('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyPaginator('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyPaginator(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyPaginator(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyPaginator(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.name=="when"?attr.value.slice(0,attr.value.indexOf('(')): attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }

  getElementAttrsMatHeaderRow(el, htmlData) {
    let attributes=[];
    if(el){
[].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyTable('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyTable('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyTable(attr.name, attr.value),
          isBindable: this.getKeyTable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyTable(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyTable(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }
  getElementAttrsMatFooterRow(el, htmlData) {
    let attributes=[];
    if(el){
[].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKeyFooter('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKeyFooter('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKeyFooter(attr.name, attr.value),
          isBindable: this.getKeyFooter(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyFooter(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyFooter(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
    }
    
  }
  getElementAttrsStepper(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyStepper(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyStepper(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  getElementAttrsAuto(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
      } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
        let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKey(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getAutoKey(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  getElementAttrsChip(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
      } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
        let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyChip(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyChip(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  getElementAttrsChipList(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
      } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
        let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyChipList(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyChipList(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  
  notBindableProps=["matdatepicker",'errorstatematcher',"for","calendarheadercomponent","formcontrol","formgroup","stepcontrol","formcontrolname","trackby","when"];
  checkBindable(name: any,value:any) {
    
    if((name.indexOf('[')>=0 && name.indexOf(']')>=0) && !(this.notBindableProps.includes(name.slice(name.indexOf('[')+1,name.indexOf(']')).toLowerCase()))){
      let name1=name.slice(name.indexOf('[')+1,name.indexOf(']')).toLowerCase();
      if((name1==="comparisonstart" || name1==="comparisonend") && (value.includes("comparisonStart") || value.includes("comparisonEnd"))){
        return false;
      }
      else if(name1==="matdatepickerfilter" || name1==="when"){
        return false;
      }
      return true;
    }
    
    else{
      return false;
    }
  }

  setProperties(mainObj: any, propArray) {
    for (let i = 0; i < propArray.length; i++) {
      if (propArray[i].name) {
        const propValue = propArray[i].value;
        const mainPropValue = this.convertValue(propArray, i, propValue);
        mainObj[propArray[i].name] = mainPropValue
        for (let j = 0; j < mainObj.properties.length; j++) {
          if (propArray[i].name === mainObj.properties[j].changeableKey) {
            const propValue = propArray[i].value;
            const mainPropValue = this.convertValue(propArray, i, propValue);
            mainObj.properties[j].value = mainPropValue;
          }
        }
      }
    }
    return mainObj;
  }

  convertValue(propArray, i, propValue) {
    if (this.removePx.includes(propArray[i].name)) {
      propValue = propArray[i].value.split('px')[0];
    }
    if (this.convertToNumber.includes(propArray[i].name)) {
      propValue = Number(propValue);
    }
    return propValue;
  }
  getAutoKey(name:string,value){
    const obj = {
      'value':'valueKeyF',
      '[value]':'valueKeyF',
      '*ngfor':'filteredOptions',
      'id':'customId',
      'class':'class',
      'style':'style'
    }
    return obj[name];
  }
  getKeyChip(name:string,value){
    const obj = {
      'color':'chipColor',
      '[color]':'chipColor',
      'selected':'selected',
      '[selected]':'selected',
      'value':'selectedValueKey',
      '[value]':'selectedValueKey',
      'required':'required',
      '[required]':'required',
      '*ngfor':'options',
      'id':'customId',
      'selectable':'selectableChip',
      '[selectable]':'selectableChip',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'removable':'removable',
      '[removable]':'removable',
      'disabled':'disabled',
      '(comparewith)':'compareWith',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(selectionchange)':'selectionChangeChip',
      '(destroyed)':'destroyed',
      '(removed)':'removed',
      '(change)':'changeChip',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(matchipinputtokenend)':'matChipInputTokenEnd',
      '*ngif':'*ngIf',
      'lang':'lang',
      '[lang]':'lang',
      'class':'class',
      'style':'style',
      'errorstatematcher':'errorStateMatcher',
      '[errorstatematcher]':'errorStateMatcher',     
      'fxflexfill':'fxFlexFill',
      'fxflexfill.xs':'fxFlexFillXs',
      'fxflexfill.sm':'fxFlexFillSm',
      'fxflexfill.md':'fxFlexFillMd',
      'fxflexfill.lg':'fxFlexFillLg',
      'fxflexfill.xl':'fxFlexFillXl',
      'fxflexfill.lt-sm':'fxFlexFillLtSm',
      'fxflexfill.lt-md':'fxFlexFillLtMd',
      'fxflexfill.lt-lg':'fxFlexFillLtLg',
      'fxflexfill.lt-xl':'fxFlexFillLtXl',
      'fxflexfill.gt-xs':'fxFlexFillGtXs',
      'fxflexfill.gt-sm':'fxFlexFillGtSm',
      'fxflexfill.gt-md':'fxFlexFillGtMd',
      'fxflexfill.gt-lg':'fxFlexFillGtLg',
      
      'fxflex':'fxFlex',
      'fxflex.xs':'fxFlexXs',
      'fxflex.sm':'fxFlexSm',
      'fxflex.md':'fxFlexMd',
      'fxflex.lg':'fxFlexLg',
      'fxflex.xl':'fxFlexXl',
      'fxflex.lt-sm':'fxFlexLtSm',
      'fxflex.lt-md':'fxFlexLtMd',
      'fxflex.lt-lg':'fxFlexLtLg',
      'fxflex.lt-xl':'fxFlexLtXl',
      'fxflex.gt-xs':'fxFlexGtXs',
      'fxflex.gt-sm':'fxFlexGtSm',
      'fxflex.gt-md':'fxFlexGtMd',
      'fxflex.gt-lg':'fxFlexGtLg',
      
      'fxflexorder':'fxFlexOrder',
      'fxflexorder.xs':'fxFlexOrderXs',
      'fxflexorder.sm':'fxFlexOrderSm',
      'fxflexorder.md':'fxFlexOrderMd',
      'fxflexorder.lg':'fxFlexOrderLg',
      'fxflexorder.xl':'fxFlexOrderXl',
      'fxflexorder.lt-sm':'fxFlexOrderLtSm',
      'fxflexorder.lt-md':'fxFlexOrderLtMd',
      'fxflexorder.lt-lg':'fxFlexOrderLtLg',
      'fxflexorder.lt-xl':'fxFlexOrderLtXl',
      'fxflexorder.gt-xs':'fxFlexOrderGtXs',
      'fxflexorder.gt-sm':'fxFlexOrderGtSm',
      'fxflexorder.gt-md':'fxFlexOrderGtMd',
      'fxflexorder.gt-lg':'fxFlexOrderGtLg',

      'fxflexoffset':'fxFlexOffset',
      'fxflexoffset.xs':'fxFlexOffsetXs',
      'fxflexoffset.sm':'fxFlexOffsetSm',
      'fxflexoffset.md':'fxFlexOffsetMd',
      'fxflexoffset.lg':'fxFlexOffsetLg',
      'fxflexoffset.xl':'fxFlexOffsetXl',
      'fxflexoffset.lt-sm':'fxFlexOffsetLtSm',
      'fxflexoffset.lt-md':'fxFlexOffsetLtMd',
      'fxflexoffset.lt-lg':'fxFlexOffsetLtLg',
      'fxflexoffset.lt-xl':'fxFlexOffsetLtXl',
      'fxflexoffset.gt-xs':'fxFlexOffsetGtXs',
      'fxflexoffset.gt-sm':'fxFlexOffsetGtSm',
      'fxflexoffset.gt-md':'fxFlexOffsetGtMd',
      'fxflexoffset.gt-lg':'fxFlexOffsetGtLg',

      'fxflexalign':'fxFlexAlign',
      'fxflexalign.xs':'fxFlexAlignXs',
      'fxflexalign.sm':'fxFlexAlignSm',
      'fxflexalign.md':'fxFlexAlignMd',
      'fxflexalign.lg':'fxFlexAlignLg',
      'fxflexalign.xl':'fxFlexAlignXl',
      'fxflexalign.lt-sm':'fxFlexAlignLtSm',
      'fxflexalign.lt-md':'fxFlexAlignLtMd',
      'fxflexalign.lt-lg':'fxFlexAlignLtLg',
      'fxflexalign.lt-xl':'fxFlexAlignLtXl',
      'fxflexalign.gt-xs':'fxFlexAlignGtXs',
      'fxflexalign.gt-sm':'fxFlexAlignGtSm',
      'fxflexalign.gt-md':'fxFlexAlignGtMd',
      'fxflexalign.gt-lg':'fxFlexAlignGtLg',
    }
    return obj[name];

  }
  getKeyChipList(name:string,value){
    const obj = {
      'style':'style',
      'fxlayoutalign' : 'fxLayoutAlign',
      'fxlayoutalignh' : 'fxLayoutAlignh',
      'fxlayoutalignv' : 'fxLayoutAlignv',
     
      'fxflexfill':'fxFlexFill',
      'fxflexfill.xs':'fxFlexFillXs',
      'fxflexfill.sm':'fxFlexFillSm',
      'fxflexfill.md':'fxFlexFillMd',
      'fxflexfill.lg':'fxFlexFillLg',
      'fxflexfill.xl':'fxFlexFillXl',
      'fxflexfill.lt-sm':'fxFlexFillLtSm',
      'fxflexfill.lt-md':'fxFlexFillLtMd',
      'fxflexfill.lt-lg':'fxFlexFillLtLg',
      'fxflexfill.lt-xl':'fxFlexFillLtXl',
      'fxflexfill.gt-xs':'fxFlexFillGtXs',
      'fxflexfill.gt-sm':'fxFlexFillGtSm',
      'fxflexfill.gt-md':'fxFlexFillGtMd',
      'fxflexfill.gt-lg':'fxFlexFillGtLg',
      
      'fxflex':'fxFlex',
      'fxflex.xs':'fxFlexXs',
      'fxflex.sm':'fxFlexSm',
      'fxflex.md':'fxFlexMd',
      'fxflex.lg':'fxFlexLg',
      'fxflex.xl':'fxFlexXl',
      'fxflex.lt-sm':'fxFlexLtSm',
      'fxflex.lt-md':'fxFlexLtMd',
      'fxflex.lt-lg':'fxFlexLtLg',
      'fxflex.lt-xl':'fxFlexLtXl',
      'fxflex.gt-xs':'fxFlexGtXs',
      'fxflex.gt-sm':'fxFlexGtSm',
      'fxflex.gt-md':'fxFlexGtMd',
      'fxflex.gt-lg':'fxFlexGtLg',
      
      'fxflexorder':'fxFlexOrder',
      'fxflexorder.xs':'fxFlexOrderXs',
      'fxflexorder.sm':'fxFlexOrderSm',
      'fxflexorder.md':'fxFlexOrderMd',
      'fxflexorder.lg':'fxFlexOrderLg',
      'fxflexorder.xl':'fxFlexOrderXl',
      'fxflexorder.lt-sm':'fxFlexOrderLtSm',
      'fxflexorder.lt-md':'fxFlexOrderLtMd',
      'fxflexorder.lt-lg':'fxFlexOrderLtLg',
      'fxflexorder.lt-xl':'fxFlexOrderLtXl',
      'fxflexorder.gt-xs':'fxFlexOrderGtXs',
      'fxflexorder.gt-sm':'fxFlexOrderGtSm',
      'fxflexorder.gt-md':'fxFlexOrderGtMd',
      'fxflexorder.gt-lg':'fxFlexOrderGtLg',

      'fxflexoffset':'fxFlexOffset',
      'fxflexoffset.xs':'fxFlexOffsetXs',
      'fxflexoffset.sm':'fxFlexOffsetSm',
      'fxflexoffset.md':'fxFlexOffsetMd',
      'fxflexoffset.lg':'fxFlexOffsetLg',
      'fxflexoffset.xl':'fxFlexOffsetXl',
      'fxflexoffset.lt-sm':'fxFlexOffsetLtSm',
      'fxflexoffset.lt-md':'fxFlexOffsetLtMd',
      'fxflexoffset.lt-lg':'fxFlexOffsetLtLg',
      'fxflexoffset.lt-xl':'fxFlexOffsetLtXl',
      'fxflexoffset.gt-xs':'fxFlexOffsetGtXs',
      'fxflexoffset.gt-sm':'fxFlexOffsetGtSm',
      'fxflexoffset.gt-md':'fxFlexOffsetGtMd',
      'fxflexoffset.gt-lg':'fxFlexOffsetGtLg',

      'fxflexalign':'fxFlexAlign',
      'fxflexalign.xs':'fxFlexAlignXs',
      'fxflexalign.sm':'fxFlexAlignSm',
      'fxflexalign.md':'fxFlexAlignMd',
      'fxflexalign.lg':'fxFlexAlignLg',
      'fxflexalign.xl':'fxFlexAlignXl',
      'fxflexalign.lt-sm':'fxFlexAlignLtSm',
      'fxflexalign.lt-md':'fxFlexAlignLtMd',
      'fxflexalign.lt-lg':'fxFlexAlignLtLg',
      'fxflexalign.lt-xl':'fxFlexAlignLtXl',
      'fxflexalign.gt-xs':'fxFlexAlignGtXs',
      'fxflexalign.gt-sm':'fxFlexAlignGtSm',
      'fxflexalign.gt-md':'fxFlexAlignGtMd',
      'fxflexalign.gt-lg':'fxFlexAlignGtLg',
      'errorstatematcher':'errorStateMatcher',
      '[errorstatematcher]':'errorStateMatcher',
      'aria-label':'chipLabel',
      '[aria-label]':'chipLabel',
      'placeholder':'placeholder',
      '[placeholder]':'placeholder',
      'disabled':'disabledInput',
      '[disabled]':'disabledInput',
      'matchipinputaddonblur':'addOnBlur',
      '[matchipinputaddonblur]':'addOnBlur',
      '[matchipinputseparatorkeycodes]':'separatorKeyCodes',
      'color':'chipColor',
      '[color]':'chipColor',
      'selected':'selected',
      '[selected]':'selected',
      'value':'selectedValueKey',
      '[value]':'selectedValueKey',
      'required':'required',
      '[required]':'required',
      '*ngfor':'options',
      'id':'customId',
      'formcontrolname':'formControl',
      '[formcontrol]':'formControl',
      '[ngclass]':'matChipListStacked',
      'class':'class',
      'autofocus': 'autofocus',
      '[autofocus]': 'autofocus',
      'hidden': 'hidden',
      '[hidden]': 'hidden',
      'title':'title',
      '[title]':'title',
      'tabindex':'tabindex',
      '[tabindex]':'tabindex',
      'dirname':'dirname',
      '[dirname]':'dirname',
      'draggable': 'draggable',
      '[draggable]':'draggable',
      'accesskey':'accessKey',
      '[accesskey]':'accessKey',
      'selectable':'selectable',
      '[selectable]':'selectable',      
      'form':'forForm',
      '[form]':'forForm',
      'dir':'dir',
      '[dir]':'dir',
      'lang':'lang',
      '[lang]':'lang',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'multiple':'multiple',
      '[multiple]':'multiple',
      'removable':'removable',
      '[removable]':'removable',
      '(comparewith)':'compareWith',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      "disableoptioncentering":"disableOptionCentering",
      "[disableoptioncentering]":"disableOptionCentering",
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'changeChip',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(matchipinputtokenend)':'matChipInputTokenEnd',
      '*ngif':'*ngIf'

    }
    return obj[name];

  }
  getKeyToggle(name:string, value){
    const obj = {
      'for':'for',
      '[for]':'for',
      'matdatepicker':'for',
      '[matdatepicker]':'for',
      'md-svg-src':'svgToggle',
      '[md-svg-src]':'svgToggle',
      'disabled':'disabledToggle',
      '[disabled]':'disabledToggle',
      'arialabel':'ariaLabel',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'matprefix': 'matPrefix',
      'matsuffix': 'matSuffix',
      '[formcontrol]':'formControl',
      'formcontrolname':'formControl',
      '*ngif':'*ngIf',
      'lang':'lang',
      '[lang]':'lang',
      'title':'title',
      '[title]':'title',
      'class':'class',
      'style':'style'

    };
    return obj[name];
  }
  getKeyRangeInputStart(name:string, value){
    const obj = {
      'disabled':'disabledStart',
      '[disabled]':'disabledStart',
      'placeholder':'placeholderStart',
      '[placeholder]':'placeholderStart',
      'matstartdate':'matStartDate',
      'required':'requiredStart',
      '[required]':'requiredStart',
      '(datechange)':'dateChangeStart',
      '(dateinput)':'dateInputStart',
      '[formcontrol]': 'formControlStart',
      'formcontrolname': 'formControlStart',
      '*ngif':'*ngIf',
      '[errorstatematcher]':'errorStateMatcherStart',
      'errorstatematcher':'errorStateMatcherStart',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',


    };
    return obj[name];
  }
  getKeyRangeInputEnd(name:string, value){
    const obj = {
      'disabled':'disabledEnd',
      '[disabled]':'disabledEnd',
      'placeholder':'placeholderEnd',
      '[placeholder]':'placeholderEnd',
      'matenddate':'matEndDate',
      'required':'requiredEnd',
      '[required]':'requiredEnd',
      '(datechange)':'dateChangeEnd',
      '(dateinput)':'dateInputEnd',
      '[formcontrol]' : 'formControlEnd',
      'formcontrolname' : 'formControlEnd',
      '*ngif':'*ngIf',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
    };
    return obj[name];
  }
  getKeyPicker(name:string,value){
    const obj = {
      'disabled':'disabledPicker',
      '[disabled]':'[disabledPicker]',
      'color':'datePickerColor',
      '[color]':'datePickerColor',
      '[restorefocus]':'restoreFocus',
      'restorefocus':'restoreFocus',
      '[opened]':'opened',
      'opened':'opened',
      'dateclass':'dateClass',
      '[dateclass]':'dateClass',
      'calendarclass':'calendarClass',
      '[calendarclass]':'calendarClass',
      '[xposition]':'xPosition',
      '[yposition]':'yPosition',
      'xposition':'xPosition',
      'yposition':'yPosition',
      '[touchui]':'touchUi',
      'touchui':'touchUi',
      '[startat]':'startAt',
      'startat':'startAt',
      'startview':'startView',
      '[startview]':'startView',
      '[calendarheadercomponent]':'calendarHeaderComponent',
      'panelclass':'panelClass',
      '[panelclass]':'panelClass',
      '*ngif':'*ngIf',
      'class':'class',
      'style':'style'

    };
    return obj[name];
  }
  getKeyApply(name:string,value){
    const obj = {
      'color':'colorAction',
      '[color]':'colorAction',
      'mat-raised-button': 'directiveAction',
      'mat-button': 'directiveAction',
      'mat-flat-button':'directiveAction',
      'mat-stroked-button':'directiveAction',
      'mat-icon-button':'directiveAction',
      'mat-fab':'directiveAction',
      'mat-mini-fab':'directiveAction',
      'matdatepickerapply':'matDatepickerApply',
      'matdaterangepickerapply':'matDateRangePickerApply',
      '*ngif':'*ngIf',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed'
     
    };
    return obj[name];
  }
  getKeyCancel(name:string,value){
    const obj = {
      'color':'colorCancel',
      '[color]':'colorCancel',
      'mat-raised-button': 'directiveCancel',
      'mat-button': 'directiveCancel',
      'mat-flat-button':'directiveCancel',
      'mat-stroked-button':'directiveCancel',
      'mat-icon-button':'directiveCancel',
      'mat-fab':'directiveCancel',
      'mat-mini-fab':'directiveCancel',
      'matdatepickercancel':'matDatepickerCancel',
      'matdaterangepickercancel':'matDateRangePickerCancel',
      '*ngif':'*ngIf',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',

    };
    return obj[name];
  }
  getElementAttrsStep(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
    } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
      let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKeyStep(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyStep(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  getElementAttrsIcon(el, htmlData) {
    let attributes=[];

    [].slice.call(el.attributes).forEach(attr => {
      if(attr.name.indexOf('data-')>=0){
        attributes.push({
        name:this.getKey('dataAttr', attr.value),
        isBindable:false,
        value: attr.name.slice(attr.name.indexOf("data-")+5, attr.name.length)
        });
        attributes.push({
          name:this.getKey('dataValue', attr.value),
          isBindable:false,
          value: attr.value
        })
      //  this.dataAttrProcessing(attr);
      } else if (attr.name.startsWith('#') && !attr.value && !this.templateRefIgnore.includes(attr.name)) {
        let value = this.buttonDirective.includes(attr.name) ? attr.name : attr.value;
        const temp = htmlData.match(new RegExp(attr.name, 'i'));
        value = temp && temp.length ? temp[0].slice(1) : '';
        attributes.push({
          name: this.getKey(attr.name, attr.value),
          isBindable: this.checkBindable(attr.name,attr.value),
          value
        })
      }
      else{
        if(attr.name.indexOf('(') >=0 && attr.name.indexOf(')')){
          //event
          attributes.push({
            name:this.getKey(attr.name, attr.value),
            isBindable:false,
            value:{ name : attr.value.slice(0,attr.value.indexOf('(')), parameters : this.getParams(attr.value)}
          });
        } 
        else {
          attributes.push({
            name: this.getKeyIcon(attr.name, attr.value),
            isBindable: this.checkBindable(attr.name,attr.value),
            value: this.buttonDirective.includes(attr.name) ? attr.name : attr.value
          })
        }
      }
    });
    return attributes;
  }
  getKeyRadio(name:string,value){
    const obj = {
      'aria-label':'arialabel',
      '[aria-label]':'arialabel',
      'aria-labelledby':'arialabelledby',
      '[aria-labelledby]':'arialabelledby',
      'aria-describedby':'ariadescribedby',
      '[aria-describedby]':'ariadescribedby',
      'ariaLabel':'ariaLabelRadio',
      '[ariaLabel]':'ariaLabelRadio',
      'ariaLabelledby':'ariaLabelledbyRadio',
      '[ariaLabelledby]':'ariaLabelledbyRadio',
      'ariaDescribedby':'ariaDescribedbyRadio',
      '[ariaDescribedby]':'ariaDescribedbyRadio',
    };
    return obj[name];
  }
  getKeyIcon(name:string,value){
    const obj = {
      'svgicon':'svgIcon',
      '[svgicon]':'svgIcon',
      '[fontset]':'fontSet',
      'fontset':'fontSet',
      'fonticon':'iconFont',
      '[fonticon]':'iconFont',
      '*ngif':'*ngIf',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',

    };
    return obj[name];
  }
  getKeyStepper(name : string, value){
    if (name.startsWith('#') && !value) {
      return 'templateRef';
    }
    const obj = {
      'color':'color',
      '[color]':'color',
      'defaultcolor':'defaultColor',
      '[defaultcolor]':'defaultColor',
      'iconfont':'iconFont',
      '[iconfont]':'iconFont',
      'svgicon':'svgIcon',
      '[svgicon]':'svgIcon',
      'formgroupname':'formControl',
      '[formgroup]':'formControl',
      'orientation':'orientation',
      '[orientation]':'orientation',
      'selectedindex':'selectedIndex',
      '[selectedindex]':'selectedIndex',
      'matsteppericon':'matStepperIcon',
      '[matsteppericon]':'matStepperIcon',
      'labelposition':'labelPosition',
      '[labelposition]':'labelPosition',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'matstepcontent':'matStepContent',
      'label':'label',
      '[label]':'label',
      'arialabel':'ariaLabel',
      '[arialabel]':'ariaLabel',
      'lang':'lang',
      '[lang]':'lang',
      // 'matsteppernext':'matStepperNext',
      // 'matstepperprevious':'matStepperPrevious',
      '[arialabelledby]':'ariaLabelledby',
      'arialabelledby':'ariaLabelledby',
      'completed':'completed',
      '[completed]':'completed',
      '[editable]':'editable',
      'editable':'editable',
      'errormessage':'errorMessage',
      '[errormessage]':'errorMessage',
      '[haerror]':'hasError',
      'haserror':'hasError',
      'optional':'optional',
      '[optional]':'optional',
      'state':'state',
      '[state]':'state',
      '[stepcontrol]':'stepControl',
      'linear':'linear',
      '[linear]':'linear',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      "disableoptioncentering":"disableOptionCentering",
      "[disableoptioncentering]":"disableOptionCentering",
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(closed)':'closed',
      '(opened)':'opened',
      '(ngsubmit)':'onSubmit',
      '(destroyed)':'destroyed',
      '(selectionchange)':'selectionChange',
      '(animationdone)':'animationDone',
      '(interacted)':'interacted',
      'accesskey':'accessKey',
      'dirname':'dirname',
      'style':'style',
      '[disabled]': 'disabled',
      'contenteditable':'contenteditable',
      '[contenteditable]':'contenteditable',
      'disabled':'disabled',
      'dir': 'dir',
      '[dir]': 'dir',
      'type': 'inputType',
      'class':'class',
      'title': 'title',
      '[title]': 'title',
      'spellcheck':'spellcheck',
      '[spellcheck]':'spellcheck',
      'tabindex':'tabindex',
      '[tabindex]':'tabindex',
      '[dirname]':'dirname',
      'draggable': 'draggable',
      '[draggable]':'draggable',
      'id': 'customId',
      'readonly': 'readonly',
      'autofocus': 'autofocus',
      '[autofocus]': 'autofocus',
      'hidden': 'hidden',
      '[hidden]': 'hidden',
      '[readonly]': 'readonly',
      '[formcontrol]': 'formControl',
      'formcontrolname': 'formControl',
      'form': 'forForm',
      'forForm':'forForm',
      'required': 'required',
      '[required]': 'required',
      'name':'customName',
      '[name]':'customName',
      
      'fxflexfill':'fxFlexFill',
      'fxflexfill.xs':'fxFlexFillXs',
      'fxflexfill.sm':'fxFlexFillSm',
      'fxflexfill.md':'fxFlexFillMd',
      'fxflexfill.lg':'fxFlexFillLg',
      'fxflexfill.xl':'fxFlexFillXl',
      'fxflexfill.lt-sm':'fxFlexFillLtSm',
      'fxflexfill.lt-md':'fxFlexFillLtMd',
      'fxflexfill.lt-lg':'fxFlexFillLtLg',
      'fxflexfill.lt-xl':'fxFlexFillLtXl',
      'fxflexfill.gt-xs':'fxFlexFillGtXs',
      'fxflexfill.gt-sm':'fxFlexFillGtSm',
      'fxflexfill.gt-md':'fxFlexFillGtMd',
      'fxflexfill.gt-lg':'fxFlexFillGtLg',
      
      'fxflex':'fxFlex',
      'fxflex.xs':'fxFlexXs',
      'fxflex.sm':'fxFlexSm',
      'fxflex.md':'fxFlexMd',
      'fxflex.lg':'fxFlexLg',
      'fxflex.xl':'fxFlexXl',
      'fxflex.lt-sm':'fxFlexLtSm',
      'fxflex.lt-md':'fxFlexLtMd',
      'fxflex.lt-lg':'fxFlexLtLg',
      'fxflex.lt-xl':'fxFlexLtXl',
      'fxflex.gt-xs':'fxFlexGtXs',
      'fxflex.gt-sm':'fxFlexGtSm',
      'fxflex.gt-md':'fxFlexGtMd',
      'fxflex.gt-lg':'fxFlexGtLg',
      
      'fxflexorder':'fxFlexOrder',
      'fxflexorder.xs':'fxFlexOrderXs',
      'fxflexorder.sm':'fxFlexOrderSm',
      'fxflexorder.md':'fxFlexOrderMd',
      'fxflexorder.lg':'fxFlexOrderLg',
      'fxflexorder.xl':'fxFlexOrderXl',
      'fxflexorder.lt-sm':'fxFlexOrderLtSm',
      'fxflexorder.lt-md':'fxFlexOrderLtMd',
      'fxflexorder.lt-lg':'fxFlexOrderLtLg',
      'fxflexorder.lt-xl':'fxFlexOrderLtXl',
      'fxflexorder.gt-xs':'fxFlexOrderGtXs',
      'fxflexorder.gt-sm':'fxFlexOrderGtSm',
      'fxflexorder.gt-md':'fxFlexOrderGtMd',
      'fxflexorder.gt-lg':'fxFlexOrderGtLg',

      'fxflexoffset':'fxFlexOffset',
      'fxflexoffset.xs':'fxFlexOffsetXs',
      'fxflexoffset.sm':'fxFlexOffsetSm',
      'fxflexoffset.md':'fxFlexOffsetMd',
      'fxflexoffset.lg':'fxFlexOffsetLg',
      'fxflexoffset.xl':'fxFlexOffsetXl',
      'fxflexoffset.lt-sm':'fxFlexOffsetLtSm',
      'fxflexoffset.lt-md':'fxFlexOffsetLtMd',
      'fxflexoffset.lt-lg':'fxFlexOffsetLtLg',
      'fxflexoffset.lt-xl':'fxFlexOffsetLtXl',
      'fxflexoffset.gt-xs':'fxFlexOffsetGtXs',
      'fxflexoffset.gt-sm':'fxFlexOffsetGtSm',
      'fxflexoffset.gt-md':'fxFlexOffsetGtMd',
      'fxflexoffset.gt-lg':'fxFlexOffsetGtLg',

      'fxflexalign':'fxFlexAlign',
      'fxflexalign.xs':'fxFlexAlignXs',
      'fxflexalign.sm':'fxFlexAlignSm',
      'fxflexalign.md':'fxFlexAlignMd',
      'fxflexalign.lg':'fxFlexAlignLg',
      'fxflexalign.xl':'fxFlexAlignXl',
      'fxflexalign.lt-sm':'fxFlexAlignLtSm',
      'fxflexalign.lt-md':'fxFlexAlignLtMd',
      'fxflexalign.lt-lg':'fxFlexAlignLtLg',
      'fxflexalign.lt-xl':'fxFlexAlignLtXl',
      'fxflexalign.gt-xs':'fxFlexAlignGtXs',
      'fxflexalign.gt-sm':'fxFlexAlignGtSm',
      'fxflexalign.gt-md':'fxFlexAlignGtMd',
      'fxflexalign.gt-lg':'fxFlexAlignGtLg',

      'fxlayoutgap':'fxLayoutGap',
      'fxlayoutgap.xs':'fxLayoutGapXs',
      'fxlayoutgap.sm':'fxLayoutGapSm',
      'fxlayoutgap.md':'fxLayoutGapMd',
      'fxlayoutgap.lg':'fxLayoutGapLg',
      'fxlayoutgap.xl':'fxLayoutGapXl',
      'fxlayoutgap.lt-sm':'fxLayoutGapLtSm',
      'fxlayoutgap.lt-md':'fxLayoutGapLtMd',
      'fxlayoutgap.lt-lg':'fxLayoutGapLtLg',
      'fxlayoutgap.lt-xl':'fxLayoutGapLtXl',
      'fxlayoutgap.gt-xs':'fxLayoutGapGtXs',
      'fxlayoutgap.gt-sm':'fxLayoutGapGtSm',
      'fxlayoutgap.gt-md':'fxLayoutGapGtMd',
      'fxlayoutgap.gt-lg':'fxLayoutGapGtLg',

      'fxlayout':'fxLayout',
      'fxlayout.xs':'fxLayoutXs',
      'fxlayout.sm':'fxLayoutSm',
      'fxlayout.md':'fxLayoutMd',
      'fxlayout.lg':'fxLayoutLg',
      'fxlayout.xl':'fxLayoutXl',
      'fxlayout.lt-sm':'fxLayoutLtSm',
      'fxlayout.lt-md':'fxLayoutLtMd',
      'fxlayout.lt-lg':'fxLayoutLtLg',
      'fxlayout.lt-xl':'fxLayoutLtXl',
      'fxlayout.gt-xs':'fxLayoutGtXs',
      'fxlayout.gt-sm':'fxLayoutGtSm',
      'fxlayout.gt-md':'fxLayoutGtMd',
      'fxlayout.gt-lg':'fxLayoutGtLg',    
      
      'fxlayoutalign' : 'fxLayoutAlign',
      'fxlayoutalign.xs':'fxLayoutAlignXs',
      'fxlayoutalign.sm':'fxLayoutAlignSm',
      'fxlayoutalign.md':'fxLayoutAlignMd',
      'fxlayoutalign.lg':'fxLayoutAlignLg',
      'fxlayoutalign.xl':'fxLayoutAlignXl',
      'fxlayoutalign.lt-sm':'fxLayoutAlignLtSm',
      'fxlayoutalign.lt-md':'fxLayoutAlignLtMd',
      'fxlayoutalign.lt-lg':'fxLayoutAlignLtLg',
      'fxlayoutalign.lt-xl':'fxLayoutAlignLtXl',
      'fxlayoutalign.gt-xs':'fxLayoutAlignGtXs',
      'fxlayoutalign.gt-sm':'fxLayoutAlignGtSm',
      'fxlayoutalign.gt-md':'fxLayoutAlignGtMd',
      'fxlayoutalign.gt-lg':'fxLayoutAlignGtLg',

      'fxlayoutalignh' : 'fxLayoutAlignh',

      
      'fxlayoutalignv' : 'fxLayoutAlignv',
      
      'aria-label':'ariaLabel',
      'aria-labelledby':'ariaLabelledby',
      '[aria-label]':'ariaLabel',
      '[aria-labelledby]':'ariaLabelledby',
      
      '*ngif':'*ngIf'

    }
    return obj[name];
  }
  getKeyStep(name : string, value){
    if (name.startsWith('#') && !value) {
      return 'templateRef';
    }
    const obj = {
      'color':'color',
      'iconfont':'iconFont',
      '[iconfont]':'iconFont',
      'svgicon':'svgIcon',
      '[svgicon]':'svgIcon',
      '[color]':'color',
      'orientation':'orientation',
      '[orientation]':'orientation',
      'selectedindex':'selectedIndex',
      '[selectedindex]':'selectedIndex',
      'matsteppericon':'matStepperIcon',
      '[matsteppericon]':'matStepperIcon',
      'labelposition':'labelPosition',
      '[labelposition]':'labelPosition',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'matstepcontent':'matStepContent',
      'matsteplabel':'matStepLabel',
      'label':'label',
      '[label]':'label',
      'arialabel':'ariaLabel',
      '[arialabel]':'ariaLabel',
      'lang':'lang',
      '[lang]':'lang',
      // 'matsteppernext':'matStepperNext',
      // 'matstepperprevious':'matStepperPrevious',
      '[arialabelledby]':'ariaLabelledby',
      'arialabelledby':'ariaLabelledby',
      'completed':'completed',
      '[completed]':'completed',
      '[editable]':'editable',
      'editable':'editable',
      'errormessage':'errorMessage',
      '[errormessage]':'errorMessage',
      '[haerror]':'hasError',
      'haserror':'hasError',
      'optional':'optional',
      '[optional]':'optional',
      'state':'state',
      '[state]':'state',
      '[stepcontrol]':'stepControl',
      'linear':'linear',
      '[linear]':'linear',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      "disableoptioncentering":"disableOptionCentering",
      "[disableoptioncentering]":"disableOptionCentering",
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(closed)':'closed',
      '(opened)':'opened',
      '(ngsubmit)':'onSubmit',
      '(destroyed)':'destroyed',
      '(selectionchange)':'selectionChange',
      '(animationdone)':'animationDone',
      '(interacted)':'interacted',
      'accesskey':'accessKey',
      'dirname':'dirname',
      'style':'style',
      '[disabled]': 'disabled',
      'contenteditable':'contenteditable',
      '[contenteditable]':'contenteditable',
      'disabled':'disabled',
      'dir': 'dir',
      '[dir]': 'dir',
      'type': 'inputType',
      'class':'class',
      'title': 'title',
      '[title]': 'title',
      'spellcheck':'spellcheck',
      '[spellcheck]':'spellcheck',
      'tabindex':'tabindex',
      '[tabindex]':'tabindex',
      '[dirname]':'dirname',
      'draggable': 'draggable',
      '[draggable]':'draggable',
      'id': 'customId',
      'readonly': 'readonly',
      'autofocus': 'autofocus',
      '[autofocus]': 'autofocus',
      'hidden': 'hidden',
      '[hidden]': 'hidden',
      '[readonly]': 'readonly',
      
      'formgroupname':'formControl',
      '[formgroup]':'formControl',

      'form': 'forForm',
      'forForm':'forForm',
      'required': 'required',
      '[required]': 'required',
      'name':'customName',
      '[name]':'customName',
      
      'fxflexfill':'fxFlexFill',
      'fxflexfill.xs':'fxFlexFillXs',
      'fxflexfill.sm':'fxFlexFillSm',
      'fxflexfill.md':'fxFlexFillMd',
      'fxflexfill.lg':'fxFlexFillLg',
      'fxflexfill.xl':'fxFlexFillXl',
      'fxflexfill.lt-sm':'fxFlexFillLtSm',
      'fxflexfill.lt-md':'fxFlexFillLtMd',
      'fxflexfill.lt-lg':'fxFlexFillLtLg',
      'fxflexfill.lt-xl':'fxFlexFillLtXl',
      'fxflexfill.gt-xs':'fxFlexFillGtXs',
      'fxflexfill.gt-sm':'fxFlexFillGtSm',
      'fxflexfill.gt-md':'fxFlexFillGtMd',
      'fxflexfill.gt-lg':'fxFlexFillGtLg',
      
      'fxflex':'fxFlex',
      'fxflex.xs':'fxFlexXs',
      'fxflex.sm':'fxFlexSm',
      'fxflex.md':'fxFlexMd',
      'fxflex.lg':'fxFlexLg',
      'fxflex.xl':'fxFlexXl',
      'fxflex.lt-sm':'fxFlexLtSm',
      'fxflex.lt-md':'fxFlexLtMd',
      'fxflex.lt-lg':'fxFlexLtLg',
      'fxflex.lt-xl':'fxFlexLtXl',
      'fxflex.gt-xs':'fxFlexGtXs',
      'fxflex.gt-sm':'fxFlexGtSm',
      'fxflex.gt-md':'fxFlexGtMd',
      'fxflex.gt-lg':'fxFlexGtLg',
      
      'fxflexorder':'fxFlexOrder',
      'fxflexorder.xs':'fxFlexOrderXs',
      'fxflexorder.sm':'fxFlexOrderSm',
      'fxflexorder.md':'fxFlexOrderMd',
      'fxflexorder.lg':'fxFlexOrderLg',
      'fxflexorder.xl':'fxFlexOrderXl',
      'fxflexorder.lt-sm':'fxFlexOrderLtSm',
      'fxflexorder.lt-md':'fxFlexOrderLtMd',
      'fxflexorder.lt-lg':'fxFlexOrderLtLg',
      'fxflexorder.lt-xl':'fxFlexOrderLtXl',
      'fxflexorder.gt-xs':'fxFlexOrderGtXs',
      'fxflexorder.gt-sm':'fxFlexOrderGtSm',
      'fxflexorder.gt-md':'fxFlexOrderGtMd',
      'fxflexorder.gt-lg':'fxFlexOrderGtLg',

      'fxflexoffset':'fxFlexOffset',
      'fxflexoffset.xs':'fxFlexOffsetXs',
      'fxflexoffset.sm':'fxFlexOffsetSm',
      'fxflexoffset.md':'fxFlexOffsetMd',
      'fxflexoffset.lg':'fxFlexOffsetLg',
      'fxflexoffset.xl':'fxFlexOffsetXl',
      'fxflexoffset.lt-sm':'fxFlexOffsetLtSm',
      'fxflexoffset.lt-md':'fxFlexOffsetLtMd',
      'fxflexoffset.lt-lg':'fxFlexOffsetLtLg',
      'fxflexoffset.lt-xl':'fxFlexOffsetLtXl',
      'fxflexoffset.gt-xs':'fxFlexOffsetGtXs',
      'fxflexoffset.gt-sm':'fxFlexOffsetGtSm',
      'fxflexoffset.gt-md':'fxFlexOffsetGtMd',
      'fxflexoffset.gt-lg':'fxFlexOffsetGtLg',

      'fxflexalign':'fxFlexAlign',
      'fxflexalign.xs':'fxFlexAlignXs',
      'fxflexalign.sm':'fxFlexAlignSm',
      'fxflexalign.md':'fxFlexAlignMd',
      'fxflexalign.lg':'fxFlexAlignLg',
      'fxflexalign.xl':'fxFlexAlignXl',
      'fxflexalign.lt-sm':'fxFlexAlignLtSm',
      'fxflexalign.lt-md':'fxFlexAlignLtMd',
      'fxflexalign.lt-lg':'fxFlexAlignLtLg',
      'fxflexalign.lt-xl':'fxFlexAlignLtXl',
      'fxflexalign.gt-xs':'fxFlexAlignGtXs',
      'fxflexalign.gt-sm':'fxFlexAlignGtSm',
      'fxflexalign.gt-md':'fxFlexAlignGtMd',
      'fxflexalign.gt-lg':'fxFlexAlignGtLg',
      
      'aria-label':'ariaLabel',
      'aria-labelledby':'ariaLabelledby',
      '[aria-label]':'ariaLabel',
      '[aria-labelledby]':'ariaLabelledby',
      '*ngif':'*ngIf'

    }
    return obj[name];
  }
  templateRefIgnore=['#chiplist','#aggrid'];
  getKey(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'matdatepickerapply':'matDatepickerApply',
      '[matdatepickerapply]':'matDatepickerApply',
      'matdaterangepickerapply':'matDateRangePickerApply',
      '[matdaterangepickerapply]':'matDateRangePickerApply',
      'matdaterangepickercancel':'matDateRangePickerCancel',
      '[matdaterangepickercancel]':'matDateRangePickerCancel',
      'matdatepickercancel':'matDatepickerCancel',
      '[matdatepickercancel]':'matDatepickerCancel',

      'getcontextmenuitems':'getContextMenuItems',
      '[getcontextmenuitems]':'getContextMenuItems',
      'getmainmenuitems':'getMainMenuItems',
      '[getmainmenuitems]':'getMainMenuItems',
      'setpopupparent':'setPopupParent',
      '[setpopupparent]':'setPopupParent',

      // 'rowdata':'rowData',
      '[rowdata]':'rowData',
      'pagination':'pagination',
      '[pagination]':'pagination',
      'paginationautopagesize':'paginationAutoPageSize',
      '[paginationautopagesize]':'paginationAutoPageSize',
      'suppresspaginationpanel':'suppressPaginationPanel',
      '[suppresspaginationpanel]':'suppressPaginationPanel',
      'paginatechildrows':'paginateChildRows',
      '[paginatechildrows]':'paginateChildRows',
      'paginationpagesize':'paginationPageSize',
      '[paginationpagesize]':'paginationPageSize',
      'copyheaderstoclipboard':'copyHeadersToClipboard',
      '[copyheaderstoclipboard]':'copyHeadersToClipboard',
      'clipboarddeliminator':'clipboardDeliminator',
      '[clipboarddeliminator]':'clipboardDeliminator',
      'suppresscopyrowstoclipboard':'suppressCopyRowsToClipboard',
      '[suppresscopyrowstoclipboard]':'suppressCopyRowsToClipboard',
      'suppresslastemptylineonpaste':'suppressLastEmptyLineOnPaste',
      '[suppresslastemptylineonpaste]':'suppressLastEmptyLineOnPaste',
      'suppressclipboardpaste':'suppressClipboardPaste',
      '[suppressclipboardpaste]':'suppressClipboardPaste',
      'suppressclipboardapi':'suppressClipboardApi',
      '[suppressclipboardapi]':'suppressClipboardApi',
      'suppresscontextmenu':'suppressContextMenu',
      '[suppresscontextmenu]':'suppressContextMenu',
      'preventdefaultoncontextmenu':'preventDefaultOnContextMenu',
      '[preventdefaultoncontextmenu]':'preventDefaultOnContextMenu',
      'allowcontextmenuwithcontrolkey':'allowContextMenuWithControlKey',
      '[allowcontextmenuwithcontrolkey]':'allowContextMenuWithControlKey',
      'suppressmenuhide':'suppressMenuHide',
      '[suppressmenuhide]':'suppressMenuHide',
      
     
     
      'popupparent':'popupParent',
      '[popupparent]':'popupParent',
      'columntypes':'columnTypes',
      '[columntypes]':'columnTypes',
      'maintaincolumnorder':'maintainColumnOrder',
      '[maintaincolumnorder]':'maintainColumnOrder',
      'suppressfielddotnotation':'suppressFieldDotNotation',
      '[suppressfielddotnotation]':'suppressFieldDotNotation',

      'headerheight':'headerHeight',
      '[headerheight]':'headerHeight',
      'groupheaderheight':'groupHeaderHeight',
      '[groupheaderheight]':'groupHeaderHeight',
      'floatingfiltersheight':'floatingFiltersHeight',
      '[floatingfiltersheight]':'floatingFiltersHeight',
      'pivotheaderheight':'pivotHeaderHeight',
      '[pivotheaderheight]':'pivotHeaderHeight',
      'pivotgroupheaderheight':'pivotGroupHeaderHeight',
      '[pivotgroupheaderheight]':'pivotGroupHeaderHeight',

      'allowdragfromcolumnstoolpanel':'allowDragFromColumnsToolPanel',
      '[allowdragfromcolumnstoolpanel]':'allowDragFromColumnsToolPanel',
      'suppressmovablecolumns':'suppressMovableColumns',
      '[suppressmovablecolumns]':'suppressMovableColumns',
      'suppresscolumnmoveanimation':'suppressColumnMoveAnimation',
      '[suppresscolumnmoveanimation]':'suppressColumnMoveAnimation',
      'suppressdragleavehidescolumns':'suppressDragLeaveHidesColumns',
      '[suppressdragleavehidescolumns]':'suppressDragLeaveHidesColumns',

      'colresizedefault':'colResizeDefault',
      '[colresizedefault]':'colResizeDefault',
      'suppressautosize':'suppressAutoSize',
      '[suppressautosize]':'suppressAutoSize',
      'autosizepadding':'autoSizePadding',
      '[autosizepadding]':'autoSizePadding',
      'skipheaderonautosize':'skipHeaderOnAutoSize',
      '[skipheaderonautosize]':'skipHeaderOnAutoSize',

      'components':'components',
      '[components]':'components',
      'frameworkcomponents':'frameworkComponents',
      '[frameworkcomponents]':'frameworkComponents',

      'edittype':'editType',
      '[edittype]':'editType  ',
      'singleclickedit':'singleClickEdit',
      '[singleclickedit]':'singleClickEdit',
      'suppressclickedit':'suppressClickEdit',
      '[suppressclickedit]':'suppressClickEdit',
      'stopeditingwhencellslosefocus':'stopEditingWhenCellsLoseFocus',
      '[stopeditingwhencellslosefocus]':'stopEditingWhenCellsLoseFocus',
      'entermovesdown':'enterMovesDown',
      '[entermovesdown]':'enterMovesDown',
      'entermovesdownafteredit':'enterMovesDownAfterEdit',
      '[entermovesdownafteredit]':'enterMovesDownAfterEdit',
      'undoredocellediting':'undoRedoCellEditing',
      '[undoredocellediting]':'undoRedoCellEditing',
      'undoredocelleditinglimit':'undoRedoCellEditingLimit',
      '[undoredocelleditinglimit]':'undoRedoCellEditingLimit',

      'defaultcsvexportparams':'defaultCsvExportParams',
      '[defaultcsvexportparams]':'defaultCsvExportParams',
      'suppresscsvexport':'suppressCsvExport',
      '[suppresscsvexport]':'suppressCsvExport',
      'defaultexcelexportparams':'defaultExcelExportParams',
      '[defaultexcelexportparams]':'defaultExcelExportParams',
      'suppressexcelexport':'suppressExcelExport',
      '[suppressexcelexport]':'suppressExcelExport',
      'excelstyles':'excelStyles',
      '[excelstyles]':'excelStyles',

      'quickfiltertext':'quickFilterText',
      '[quickfiltertext]':'quickFilterText',
      'cachequickfilter':'cacheQuickFilter',
      '[cachequickfilter]':'cacheQuickFilter',
      'excludechildrenwhentreedatafiltering':'excludeChildrenWhenTreeDataFiltering',
      '[excludechildrenwhentreedatafiltering]':'excludeChildrenWhenTreeDataFiltering',

      'enablecharts':'enableCharts',
      '[enablecharts]':'enableCharts',
      'chartthemes':'chartThemes',
      '[chartthemes]':'chartThemes',
      'customchartthemes':'customChartThemes',
      '[customchartthemes]':'customChartThemes',
      'chartthemeoverrides':'chartThemeOverrides',
      '[chartthemeoverrides]':'chartThemeOverrides',

      'loadingcellrenderer':'loadingCellRenderer',
      '[loadingcellrenderer]':'loadingCellRenderer',
      'loadingcellrendererframework':'loadingCellRendererFramework',
      '[loadingcellrendererframework]':'loadingCellRendererFramework',
      'loadingcellrendererparams':'loadingCellRendererParams',
      '[loadingcellrendererparams]':'loadingCellRendererParams',
      'loadingcellrendererselector':'loadingCellRendererSelector',
      '[loadingcellrendererselector]':'loadingCellRendererSelector',

      'localetext':'localeText',
      '[localetext]':'localeText',
      'localetextfunc':'localeTextFunc',
      '[localetextfunc]':'localeTextFunc',

      'masterdetail':'masterDetail',
      '[masterdetail]':'masterDetail',
      'detailcellrenderer':'detailCellRenderer',
      '[detailcellrenderer]':'detailCellRenderer',
      'detailcellrendererframework':'detailCellRendererFramework',
      '[detailcellrendererframework]':'detailCellRendererFramework',
      'detailcellrendererparams':'detailCellRendererParams',
      '[detailcellrendererparams]':'detailCellRendererParams',
      'detailrowheight':'detailRowHeight',
      '[detailrowheight]':'detailRowHeight',
      'detailrowautoheight':'detailRowAutoHeight',
      '[detailrowautoheight]':'detailRowAutoHeight',
      'embedfullwidthrows':'embedFullWidthRows',
      '[embedfullwidthrows]':'embedFullWidthRows',
      'keepdetailrows':'keepDetailRows',
      '[keepdetailrows]':'keepDetailRows',
      'keepdetailrowscount':'keepDetailRowsCount',
      '[keepdetailrowscount]':'keepDetailRowsCount',

      'context':'context',
      '[context]':'context',
      'tabindex':'tabindex',
      '[tabindex]':'tabindex',
      'rowbuffer':'rowBuffer',
      '[rowbuffer]':'rowBuffer',
      'valuecache':'valueCache',
      '[valuecache]':'valueCache',
      'valuecacheneverexpires':'valueCacheNeverExpires',
      '[valuecacheneverexpires]':'valueCacheNeverExpires',
      'enablecellexpressions':'enableCellExpressions',
      '[enablecellexpressions]':'enableCellExpressions',
      'suppressparentsinrownodes':'suppressParentsInRowNodes',
      '[suppressparentsinrownodes]':'suppressParentsInRowNodes',
      'suppresstouch':'suppressTouch',
      '[suppresstouch]':'suppressTouch',
      'suppressfocusafterrefresh':'suppressFocusAfterRefresh',
      '[suppressfocusafterrefresh]':'suppressFocusAfterRefresh',
      'suppressasyncevents':'suppressAsyncEvents',
      '[suppressasyncevents]':'suppressAsyncEvents',
      'suppressbrowserresizeobserver':'suppressBrowserResizeObserver',
      '[suppressbrowserresizeobserver]':'suppressBrowserResizeObserver',
      'suppresspropertynamescheck':'suppressPropertyNamesCheck',
      '[suppresspropertynamescheck]':'suppressPropertyNamesCheck',
      'suppresschangedetection':'suppressChangeDetection',
      '[suppresschangedetection]':'suppressChangeDetection',
      'debug':'debug',
      '[debug]':'debug',
    
      'overlayloadingtemplate':'overlayLoadingTemplate',
      '[overlayloadingtemplate]':'overlayLoadingTemplate',
      'loadingoverlaycomponent':'loadingOverlayComponent',
      '[loadingoverlaycomponent]':'loadingOverlayComponent',
      'loadingoverlaycomponentframework':'loadingOverlayComponentFramework',
      '[loadingoverlaycomponentframework]':'loadingOverlayComponentFramework',
      'loadingoverlaycomponentparams':'loadingOverlayComponentParams',
      '[loadingoverlaycomponentparams]':'loadingOverlayComponentParams',
      'suppressloadingoverlay':'suppressLoadingOverlay',
      '[suppressloadingoverlay]':'suppressLoadingOverlay',
      'overlaynorowstemplate':'overlayNoRowsTemplate',
      '[overlaynorowstemplate]':'overlayNoRowsTemplate',
      'norowsoverlaycomponent':'noRowsOverlayComponent',
      '[norowsoverlaycomponent]':'noRowsOverlayComponent',
      'norowsoverlaycomponentframework':'noRowsOverlayComponentFramework',
      '[norowsoverlaycomponentframework]':'noRowsOverlayComponentFramework',
      'norowsoverlaycomponentparams':'noRowsOverlayComponentParams',
      '[norowsoverlaycomponentparams]':'noRowsOverlayComponentParams',
      'suppressnorowsoverlay':'suppressNoRowsOverlay',
      '[suppressnorowsoverlay]':'suppressNoRowsOverlay',

      'pivotmode':'pivotMode',
      '[pivotmode]':'pivotMode',
      'pivotpanelshow':'pivotPanelShow',
      '[pivotpanelshow]':'pivotPanelShow',
      'pivotcolumngrouptotals':'pivotColumnGroupTotals',
      '[pivotcolumngrouptotals]':'pivotColumnGroupTotals',
      'pivotrowtotals':'pivotRowTotals',
      '[pivotrowtotals]':'pivotRowTotals',
      'pivotsuppressautocolumn':'pivotSuppressAutoColumn',
      '[pivotsuppressautocolumn]':'pivotSuppressAutoColumn',
      'suppressexpandablepivotgroups':'suppressExpandablePivotGroups',
      '[suppressexpandablepivotgroups]':'suppressExpandablePivotGroups',
      'functionsReadOnly':'functionsReadOnly',
      '[functionsreadonly]':'functionsReadOnly',
      'aggfuncs':'aggFuncs',
      '[aggfuncs]':'aggFuncs',
      'suppressaggfuncinheader':'suppressAggFuncInHeader',
      '[suppressaggfuncinheader]':'suppressAggFuncInHeader',
      'suppressaggatrootlevel':'suppressAggAtRootLevel',
      '[suppressaggatrootlevel]':'suppressAggAtRootLevel',
      'aggregateonlychangedcolumns':'aggregateOnlyChangedColumns',
      '[aggregateonlychangedcolumns]':'aggregateOnlyChangedColumns',
      'suppressaggfilteredonly':'suppressAggFilteredOnly',
      '[suppressaggfilteredonly]':'suppressAggFilteredOnly',
  
      'animaterows':'animateRows',
      '[animaterows]':'animateRows',
      'enablecellchangeflash':'enableCellChangeFlash',
      '[enablecellchangeflash]':'enableCellChangeFlash',
      'cellflashdelay':'cellFlashDelay',
      '[cellflashdelay]':'cellFlashDelay',
      'cellfadedelay':'cellFadeDelay',
      '[cellfadedelay]':'cellFadeDelay',
      'allowshowchangeafterfilter':'allowShowChangeAfterFilter',
      '[allowshowchangeafterfilter]':'allowShowChangeAfterFilter',
      'domlayout':'domLayout',
      '[domlayout]':'domLayout',
      'ensuredomorder':'ensureDomOrder',
      '[ensuredomorder]':'ensureDomOrder',
      'enablertl':'enableRtl',
      '[enablertl]':'enableRtl',
      'suppresscolumnvirtualisation':'suppressColumnVirtualisation',
      '[suppresscolumnvirtualisation]':'suppressColumnVirtualisation',
      'suppressmaxrenderedrowrestriction':'suppressMaxRenderedRowRestriction',
      '[suppressmaxrenderedrowrestriction]':'suppressMaxRenderedRowRestriction',
      
      'rowdragmanaged':'rowDragManaged',
      '[rowdragmanaged]':'rowDragManaged',
      'rowdragentirerow':'rowDragEntireRow',
      '[rowdragentirerow]':'rowDragEntireRow',
      'rowdragmultirow':'rowDragMultiRow',
      '[rowdragmultirow]':'rowDragMultiRow',
      'suppressrowdrag':'suppressRowDrag',
      '[suppressrowdrag]':'suppressRowDrag',
      'suppressmovewhenrowdragging':'suppressMoveWhenRowDragging',
      '[suppressmovewhenrowdragging]':'suppressMoveWhenRowDragging',

      'fullwidthcellrenderer':'fullWidthCellRenderer',
      '[fullwidthcellrenderer]':'fullWidthCellRenderer',
      'fullwidthcellrendererframework':'fullWidthCellRendererFramework',
      '[fullwidthcellrendererframework]':'fullWidthCellRendererFramework',
      'fullwidthcellrendererparams':'fullWidthCellRendererParams',
      '[fullwidthcellrendererparams]':'fullWidthCellRendererParams',     

      'groupdisplaytype':'groupDisplayType',
      '[groupdisplaytype]':'groupDisplayType',
      'groupdefaultexpanded':'groupDefaultExpanded',
      '[groupdefaultexpanded]':'groupDefaultExpanded',
      'autogroupcolumndef':'autoGroupColumnDef',
      '[autogroupcolumndef]':'autoGroupColumnDef',
      'groupmaintainorder':'groupMaintainOrder',
      '[groupmaintainorder]':'groupMaintainOrder',
      'groupselectschildren':'groupSelectsChildren',
      '[groupselectschildren]':'groupSelectsChildren',
      'groupincludefooter':'groupIncludeFooter',
      '[groupincludefooter]':'groupIncludeFooter',
      'groupincludetotalfooter':'groupIncludeTotalFooter',
      '[groupincludetotalfooter]':'groupIncludeTotalFooter',
      'groupsuppressblankheader':'groupSuppressBlankHeader',
      '[groupsuppressblankheader]':'groupSuppressBlankHeader',
      'groupselectsfiltered':'groupSelectsFiltered',
      '[groupselectsfiltered]':'groupSelectsFiltered',
      'showopenedgroup':'showOpenedGroup',
      '[showopenedgroup]':'showOpenedGroup',
      'groupremovesinglechildren':'groupRemoveSingleChildren',
      '[groupremovesinglechildren]':'groupRemoveSingleChildren',
      'groupremovelowestsinglechildren':'groupRemoveLowestSingleChildren',
      '[groupremovelowestsinglechildren]':'groupRemoveLowestSingleChildren',
      'grouphideopenparents':'groupHideOpenParents',
      '[grouphideopenparents]':'groupHideOpenParents',
      'rowgrouppanelshow':'rowGroupPanelShow',
      '[rowgrouppanelshow]':'rowGroupPanelShow',
      'grouprowrenderer':'groupRowRenderer',
      '[grouprowrenderer]':'groupRowRenderer',
      'grouprowrendererframework':'groupRowRendererFramework',
      '[grouprowrendererframework]':'groupRowRendererFramework',
      'grouprowrendererparams':'groupRowRendererParams',
      '[grouprowrendererparams]':'groupRowRendererParams',
      'suppressmakecolumnvisibleafterungroup':'suppressMakeColumnVisibleAfterUnGroup',
      '[suppressmakecolumnvisibleafterungroup]':'suppressMakeColumnVisibleAfterUnGroup',
      'treedata':'treeData',
      '[treedata]':'treeData',

      'pinnedtoprowdata':'pinnedTopRowData',
      '[pinnedtoprowdata]':'pinnedTopRowData',
      'pinnedbottomrowdata':'pinnedBottomRowData',
      '[pinnedbottomrowdata]':'pinnedBottomRowData',

      'rowmodeltype':'rowModelType',
      '[rowmodeltype]':'rowModelType',

      'immutabledata':'immutableData',
      '[immutabledata]':'immutableData',
      'asynctransactionwaitmillis':'asyncTransactionWaitMillis',
      '[asynctransactionwaitmillis]':'asyncTransactionWaitMillis',
      'suppressmodelupdateafterupdatetransaction':'suppressModelUpdateAfterUpdateTransaction',
      '[suppressmodelupdateafterupdatetransaction]':'suppressModelUpdateAfterUpdateTransaction',

      'datasource':'datasource',
      '[datasource]':'datasource',
      'cacheoverflowsize':'cacheOverflowSize',
      '[cacheoverflowsize]':'cacheOverflowSize',
      'maxconcurrentdatasourcerequests':'maxConcurrentDatasourceRequests',
      '[maxconcurrentdatasourcerequests]':'maxConcurrentDatasourceRequests',
      'cacheblocksize':'cacheBlockSize',
      '[cacheblocksize]':'cacheBlockSize',
      'maxblocksincache':'maxBlocksInCache',
      '[maxblocksincache]':'maxBlocksInCache',
      'infiniteinitialrowcount':'infiniteInitialRowCount',
      '[infiniteinitialrowcount]':'infiniteInitialRowCount',

      'serversidestoretype':'serverSideStoreType',
      '[serversidestoretype]':'serverSideStoreType',
      'serversidedatasource':'serverSideDatasource',
      '[serversidedatasource]':'serverSideDatasource',
      'blockloaddebouncemillis':'blockLoadDebounceMillis',
      '[blockloaddebouncemillis]':'blockLoadDebounceMillis',
      'purgeclosedrownodes':'purgeClosedRowNodes',
      '[purgeclosedrownodes]':'purgeClosedRowNodes',
      'serversidesortingalwaysresets':'serverSideSortingAlwaysResets',
      '[serversidesortingalwaysresets]':'serverSideSortingAlwaysResets',
      'serversidefilteringalwaysresets':'serverSideFilteringAlwaysResets',
      '[serversidefilteringalwaysresets]':'serverSideFilteringAlwaysResets',

      'viewportdatasource':'viewportDatasource',
      '[viewportdatasource]':'viewportDatasource',
      'viewportrowmodelpagesize':'viewportRowModelPageSize',
      '[viewportrowmodelpagesize]':'viewportRowModelPageSize',
      'viewportrowmodelbuffersize':'viewportRowModelBufferSize',
      '[viewportrowmodelbuffersize]':'viewportRowModelBufferSize',

      'alwaysshowhorizontalscroll':'alwaysShowHorizontalScroll',
      '[alwaysshowhorizontalscroll]':'alwaysShowHorizontalScroll',
      'alwaysshowverticalscroll':'alwaysShowVerticalScroll',
      '[alwaysshowverticalscroll]':'alwaysShowVerticalScroll',
      'debounceverticalscrollbar':'debounceVerticalScrollbar',
      '[debounceverticalscrollbar]':'debounceVerticalScrollbar',
      'suppresshorizontalscroll':'suppressHorizontalScroll',
      '[suppresshorizontalscroll]':'suppressHorizontalScroll',
      'suppressscrollonnewdata':'suppressScrollOnNewData',
      '[suppressscrollonnewdata]':'suppressScrollOnNewData',
      'suppressscrollwhenpopupsareopen':'suppressScrollWhenPopupsAreOpen',
      '[suppressscrollwhenpopupsareopen]':'suppressScrollWhenPopupsAreOpen',
      'suppressanimationframe':'suppressAnimationFrame',
      '[suppressanimationframe]':'suppressAnimationFrame',
      'suppressmiddleclickscrolls':'suppressMiddleClickScrolls',
      '[suppressmiddleclickscrolls]':'suppressMiddleClickScrolls',
      'suppresspreventdefaultonmousewheel':'suppressPreventDefaultOnMouseWheel',
      '[suppresspreventdefaultonmousewheel]':'suppressPreventDefaultOnMouseWheel',
      'scrollbarwidth':'scrollbarWidth',
      '[scrollbarWwidth]':'scrollbarWidth',
      
      'rowselection':'rowSelection',
      '[rowselection]':'rowSelection',
      'rowmultiselectwithclick':'rowMultiSelectWithClick',
      '[rowmultiselectwithclick]':'rowMultiSelectWithClick',
      'suppressrowdeselection':'suppressRowDeselection',
      '[suppressrowdeselection]':'suppressRowDeselection',
      'suppressrowclickselection':'suppressRowClickSelection',
      '[suppressrowclickselection]':'suppressRowClickSelection',
      'suppresscellfocus':'suppressCellFocus',
      '[suppresscellfocus]':'suppressCellFocus',
      'suppressmultirangeselection':'suppressMultiRangeSelection',
      '[suppressmultirangeselection]':'suppressMultiRangeSelection',
      'enablecelltextselection':'enableCellTextSelection',
      '[enablecelltextselection]':'enableCellTextSelection',
      'enablerangeselection':'enableRangeSelection',
      '[enablerangeselection]':'enableRangeSelection',
      'enablerangehandle':'enableRangeHandle',
      '[enablerangehandle]':'enableRangeHandle',
      'enablefillhandle':'enableFillHandle',
      '[enablefillhandle]':'enableFillHandle',
      'fillhandledirection':'fillHandleDirection',
      '[fillhandledirection]':'fillHandleDirection',
      'suppressclearOnfillreduction':'suppressClearOnFillReduction',
      '[suppressclearonfillreduction]':'suppressClearOnFillReduction',

      'sortingorder':'sortingOrder',
      '[sortingorder]':'sortingOrder',
      'accentedsort':'accentedSort',
      '[accentedsort]':'accentedSort',
      'unsorticon':'unSortIcon',
      '[unsorticon]':'unSortIcon',
      'suppressmultisort':'suppressMultiSort',
      '[suppressmultisort]':'suppressMultiSort',
      'multisortkey':'multiSortKey',
      '[multisortkey]':'multiSortKey',
      'suppressmaintaiunsortedorder':'suppressMaintainUnsortedOrder',
      '[suppressmaintaiunsortedorder]':'suppressMaintainUnsortedOrder',

      'icons':'icons',
      '[icons]':'icons',
      'rowheight':'rowHeight',
      '[rowheight]':'rowHeight',
      'rowstyle':'rowstyle',
      '[rowstyle]':'rowstyle',
      'rowclass':'rowClass',
      '[rowclass]':'rowClass',
      'rowclassrules':'rowClassRules',
      '[rowclassrules]':'rowClassRules',
      'suppressrowhoverhighlight':'suppressRowHoverHighlight',
      '[suppressrowhoverhighlight]':'suppressRowHoverHighlight',
      'suppressrowtransform':'suppressRowTransform',
      '[suppressrowtransform]':'suppressRowTransform',
      'columnhoverhighlight':'columnHoverHighlight',
      '[columnhoverhighlight]':'columnHoverHighlight',

      'enablebrowsertooltips':'enableBrowserTooltips',
      '[enablebrowsertooltips]':'enableBrowserTooltips',
      'tooltipshowdelay':'tooltipShowDelay',
      '[tooltipshowdelay]':'tooltipShowDelay',
      'tooltiphidedelay':'tooltipHideDelay',
      '[tooltiphidedelay]':'tooltipHideDelay',
      'tooltipmousetrack':'tooltipMouseTrack',
      '[tooltipmousetrack]':'tooltipMouseTrack',
      
      '[matcolumndef]':'matColumnDef',
      'diameter':'diameter',
      'for':'for',
      '[for]':'for',
      'errorstatematcher':'errorStateMatcher',
      '[errorstatematcher]':'errorStateMatcher',
      'comparewith':'compareWith',
      '[comparewith]':'compareWith',
      'sortcomparator':'sortComparator',
      '[sortcomparator]':'sortComparator',
      'matoptgroup':'matOptGroup',
      'optgrouplabel':'optGroupLabel',
      'optgroupdisable':'optGroupDisable',
      '[matoptgroup]':'matOptGroup',
      '[optgrouplabel]':'optGroupLabel',
      '[optgroupdisable]':'optGroupDisable',
      'svgicon':'svgIcon',
      'md-svg-src':'svgToggle',
      'svgtoggle':'svgToggle',
      'fontset':'fontSet',
      'fonticon':'fontIcon',
      'iconfont':'iconFont',
      '[iconfont]':'iconFont',
      'aria-disabled':'ariaDisabled',
      '[aria-disabled]':'ariaDisabled',
      'aria-orientation':'ariaOrientation',
      '[aria-orientation]':'ariaOrientation',
      'cdk-visually-hidden': 'cdk-visually-hidden',
      '[cdk-visually-hidden]': 'cdk-visually-hidden',
      'inline':'inline',
      '[svgicon]':'svgIcon',
      '[fontset]':'fontSet',
      '[fonticon]':'fontIcon',
      '[inline]':'inline',
      'key':'key',
      'description':'description',
      'cols': 'column',
      // 'rowheight': 'rowHeight',
      'matripple':'matRipple',
      'mat-card-avatar':'mat-card-avatar',
      'class': 'class',
      '*matrowdef':'matRowDef',
      'width': 'width',
      'height':'height',
      'fixedlayout':'fixedLayout',
      '[fixedlayout]':'fixedLayout',
      'autosize':'autosize',
      '[autosize]':'autosize',
      'hasbackdrop':'hasBackdrop',
      '[hasbackdrop]':'hasBackdrop',
      'position':'position',
      '[position]':'position',
      // 'datasource':'dataSource',
      // '[datasource]':'dataSource',
      'multitemplatedatarows':'multiTemplateDataRows',
      '[multitemplatedatarows]':'multiTemplateDataRows',
      '[trackby]':'trackBy',
      '[when]':'when',
      'displaymode':'displayMode',
      '[displaymode]':'displayMode',
      '[vertical]': 'vertical',
      'hidetoggle':'hideToggle',
      '[hidetoggle]':'hideToggle',
      'multi':'multi',
      '[multi]':'multi',
      'toggleposition':'togglePosition',
      '[toggleposition]':'togglePosition',
      'matsteppernext':'matStepperNext',
      'matstepperprevious':'matStepperPrevious',
      'src':'src',
      '[src]':'src',
      'alt':'alt',
      '[alt]':'alt',
      'mat-card-image':'directiveImg',
      'lang':'lang',
      '[lang]':'lang',
      'mode': 'mode',
      'icon': 'icon',
      'strokewidth': 'strokeWidth',
      '[strokewidth]': 'strokeWidth',
      'panelclass':'panelClass',
      '[panelclass]':'panelClass',
      'multiple':'multiple',
      '[multiple]':'multiple',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      "disableoptioncentering":"disableOptionCentering",
      "[disableoptioncentering]":"disableOptionCentering",
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(openedchange)': 'openedChange',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
      '(ngsubmit)':'onSubmit',
      'label':'label',
      '[label]':'label',
      'align':'alignbutton',
      'mat-raised-button': 'btnDirective',
      'mat-button': 'btnDirective',
      'mat-flat-button':'btnDirective',
      'mat-stroked-button':'btnDirective',
      'mat-icon-button':'btnDirective',
      'mat-fab':'btnDirective',
      'mat-mini-fab':'btnDirective',
      '[matautocomplete]':'matAutocomplete',
      'autoActiveFirstOption': 'autoActiveFirstOption',
      'matAutocomplete':'matAutocomplete',
      'value':'value',
      'color': 'matFormFieldColor',
      '[color]': 'matFormFieldColor',
      'typeaheaddebounceinterval':'typeaheadDebounceInterval',
      '[typeaheaddebounceinterval]':'typeaheadDebounceInterval',
      '[inset]':'inset',
      'vertical':'vertical',
      'inset':'inset',
      '[classList]': 'classList',
      'classList': 'classList',
      '[disableRipple]': 'disableRipple',
      'disableRipple': 'disableRipple',
      '[displayWith]': 'displayWith',
      'displayWith': 'displayWith',
      '[panelWidth]': 'panelWidth',
      'panelWidth': 'panelWidth',
      'activeOption': 'activeOption',
      '[activeOption]': 'activeOption',
      'autocompleteDisabled': 'autocompleteDisabled',
      '[autocompleteDisabled]': 'autocompleteDisabled',
      'optionSelections': 'optionSelections',
      '[optionSelections]': 'optionSelections',
      'panelClosingActions': 'panelClosingActions',
      'connectedTo': 'connectedTo',
      '[connectedTo]': 'connectedTo',
      'panelOpen': 'panelOpen',
      '[panelOpen]': 'panelOpen',

      'fxflexfill':'fxFlexFill',
      'fxflexfill.xs':'fxFlexFillXs',
      'fxflexfill.sm':'fxFlexFillSm',
      'fxflexfill.md':'fxFlexFillMd',
      'fxflexfill.lg':'fxFlexFillLg',
      'fxflexfill.xl':'fxFlexFillXl',
      'fxflexfill.lt-sm':'fxFlexFillLtSm',
      'fxflexfill.lt-md':'fxFlexFillLtMd',
      'fxflexfill.lt-lg':'fxFlexFillLtLg',
      'fxflexfill.lt-xl':'fxFlexFillLtXl',
      'fxflexfill.gt-xs':'fxFlexFillGtXs',
      'fxflexfill.gt-sm':'fxFlexFillGtSm',
      'fxflexfill.gt-md':'fxFlexFillGtMd',
      'fxflexfill.gt-lg':'fxFlexFillGtLg',
      
      'fxflex':'fxFlex',
      'fxflex.xs':'fxFlexXs',
      'fxflex.sm':'fxFlexSm',
      'fxflex.md':'fxFlexMd',
      'fxflex.lg':'fxFlexLg',
      'fxflex.xl':'fxFlexXl',
      'fxflex.lt-sm':'fxFlexLtSm',
      'fxflex.lt-md':'fxFlexLtMd',
      'fxflex.lt-lg':'fxFlexLtLg',
      'fxflex.lt-xl':'fxFlexLtXl',
      'fxflex.gt-xs':'fxFlexGtXs',
      'fxflex.gt-sm':'fxFlexGtSm',
      'fxflex.gt-md':'fxFlexGtMd',
      'fxflex.gt-lg':'fxFlexGtLg',
      
      'fxflexorder':'fxFlexOrder',
      'fxflexorder.xs':'fxFlexOrderXs',
      'fxflexorder.sm':'fxFlexOrderSm',
      'fxflexorder.md':'fxFlexOrderMd',
      'fxflexorder.lg':'fxFlexOrderLg',
      'fxflexorder.xl':'fxFlexOrderXl',
      'fxflexorder.lt-sm':'fxFlexOrderLtSm',
      'fxflexorder.lt-md':'fxFlexOrderLtMd',
      'fxflexorder.lt-lg':'fxFlexOrderLtLg',
      'fxflexorder.lt-xl':'fxFlexOrderLtXl',
      'fxflexorder.gt-xs':'fxFlexOrderGtXs',
      'fxflexorder.gt-sm':'fxFlexOrderGtSm',
      'fxflexorder.gt-md':'fxFlexOrderGtMd',
      'fxflexorder.gt-lg':'fxFlexOrderGtLg',

      'fxflexoffset':'fxFlexOffset',
      'fxflexoffset.xs':'fxFlexOffsetXs',
      'fxflexoffset.sm':'fxFlexOffsetSm',
      'fxflexoffset.md':'fxFlexOffsetMd',
      'fxflexoffset.lg':'fxFlexOffsetLg',
      'fxflexoffset.xl':'fxFlexOffsetXl',
      'fxflexoffset.lt-sm':'fxFlexOffsetLtSm',
      'fxflexoffset.lt-md':'fxFlexOffsetLtMd',
      'fxflexoffset.lt-lg':'fxFlexOffsetLtLg',
      'fxflexoffset.lt-xl':'fxFlexOffsetLtXl',
      'fxflexoffset.gt-xs':'fxFlexOffsetGtXs',
      'fxflexoffset.gt-sm':'fxFlexOffsetGtSm',
      'fxflexoffset.gt-md':'fxFlexOffsetGtMd',
      'fxflexoffset.gt-lg':'fxFlexOffsetGtLg',

      'fxflexalign':'fxFlexAlign',
      'fxflexalign.xs':'fxFlexAlignXs',
      'fxflexalign.sm':'fxFlexAlignSm',
      'fxflexalign.md':'fxFlexAlignMd',
      'fxflexalign.lg':'fxFlexAlignLg',
      'fxflexalign.xl':'fxFlexAlignXl',
      'fxflexalign.lt-sm':'fxFlexAlignLtSm',
      'fxflexalign.lt-md':'fxFlexAlignLtMd',
      'fxflexalign.lt-lg':'fxFlexAlignLtLg',
      'fxflexalign.lt-xl':'fxFlexAlignLtXl',
      'fxflexalign.gt-xs':'fxFlexAlignGtXs',
      'fxflexalign.gt-sm':'fxFlexAlignGtSm',
      'fxflexalign.gt-md':'fxFlexAlignGtMd',
      'fxflexalign.gt-lg':'fxFlexAlignGtLg',

      'fxlayoutgap':'fxLayoutGap',
      'fxlayoutgap.xs':'fxLayoutGapXs',
      'fxlayoutgap.sm':'fxLayoutGapSm',
      'fxlayoutgap.md':'fxLayoutGapMd',
      'fxlayoutgap.lg':'fxLayoutGapLg',
      'fxlayoutgap.xl':'fxLayoutGapXl',
      'fxlayoutgap.lt-sm':'fxLayoutGapLtSm',
      'fxlayoutgap.lt-md':'fxLayoutGapLtMd',
      'fxlayoutgap.lt-lg':'fxLayoutGapLtLg',
      'fxlayoutgap.lt-xl':'fxLayoutGapLtXl',
      'fxlayoutgap.gt-xs':'fxLayoutGapGtXs',
      'fxlayoutgap.gt-sm':'fxLayoutGapGtSm',
      'fxlayoutgap.gt-md':'fxLayoutGapGtMd',
      'fxlayoutgap.gt-lg':'fxLayoutGapGtLg',
      'fxlayout':'fxLayout',
      'fxlayout.xs':'fxLayoutXs',
      'fxlayout.sm':'fxLayoutSm',
      'fxlayout.md':'fxLayoutMd',
      'fxlayout.lg':'fxLayoutLg',
      'fxlayout.xl':'fxLayoutXl',
      'fxlayout.lt-sm':'fxLayoutLtSm',
      'fxlayout.lt-md':'fxLayoutLtMd',
      'fxlayout.lt-lg':'fxLayoutLtLg',
      'fxlayout.lt-xl':'fxLayoutLtXl',
      'fxlayout.gt-xs':'fxLayoutGtXs',
      'fxlayout.gt-sm':'fxLayoutGtSm',
      'fxlayout.gt-md':'fxLayoutGtMd',
      'fxlayout.gt-lg':'fxLayoutGtLg',       
      'fxlayoutalign' : 'fxLayoutAlign',
      'fxlayoutalign.xs':'fxLayoutAlignXs',
      'fxlayoutalign.sm':'fxLayoutAlignSm',
      'fxlayoutalign.md':'fxLayoutAlignMd',
      'fxlayoutalign.lg':'fxLayoutAlignLg',
      'fxlayoutalign.xl':'fxLayoutAlignXl',
      'fxlayoutalign.lt-sm':'fxLayoutAlignLtSm',
      'fxlayoutalign.lt-md':'fxLayoutAlignLtMd',
      'fxlayoutalign.lt-lg':'fxLayoutAlignLtLg',
      'fxlayoutalign.lt-xl':'fxLayoutAlignLtXl',
      'fxlayoutalign.gt-xs':'fxLayoutAlignGtXs',
      'fxlayoutalign.gt-sm':'fxLayoutAlignGtSm',
      'fxlayoutalign.gt-md':'fxLayoutAlignGtMd',
      'fxlayoutalign.gt-lg':'fxLayoutAlignGtLg',
      'fxlayoutalignh' : 'fxLayoutAlignh',
      'fxlayoutalignv' : 'fxLayoutAlignv',
      'accesskey':'accessKey',
      'dirname':'dirname',
      'style':'style',
      'colspan': 'cols',
      'rowspan': 'rows',
      'dataAttr':'dataAttr',
      'dataValue':'dataValue',
      '[disabled]': 'disabled',
      'placeholder': 'placeholder',
      '[placeholder]': 'placeholder',
      'contenteditable':'contenteditable',
      '[contenteditable]':'contenteditable',
      'disabled':'disabled',
      '[expanded]':'expanded',
      'expanded':'expanded',
      'checked':'checked',
      '[checked]':'checked',
      'disableripple':'disableripple',
      '[disableripple]':'disableripple',
      'indeterminate':'indeterminate',
      '[indeterminate]':'indeterminate',
      'labelposition':'labelPosition',
      '[labelposition]':'labelPosition',
      'cssString':'cssString',
      'dir': 'dir',
      '[dir]': 'dir',
      'type': 'inputType',
      'title': 'title',
      '[title]': 'title',
      'spellcheck':'spellcheck',
      '[spellcheck]':'spellcheck',
      '[dirname]':'dirname',
      'draggable': 'draggable',
      '[draggable]':'draggable',
      'id': 'customId',
      'autocomplete':'autocomplete',
      '[autocomplete]':'autocomplete',
      'readonly': 'readonly',
      'appearance': 'appearance',
      'matprefix': 'matPrefix',
      'matsuffix': 'matSuffix',
      'autofocus': 'autofocus',
      '[autofocus]': 'autofocus',
      'hidden': 'hidden',
      '[hidden]': 'hidden',
      '[readonly]': 'readonly',
      '[appearance]': 'appearance',
      '[matprefix]': 'matPrefix',
      '[matsuffix]': 'matSuffix',
      'step':'step',
      '[step]':'step',
      'size':'size',
      '[size]':'size',
      'hiderequiredmarker': 'requireMarker',
      '[hiderequiredmarker]': 'requireMarker',
      'hintlabel': 'hintLabel',
      '[hintlabel]': 'hintLabel',
      '*ngif': '*ngIf',
      'floatlabel': 'floatLabel',
      '[floatlabel]': 'floatLabel',
      '[formcontrol]': 'formControl',
      'formcontrolname':'formControl',
      'form': 'forForm',
      'forForm':'forForm',
      'required': 'required',
      '[required]': 'required',
      'formaction': 'formaction',
      'formenctype': 'formenctype',
      'formmethod': 'formmethod',
      'formtarget': 'formtarget',
      'formnovalidate': 'formnovalidate',
      'minlength':'minLength',
      '[minlength]':'minLength',
      'maxlength':'maxLength',
      '[maxlength]':'maxLength',
      'pattern':'pattern',
      '[pattern]':'pattern',
      'name':'customName',
      '[name]':'customName',
      '[value]':'selectedValueKey',
      '*ngfor':'options',
      'translate':'translate',
      '[translate]':'translate',
      'max':'max',
      'min':'min',
      '[max]':'max',
      '[min]':'min',
      'cdkautosizeminrows':'cdkAutosizeMinRows',
      'cdkautosizemaxrows':'cdkAutosizeMaxRows',
      '[cdkautosizeminrows]':'cdkAutosizeMinRows',
      '[cdkautosizemaxrows]':'cdkAutosizeMaxRows',
      'cdktextareaautosize':'cdkTextareaAutosize ',
      '[matdatepickerfilter]':'dateFilter',
      '[startat]':'startAt',
      'startat':'startAt',
      'startview':'startView',
      '[startview]':'startView',
      '[calendarheadercomponent]':'calendarHeaderComponent',
      '[touchui]':'touchUi',
      'touchui':'touchUi',
      '[restorefocus]':'restoreFocus',
      'restorefocus':'restoreFocus',
      // '[opened]':'opened',
      // 'opened':'opened',
      'dateclass':'dateClass',
      '[dateclass]':'dateClass',
      'calendarclass':'calendarClass',
      '[calendarclass]':'calendarClass',
      '[xposition]':'xPosition',
      '[yposition]':'yPosition',
      'xposition':'xPosition',
      'yposition':'yPosition',
      'aria-label':'ariaLabel' || 'arialabel',
      'aria-labelledby':'ariaLabelledby' || 'arialabelledby',
      'arialabel':'ariaLabel',
      'arialabelledby':'ariaLabelledby',
      'ariadescribedby':'ariaDescribedby',
      'aria-describedby':'ariaDescribedby' || 'ariadescribedby',
      'ariaLabel': 'ariaLabelRadio',
      'ariaDescribedby': 'ariaDescribedbyRadio',
      'ariaLabelledby': 'ariaLabelledbyRadio',
      '[ariaLabel]': 'ariaLabelRadio',
      '[ariaDescribedby]': 'ariaDescribedbyRadio',
      '[ariaLabelledby]': 'ariaLabelledbyRadio',
      'aria-hidden':'ariaHidden',
      '[aria-hidden]':'ariaHidden',
      '[matdatepicker]':'matDatepicker',
      'separator':'separator',
      '[separator]':'separator',
      '[comparisonend]':'comparisonEnd',
      '[comparisonstart]':'comparisonStart',
      '[formgroup]':'formGroup',
      '[aria-label]': 'ariaLabel' || 'arialabel',
      '[aria-labelledby]': 'ariaLabelledby' || 'arialabelledby',
      '[aria-describedby]': 'ariaDescribedby' || 'ariadescribedby',
      'role': 'role',
      '[role]': 'role',
      'aria-controls': 'ariaControls',
      '[aria-controls]': 'ariaControls',
      'mat-card-sm-image':'mat-card-sm-image',
      'mat-card-md-image':'mat-card-md-image',
      'mat-card-lg-image':'mat-card-lg-image',
      'mat-card-xl-image':'mat-card-xl-image',
      '[animationduration]': 'animationDuration',
      'animationduration': 'animationDuration',
      'backgroundcolor': 'backgroundColor',
      '[backgroundcolor]': 'backgroundColor',
      '[contenttabindex]': 'contentTabIndex',
      'contenttabindex': 'contentTabIndex',
      'disablepagination': 'disablePagination',
      '[disablepagination]': 'disablePagination',
      '[dynamicheight]': 'dynamicHeight',
      'dynamicheight': 'dynamicHeight',
      'headerposition': 'headerPosition',
      '[headerposition]': 'headerPosition',
      '[selectedindex]': 'selectedIndex',
      'selectedindex': 'selectedIndex',
      'preservecontent': 'preserveContent',
      '[preservecontent]': 'preserveContent',
      'defaultcolor': 'defaultColor',
      '[defaultcolor]': 'defaultColor',
      '[bodyclass]': 'bodyClass',
      'bodyclass': 'bodyClass',
      '[labelclass]': 'labelClass',
      'labelclass': 'labelClass',
      'mat-tab-label':'matTabLabel',
      'mattabcontent':'matTabContent',
      '(animationdone)':'animationDone',
      '(focuschange)':'focusChange',
      '(selectedindexchange)':'selectedIndexChange',
      '(selectedtabchange)':'selectedTabChange',
      'mat-align-tabs':'matAlignTabs',
      'mat-stretch-tabs':'matStretchTabs',
      '(selectfocusedindex)':'selectFocusedIndex',
      'selectfocusedindex':'selectFocusedIndex',
      'indexfocused':'indexFocused',
      '(indexfocused)':'indexFocused',
      'active':'active',
      '[active]':'active',
      '[routerlinkactive]':'routerLinkActive',
      '[routerlink]':'routerLink',
      'routerlinkactive':'routerLinkActive',
      'routerlink':'routerLink',
      'tabpanel':'tabPanel',
      '[tabpanel]':'tabPanel',
      // 'for':'forLabel',
      // '[for]':'forLabel',

    };
  
    return obj[name];
  } 
  getKeyPaginator(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'aria-label':'paginatorAriaLabel',
      '[aria-label]':'paginatorAriaLabel',
      '[showfirstlastbuttons]':'showFirstLastButtons',
      'showfirstlastbuttons':'showFirstLastButtons',
      '[pagesizeoptions]':'pageSizeOptions',
      'pagesize':'pageSize',
      '[pagesize]':'pageSize',
      'pageindex':'pageIndex',
      '[pageindex]':'pageIndex',
      'length':'pageLength',
      '[length]':'pageLength',
      'hidepagesize':'hidePageSize',
      '[hidepagesize]':'hidePageSize',
      'disabled':'pageDisabled',
      '[disabled]':'pageDisabled',
      '(page)':'page',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
    };
    return obj[name];
  }
  getKeyLeft(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'class':'class',
      'style':'style',
      'mode':'modeLeft',
      '[mode]':'modeLeft',
      'autofocus':'autoFocusLeft',
      '[autofocus]':'autoFocusLeft',
      'disableclose':'disableCloseLeft',
      '[disableclose]':'disableCloseLeft',
      'fixedbottomgap':'fixedBottomGapLeft',
      '[fixedbottomgap]':'fixedBottomGapLeft',
      'fixedinviewport':'fixedInViewportLeft',
      '[fixedinviewport]':'fixedInViewportLeft',
      'fixedtopgap':'fixedTopGapLeft',
      '[fixedtopgap]':'fixedTopGapLeft',
      'opened':'openedLeft',      
      '[opened]':'openedLeft',
      '(onpositionchanged)':'onPositionChangedLeft',
      '(openedchange)':'openedChangeLeft',
      '(openedstart)':'openedStartLeft',
      '(closedstart)':'closedStartLeft',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
      'fxflex':'fxFlexLeft',
      'fxflex.xs':'fxFlexLeftXs',
      'fxflex.sm':'fxFlexLeftSm',
      'fxflex.md':'fxFlexLeftMd',
      'fxflex.lg':'fxFlexLeftLg',
      'fxflex.xl':'fxFlexLeftXl',
      'fxflex.lt-sm':'fxFlexLeftLtSm',
      'fxflex.lt-md':'fxFlexLeftLtMd',
      'fxflex.lt-lg':'fxFlexLeftLtLg',
      'fxflex.lt-xl':'fxFlexLeftLtXl',
      'fxflex.gt-xs':'fxFlexLeftGtXs',
      'fxflex.gt-sm':'fxFlexLeftGtSm',
      'fxflex.gt-md':'fxFlexLeftGtMd',
      'fxflex.gt-lg':'fxFlexLeftGtLg',
      'role': 'roleLeft',
      '[role]': 'roleLeft',
    };
    return obj[name];
  }
  getKeyRight(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'class':'class',
      'style':'style',
      'mode':'modeRight',
      '[mode]':'modeRight',
      'autofocus':'autoFocusRight',
      '[autofocus]':'autoFocusRight',
      'disableclose':'disableCloseRight',
      '[disableclose]':'disableCloseRight',
      'fixedbottomgap':'fixedBottomGapRight',
      '[fixedbottomgap]':'fixedBottomGapRight',
      'fixedinviewport':'fixedInViewportRight',
      '[fixedinviewport]':'fixedInViewportRight',
      'fixedtopgap':'fixedTopGapRight',
      '[fixedtopgap]':'fixedTopGapRight',
      'opened':'openedRight',      
      '[opened]':'openedRight',
      '(onpositionchanged)':'onPositionChangedRight',
      '(openedchange)':'openedChangeRight',
      '(openedstart)':'openedStartRight',
      '(closedstart)':'closedStartRight',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
      'fxflex':'fxFlexRight',
      'fxflex.xs':'fxFlexRightXs',
      'fxflex.sm':'fxFlexRightSm',
      'fxflex.md':'fxFlexRightMd',
      'fxflex.lg':'fxFlexRightLg',
      'fxflex.xl':'fxFlexRightXl',
      'fxflex.lt-sm':'fxFlexRightLtSm',
      'fxflex.lt-md':'fxFlexRightLtMd',
      'fxflex.lt-lg':'fxFlexRightLtLg',
      'fxflex.lt-xl':'fxFlexRightLtXl',
      'fxflex.gt-xs':'fxFlexRightGtXs',
      'fxflex.gt-sm':'fxFlexRightGtSm',
      'fxflex.gt-md':'fxFlexRightGtMd',
      'fxflex.gt-lg':'fxFlexRightGtLg',
      'role': 'roleRight',
      '[role]': 'roleRight',      
    };
    return obj[name];
  }
  getKeyTable(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'sticky':'matHeaderRowDefSticky',
      '[sticky]':'matHeaderRowDefSticky',
      '*matheaderrowdef':'columnArrayNameHeader',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
    };
    return obj[name];
  }
  getKeyFooter(name: string, value) {
    if (name.startsWith('#') && !value && !this.templateRefIgnore.includes(name)) {
      return 'templateRef';
    }
    const obj = {
      'sticky':'matFooterRowDefSticky',
      '[sticky]':'matFooterRowDefSticky',
      '*matfooterrowdef':'columnArrayNameFooter',
      'class':'class',
      'style':'style',
      '(drop)':'onDragDrop',
      '(drag)':'onDrag',
      '(dragend)':'onDragEnd',
      '(dragenter)':'onDragEnter',
      '(dragleave)':'onDragLeave',
      '(dragstart)':'onDragStart',
      '(dragover)':'onDragOver',
      '(scroll)':'onScroll',
      '(search)':'onSearch',
      '(select)':'onSelect',
      '(contextmenu)':'oncontextmenu',
      '(invalid)':'oninvalid',
      '(click)': 'onClick',
      '(keydown)':'onKeyDown',
      '(keyup)':'onKeyUp',
      '(keypress)':'onKeyPress',
      '(dbclick)':'onDbclick',
      '(mousedown)':'onMouseDown',
      '(mousemove)': 'onMouseMove',
      '(mouseover)' :'"onMouseOver',
      '(mouseup)':"onMouseUp",
      '(mousewheel)':'onMouseWheel',
      '(blur)': 'onBlur',
      '(change)':'onInputChange',
      '(datechange)':'dateChange',
      '(dateinput)':'dateInput',
      '(closedstream)':'closedStream',
      '(openedstream)':'openedStream',
      '(monthselected)':'monthSelected',
      '(viewchanged)':'viewChanged',
      '(yearselected)':'yearSelected',
      '(input)':'onInput',
      '(focus)':'onFocus',
      '(copy)':'onCopy',
      '(cut)':'onCut',
      '(paste)':'onPaste',
      '(aftercollapse)':'afterCollapse',
      '(afterexpand)':'afterExpand',
      '(contentchanged)':'contentChanged',
      '(backdropclick)':'backdropClick',
      '(page)':'page',
      '(closed)':'closed',
      '(opened)':'opened',
      '(optionselected)': 'optionSelected',
      '(optionactivated)' : 'optionActivated',
      '(selectionchange)' : 'selectionChange',
      '(destroyed)':'destroyed',
    };
    return obj[name];
  }

  // flexProperties=["fxFlex","fxFlexFill","fxFlexOrder","fxFlexOffset","fxFlexAlign","fxLayout","fxLayoutAlign","wrapping","fxLayoutGap"];
  // end converting markup string to object

  // start converting css string to object
  convertCssToObject(cssString, draggedArray) {
    for (let i = 0; i < draggedArray.length; i++) {
      if(['#comment','#text'].includes(draggedArray.nodeName)){
        continue;
      }
      if(['step','grid','gridTile','cardContent','cardGroup','cardAction','cardHeader','cardFooter','panelHeader','panelContent','panelActions','sideNavContainer','sideNavLeft','sideNavRight','tabLabel','tabContent'].includes(draggedArray[i].type)){
        this.convertCssToObject(cssString, draggedArray[i].value);
        continue;
      }
      draggedArray[i] = this.getSameIdIndexAndSetProperties(draggedArray[i], cssString);
      if(['card','matExpansionPanel','form','accordion','stepper','flexLayout','sideNav','tabGroup','tab'].includes(draggedArray[i].type)){
       this.convertCssToObject(cssString, draggedArray[i].value);
       continue;
      }
     
    }
    return draggedArray;
  }
  getShortHandPropStr(str:string,type:string){
    let slicedString : string="";
	  str = str.replace(/\s+:/g,':');
    let strfind=type+':';
    if(str.indexOf(strfind)>=0){
      let sIndex = str.indexOf(strfind);
      let eIndex = str.indexOf(';',sIndex);
      slicedString = str.slice( sIndex+strfind.length , eIndex);
	    slicedString = slicedString.replace(/\s{2,}/gm,' ');
    }
      return slicedString.trim();
  }
  cssIDs:any=[];
  extractIDfromCss(cssString){
    //.objtype-id.class{ccd:ds}
    //-., -{ =>id
    //.} one css class
    let startClass=cssString.indexOf('.');
    let classEnd=cssString.indexOf('}',startClass);
    if(startClass<0 || classEnd<0){
      return ;
    }
    let class1 = cssString.slice(startClass,classEnd+1);
    //-. -{
      // class1= class1.replace(/\.[a-zA-Z]/g,'~$1');

    let idstart=class1.indexOf('-');
    let idend=class1.indexOf('.',idstart);
    if(idend<0){
      idend=class1.indexOf('{',idstart);
    }
    this.cssIDs.push(class1.slice(idstart+1,idend));
    
    cssString=cssString.replace(class1,'');
    this.extractIDfromCss(cssString);
    
  }
  getSameIdIndexAndSetProperties(draggedArrayObj, cssString) {
    // this.cssIDs=[];
    // this.extractIDfromCss(cssString);
    let existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArrayObj.customId), 'value');
    // if(existingObj===undefined){
    //   existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArrayObj.id), 'value');
    // }
    // if( existingObj===undefined){
    //   existingObj=this.findObjID(this.completeDraggedArrayBk, Number(draggedArrayObj.customId), 'value');
    // }
    // let id;
    // if(existingObj)
    // id=existingObj.customId;
    // else id=draggedArrayObj.customId;
    let id=draggedArrayObj.id;
    var indexOfId = cssString?.indexOf(id);
    if(indexOfId<0){
      return draggedArrayObj;
    }
    let startIndex = cssString.indexOf('{', indexOfId),
    endIndex = cssString.indexOf('}', indexOfId);
    let className;
    

    if(startIndex < 0 && endIndex < 0){
      return draggedArrayObj;
    }
   
    console.log("start index>>", startIndex, " endIndex>> ", endIndex);
    var sliceString = cssString.slice(startIndex, (endIndex + 1));
    //.card-header-123{}
    if(indexOfId>=0){
      // className=cssString.slice(0, indexOfId);
      let splitt = cssString.replace(/\n*\s*\t*/g,'').split('}.');
      let index = splitt.findIndex(s=>s.indexOf(id)>=0);
      console.log(splitt[index]);
      if(splitt[index]){
          className=splitt[index].slice(0,splitt[index].indexOf(id));
          if(className.indexOf('.')<0){
              className='.'+className;
          }
      }
    }
    // let border=this.getShortHandPropStr(sliceString,"border");
    // let background = this.getShortHandPropStr(sliceString,"background");
    // let fxflex = this.getShortHandPropStr(sliceString,"fxFlex");
    // let margin = this.getShortHandPropStr(sliceString,"margin");
    // let padding = this.getShortHandPropStr(sliceString,"padding");
    console.log("slice strinng>> slice >> ", sliceString);
    var slicestringtrimmed= sliceString.replace(/\s/g,"").replace(/(\r\n|\n|\r)/gm, "");
    var splitOnPx = slicestringtrimmed.split('px').join().replace(/,/gi, '');
    console.log("splitonpx >> slicestring.split px>> join replace >>",splitOnPx);
    var replaceWithComma = splitOnPx.replace(/;/gi, ',').replace(/:+(?![//])/gi, '":"').replace(/,/gi, '","').replace(/{/gi, '{ "').replace(/}/gi, '}').replace(/,"}/gi, '}');
    console.log("getSameIDIndexAndSetProperties >> After replacing with comma >>  ", replaceWithComma);
    var finalCssStringInObj = JSON.parse(replaceWithComma);
    // var finalCssStringInObj = replaceWithComma
    this.manageProperties(draggedArrayObj, finalCssStringInObj,className);
    let tagName;
    if(className){
      tagName=this.getTagFromClass(draggedArrayObj.type,className);
    }
    ["border", "background","background-size","border-radius","background-position","background-color"].forEach(prop => {
      let shortHandPropStr = this.getShortHandPropStr(sliceString, prop);
      if(shortHandPropStr){
        if(prop==="background-size"){
          draggedArrayObj['backgroundsize'+tagName]=shortHandPropStr;
          if(draggedArrayObj.properties && draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundsize'+tagName)){
            draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundsize'+tagName).value = shortHandPropStr;
          }
        }
        if(prop==="background-color"){
          draggedArrayObj['backgroundcolor'+tagName]=shortHandPropStr;
          if(draggedArrayObj.properties && draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundcolor'+tagName)){
            draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundcolor'+tagName).value = shortHandPropStr;
          }
        }
        else if(prop==="border-radius"){
          draggedArrayObj['borderRadius'+tagName]=shortHandPropStr;
          if(draggedArrayObj.properties && draggedArrayObj.properties.find(p=>p.changeableKey === 'borderRadius'+tagName)){
            draggedArrayObj.properties.find(p=>p.changeableKey === 'borderRadius'+tagName).value = shortHandPropStr;
          }
        }
        else if(prop==="background-position"){
          draggedArrayObj['backgroundposition'+tagName]=shortHandPropStr;
          if(draggedArrayObj.properties && draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundposition'+tagName)){
            draggedArrayObj.properties.find(p=>p.changeableKey === 'backgroundposition'+tagName).value = shortHandPropStr;
          }
        }
        else{
          draggedArrayObj[prop+tagName]=shortHandPropStr;
          if(draggedArrayObj.properties && draggedArrayObj.properties.find(p=>p.changeableKey === prop+tagName)){
            draggedArrayObj.properties.find(p=>p.changeableKey === prop+tagName).value = shortHandPropStr;
          }
        }
        
      }
    })
 
    let idNextIndex = cssString.indexOf(draggedArrayObj.id, endIndex),
      nextStr = cssString.slice(endIndex);
      // if(endIndex){

      //   cssString=cssString.slice(endIndex);
      // }
    if (idNextIndex>=0) {
      this.getSameIdIndexAndSetProperties(draggedArrayObj, nextStr);
    }

    return draggedArrayObj
  }

  manageTableProp(draggedArray, cssString, i) {

    if(cssString.includes('\n')){
      cssString=cssString.replace(/\n/g,'');
    }
    if(cssString.includes('\t')){
      cssString=cssString.replace(/\t/g,'');
    }
    if (draggedArray[i + 1]) {
      let existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArray[i].customId), 'value');
      if(existingObj===undefined){
        existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArray[i].id), 'value');
      }
      if( existingObj===undefined){
        existingObj=this.findObjID(this.completeDraggedArrayBk, Number(draggedArray[i].customId), 'value');
      }
      let id;
      if(existingObj)
      id=existingObj.id;
      else id=draggedArray[i].id;
      var startIndex = cssString.indexOf('.matTable-'+id);
      if(startIndex<0){
        return draggedArray[i];
      }
   
      var sliceStr = cssString.slice(startIndex, (cssString.length)),
      allInd = [];
      allInd=this.getAllInd(allInd, cssString, draggedArray, i, 0,id);
      var objArray = [];
      objArray=this.getObjArray(allInd, cssString, objArray, cssString.length,draggedArray[i]);
      var propObj = {};
      propObj=this.getPropObj(objArray, propObj);
      return this.manageProperties(draggedArray[i], propObj);
    } else {
      let existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArray[i].customId), 'value');
      if(existingObj===undefined){
        existingObj=this.findObj(this.completeDraggedArrayBk, Number(draggedArray[i].id), 'value');
      }
      if( existingObj===undefined){
        existingObj=this.findObjID(this.completeDraggedArrayBk, Number(draggedArray[i].customId), 'value');
      }
      let id;
      if(existingObj)
      id=existingObj.id;
      else id=draggedArray[i].id;
      var startIndex = cssString.indexOf('.matTable-'+id);
      if(startIndex<0){
        return draggedArray[i];
      }
     
      var sliceStr = cssString.slice(startIndex, (cssString.length)),
      allInd = [];
      allInd=this.getAllInd(allInd, cssString, draggedArray, i, 0,id);
      var objArray = [];
      objArray=this.getObjArray(allInd, cssString, objArray, cssString.length,draggedArray[i]);
      var propObj = {};
      propObj=this.getPropObj(objArray, propObj);
      return this.manageProperties(draggedArray[i], propObj);
    }
  }

  getAllInd(allInd, sliceStr, draggedArray, i, startIndex,id) {
    
    for (let j = 0; j < sliceStr.length; j++) {
      var indexOf = { index: -1, startIndex: -1, endIndex: -1 },
        currentIndex = sliceStr.indexOf('.matTable-'+id, j);
      if (currentIndex >= 0) {
        indexOf['index'] = startIndex + currentIndex;
        if (allInd.length) {
          if (allInd[allInd.length - 1]['index'] !== indexOf['index']) {
            allInd.push(indexOf);
          }
        } else {
          allInd.push(indexOf);
        }
      }
    }
    return allInd;
  }

  getObjArray(allInd, cssString, objArray, lastIndex,draggedArrayObj) {
    let leftover=[];
    for (let k = 0; k < allInd.length; k++) {
      if (allInd[k + 1]) {
        let newSliceStr = cssString.slice(allInd[k].index, allInd[k + 1].index);
        if(newSliceStr.includes('mat-row') || newSliceStr.includes('mat-cell') || newSliceStr.includes('mat-header-cell') || newSliceStr.includes('mat-paginator-container') || newSliceStr.includes('mat-header-row')){
          this.createTablePropObj(newSliceStr, allInd[k]);
          let cssArr=cssString.split(';}');
          let classes=[];
          for(let i =0; i< cssArr.length; i++){
            classes.push(cssArr[i].slice(cssArr[i].indexOf('.'),cssArr[i].indexOf('{')));
          }
          let obj=this.getTableObjArray(cssString, allInd[k], objArray);
          obj.cssClass=classes[k];
          objArray.push(obj);
        }
        else{
          leftover.push(newSliceStr);
        }
      } else {
        let newSliceStr = cssString.slice(allInd[k].index, lastIndex);
        if(newSliceStr.includes('mat-row') || newSliceStr.includes('mat-cell') || newSliceStr.includes('mat-header-cell') || newSliceStr.includes('mat-paginator-container') || newSliceStr.includes('mat-header-row')){
        
          this.createTablePropObj(newSliceStr, allInd[k]);
          let cssArr=cssString.split(';}');
          let classes=[];
          for(let i =0; i< cssArr.length; i++){
            classes.push(cssArr[i].slice(cssArr[i].indexOf('.'),cssArr[i].indexOf('{')));
          }
          let obj=this.getTableObjArray(cssString, allInd[k], objArray);
          obj.cssClass=classes[k];
        objArray.push(obj);
        }
        else{
          leftover.push(newSliceStr);
        }
      }
    }
    this.getSameIdIndexAndSetProperties(draggedArrayObj,leftover[0]);
    return objArray;
  }

  getPropObj(objArray, propObj) {

    for (let p = 0; p < objArray.length; p++) {
      let objKeys = Object.keys(objArray[p]);
      if (objArray[p].cssClass && objArray[p].cssClass.includes('header')) {        
          for (let q = 0; q < objKeys.length; q++) {
            propObj[this.tableHeader(objKeys[q])] = objArray[p][objKeys[q]];
          }       
      }
      else if(objArray[p].cssClass && objArray[p].cssClass.includes('paginator')){
        for (let q = 0; q < objKeys.length; q++) {
          propObj[this.tablePaginator(objKeys[q])] = objArray[p][objKeys[q]];
        }
      }
       else if(objArray[p].cssClass && (objArray[p].cssClass.includes('mat-row') || objArray[p].cssClass.includes('mat-cell'))) {
        for (let q = 0; q < objKeys.length; q++) {
          propObj[this.tableCell(objKeys[q])] = objArray[p][objKeys[q]];
        }
      }
    }
    
    return propObj;
  }

  getTableObjArray(sliceStr, allIndObj, objArray) {
    var sliceString = sliceStr.slice(allIndObj['startIndex'], (allIndObj['endIndex'] + 1));
      var slicestringtrimmed= sliceString.replace(/\s/g,"").replace(/(\r\n|\n|\r)/gm, "");
      var splitOnPx = slicestringtrimmed.split('px').join().replace(/,/gi, '');
      console.log("splitonpx >> slicestring.split px>> join replace >>",splitOnPx);
      var replaceWithComma = splitOnPx.replace(/;/gi, ',').replace(/:+(?![//])/gi, '":"').replace(/,/gi, '","').replace(/{/gi, '{ "').replace(/}/gi, '}').replace(/,"}/gi, '}');
      console.log("getSameIDIndexAndSetProperties >> After replacing with comma >>  ", replaceWithComma);
      var finalCssStringInObj = JSON.parse(replaceWithComma);
      
    // var splitOnPx = sliceString.split('px').join().replace(/,/gi, '');
    // var replaceWithComma = splitOnPx.replace(/;/gi, ',').replace(/:/gi, '":"').replace(/,/gi, '","').replace(/{/gi, '{"').replace(/}/gi, '"}');
    // objArray = JSON.parse(replaceWithComma);
    return finalCssStringInObj;
  }

  createTablePropObj(sliceStr, allIndObj) {
    for (let i = 0; i < sliceStr.length; i++) {
      if (sliceStr[i] === '{') {
        allIndObj['startIndex'] = allIndObj['index'] + i;
      } else {
        if (sliceStr[i] === '}') {
          allIndObj['endIndex'] = allIndObj['index'] + i;
        }
      }
    }
    return allIndObj;
  }

  manageProperties(object, cssObj,className?) {
    let tagName;
    if(className){
      tagName=this.getTagFromClass(object.type,className);
    }
    var objKeys = Object.keys(cssObj);
    for (let k = 0; k < objKeys.length; k++) {
      object[this.mapKey(objKeys[k])+tagName] = cssObj[objKeys[k]];
    }
    for (let i = 0; i < object.properties.length; i++) {
      for (let p = 0; p < objKeys.length; p++) {
        if (object.properties[i].changeableKey === this.mapKey(objKeys[p])+tagName) {
          object.properties[i].value = cssObj[objKeys[p]];
        }
      }
    }
    return object;
  }

  tableHeader(key) {
    var keyObj = {
      'background': 'headerRowColor',
      'color': 'headerFontColor',
      'font-size': 'headerFontSize'
    }
    if (keyObj[key]) {
      return keyObj[key];
    } else {
      return key;
    }
  }

  tableCell(key) {
    var keyObj = {
      'background': 'rowColor',
      'color': 'rowFontColor',
      'font-size': 'rowFontSize'
    }
    if (keyObj[key]) {
      return keyObj[key];
    } else {
      return key;
    }
  }
  tablePaginator(key) {
    var keyObj = {
      'background': 'paginationRowBgColor',
    }
    if (keyObj[key]) {
      return keyObj[key];
    } else {
      return key;
    }
  }

  mapKey(key) {
    var keyObj = {
      'border-radius': 'borderRadius',
      'font-size': 'fontSize',
      'font-weight':'fontWeight',
      'font-style': 'fontStyle',
      'background': 'background',
      'background-color': 'backgroundcolor',
      'padding': 'padding',
      'margin': 'margin',
      'background-image': 'backgroundimage',
      'background-size':'backgroundsize',
      'background-repeat': 'backgroundrepeat',
      'background-attachment':'backgroundattachment',
      'background-position':'backgroundposition',
      'display':'display',
      'cursor':'cursor',
      'border':'border',
      'border-width':'borderWidth',
      'border-style':'borderStyle',
      'border-color':'borderColor',
      'font-family':'fontFamily',
      'min-height':'minHeight',
      'max-height':'maxHeight',
      'min-width':'minWidth',
      'max-width':'maxWidth',
      'color': 'fontColor',
      'width': 'width',
      'height': 'height',
      'line-height': 'lineHeight',
      'text-align': 'textAlign',
      'margin-left': 'marginLeft',
      'margin-right': 'marginRight',
      'margin-top': 'marginTop',
      'margin-bottom': 'marginBottom',
      'padding-left': 'paddingLeft',
      'padding-right': 'paddingRight',
      'padding-top': 'paddingTop',
      'padding-bottom': 'paddingBottom',
      'overflow':'overflow',
      'headerRowColor':'headerRowColor',
      'rowColor':'rowColor',
      'headerFontColor':'headerFontColor',
      'rowFontColor':'rowFontColor',
      'paginationRowBgColor':'paginationRowBgColor',
      'headerFontSize':'headerFontSize',
      'rowFontSize':'rowFontSize',

    };
    if (keyObj[key]) {
      return keyObj[key];
    } else {
      return key;
    }
  }
  // end converting css string to object

  convertPageNameToComponentFolder(pageName) {
    var value = pageName.replace(/\s+/g, '').replace(/([A-Z])/g, '-$1').toLowerCase();
    var returnValue = (value[0] === '-' ? value.substring(1) : value);
    return returnValue;
  }

  removeBlankSpace(pageName) {
    return pageName.replace(/\s+/g, '').trim();
  }

  pushInUndoArray(currentControlArray) {
    if (this.undoArray.length) {
      if (JSON.stringify(this.undoArray[this.undoArray.length - 1]) !== JSON.stringify(currentControlArray)) {
        this.undoArray.push(currentControlArray);
      }
    } else {
      this.undoArray.push(currentControlArray);
    }
  }
  setValueProp(element,value,property,propertyType){
    element[property]=value;
    const propIndex = element[propertyType].findIndex(
      x => x.name === property
     );
    if (propIndex >= 0) {
      element[propertyType][propIndex]["value"] = value;
    }
    return element;
  }
  getHeaderArrOfColumn(field,col){
    let headerArr=[]
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.properties[col].forEach((key,j) => {
          if(key.type==="formArray" && key.changeableKey==="keyName"){
            //keyname values in properties[[{keyname}],[{keyname}]]
            let header1=[];
            key.properties?.forEach(keyName => {
              if(keyName[0].value!==null)
              header1.push(keyName[0].value);
            });
            if(header1.length>0){
              headerArr=header1;
            }
          }
        });
  
    }
    if(headerArr.length>0){
      return headerArr;
    }
    else{
      return [];
    }
  }
  getFooterArrOfColumn(field,col){
    let footerArr=[]
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.properties[col].forEach((key,j) => {
          if(key.type==="formArray" && key.changeableKey==="footerKeyValue"){
            //keyname values in properties[[{keyname}],[{keyname}]]
            let footer1=[];
            key.properties?.forEach(keyName => {
              if(keyName[0].value!==null)
              footer1.push(keyName[0].value);
            });
            if(footer1.length>0){
              footerArr=footer1;
            }
          }
        });
  
    }
    if(footerArr.length>0){
      return footerArr;
    }
    else{
      return [];
    }
  }
  // constructColumnObjectwithVariables(field,node,value){
  //   let mainColumns=[];
  //   if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
  //     let prop=field.properties.find(prop=>prop.changeableKey==="columns");
  //     prop.properties?.forEach((prop,index) => {
  //       let col={};
  //       prop.forEach(property => {
  //         if(property && property.changeableKey==node.changeableKey
  //            && property.linkVariable && property.variable 
  //            && property.variable.variableData &&
  //             property.variable.variableType==="exVariable"){
  //           col[property.name]=value;
  //         }
  //         else if(property && property.value){
  //           col[property.name]=property.value;
  //         }
          
  //       });
  //       if(col!==undefined && col!=={} && Object.entries(col).length !== 0){
  //         mainColumns.push(col);
  //       }
  //     });
  //   }
  //   return mainColumns;
  // }
  getVariable(id){ 
    this.getVariableList(this.getCurrentPageData()).then(res=>{
      this.variableList=res;
    })
    if(this.variableList.length>0){
      return this.variableList.find(vr=>vr.id===id);
    }
  }
  getVariableByName(name){
    return new Promise((resolve,reject)=>{
      this.getVariableList(this.getCurrentPageData()).then(res=>{
        this.variableList=res;
        if(this.variableList.length>0){
          resolve(this.variableList.find(vr=>vr.variableName===name));
        }
      })
    })
  }
  findValueVar(propVar,value){
    let variable;
    if(propVar.variableData.id){
      variable = this.getVariable(propVar.variableData.id);
    }
    if(variable  && value && !['restApi','serviceVariable'].includes(variable.targetAction)){
      let retValue =  this.getValueOfVariable(variable,value).actualValue;
      if(variable.variableType==="objectStructured"){
        return this.removeTypesFromVariable(retValue);
      }
      else{
        return retValue;
      }
    }
  }
 
  constructColumnObject1(field){
    let mainColumns=[];
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.columnDefs?.forEach((prop,index) => {
        let col={};
        prop.extendedProps.forEach(property => {
          if(property && property.linkVariable && property.variable 
            && property.variable.variableData &&
             property.variable.variableType==="exVariable"){
           col[property.name]=this.findValueVar(property.variable,property.value);
         }
         else if(property && property.value){
           col[property.name]=property.value;
         }
          
        });
        if(col!==undefined && col!=={} && Object.entries(col).length !== 0){
          mainColumns.push(col);
        }
      });
    }
    return mainColumns;
  }
  constructColumnObject(field){
    let mainColumns=[];
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.properties?.forEach((prop,index) => {
        let col={};
        prop.forEach(property => {
          if(property && property.linkVariable && property.variable 
            && property.variable.variableData &&
             property.variable.variableType==="exVariable"){
           col[property.name]=this.findValueVar(property.variable,property.value);
         }
         else if(property && property.value){
           col[property.name]=property.value;
         }
          
        });
        if(col!==undefined && col!=={} && Object.entries(col).length !== 0){
          mainColumns.push(col);
        }
      });
    }
    return mainColumns;
  }
  getRowArrays(field,col){
    let row=[];
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="additionalHeadersFooters")){
      let prop=field.properties.find(prop=>prop.changeableKey==="additionalHeadersFooters");
      let header1=[];
      prop.properties[col].forEach((key,j) => {
          if(key.type==="formArray" && key.changeableKey==="header"){
            //keyname values in properties[[{keyname}],[{keyname}]]
            key.properties?.forEach(head => {
                let obj={};
                // header1.push(head[0].value);
                head.forEach(element => {
                  if(element.value!==null)
                  obj[element.changeableKey]=element.value;
                });
                header1.push(obj);
              
            });
          }
        });
        header1=header1.filter(res=>Object.entries(res).length>0);
        if(header1.length>0){
          row=header1;
        }
  
    }
    if(row.length>0){
      return row;
    }
    else{
      return [];
    }
  }
  constructAdditionalHeadersFootersObject(field){
    let mainHeadersFooters=[];
    let column={};
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="additionalHeadersFooters")){
      let prop=field.properties.find(prop=>prop.changeableKey==="additionalHeadersFooters");
      prop.properties?.forEach((prop,index) => {
        let col=[];
        let sticky;
        let stickyFooter;
        prop.forEach(property => {
          column={};
          if(property.changeableKey==="header" && property.type==="formArray"){
            
            let arr = this.getRowArrays(field,index);
            if(arr.length>0){
              col=arr;
            }
          }
          else if(property.changeableKey==="stickyHeader"){
            sticky=property.value;
          }          
          else if(property.changeableKey==="stickyFooter"){
            stickyFooter=property.value;
          }          
          if(col!==undefined && col.length>0 && sticky!==undefined && stickyFooter!==undefined){
            column['headerColumn']=col;
            column['stickyHeader']=sticky;
            column['stickyFooter']=stickyFooter;
          }
          if(column!==undefined && column!=={} && Object.entries(column).length !== 0){
            mainHeadersFooters.push({...column});
          }
        });
      });
    }
    return mainHeadersFooters;
  }
  constructAdditionalHeaderRow(mainHeadersFooters){
    let aHeaders=[];
    mainHeadersFooters.forEach(element => {
      let header=[];
      header=element.headerColumn?.filter((res) => !!res.headerText).map((res) => res.colDef);
      if(header.length>0){
        let obj={};
        obj['headers']=header;
        obj['stickyHeader']=element.stickyHeader;
        if(obj && Object.entries(obj).length>0)
        aHeaders.push(obj);
      }
    });
    return aHeaders;
  }
  constructAdditionalFooterRow(mainHeadersFooters){
    let aFooters=[];
    mainHeadersFooters.forEach(element => {
      let footer=[];
      footer=element.headerColumn?.filter((res) => !!res.footerText).map((res) => res.colDef);
      if(footer.length>0){
        let obj={};
        obj['footers']=footer;
        obj['stickyFooter']=element.stickyFooter;
        if(obj && Object.entries(obj).length>0)
        aFooters.push(obj);
      }
    });
    return aFooters;
  }
  constructMainHeadersArray(mainColumns){
    let mainHeaders=[];
    mainHeaders=mainColumns.filter((res) => !!res.headerText).map(res=>res.colDef);
    return mainHeaders.filter(res=>res!==null && res!==undefined);
  }
  constructMainFootersArray(mainColumns){
    let mainFooters=[];
    mainFooters=mainColumns.filter((res) => !!res.footerText).map(res=>res.colDef);
    return mainFooters.filter(res=>res!==null && res!==undefined);
  }
  constructObjFooterArray(field){
    let footerArr=[]
    let footers=[];
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.properties?.forEach((property,i) => {
        property.forEach((key,j) => {
          if(key.type==="formArray" && key.changeableKey==="footerKeyValue"){
            //keyname values in properties[[{keyname}],[{keyname}]]
            let footer=[];
            key.properties?.forEach(footerKeyValue => {
              if(footerKeyValue[0].value!==null && footerKeyValue[0].value!==''){
                footer.push(footerKeyValue[0].value);
              }
            });
            if(footer.length>0){
              footerArr.push(footer);
            }
          }
        });
      });
      let foot=[];
      if(footerArr.length>0){
        let tempHeaderArr=footerArr;
        let indexOfLongestArray = tempHeaderArr.reduce((acc, f, idx) => {
          return f.length > tempHeaderArr[acc].length ? idx : acc
        }, 0);
        if(indexOfLongestArray>=0){
          for(let i=0; i<footerArr[indexOfLongestArray].length;i++){
          foot=footerArr.map(item=>{
            if(item[i]==undefined){
              return '';
            }
            return item[i]
          });
          if(foot.length>0){
            footers.push(foot);
            // headers.filter(res=>res!=[]);
          }
        }
      }
      // else{
      //   headers.push([]);
      // }
      }
    }
    return footers;
  }
  constructObjHeaderArray(field){
    let headerArr=[]
    let headers=[];
    if(field && field.properties && field.properties.find(prop=>prop.changeableKey==="columns")){
      let prop=field.properties.find(prop=>prop.changeableKey==="columns");
      prop.properties?.forEach((property,i) => {
        property.forEach((key,j) => {
          if(key.type==="formArray" && key.changeableKey==="keyName"){
            //keyname values in properties[[{keyname}],[{keyname}]]
            let header1=[];
            key.properties?.forEach(keyName => {
              if(keyName[0].value!==null && keyName[0].value!==''){
                header1.push(keyName[0].value);
              }
            });
            if(header1.length>0){
              headerArr.push(header1);
            }
          }
        });
      });
      let header=[];
      if(headerArr.length>0){
        let tempHeaderArr=headerArr;
        let indexOfLongestArray = tempHeaderArr.reduce((acc, f, idx) => {
          return f.length > tempHeaderArr[acc].length ? idx : acc
        }, 0);
        if(indexOfLongestArray>=0){
          for(let i=0; i<headerArr[indexOfLongestArray].length;i++){
          header=headerArr.map(item=>{
            if(item[i]==undefined){
              return '';
            }
            return item[i]
          });
          if(header.length>0){
            headers.push(header);
            // headers.filter(res=>res!=[]);
          }
        }
      }
      // else{
      //   headers.push([]);
      // }
      }
    }
    return headers;
  }
  findValueFromVariable(variable){
    if(['string','number','boolean'].includes(variable.variableType)){
      return variable.dataValue;
    }
  }
  updateColAgGrid(array,event,id,index){
   
    var minMaxArray = ['min', 'max'];
    let element;
    
    array.forEach(element2 => {
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup'].includes(element2.type)) {   
        this.updateColAgGrid(element2.value, event, id,index)
      }
      if(element2.type==="card"){
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value,event,id,index);
        });
      }
      if(element2.type==="tab"){
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value,event,id,index);
        });
      }
      if(element2.type==="sideNav"){
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value,event,id,index);
        });
      }
      if(element2.type==="matExpansionPanel"){
        element2.value.forEach(element1 => {
          this.updateColAgGrid(element1.value,event,id,index);
        });
      }
      
     
      if (element2.id === id) {
        element = { ...element2 };
        if(element.controls){
          if(element.controls.length > 0 && index < element.controls.length){
            element.controls[index].push(event);
          }
          else if(element.controls.length > 0 && index >= element.controls.length){
            element.controls.push([]);
            element.controls[index].push(event);
          }
          else if(element.controls.length < 0){
            element.controls.push([]);
            element.controls[index].push(event);
          }
        }
      }
  
    });
    if (element) {
      let index=array.findIndex(arr=>arr.id == element.id);
      array[index]=element;
    }
  
  }
  convertToFunc(args: any[], body: any) {
    return new Function(...args, body);
  }
  getBodyOfFunction(body:string){
    let newBody = body.replace(/\n*/g,'').match(/\{(.+?)\}+$/g);
    if(newBody && newBody.length>0){
      return newBody[0];
    }
    else return'{}';
  }
  advancedPropMap = {
    'iconPrefix':'iconIconPrefix',
    'iconIconPrefix':'iconPrefix',
    'iconSuffix':'iconIconSuffix',
    'iconIconSuffix':'iconSuffix',
    'src':'srcCardImage',
    'srcCardImage':'src',
    'srcGroupImage':'srcGroup',
    'srcGroup':'srcGroupImage',
    'cardAvatar':'srcAvatar',
    'srcAvatar':'cardAvatar',
    'iconButton':'iconIconButton',
    'iconIconButton':'iconButton',
  }
  widgetsContainingOtherWidgets=['card','button','autoComplete','chiplist',
                                'datePicker','input','stepper','textArea','select']
  updateColdefControlsValue(array,event,field,selectedField){
    if (field.from !== "rightSideBar" && field.type!=="agGrid") {
      return;
    }
    var minMaxArray = ['min', 'max'];
    let element;
    
    array.forEach(element2 => {
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup'].includes(element2.type)) {   
        this.updateColdefControlsValue(element2.value, event, field,selectedField)
      }
      if(element2.type==="card"){
        element2.value.forEach(element1 => {
          this.updateColdefControlsValue(element1.value,event,field,selectedField);
        });
      }
      if(element2.type==="tab"){
        element2.value.forEach(element1 => {
          this.updateColdefControlsValue(element1.value,event,field,selectedField);
        });
      }
      if(element2.type==="sideNav"){
        element2.value.forEach(element1 => {
          this.updateColdefControlsValue(element1.value,event,field,selectedField);
        });
      }
      if(element2.type==="matExpansionPanel"){
        element2.value.forEach(element1 => {
          this.updateColdefControlsValue(element1.value,event,field,selectedField);
        });
      }
     
      if (element2.id === field.parentId) {
        element = { ...element2 };
        if(field.type==='events'){
          //handle event callbacks here.
          let func = field.options.find(option=>option.name===event.name);
          let bodyFunc = this.getBodyOfFunction(func.text);
          let args = func.arguments.map(arg=>{
            return arg.name;
          });
          selectedField[field.changeableKey]={
            functionCB: "this."+func.name,
            body:bodyFunc,
            args:args,
            parameters : event?.parameters
          }
          const propIndex = selectedField.properties.findIndex(
            (x) => x.changeableKey === field.changeableKey
          );
          if (propIndex >= 0) {
            selectedField.properties[propIndex]["value"] = event;
          }
        }
        else if (field.changeableKey) {
          
          if(field.changeableKey==="matStepperNext"){
          selectedField['matStepperNext'] = event;
          const propIndex1 = selectedField.properties.findIndex(
            x => x.changeableKey === field.name
            );
            if (propIndex1 >= 0) {
              selectedField.properties[propIndex1]["value"] = event;
            }
            
            if (field.changeableKey === "matStepperNext") {
              selectedField["matStepperNext"] = event;
              const propIndex1 = selectedField.properties.findIndex(
                (x) => x.changeableKey === field.name
              );
              if (propIndex1 >= 0) {
                selectedField.properties[propIndex1]["value"] = event;
              }
              if (event) {
                selectedField["matStepperPrevious"] = false;
                const propIndex = selectedField.properties.findIndex(
                  (x) => x.changeableKey === "matStepperPrevious"
                );
                if (propIndex >= 0) {
                  selectedField.properties[propIndex]["value"] = false;
                }
              }
            } 
            else if (field.changeableKey === "matStepperPrevious") {
              selectedField["matStepperPrevious"] = event;
              const propIndex1 = selectedField.properties.findIndex(
                (x) => x.changeableKey === field.name
              );
              if (propIndex1 >= 0) {
                selectedField.properties[propIndex1]["value"] = event;
              }
              if (event) {
                selectedField["matStepperNext"] = false;
                const propIndex = selectedField.properties.findIndex(
                  (x) => x.changeableKey === "matStepperNext"
                );
                if (propIndex >= 0) {
                  selectedField.properties[propIndex]["value"] = false;
                }
              }
            }
            
          }
          else if(field.changeableKey=='pickerOrRange'){
            let vari={
              apiUrl: "",
            methodName: "",
            parameter: "",
            pipes: [],
            requestType: "",
            serviceName: "",
            variableData: "",
            variableName: "",
            variableType:""
            }
            let propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'labelCancel'
              );
              if (propIndex >= 0) {
                selectedField['labelCancel']='';
                selectedField.properties[propIndex]["value"] = '';
                selectedField.properties[propIndex]["variable"] =vari;
                propIndex=-1;
              }
            propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'labelAction'
              );
              if (propIndex >= 0) {
                selectedField['labelAction']='';
                selectedField.properties[propIndex]["value"] = '';
                selectedField.properties[propIndex]["variable"] =vari;
                propIndex=-1;
              }
            propIndex = selectedField.properties.findIndex(
              x => x.changeableKey === 'touchUi'
              );
              if (propIndex >= 0) {
                selectedField['touchUi']=false;
                selectedField.properties[propIndex]["value"] = false;
                selectedField.properties[propIndex]["variable"] =vari;
                propIndex=-1;
              }
              selectedField['pickerOrRange']=event;
                const propIndex2 = selectedField.properties.findIndex(
                  x => x.changeableKey === 'pickerOrRange'
                  );
                  if (propIndex2 >= 0) {
                    selectedField.properties[propIndex2]["value"] = event;
                  }
              
          }
          else{
            if(field.changeableKey==="iconType"){
              if(event==="fontLigature"){
                selectedField['svgIcon']=null;
                selectedField['fontSet']=null;
                selectedField['iconFont']=null;
                selectedField['properties'].forEach(prop => {
                  if(['svgIcon','fontSet','iconFont'].includes(prop.changeableKey)){
                    prop.value=null;
                  }
                });
              }
              if(event==="svgIcon"){
                selectedField['icon']=null;
                selectedField['fontSet']=null;
                selectedField['iconFont']=null;
                selectedField['properties'].forEach(prop => {
                  if(['icon','fontSet','iconFont'].includes(prop.changeableKey)){
                    prop.value=null;
                  }
                });
              }
              if(event==="fontGlyph"){
                selectedField['svgIcon']=null;
                selectedField['icon']=null;
                selectedField['properties'].forEach(prop => {
                  if(['svgIcon','icon'].includes(prop.changeableKey)){
                    prop.value=null;
                  }
                });
              }
            }
            if(field.changeableKey==="checked"){
              selectedField['value'] = event;
            }
            if(field.changeableKey==='tabOrNav'){
              selectedField.value.forEach(element11 => {
                  if(field.value=="tabNav")
                  {
                    element11['childType']='nav';
                  }
                  else if(field.value=="tabGroup"){
                    element11['childType']='tab';
                  }
                });
            
            }
            if(Object.keys(this.advancedPropMap).includes(field.changeableKey) 
            && this.widgetsContainingOtherWidgets.includes(selectedField.type)){
              let newChangeableKey = this.advancedPropMap[field.changeableKey];
              selectedField[newChangeableKey]=event;
              selectedField.properties.forEach(element1 => {
                if(element1.changeableKey==newChangeableKey){
                  element1.value=event;
                }
              });
            }
            selectedField[field.changeableKey] = event;
            PROPERTY_TYPES.forEach(prop => {
              if(selectedField[prop]){
                const propIndex = selectedField[prop].findIndex(
                  x => x.changeableKey === field.changeableKey
                  );
                  if (propIndex >= 0) {
                    selectedField[prop][propIndex]["value"] = event;
                  }
              }
            });
            
          }
          if (selectedField.validation) {
            for (let u = 0; u < selectedField.validation.length; u++) {
              if (selectedField.inputType === "number") {
                if (minMaxArray.includes(selectedField.validation[u].name)) {
                  selectedField.validation[u].inputType = "number";
                }
              } else if (selectedField.inputType === "date") {
                if (minMaxArray.includes(selectedField.validation[u].name)) {
                  selectedField.validation[u].inputType = "date";
                }
              }
            }
          }       
        }
        let colDefIndex = element.properties.findIndex(prop=>prop.changeableKey=="columns");
        let colDefObj = element.properties[colDefIndex];
        colDefObj = this.updateColumnDefAndProps(colDefObj,selectedField);
        // let advIndex = colDefObj.columnDefs[selectedField.columnIndex].extendedProps.findIndex(p=>p.changeableKey=="advanced");
        // let fieldIndex = colDefObj.columnDefs[selectedField.columnIndex].extendedProps[advIndex].controls.findIndex(c=>c.id==selectedField.id);
        // colDefObj.columnDefs[selectedField.columnIndex].extendedProps[advIndex].controls[fieldIndex]=selectedField;
        element.properties[colDefIndex]=colDefObj;
        let updatedColdef = this.constructColumnDefObject(colDefObj,true);
        element['colDefs']=updatedColdef;
      }
  
    });
    if (element) {
      let index=array.findIndex(arr=>arr.id == element.id);
      array[index]=element;
    }
    let selectionChange=['tagFlex','tagStyle','tagEvent','tagGlobal','iconType','tagAccess','pickerOrRange','container','addHeader','addActions','addTitleGroup',
    'headerOrGroup','directiveImg','objectType','addSideNavContent','addSideNavLeft',
    'addSideNavRight','sideNavOrDrawer','rowModelType','enterpriseOrNot','btnDirective','tabOrNav','iconTypeIcon'];
    if(selectedField && selectionChange.includes(field.changeableKey)){
      this.selectedField.next({field:selectedField});
    }
  }
  updateColumnDefAndProps(colObj, updatedField){
    let advIndex = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps?.findIndex(p=>p.changeableKey=="advanced");
    if(colObj?.columnDefs[updatedField.columnIndex]?.extendedProps[advIndex]?.controls?.length>0){
      this.findControlInControl(colObj.columnDefs[updatedField.columnIndex].extendedProps[advIndex].controls,updatedField);
      if(colObj.columnDefs[updatedField.columnIndex].extendedProps[advIndex].controls.length>0){
        return colObj;
      }
      else{
        let childIndex = colObj.columnDefs[updatedField.columnIndex].extendedProps.findIndex(p=>p.changeableKey=="children");
        let childObj = colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex];
        childObj = this.updateColumnDefAndProps(childObj,updatedField);
        colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex]=childObj;
        return colObj;
      }
    }
    else{
      let childIndex = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps?.findIndex(p=>p.changeableKey=="children");
      let childObj = colObj?.columnDefs[updatedField.columnIndex]?.extendedProps[childIndex];
      childObj = this.updateColumnDefAndProps(childObj,updatedField);
      colObj.columnDefs[updatedField.columnIndex].extendedProps[childIndex]=childObj;
      return colObj;
    }
  }
  containerWidgets = ['form', 'grid', 'gridTile', 'flexLayout',
                      'stepper','step','accordion','tabGroup','card',
                      'tab','sideNav','matExpansionPanel',
                      "cardContent","panelHeader","panelContent","panelActions",
                      "cardAction","cardHeader","cardFooter","sideNavContainer","sideNavLeft",
                      "sideNavRight","tabLabel","tabContent"];
  changeValFromPropertyTab(array, event, field,index?) {
    if (field.from !== "rightSideBar" && field.type!=="agGrid") {
      return;
    }
    var minMaxArray = ['min', 'max'];
    let element;
    
    array.forEach(element2 => {
      if (['form', 'grid', 'gridTile', 'flexLayout','stepper','step','accordion','tabGroup'].includes(element2.type)) {   
        this.changeValFromPropertyTab(element2.value, event, field)
      }
      if(element2.type==="card"){
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value,event,field);
        });
      }
      if(element2.type==="tab"){
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value,event,field);
        });
      }
      if(element2.type==="sideNav"){
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value,event,field);
        });
      }
      if(element2.type==="matExpansionPanel"){
        element2.value.forEach(element1 => {
          this.changeValFromPropertyTab(element1.value,event,field);
        });
      }
      
     
      if (element2.id === field.id) {
        element = { ...element2 };

      if (field.changeableKey) {
        
        if(field.changeableKey==="matStepperNext"){
        element['matStepperNext'] = event;
        const propIndex1 = element.properties.findIndex(
          x => x.changeableKey === field.name
          );
          if (propIndex1 >= 0) {
            element.properties[propIndex1]["value"] = event;
          }
          
          if (field.changeableKey === "matStepperNext") {
            element["matStepperNext"] = event;
            const propIndex1 = element.properties.findIndex(
              (x) => x.changeableKey === field.name
            );
            if (propIndex1 >= 0) {
              element.properties[propIndex1]["value"] = event;
            }
            if (event) {
              element["matStepperPrevious"] = false;
              const propIndex = element.properties.findIndex(
                (x) => x.changeableKey === "matStepperPrevious"
              );
              if (propIndex >= 0) {
                element.properties[propIndex]["value"] = false;
              }
            }
          } 
          else if (field.changeableKey === "matStepperPrevious") {
            element["matStepperPrevious"] = event;
            const propIndex1 = element.properties.findIndex(
              (x) => x.changeableKey === field.name
            );
            if (propIndex1 >= 0) {
              element.properties[propIndex1]["value"] = event;
            }
            if (event) {
              element["matStepperNext"] = false;
              const propIndex = element.properties.findIndex(
                (x) => x.changeableKey === "matStepperNext"
              );
              if (propIndex >= 0) {
                element.properties[propIndex]["value"] = false;
              }
            }
          }
          
        }
        else if(field.changeableKey=='pickerOrRange'){
          let vari={
            apiUrl: "",
          methodName: "",
          parameter: "",
          pipes: [],
          requestType: "",
          serviceName: "",
          variableData: "",
          variableName: "",
          variableType:""
          }
          let propIndex = element.properties.findIndex(
            x => x.changeableKey === 'labelCancel'
            );
            if (propIndex >= 0) {
              element['labelCancel']='';
              element.properties[propIndex]["value"] = '';
              element.properties[propIndex]["variable"] =vari;
              propIndex=-1;
            }
           propIndex = element.properties.findIndex(
            x => x.changeableKey === 'labelAction'
            );
            if (propIndex >= 0) {
              element['labelAction']='';
              element.properties[propIndex]["value"] = '';
              element.properties[propIndex]["variable"] =vari;
              propIndex=-1;
            }
           propIndex = element.properties.findIndex(
            x => x.changeableKey === 'touchUi'
            );
            if (propIndex >= 0) {
              element['touchUi']=false;
              element.properties[propIndex]["value"] = false;
              element.properties[propIndex]["variable"] =vari;
              propIndex=-1;
            }
              element['pickerOrRange']=event;
              const propIndex2 = element.properties.findIndex(
                x => x.changeableKey === 'pickerOrRange'
                );
                if (propIndex2 >= 0) {
                  element.properties[propIndex2]["value"] = event;
                }
            
        }
        else{
          if(field.changeableKey=="formControl" && element.type=="stepper"){
            if(event.length>0){
              element.value.forEach(val=>{
                if(val.type=='step'){
                  val.formControl=null;
                  val.properties.find(p=>p.changeableKey=="formControl").value=null;
                }
              })
            }
          }
          if(field.changeableKey=="formControl" && element.type=="step"){
            if(event.length>0){
             element.stepControl=null;
             element.properties.find(p=>p.changeableKey=="stepControl").value=null;
            }
          }
          if(field.changeableKey==="iconType"){
            if(event==="fontLigature"){
              element['svgIcon']=null;
              element['fontSet']=null;
              element['iconFont']=null;
              element['properties'].forEach(prop => {
                if(['svgIcon','fontSet','iconFont'].includes(prop.changeableKey)){
                  prop.value=null;
                }
              });
            }
            if(event==="svgIcon"){
              element['icon']=null;
              element['fontSet']=null;
              element['iconFont']=null;
              element['properties'].forEach(prop => {
                if(['icon','fontSet','iconFont'].includes(prop.changeableKey)){
                  prop.value=null;
                }
              });
            }
            if(event==="fontGlyph"){
              element['svgIcon']=null;
              element['icon']=null;
              element['properties'].forEach(prop => {
                if(['svgIcon','icon'].includes(prop.changeableKey)){
                  prop.value=null;
                }
              });
            }
          }
          if(field.changeableKey==="checked"){
            element['value'] = event;
          }
          element[field.changeableKey] = event;
          PROPERTY_TYPES.forEach(prop => {
            if(element[prop]){
              const propIndex = element[prop].findIndex(
                x => x.changeableKey === field.changeableKey
                );
                if (propIndex >= 0) {
                  element[prop][propIndex]["value"] = event;
                }
            }
          });
          
        }

        if (element.validation) {
          for (let u = 0; u < element.validation.length; u++) {
            if (element.inputType === "number") {
              if (minMaxArray.includes(element.validation[u].name)) {
                element.validation[u].inputType = "number";
              }
            } else if (element.inputType === "date") {
              if (minMaxArray.includes(element.validation[u].name)) {
                element.validation[u].inputType = "date";
              }
            }
          }
        }
        
      
        
      }
    }
  
    });
    if (element) {
      let index=array.findIndex(arr=>arr.id == element.id);
      array[index]=element;
    }
    let selectionChange=['tagFlex','tagStyle','tagEvent','tagGlobal','iconType','suffixType','prefixType',
    'tagAccess','pickerOrRange','container','addHeader','addActions','addTitleGroup',
    'headerOrGroup','directiveImg','objectType','addSideNavContent','addSideNavLeft',
    'addSideNavRight','sideNavOrDrawer','rowModelType','enterpriseOrNot','btnDirective','tabOrNav',
    'iconTypeIconToggle','iconTypeIcon',,'iconTypeIconStep','iconTypeIconSuffix','iconTypeIconPrefix','iconTypeIconButton'];
    if(element && selectionChange.includes(field.changeableKey)){
    this.selectedField.next({field:element});
    }
    if(field.changeableKey==='tabOrNav' && element){
      element.value.forEach(element11 => {
          if(field.value=="tabNav")
          {
            element11['childType']='nav';
          }
          else if(field.value=="tabGroup"){
            element11['childType']='tab';
          }
        });
    
    }
    else if(['iconPrefix','iconSuffix','iconIconSuffix','iconIconSuffix','cardAvatar','srcGroup','src','srcAvatar','srcCardImage','srcGroupImage','iconButton','iconIconButton'].includes(field.changeableKey) && element){
      if(field.changeableKey=='iconPrefix'){
              element['iconIconPrefix']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='iconIconPrefix'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='iconSuffix'){
              element['iconIconSuffix']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='iconIconSuffix'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='iconIconSuffix'){
              element['iconSuffix']=field.value;
              element.matFormFieldProperties.forEach(element1 => {
                if(element1.changeableKey=='iconSuffix'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='iconIconPrefix'){
              element['iconPrefix']=field.value;
              element.matFormFieldProperties.forEach(element1 => {
                if(element1.changeableKey=='iconPrefix'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='src' && field.propType=='cardPropsImg'){
              element['srcCardImage']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='srcCardImage'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='srcCardImage'){
              element['src']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='src' && element1.propType=='cardPropsImg'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='srcGroupImage'){
              element['srcGroup']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='srcGroup' && element1.propType=='cardPropsG'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='srcGroup' && field.propType=='cardPropsG'){
              element['srcGroupImage']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='srcGroupImage'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='cardAvatar'){
              element['srcAvatar']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='srcAvatar'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='srcAvatar'){
              element['cardAvatar']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='cardAvatar'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='iconButton'){
              element['iconIconButton']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='iconIconButton'){
                  element1.value=field.value;
                }
              });
          }
        else if(field.changeableKey=='iconIconButton' && element.type=='button'){
              element['iconButton']=field.value;
              element.properties.forEach(element1 => {
                if(element1.changeableKey=='iconButton' && element1.propType=='matButtonProp'){
                  element1.value=field.value;
                }
              });
          }
    }

  }
  
  changeGridCellProperty(mainArray, event, field) {
    if (field.from !== "rightSideBar") {
      return;
    }
    mainArray.forEach(element => {
      if (element.type === 'flexLayout' || element.type === 'form' || element.type === 'grid' || element.type === 'gridTile') {
        this.changeGridCellProperty(element.value, event, field);
      }
      if (element.id === this.draggedArrayMouseDownElement.id) {
        if (this.currentField.field.gridOverGrid === true) {
          this.manageControlOfGrid(element, field, event);
          element[field.changeableKey] = Number(event);
          element.properties.forEach((val, i) => {
            if (val.name === field.name) {
              element[field.changeableKey] = Number(event);
              val["value"] = Number(event);
            }
          });
          element.properties.forEach(prop => {
            if (prop.name === field.name) {
              prop['value'] = Number(event);
            }
          });
          return;
        } else {
          element[field.changeableKey] = Number(event);
          element.properties.forEach((val) => {
            if (val.name === field.name) {
              element[field.changeableKey] = Number(event);
              val["value"] = Number(event);
            }
          });
          element.properties.forEach(prop => {
            if (prop.name === field.name) {
              prop['value'] = Number(event);
            }
          });
        }
      }
    });
  }

  manageControlOfGrid(contArr, field, event) {
    contArr[field.changeableKey] = Number(event);
    contArr.properties.forEach(prop => {
      if (prop.name === field.name) {
        prop['value'] = Number(event);
      }
    });
    return contArr;
  }

  manageControlProperty(mainArray, field, event) {
    mainArray.forEach(element => {
      if (element.type === 'flexLayout' || element.type === 'form' || element.type === 'grid' || element.type === 'gridTile' || element.type === 'accordion' || element.type === 'expansionPanel') {
        this.manageControlProperty(element.value, field, event);
      }
      if (element.id === this.draggedArrayMouseDownElement.id) {
        if (element.id === field.id) {
          element[field.changeableKey] = event;
          const propIndex = element.properties.findIndex(
            x => x.name === field.name
          );
          if (propIndex >= 0) {
            element.properties[propIndex]["value"] = event;
          }
        }
      }
    });
  }

  postApi(endPoint, data, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.post(environment.baseUrl + endPoint, data, {
      headers,
      observe: "response"
    });
  }

  getApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.get(environment.baseUrl + endPoint, {
      headers,
      observe: "response"
    });
  }

  deleteApi(endPoint, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.delete(environment.baseUrl + endPoint, {
      headers,
      observe: "response"
    });
  }

  putApi(endPoint, data, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.put(environment.baseUrl + endPoint, data, {
      headers,
      observe: "response"
    });
  }

  addAnimation(id, animationClass) {
    $("#" + id).addClass(animationClass);
    setTimeout(() => {
      $("#" + id).removeClass(animationClass);
    }, 1000);
  }

  returnError(response) {
    if (response) {
      if (response.error) {
        if (response.error.message) {
          return { show: true, msg: response.error.message };
        } else {
          return { show: true, msg: "Internal server error." };
        }
      } else {
        return { show: true, msg: "Internal server error." };
      }
    } else {
      return { show: true, msg: "Internal server error." };
    }
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action, {
      duration: 2000,
      horizontalPosition: "right"
    });
  }

  thirPartyGetApi(fullurl, header): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json"
    });
    return this.http.get(fullurl, {
      headers,
      observe: "response"
    });
  }
  
  getFormControl(field: FieldConfig, type:string): AbstractControl {
    if (['button', 'span'].includes(field.type)) {
      return;
    }
    if (['flexLayout', 'grid', 'gridTile', 'form', 'card', 'cardGroup', 'cardContent', 'cardAction','cardHeader','cardFooter', 'accordion', 'expansionPanel',"sideNav","sideNavContainer","sideNavLeft","sideNavRight","tab","tabContent","tabLabel"].includes(field.type)) {
      const group = this.fb.group({});
      (field.value || []).forEach(subField => {
        const ctrl = this.getFormControl(subField,'');
        if (ctrl) {
          group.addControl(subField.name, ctrl);
        }
      });
      return group;
    } else {
      if(field.type==="datePicker" && field.from!=='rightSideBar' && type==="start"){
        return this.fb.control(field.valueStart, this.bindValidationsStartDate(field.properties || []))
      }
      else if(field.type==="datePicker" && field.from!=='rightSideBar'){
        return this.fb.control(field.dateValue, this.bindValidations(field.validation || []))
      }
      else if(field.type==="datePicker" && field.from!=='rightSideBar' && type==="end"){
        return this.fb.control(field.valueEnd, this.bindValidationsEndDate(field.properties || []))
      }
      else
      return this.fb.control(field.value, this.bindValidations(field.validation || []));
    }
  }
  createForm(field){
    const group = this.fb.group({});
    if(field && field.properties){
      field.properties.forEach(arr => {
        arr.forEach(prop => {
          const control = this.fb.control(prop.value);
          group.addControl(prop.name, control);
        });
      });
    }
    return group;
  }

  // add form controls -->> group = form group, array = dragged array
  addControl(array: FieldConfig[], group: UntypedFormGroup): UntypedFormGroup {
    const formFieldWidgets = ["input", "checkbox", "select","textArea", "radioButton", "datePicker", "autoComplete", "divider", "spinner", "icon", "toggle", "chiplist","matTable","sideNav","sideNavContainer","sideNavLeft","sideNavRight","tab","tabContent","tabLabel"];

    const noFormWidgets = ["grid", "gridTile","flexLayout","accordion","stepper","step","tabGroup","tab","form","card","cardGroup","cardAction","cardFooter","cardHeader","cardContent","matExpansionPanel","panelContent","panelActions","panelHeader","tabLabel","tabContent"]
    array?.forEach(field => {
      if(field){
      if(noFormWidgets.includes(field.type)){
        return this.addControl(field.value,group);
      }
      else{
        if (formFieldWidgets.includes(field.type)) {
          if(field.from!=='rightSideBar' && field.type==="datePicker") {
            group.addControl(field.formControl, this.getFormControl(field,''));
            group.addControl(field.formControlStart, this.getFormControl(field,'start'));
            group.addControl(field.formControlEnd, this.getFormControl(field,'end'));
          }
          else if(field.from!=='rightSideBar' && field.formControl && field.type==="chiplist" && (field.objectType==="input" || field.objectType==="autocomplete")){
            group.addControl(field.formControl, this.getFormControl(field,''));
          }
          else if((field.from!=='rightSideBar' && field.formControl && field.type!=="chiplist")) {
            group.addControl(field.formControl, this.getFormControl(field,''));
          }
          else if(field.from!=='rightSideBar' && field.name){
            group.addControl(field.name, this.getFormControl(field,''));
          }
        }
      }
   

    }
  });
    return group;
  }
  

  validationArray = ['required', 'minLength', 'maxLength', 'pattern'];
  bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i=0; i<validations.length; i++) {
        if (this.validationArray.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'required') {
              validList.push(Validators[validations[i].name]);
            } else if (validations[i].name === 'minLength'){
              validList.push(Validators.minLength(Number(validations[i].value)));
            } else if (validations[i].name === 'maxLength'){
              validList.push(Validators.maxLength(Number(validations[i].value)));
            } else if (validations[i].name === 'pattern'){
              validList.push(Validators.pattern(RegExp(validations[i].value)));
            }
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }
  validationArrayStartDate = ['requiredStart'];
  bindValidationsStartDate(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i=0; i<validations.length; i++) {
        if (this.validationArrayStartDate.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'requiredStart') {
              validList.push(Validators['required']);
            } 
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }
  validationArrayEndDate = ['requiredEnd'];
  bindValidationsEndDate(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      for (let i=0; i<validations.length; i++) {
        if (this.validationArrayEndDate.includes(validations[i].name)) {
          if (validations[i].value) {
            if (validations[i].name === 'requiredEnd') {
              validList.push(Validators['required']);
            } 
          }
        }
      }
      return Validators.compose(validList);
    }
    return null;
  }

  // check form Controls
  async checkFormControls(scriptString: string, draggedArray: FieldConfig[], controlArray) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (draggedArray[i].type === 'grid' || draggedArray[i].type === 'gridTile') {
        await this.checkFormControls(scriptString, draggedArray[i].value, controlArray);
      }
      if (draggedArray[i].type === 'form') {
        this.controlObj['scriptControls'] = await this.getFormString(scriptString, draggedArray[i]);
        await this.checkFormControls(scriptString, draggedArray[i].value, controlArray);
      }
      if (!this.controlArrayNotInclude.includes(draggedArray[i].type)) {
        controlArray.push((draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)));
        // this.controlObj['scriptControls'].formScript=scriptString;
      }
    }

    this.controlObj['dragggedArrayControl'] = controlArray;
    return this.controlObj;
  }

  getFormString(scriptString: String, draggedArrayObj: FieldConfig) {
    var formStartIndex = scriptString.indexOf('this.' + (draggedArrayObj.name || (draggedArrayObj.type + draggedArrayObj.id))),
      formEndIndex = scriptString.indexOf('});');
    var formScript = scriptString.slice(formStartIndex, formEndIndex + 2).replace(/\s/g, ''),
      splitStringArray = formScript.slice((formScript.indexOf('({') + 2), formScript.indexOf('})')).split(':');
    var newFormControlContainerArray = splitStringArray.filter((item, i) => {
      return (item.includes('newFormControl'));
    });
    var controlArray = [];
    for (let i = 0; i < newFormControlContainerArray.length; i++) {
      var splitArray = newFormControlContainerArray[i].split(']),');
      if (splitArray[1]) {
        controlArray.push(splitArray[1]);
      }
    }
    controlArray.unshift(splitStringArray[0]);
    return { controlArray, formScript };
  }

  addControlToDraggedArray(draggedArray, splitControlScriptStr) {
    var objId = new Date().getTime();
    for (let i = 0; i < draggedArray.length; i++) {
      if (draggedArray[i].type === 'grid', draggedArray[i].type === 'gridTile') {
        this.addControlToDraggedArray(draggedArray[i].value, splitControlScriptStr)
      }
      if (draggedArray[i].type === 'form') {
        draggedArray[i].value.push({
          id: objId,
          type: "input",
          label: splitControlScriptStr[0],
          inputType: "text",
          name: "name",
          from: '',
          value: "",
          class: "",
          fontSize: null,
          fontColor: null,
          placeholder:null,
          width: null,
          color: null,
          borderRadius: null,
          onKeyDown: null,
          onKeyUp: null,
          readonly: false,
          formField: true,
          max: null,
          min: null,
          size: null,
          step: null,
          autocomplete: false,
          autofocus: false,
          hidden: false,
          customId: null,
          customName: splitControlScriptStr[0],
          customLabel: null,
          // required: false,
          validation: [
            {
              name: "readonly",
              type: "checkbox",
              label: "Read-only",
              value: false,
              changeableKey: "readonly",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "required",
              type: "checkbox",
              label: "Required",
              value: false,
              // changeableKey: "required",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: 'validation',
              addToValidators: true
            },
            {
              name: "required-message",
              value: null,
              label: "Required error Message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "minLength",
              value: null,
              label: "Minimum length",
              type: "input",
              inputType: "number",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: true
            },
            {
              name: "minlength-message",
              value: null,
              label: "Minimum length error message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "maxLength",
              value: null,
              label: "Maximum length",
              type: "input",
              inputType: "number",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: true
            },
            {
              name: "maxlength-message",
              value: null,
              label: "Maximum length error message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "pattern",
              value: null,
              label: "pattern",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: true
            },
            {
              name: "pattern-message",
              value: null,
              label: "pattern error message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "label",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "max",
              value: null,
              label: "max",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "max",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "max-error-message",
              value: null,
              label: "Max error message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "max",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "min",
              value: null,
              label: "min",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "min",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "min-error-message",
              value: null,
              label: "Min error message",
              type: "input",
              inputType: "text",
              linkVariable: false,
              // changeableKey: "max",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "size",
              value: null,
              label: "Size",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "size",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            },
            {
              name: "step",
              value: null,
              label: "Step",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "step",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'validation',
              addToValidators: false
            }
          ],
          behavior: [
            {
              name: "autocomplete",
              type: "checkbox",
              label: "Autocomplete",
              value: false,
              changeableKey: "autocomplete",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: 'behavior'
            },
            {
              name: "autofocus",
              type: "checkbox",
              label: "Autofocus",
              value: false,
              changeableKey: "autofocus",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: 'behavior'
            },
            {
              name: "hidden",
              type: "checkbox",
              label: "Hidden",
              value: false,
              changeableKey: "hidden",
              linkVariable: false,
              from: "rightSideBar",
              id: objId,
              propType: 'behavior'
            }
          ],
          sideBarToolData: {
            image: "assets/images/t@3x.png",
            label: "Input"
          },
          properties: [
            {
              name: "placeholder",
              value: "Username",
              label: "placeholder",
              type: "input",
              inputType: "text",
              linkVariable: true,
              changeableKey: "placeholder",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'attribute'
            },
            {
              name: "inputType",
              value: "text",
              label: "Type",
              type: "select",
              inputType: "text",
              linkVariable: false,
              changeableKey: "inputType",
              id: objId,
              from: "rightSideBar",
              options: ["text", "email", "number", "password"],
              propType: 'attribute'
            },
            {
              name: "font-size",
              value: null,
              label: "font-size",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "fontSize",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'style',
              cssClass: ".input-" + objId + ".mat-form-field.mat-form-field"
            },
            {
              name: "font-color",
              value: null,
              label: "Font color",
              type: "select",
              inputType: "text",
              linkVariable: false,
              changeableKey: "fontColor",
              id: objId,
              from: "rightSideBar",
              options: ['#cecece', '#000', '#fff', '#454545'],
              propType: 'style',
              cssClass: ".input-" + objId + ".mat-form-field.mat-form-field"
            },
            {
              name: "width",
              value: null,
              label: "width",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "width",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'style',
              cssClass: ".input-" + objId + ".mat-form-field.mat-form-field"
            },
            {
              name: "color",
              value: null,
              label: "Background",
              type: "select",
              inputType: "text",
              linkVariable: false,
              changeableKey: "color",
              id: objId,
              from: "rightSideBar",
              options: ['#cecece', '#000', '#fff', '#454545'],
              propType: 'style',
              cssClass: ".input-" + objId + ".mat-form-field.mat-form-field"
            },
            {
              name: "border-radius",
              value: null,
              label: "Border-radius",
              type: "input",
              inputType: "number",
              linkVariable: false,
              changeableKey: "borderRadius",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'style',
              cssClass: ".input-" + objId + ".mat-form-field.mat-form-field"
            },
            {
              name: "on-key-down",
              value: null,
              label: "On key down",
              type: "select",
              inputType: "text",
              linkVariable: false,
              changeableKey: "onKeyDown",
              id: objId,
              from: "rightSideBar",
              options: ['func1', 'func2', 'func3', 'func4'],
              propType: 'event'
            },
            {
              name: "on-key-up",
              value: null,
              label: "On key up",
              type: "select",
              inputType: "text",
              linkVariable: false,
              changeableKey: "onKeyUp",
              id: objId,
              from: "rightSideBar",
              options: ['func1', 'func2', 'func3', 'func4'],
              propType: 'event'
            },
            {
              name: "customId",
              value: null,
              label: "Id",
              type: "input",
              inputType: "text",
              linkVariable: false,
              changeableKey: "customId",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'attribute'
            },
            {
              name: "customName",
              value: splitControlScriptStr[0],
              label: "Name",
              type: "input",
              inputType: "text",
              linkVariable: false,
              changeableKey: "customName",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'attribute'
            },
            {
              name: "customLabel",
              value: null,
              label: "mat-label",
              type: "input",
              inputType: "text",
              linkVariable: false,
              changeableKey: "customLabel",
              id: objId,
              from: "rightSideBar",
              readonly: false,
              propType: 'attribute'
            }
          ],
          accessibility:[
            {
              name: "ariaLabel",
              value: null,
              label: "Aria Label",
              type: "input",
              inputType: "text",
              linkVariable: true,
              changeableKey: "ariaLabel",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: "ariaFrom",
              variable: {
                variableType:"",
                variableData: "",
                apiUrl: "",
                requestType: "",
                variableName: "",
                serviceName: "",
                methodName: "",
                parameter: ""
              }
            },
            {
              name: "ariaLabelledby",
              value: null,
              label: "Aria Labelledby",
              type: "input",
              inputType: "text",
              linkVariable: true,
              changeableKey: "ariaLabelledby",
              id: objId,
              from: "rightSideBar",
              options: [],
              propType: "ariaFrom",
              variable: {
                variableType:"",
                variableData: "",
                apiUrl: "",
                requestType: "",
                variableName: "",
                serviceName: "",
                methodName: "",
                parameter: ""
              }
            },
           
          ]
        });
      }
    }
    console.log('draggedd array control >> >> ', draggedArray)
    return draggedArray;
  }

  removeControlFromDraggedArray(draggedArray, removeControlName) {
    for (let j = 0; j < draggedArray.length; j++) {
      if (draggedArray[j].type === 'grid' || draggedArray[j].type === 'gridTile' || draggedArray[j].type === 'form') {
        draggedArray[j].value = this.removeControlFromDraggedArray(draggedArray[j].value, removeControlName);
      }
      if ((draggedArray[j].formControl || (draggedArray[j].type + draggedArray[j].id)) === removeControlName) {
        draggedArray = draggedArray.filter((item) => {
          return item.formControl !== removeControlName;
        })
      }
    }
    return draggedArray
  }
  simpleCssProps={
    'marginStyle':['margin','marginLeft','marginRight','marginTop','marginBottom'],
    'paddingStyle':['padding','paddingTop','paddingRight','paddingLeft','paddingBottom'],
    'sizeStyle':['height','width','minHeight','maxHeight','minWidth','maxWidth'],
    'textStyle':['fontSize','fontStyle','textAlign','fontFamily','fontColor','fontWeight'],
    'backStyle':['background','backgroundcolor','backgroundposition','backgroundimage','backgroundrepeat','backgroundattachment','backgroundsize'],
    'generalStyle':['style','display','cursor','overflow','class'],
    'borderStyle':['border','borderWidth','borderColor','borderRadius'],
    'style':['style']};

  simpleEventProps={
    'generalEvent':[],
    'keyboardEvent':['onKeyUp','onKeyDown','onKeyPress'],
    'mouseEvent':['onClick','onDbClick','onMouseDown','onMouseMove','onMouseOut','onMouseOver','onMouseUp','onMouseWheel'],
    'formEvent':['onSearch','onSelect','onBlur','onInputChange','onFocus','onInput','oncontextmenu','oninvalid'],
    'dragEvent':['onDrag', 'onDragEnd', 'onDragEnter', 'onDragLeave', 'onDragOver', 'onDragStart', 'onDragDrop', 'onScroll'],
    'clipboardEvent':['onCopy', 'onCut', 'onPaste']
  };
  flexList = [
  'fxFlexFill',
  'fxFlexFillXs',
  'fxFlexFillSm',
  'fxFlexFillMd',
  'fxFlexFillLg',
  'fxFlexFillXl',
  'fxFlexFillLtSm',
  'fxFlexFillLtMd',
  'fxFlexFillLtLg',
  'fxFlexFillLtXl',
  'fxFlexFillGtXs',
  'fxFlexFillGtSm',
  'fxFlexFillGtMd',
  'fxFlexFillGtLg',
  'fxFlex',
  'fxFlexXs',
  'fxFlexSm',
  'fxFlexMd',
  'fxFlexLg',
  'fxFlexXl',
  'fxFlexLtSm',
  'fxFlexLtMd',
  'fxFlexLtLg',
  'fxFlexLtXl',
  'fxFlexGtXs',
  'fxFlexGtSm',
  'fxFlexGtMd',
  'fxFlexGtLg',
  'fxFlexOrder',
  'fxFlexOrderXs',
  'fxFlexOrderSm',
  'fxFlexOrderMd',
  'fxFlexOrderLg',
  'fxFlexOrderXl',
  'fxFlexOrderLtSm',
  'fxFlexOrderLtMd',
  'fxFlexOrderLtLg',
  'fxFlexOrderLtXl',
  'fxFlexOrderGtXs',
  'fxFlexOrderGtSm',
  'fxFlexOrderGtMd',
  'fxFlexOrderGtLg',
  'fxFlexOffset',
  'fxFlexOffsetXs',
  'fxFlexOffsetSm',
  'fxFlexOffsetMd',
  'fxFlexOffsetLg',
  'fxFlexOffsetXl',
  'fxFlexOffsetLtSm',
  'fxFlexOffsetLtMd',
  'fxFlexOffsetLtLg',
  'fxFlexOffsetLtXl',
  'fxFlexOffsetGtXs',
  'fxFlexOffsetGtSm',
  'fxFlexOffsetGtMd',
  'fxFlexOffsetGtLg',
  'fxFlexAlign',
  'fxFlexAlignXs',
  'fxFlexAlignSm',
  'fxFlexAlignMd',
  'fxFlexAlignLg',
  'fxFlexAlignXl',
  'fxFlexAlignLtSm',
  'fxFlexAlignLtMd',
  'fxFlexAlignLtLg',
  'fxFlexAlignLtXl',
  'fxFlexAlignGtXs',
  'fxFlexAlignGtSm',
  'fxFlexAlignGtMd',
  'fxFlexAlignGtLg',
]
  simpleFlexChildProps = {
    'containerfxFlexFillStyle': [
      'fxFlexFill',
      'fxFlexFillXs',
      'fxFlexFillSm',
      'fxFlexFillMd',
      'fxFlexFillLg',
      'fxFlexFillXl',
      'fxFlexFillLtSm',
      'fxFlexFillLtMd',
      'fxFlexFillLtLg',
      'fxFlexFillLtXl',
      'fxFlexFillGtXs',
      'fxFlexFillGtSm',
      'fxFlexFillGtMd',
      'fxFlexFillGtLg',
    ] ,
    'containerfxFlexStyle': [
      'fxFlex',
      'fxFlexXs',
      'fxFlexSm',
      'fxFlexMd',
      'fxFlexLg',
      'fxFlexXl',
      'fxFlexLtSm',
      'fxFlexLtMd',
      'fxFlexLtLg',
      'fxFlexLtXl',
      'fxFlexGtXs',
      'fxFlexGtSm',
      'fxFlexGtMd',
      'fxFlexGtLg',
    ] ,
    'containerfxFlexOrderStyle': [
      'fxFlexOrder',
      'fxFlexOrderXs',
      'fxFlexOrderSm',
      'fxFlexOrderMd',
      'fxFlexOrderLg',
      'fxFlexOrderXl',
      'fxFlexOrderLtSm',
      'fxFlexOrderLtMd',
      'fxFlexOrderLtLg',
      'fxFlexOrderLtXl',
      'fxFlexOrderGtXs',
      'fxFlexOrderGtSm',
      'fxFlexOrderGtMd',
      'fxFlexOrderGtLg',
    ] ,
    'containerfxFlexOffsetStyle': [
      'fxFlexOffset',
      'fxFlexOffsetXs',
      'fxFlexOffsetSm',
      'fxFlexOffsetMd',
      'fxFlexOffsetLg',
      'fxFlexOffsetXl',
      'fxFlexOffsetLtSm',
      'fxFlexOffsetLtMd',
      'fxFlexOffsetLtLg',
      'fxFlexOffsetLtXl',
      'fxFlexOffsetGtXs',
      'fxFlexOffsetGtSm',
      'fxFlexOffsetGtMd',
      'fxFlexOffsetGtLg',
    ] ,
    'containerfxFlexAlignStyle': [
      'fxFlexAlign',
      'fxFlexAlignXs',
      'fxFlexAlignSm',
      'fxFlexAlignMd',
      'fxFlexAlignLg',
      'fxFlexAlignXl',
      'fxFlexAlignLtSm',
      'fxFlexAlignLtMd',
      'fxFlexAlignLtLg',
      'fxFlexAlignLtXl',
      'fxFlexAlignGtXs',
      'fxFlexAlignGtSm',
      'fxFlexAlignGtMd',
      'fxFlexAlignGtLg',
    ] 
  };
  simpleGlobalProps = {
    'globalProp':['dataAttr','dataValue','ngIF','customId','customName','customLabel','forForm','dir','title','hidden','accessKey','dataAttr','dataValue','dirname','lang','translate','tabindex', 'spellcheck']
  }
    cssProps={
      'marginStyle':['margin','marginLeft','marginRight','marginTop','marginBottom'],
      'paddingStyle':['padding','paddingTop','paddingRight','paddingLeft','paddingBottom'],
      'sizeStyle':['height','width','minHeight','maxHeight','minWidth','maxWidth'],
      'textStyle':['fontSize','fontStyle','textAlign','fontFamily','fontColor','fontWeight'],
      'backStyle':['background','backgroundcolor','backgroundposition','backgroundimage','backgroundrepeat','backgroundattachment','backgroundsize'],
      'generalStyle':['style','display','cursor','overflow'],
      'borderStyle':['border','borderWidth','borderColor','borderRadius'],
  };

  updateTagsList(field,i,key){
    let top=[];
    if(field.type==="chiplist"){
      let optionss=[];
      let obj=ChipListWidget.getChipListObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.objectType=="simple"){
          field.properties[i]['options'].forEach(element => {
            if(!(['ChipAutocomplete','ChipInput'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.objectType=="input"){
          field.properties[i]['options'].forEach(element => {
            if(!(['ChipAutocomplete'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.objectType=="autocomplete"){
          optionss=field.properties[i]['options'];
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0].options=optionss;
        }
    }
    else if(field.type==="datePicker"){
      let optionss=[]
      let obj=DatePickerWidget.getDatePickerObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.pickerOrRange=="datePicker"){
          field.properties[i]['options'].forEach(element => {
            if(!(['DateRangePicker','InputStart','InputEnd'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.pickerOrRange=="dateRangePicker"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Datepicker','Input'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="card"){
      let optionss=[]
      let obj=CardWidget.getCardObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.headerOrGroup=="header"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Group','GroupImage','InputEnd'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.headerOrGroup=="group"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Header','Avatar','CardImage'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="sideNav"){
      let optionss=[]
      let obj=sideNavWidget.getSideNavObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.sideNavOrDrawer=="sideNav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Drawer','DrawerLeft','DrawerRight','DrawerContent'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='SideNav';
          field.tagGlobal='SideNav';
          field.tagStyle='SideNav';
          field.tagEvent='SideNav';
        }
        if(field.sideNavOrDrawer=="drawer"){
          field.properties[i]['options'].forEach(element => {
            if(!(['SideNav','SideNavLeft','SideNavRight','SideNavContent'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='Drawer';
          field.tagGlobal='Drawer';
          field.tagStyle='Drawer';
          field.tagEvent='Drawer';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="tabGroup"){
      let optionss=[]
      let obj=tabGroupWidget.getTabGroupObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.tabOrNav=="tabGroup"){
          field.properties[i]['options'].forEach(element => {
            if(!(['TabNav'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='TabGroup';
          field.tagGlobal='TabGroup';
          field.tagStyle='TabGroup';
          field.tagEvent='TabGroup';
        }
        if(field.tabOrNav=="tabNav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['TabGroup'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='TabNav';
          field.tagGlobal='TabNav';
          field.tagStyle='TabNav';
          field.tagEvent='TabNav';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="tab"){
      let optionss=[]
      let obj=tabWidget.getTabObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey==key).options;
      field.properties[i].options=opt;
        if(field.childType=="tab"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Anchor'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='MatTab';
          field.tagGlobal='MatTab';
          field.tagStyle='MatTab';
          field.tagEvent='MatTab';
        }
        if(field.childType=="nav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['MatTab'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='Anchor';
          field.tagGlobal='Anchor';
          field.tagStyle='Anchor';
          field.tagEvent='Anchor';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else{
      top[0]=field.properties[i];
    }
    if(top.length){
      return top[0];
    }
  }
  updateTagsListFlex(field,i){
    let top=[];
    if(field.type==="chiplist"){
      let optionss=[];
      let obj=ChipListWidget.getChipListObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.objectType=="simple"){
          field.properties[i]['options'].forEach(element => {
            if(!(['ChipAutocomplete','ChipInput'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.objectType=="input"){
          field.properties[i]['options'].forEach(element => {
            if(!(['ChipAutocomplete'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.objectType=="autocomplete"){
          optionss=field.properties[i]['options'];
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0].options=optionss;
        }
    }
    else if(field.type==="datePicker"){
      let optionss=[]
      let obj=DatePickerWidget.getDatePickerObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.pickerOrRange=="datePicker"){
          field.properties[i]['options'].forEach(element => {
            if(!(['DateRangePicker','InputStart','InputEnd'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.pickerOrRange=="dateRangePicker"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Datepicker','Input'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="card"){
      let optionss=[]
      let obj=CardWidget.getCardObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.headerOrGroup=="header"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Group','GroupImage','InputEnd'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(field.headerOrGroup=="group"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Header','Avatar','CardImage'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="sideNav"){
      let optionss=[]
      let obj=sideNavWidget.getSideNavObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.sideNavOrDrawer=="sideNav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Drawer','DrawerLeft','DrawerRight','DrawerContent'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='SideNav';
          field.tagGlobal='SideNav';
          field.tagStyle='SideNav';
          field.tagEvent='SideNav';
          field.tagFlex='SideNav';
        }
        if(field.sideNavOrDrawer=="drawer"){
          field.properties[i]['options'].forEach(element => {
            if(!(['SideNav','SideNavLeft','SideNavRight','SideNavContent'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='Drawer';
          field.tagGlobal='Drawer';
          field.tagStyle='Drawer';
          field.tagEvent='Drawer';
          field.tagFlex='Drawer';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="tabGroup"){
      let optionss=[]
      let obj=tabGroupWidget.getTabGroupObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.tabOrNav=="tabGroup"){
          field.properties[i]['options'].forEach(element => {
            if(!(['TabNav'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='TabGroup';
          field.tagGlobal='TabGroup';
          field.tagStyle='TabGroup';
          field.tagEvent='TabGroup';
          field.tagFlex='TabGroup';
        }
        if(field.tabOrNav=="tabNav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['TabGroup'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='TabNav';
          field.tagFlex='TabNav';
          field.tagGlobal='TabNav';
          field.tagStyle='TabNav';
          field.tagEvent='TabNav';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else if(field.type==="tab"){
      let optionss=[]
      let obj=tabWidget.getTabObj(field.id);
      let opt= obj.properties.find(prop=>prop.changeableKey=='tagFlex').options;
      field.properties[i].options=opt;
        if(field.childType=="tab"){
          field.properties[i]['options'].forEach(element => {
            if(!(['Anchor'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='MatTab';
          field.tagFlex='MatTab';
          field.tagGlobal='MatTab';
          field.tagStyle='MatTab';
          field.tagEvent='MatTab';
        }
        if(field.childType=="nav"){
          field.properties[i]['options'].forEach(element => {
            if(!(['MatTab'].includes(element.tagLabel))){
                optionss.push(element);
            }
          });
          field.properties[i].value='Anchor';
          field.tagFlex='Anchor';
          field.tagGlobal='Anchor';
          field.tagStyle='Anchor';
          field.tagEvent='Anchor';
        }
        if(optionss.length>0){
          top[0]=field.properties[i];
          top[0]['options']=optionss;
        }
    }
    else{
      top[0]=field.properties[i];
    }
    if(top.length){
      return top[0];
    }
  }
}