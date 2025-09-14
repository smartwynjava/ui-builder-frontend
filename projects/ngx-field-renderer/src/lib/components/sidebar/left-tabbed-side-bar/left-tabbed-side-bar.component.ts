import { Component, Input, OnInit } from '@angular/core';
import { take } from 'rxjs/operators';
import {FieldConfig} from '../../../angularMaterial/field.interface';
import { ServiceService } from '../../../provider/service.service';
import { NestedTreeControl } from "@angular/cdk/tree";
import { MatTreeNestedDataSource } from "@angular/material/tree";
import { ActivatedRoute } from '@angular/router';
import { AttributeService, defaultVariableData, GlobalAttributeName } from '../../../provider/data/attributes.service';
import { resolve } from 'dns';
import { StyleService } from '../../../provider/data/styles.service';
import { PageEvent } from '@angular/material/paginator';

declare var $: any;

@Component({
  selector: 'app-left-tabbed-side-bar',
  templateUrl: './left-tabbed-side-bar.component.html',
  styleUrls: ['./left-tabbed-side-bar.component.scss']
})
export class LeftTabbedSideBarComponent implements OnInit {
  @Input() selectedProject: any;

  currentPageData: any;
  pageItem: any;
  treeControl = new NestedTreeControl<FieldConfig>(node => node.value?.filter(child => {
    return !child.subTag || node[this.subTagMapping[child.type]]
  }));
  subTagMapping = {
    cardHeader: "addHeader",
    cardFooter: "addFooter",
    cardContent: "addContent",
    cardAction: "addAction",
    cardGroup: "addGroup",
  }
  dataSource = new MatTreeNestedDataSource<FieldConfig>();
  currentSelectedNodeValue: any;
  selectNodeError: any;
  pagesArray:any=[];
  pageList=[];
  properties=[];
  globalAttributes = [
    GlobalAttributeName.CUSTOM_ID,
    GlobalAttributeName.TITLE, GlobalAttributeName.HIDDEN,
    GlobalAttributeName.DIR, GlobalAttributeName.DRAGGABLE,
    GlobalAttributeName.ACCESS_KEY,
    GlobalAttributeName.DATA_ATTR, GlobalAttributeName.DATA_VALUE,
    GlobalAttributeName.STYLE, GlobalAttributeName.TABINDEX,
    GlobalAttributeName.AUTOFOCUS,
    GlobalAttributeName.DIRNAME,
    GlobalAttributeName.FORM,GlobalAttributeName.LANG,
    GlobalAttributeName.TRANSLATE, GlobalAttributeName.CONTENTEDITABLE,
  ];
  defaultValues = [];
  constructor(private service: ServiceService,
    private activatedRoute: ActivatedRoute,
    private attributeService : AttributeService,
    private styleService :  StyleService) {}

  getPages($event){
    this.pageList=[];
    this.pagesArray=[];
    this.pageList=$event;
    let currentPage;
    this.service.currentPageDataForNotes.subscribe(
    res=>{
      currentPage=res.pageData
    });
    this.pageList?.forEach(async page => {
    
      if(page.pid !== currentPage.pid){  
      
        page['sideBarToolData']= {
          image: "insert_drive_file",
          label: page.pageName
        };

        page['id']=new Date().getTime();
        page['type']='page';
        this.defaultValues[GlobalAttributeName.CUSTOM_ID]=page.id;
        page = {...page,...this.attributeService.getObjectKeysForAttributes(this.globalAttributes, this.defaultValues)} 
        const globalAttributesObjectArray = this.attributeService.getGlobalAttributes(this.globalAttributes, page.id);
        await this.getVariableList(page);
        page.inputs=this.pageInputs;
        page.outputs=this.pageOutputs;
        page.properties=[];
        page.properties=[...page.properties,...globalAttributesObjectArray,...(this.styleService.getStyles(page.id, ".page-", "",'') || [])];
        ["properties"].forEach(prop=>{
          page[prop]?.forEach(element => {
            if(element.changeableKey==="minHeight"){
              element.value="100";
              page['minHeight']="100";
            }
            else if(element.changeableKey==="minWidth"){
              element.value="250";
              page['minWidth']="250";
            }          
            element.variable={...defaultVariableData};
          });
        });
        this.pagesArray.push(page);
      }
    });
  }

  findRefPage(controls: any, pid: any, pagesArray: any,page) {
    //finding control
    controls.forEach(control => {
      if(control.type==="page" && control.pid === pid){
        let index = pagesArray?.findIndex(p=>p.pid===page.pid);
        if(index>=0) pagesArray.splice(index,1);
      }
      else if(control.type==="page"){
        this.getControls(control.pid).then(res=>{
          this.findRefPage(res,pid,pagesArray,page);
        })
      }
    });
        
  }
 
  getControls(pid){
    return new Promise((resolve,reject)=>{

      // this.service.getApi(this.endPoints.endPointObj.getControls + pid, 1).toPromise().then(success => {
      //   if (success.status === 200) {
      //     if (success.body.length) {           
      //      let control = JSON.parse(success.body[0].controlDescription);
      //      resolve(control);
      //     }
      //   }
      // })
    })
  }
    
  
  variableList:any = [];
  pageInputs=[];
  pageOutputs=[];
  async getVariableList(pageData) {
    if (!pageData) {
      return;
    }
  //  await this.service.getApi(this.endPoints.endPointObj.getPageVariable + pageData.pid, 1).toPromise().then(success => {
  //     if (success.status === 200) {
  //       this.variableList = success.body;
  //       this.pageInputs=this.getInputsFromVariableList(pageData);
  //       this.pageOutputs = this.getOutputsFromVariableList(pageData);
  //     } else {
  //       this.variableList = [];
  //     }
  //   }, error => {
  //     this.variableList = [];
  //   });
  }
  getOutputsFromVariableList(page: any) {
    let props=[];
    if(this.variableList && this.variableList.length>0){
      
      let prop={};
      this.variableList.forEach(variable => {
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
          
          props.push(prop);
        }
      });

    }
    return props;
  }
  getInputsFromVariableList(page): any[] {
    let props=[];
    if(this.variableList && this.variableList.length>0){
      
      let prop={};
      this.variableList.forEach(variable => {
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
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
              propType: "pageInputs",
              variable:{...defaultVariableData},
              list:false
            }
          }
          props.push(prop);
        }
      });

    }
    return props;
  }

  isChild(i: number, node: FieldConfig){
    if(!Array.isArray(node.value)){
      return true;
    }
    return Array.isArray(node.value) && node.value.length > 0;
  };

  isArray = (_: number, node: any) => {
    return Array.isArray(node.value);
  };

  ngOnInit() {
    this.loadjs();
    this.service.draggedArray.subscribe(darray => {
      this.dataSource.data = darray;
    });
  }

  onOutlineNodeClick(field) {
    if(!field.subTag) {
      this.service.currentSelectedField.pipe(take(1)).subscribe(success => {
        const previousField = success ? success.field : undefined;
        if (previousField) {
          if (previousField['id'] === field['id']) {
            return;
          }
          previousField['isNodeSelected'] = false;
        }
        field.isNodeSelected = true;
        this.service.selectedTab.next('property');
        this.service.draggedArrayMouseDownElement = field;
        this.service.selectedField.next({ field });
        this.service.draggedArray.next(this.dataSource.data);
      });
    }
  }

  loadjs() {
    $(() => {
      $('[data-toggle="tooltip"]').tooltip();
    });
  }

}
