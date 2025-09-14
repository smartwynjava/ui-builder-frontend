import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { FieldConfig, Viewport } from '../../field.interface';
import { ServiceService } from '../../../provider/service.service';
import { PROPERTY_TYPES } from 'src/app/provider/materialDataObj';
import { VariableService } from 'src/app/components/sidebar/left-tabbed-side-bar/variables-tab/variable.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ObjectUtilService } from 'src/app/provider/utils/object-util.service';
import { TableProcessorService } from 'src/app/provider/data/extTable/table-processor.service';
import { WidgetsCustomStylingService } from 'src/app/provider/widgets-custom-styling.service';
import { BreakpointStylesUtilService } from 'src/app/provider/breakpoint-styles-util.service';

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
  pageData: any = {};
  variableList:any=[];
  customStyle: any;
  customStyleRadioGroup: any;
  viewport: Viewport;

  constructor(
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    private variableService: VariableService,
    private tableProcessor: TableProcessorService,
    private customStylingService: WidgetsCustomStylingService,
    private breakpointStyleUtil: BreakpointStylesUtilService
  ) {
    if(!environment.library){
      this.service.currentPageDataForNotes.subscribe((pageData:any) => {
        this.pageData=pageData.pageData;
      });
      // this.variableService.getVariablesByPageId(this.service.currentPageData.pid || this.pageData?.pid).subscribe(res=>{
      //   this.variableList=res;
      // })
    }
   }

  ngOnInit() {
    if(!environment.library){
      this.service.currentDraggedArray.subscribe(success => {
        this.mainDraggedArray = success;
      });
      this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
        if(field){
          this.selectedField = field.field;
        }
      })
    }
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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
    else if (this.tableProcessor.checkParentIsTable(field)) {
      let mainDraggedArray = this.tableProcessor.changeVal(this.mainDraggedArray, event?.value, field);
      this.service.draggedArray.next(mainDraggedArray);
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
    
    this.setStylesBasedOnViewPort(this.field, this.viewport);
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

  evaluate(item, expression){
    try {
      let evalExp = eval(expression);
      if(evalExp){
        expression = evalExp;
      }
    } catch {
    }
    return expression;
}

  
  setStylesBasedOnViewPort(field: FieldConfig, viewport: Viewport) {
    let tags = this.service.getTagsArr(field.type);
    tags.forEach(tag => {
      let stylesToLoad: any = this.breakpointStyleUtil.getSpecificBreakpointStyles(field, tag.tagName, viewport);
      if (tag.tagName == '') {
        this['customStyle'] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', true);
      }
      else {
        this['customStyle' + tag.tagName] = this.customStylingService.setStylesMainWidget(stylesToLoad, '', false)
      }
    })
  }


  setSelectedViewport(viewport: Viewport) {
    this.viewport = viewport;
    if (this.field) {
      this.setStylesBasedOnViewPort(this.field, this.viewport);
    }
  }
}
