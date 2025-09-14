import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { ServiceService } from 'src/app/provider/service.service';
import { PropertiesRendererComponent } from 'src/app/shared/components/properties-renderer/properties-renderer.component';
import { FieldConfig } from '../../field.interface';
import { PageService } from 'src/app/provider/page.service';

@Component({
  selector: 'app-props-arr',
  templateUrl: './props-arr.component.html',
  styleUrls: ['./props-arr.component.scss']
})
export class PropsArrComponent implements OnInit {
  field: FieldConfig;
  group: UntypedFormGroup;
  currentPageInfo;
  selectedField;
  mainDraggedArray;
  functionsArray;
  propsToAdd;
  formGroupMap=new Map();
  index;
  getNestedOutput;
  removeField;
  changeNestedAdvancedProp;
  advField;
  constructor(
    public service: ServiceService,
    public matDialog: MatDialog,
    private fb: UntypedFormBuilder,
    private pageService: PageService,
  ) {
    this.service.currentPageDataForNotes.subscribe(success => {
      this.currentPageInfo = success;
    });
  }

  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.pageService.getFunctionsByPageId(this.currentPageInfo.pageData.pid).then(res=>{
      this.functionsArray=res;
    })
    console.log('?dialogsOpened>',this.matDialog.openDialogs);
    // this.service.currentSelectedTab.subscribe(tab => {
    //   this.matDialog.closeAll();
    // });
  }
  getAdvancedField(extendedProps,index){
    return extendedProps.filter(prop=>{
      if(prop.changeableKey==="advanced"){
        prop.index = index;
        return prop;
      }
    })[0];
  }
  add(field) {
    // let props=[...this.propService.getColDefProps(field.id)];
    this.propsToAdd.forEach(prop=>{
      prop['id'] = field.id;
      if(prop.functype){
        if(this.functionsArray)
        prop.options = this.functionsArray;
      }
    })
    let extendedProps = [];
    extendedProps = JSON.parse(JSON.stringify([...this.propsToAdd]));
    let indexx = field.columnDefs.length+1;
    let name = field.arrayName+indexx;
    field.columnDefs.push({
      type:field.type,
      name: name,
      extendedProps :extendedProps
    })
    this.field=field;

  }
  remove(field, i) {
    field.columnDefs.splice(i,1);
    if(this.field.arrayName!=='children'){
      let coldefs = this.service.constructColumnDefObject(this.field)
      this.service.updateDraggedArrayAndSetColDefs(this.mainDraggedArray,this.field,coldefs);
      this.service.draggedArray.next(this.mainDraggedArray);
    }
    else{
      this.removeField.emit({index:this.index,prop:field});
    }
  }
  
  openExtendedProps(extProps,index){
     /**
   * data{
   *  name:"column1",
   *  props:[],
   *  value:[],
   *  panels:[],
   *  propsToAdd:[],
   *  index:0,
   *  arrayName:children/columns
   * }
   */
    let panels = agGridWidget.getColumnDefPanels();
    this.index=index;
    index=index+1;
    this.propsToAdd.forEach(prop=>{
      prop['id'] = this.field.id;
      if(prop.functype){
        if(this.functionsArray)
        prop.options = this.functionsArray;
      }
    });

    let name=this.field.arrayName+index;
    let dataToPass={
      name:name,
      index:this.index,
      props: extProps,
      value:[],
      panels:panels,
      propsToAdd: this.propsToAdd,
      arrayName:this.field.arrayName
    }
    this.openPropertiesRendererModal(dataToPass);
 
  }
  changeAdvancedProp(event){
    if(this.field.columnDefs?.length>0)
    {
      let secIndex = this.field.columnDefs[event.index]?.extendedProps?.findIndex(p=>p.changeableKey==='advanced');
      if(secIndex>=0){
        this.field.columnDefs[event.index].extendedProps[secIndex].value=event.value;
        if(!event.value){
          this.field.columnDefs[event.index].extendedProps[secIndex].controls=[];
        }
      }
    }
    if(this.field.arrayName!=='children'){
    let coldefs = this.service.constructColumnDefObject(this.field,true)
    this.service.updateDraggedArrayAndSetColDefs(this.mainDraggedArray,this.field,coldefs);
    this.service.draggedArray.next(this.mainDraggedArray);
    }
    else{
      this.changeNestedAdvancedProp.emit(event);

    }
  }
  openPropertiesRendererModal(dataToPass) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.data = dataToPass;
    dialogConfig.hasBackdrop = false;
    dialogConfig.width = "19%";
    dialogConfig.height = "85%";
    dialogConfig.panelClass = 'custom-dialog-container';
    const dialogRef = this.matDialog.open(PropertiesRendererComponent, dialogConfig);
    dialogRef.componentInstance.updateField.subscribe((field) => {
      if(field){
        if(this.field.arrayName!=='children'){
          let childIndex = this.field.columnDefs[this.index].extendedProps.findIndex(prop=>prop.changeableKey==field.changeableKey);
          this.field.columnDefs[this.index].extendedProps[childIndex]=field;
          let coldefs = this.service.constructColumnDefObject(this.field,true);
          this.service.updateDraggedArrayAndSetColDefs(this.mainDraggedArray,this.field,coldefs);
          this.service.draggedArray.next(this.mainDraggedArray);
        }
        else{
          this.getNestedOutput.emit({index:this.index,prop:field});
        }
      }
    });
    if(this.matDialog.openDialogs.length>1){
      let lastIndex = this.matDialog.openDialogs.length-1;
      this.matDialog.openDialogs.forEach((dialog,i)=>{
        if(lastIndex!==i){
          dialog.addPanelClass(['cdk-visually-hidden','hide']);
        }
      })
    }
  }
  
  setField(field){
    this.field = field;
   
    this.pageService.getFunctionsByPageId(this.currentPageInfo.pageData.pid).then(res=>{
      this.functionsArray=res;
    })
  }
 
  setpropsToAdd(propsToAdd){
    this.propsToAdd = propsToAdd;
  }

  createControl(data) {
    const group = this.fb.group({});
    if(data){
      const control = this.fb.control(data.value);
      group.addControl(data.name, control);
    }
    return group;
  }
}
