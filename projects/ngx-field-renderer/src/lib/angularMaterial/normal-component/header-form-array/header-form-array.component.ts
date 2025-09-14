import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormArray, UntypedFormControl } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { defaultVariableData } from '../../../provider/data/attributes.service';
import { PROPERTY_TYPES } from '../../../provider/materialDataObj';
import { ServiceService } from '../../../provider/service.service';
import { AttchVariableModalComponent } from '../../../shared/components/attch-variable-modal/attch-variable-modal.component';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-header-form-array',
  templateUrl: './header-form-array.component.html',
  styleUrls: ['./header-form-array.component.scss']
})
export class HeaderFormArrayComponent implements OnInit {
  field: FieldConfig;
  group: UntypedFormGroup;
  items: any;
  mainDraggedArray: any = [];
  currentPageInfo: any;
  variableBind:any='';
  show: boolean=true;
  constructor(public service: ServiceService,
    public matDialog: MatDialog,) {
      this.service.currentPageDataForNotes.subscribe(success => {
        this.currentPageInfo = success;
      });
     }

  ngOnInit(): void {
   
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.items = this.group.get(this.field.arrayName) as UntypedFormArray
  }

  chnageValue(field) {
  
    const valueArray = [];
    this.group.value[field.arrayName].forEach(item => {
      if (item['columnArrayHeader']) {
        valueArray.push(item['columnArrayHeader']);
      }
    });
    if (field.grid) {
      this.service.manageControlProperty(this.mainDraggedArray, field, valueArray);
      // ======================= grid ==========================
      return;
    }
    this.changeValFromPropertyTab(valueArray, field);
  }

  changeValFromPropertyTab(event, field) {
    if (field.from !== "rightSideBar") {
      return;
    }
    let element;
    this.mainDraggedArray.forEach(element2 => {
      if (element2.id === field.id) {
        element = {...element2};
        element[field.changeableKey] = event;
        // element['bindKeyHeader'] = this.group.get(this.field.arrayName).value;
        element['bindKeyHeader']=[];
        element['bindKeyHeader'].push(this.fakeField.value);
        
        const propIndex = element.properties.findIndex(
          x => x.name === field.name
        );
        if (propIndex >= 0) {
          element.properties[propIndex]["value"] = this.group.get(this.field.arrayName).value;
        }
      }
    });
    if (element) {
      let index=this.mainDraggedArray.findIndex(arr=>arr.id===element.id);
      this.mainDraggedArray[index]=element;
    }
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  remove(field, i) {
    this.items = this.group.get(field.arrayName) as UntypedFormArray;
    this.items.removeAt(i);
    this.chnageValue(field);
  }
  add(field) {
    this.items = this.group.get(field.arrayName) as UntypedFormArray;
    // this.items.push(field)
    this.items.push(this.createNewForm());
    this.chnageValue(field);
  }
  private createNewForm(): UntypedFormGroup {
    return new UntypedFormGroup({
      'columnArrayHeader': new UntypedFormControl(''),
      'matHeaderRowDefSticky': new UntypedFormControl('')
    })
  }
  fakeField={
    name: "fakeField",
    value: [],
    label: "fakeField",
    linkVariable: true,
    type: "input",
    inputType: "text",
    name1:"",
    changeableKey: "fakeField",
    id: "objId12323",
    from: "rightSideBar",
    readonly: true,
    formArray: false,
    propType: "attribute",
    variable:{...defaultVariableData}
  }
  connectVariable(item) {
    if (!this.currentPageInfo.pageData) {
      this.service.openSnackBar('Please add a page first!', 'close');
    }
    this.fakeField.value=[];
    this.fakeField.id = this.field.id;
    this.fakeField.variable=defaultVariableData;
    this.openModal({valueOrCheck: 'input', property: this.fakeField},item);
  }
  openModal(data,item) {
    const dialogConfig = new MatDialogConfig();
    // The user can't close the dialog by clicking outside its body
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-variable-modal-component";
    dialogConfig.width = "70%";
    dialogConfig.height = "80%";
    dialogConfig.position =  {top: '5%'}
    dialogConfig.data ={ valueOrCheck: data.valueOrCheck, property: data.property};
    // https://material.angular.io/components/dialog/overview
    const modalDialog = this.matDialog.open(AttchVariableModalComponent, dialogConfig);
    modalDialog.afterClosed().subscribe(res=>{
      this.clearAndLoadVariableBind(item);
      this.show=true;
    })
  }

  clearBinding(item){
    this.show=true;
      this.field.readonly=true;
      item.value['columnArrayHeader']="";
      this.fakeField.name1="";
      this.fakeField.value=[];
      this.fakeField.variable=defaultVariableData;
      // this.clearAndLoadVariableBind(item);
    

  }
  clearAndLoadVariableBind(item) {
    item.value['columnArrayHeader']=this.fakeField.name1;
    this.chnageValue(this.field);
  }
  
}
