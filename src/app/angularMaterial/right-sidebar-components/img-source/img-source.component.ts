import { Component, forwardRef, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ImageAsset } from 'src/app/models/AssetsModals';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from '../../../provider/service.service';
import { FieldConfig } from '../../field.interface';
import { AttachAssetComponent } from '../attach-asset/attach-asset.component';
interface Output{
  type: string;
  url: string;
  fileData?: ImageAsset;
}
@Component({
  selector: 'app-img-source',
  templateUrl: './img-source.component.html',
  styleUrls: ['./img-source.component.scss']
})
export class ImgSourceComponent implements OnInit {
  field: FieldConfig;
  group: FormGroup;
  inputControl: FormControl = new FormControl({ value: null, disabled: false }, []);
  selectControl: FormControl = new FormControl(
    { value: 'Url', disabled: false },
    []
  );
  paramData;
  selectedProject;
  urlOrAsset: string = "Url";
  selectOptions: string[] = ['Asset','Url'];
  mainDraggedArray: FieldConfig[] = [];
  selectedField: FieldConfig;
  selectedAsset: ImageAsset;
  urlField;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);

  constructor(private service: ServiceService,
    private matDialog: MatDialog,
    private endPoints: EndPoints
    ) { }

  ngOnInit(): void {
    this.service.currentDraggedArray.subscribe(success => {
      this.mainDraggedArray = success;
    });
    this.service.currentSelectedField.pipe(takeUntil(this.destroyed$)).subscribe((field: any) => {
      if(field){
        this.selectedField = field.field;
      }
    });
    this.getParamData();
    this.selectControl.valueChanges.subscribe(val=>{
      this.urlOrAsset = val;
    })
    this.inputControl.valueChanges.subscribe(url=>{
      this.processOutput(url);
    });
    if(this.field){
      this.selectControl.setValue(!this.field?.value?.type ? 'Url' : this.field?.value?.type);
      if(this.field?.value?.type==="Url"){
        this.inputControl.setValue(this.field?.value?.url);
      }
      else if(this.field?.value?.type==="Asset" && this.field?.value?.url?.length > 0){
        this.selectedAsset = this.field?.value?.fileData;
      }
      this.urlField = { ...this.field };
      this.urlField['type'] = "input";
      this.urlField['label'] = "Url";
      this.urlField['isImageSource'] = true;
    }
  }
  attachAsset(){
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.id = "attach-asset-component";
    dialogConfig.width = "50%";
    dialogConfig.height = "50%";
    dialogConfig.maxWidth = "100%"
    dialogConfig.data = {
      selectedAsset: this.selectedAsset,
      projectId: this.selectedProject?.id?.toString()
    };
    const modalDialog = this.matDialog.open(AttachAssetComponent, dialogConfig);
    modalDialog.afterClosed().subscribe(res=>{
      if(res){
        this.selectedAsset = res;
        this.processOutput(this.selectedAsset);
      }
    })
  }
  async processOutput(output){
    let outputUrl: Output;
    if(this.urlOrAsset === 'Url'){
      outputUrl = { 
        type:"Url",
        url:output
      };
    }
    if(this.urlOrAsset === 'Asset'){
      outputUrl = { 
        type:"Asset",
        url:output.path,
        fileData: output
      };
    }
    await this.service.changeValFromPropertyTab(this.mainDraggedArray, outputUrl, this.field);
    this.service.draggedArray.next(this.mainDraggedArray);
  }

  conditionalValidator(predicate: any, validator: any) {
    return (formControl: any) => {
      if (!formControl.parent) {
        return null;
      }
      if (predicate()) {
        return validator(formControl);
      }
      return null;
    };
  }
  setField(field: FieldConfig){
    if (field?.params) {
      this.paramData = field.params;
      delete field.params;
    }
    this.field = field;
    this.selectControl.setValue(!this.field?.value?.type ? 'Url' : this.field?.value?.type);
    if(this.field?.source?.type==="Url"){
      this.inputControl.setValue(this.field?.source?.url);
    }
    else{
      this.selectedAsset = this.field?.value?.fileData;
    }
  }
  setGroup(group: FormGroup) {
    this.group = group;
  }
  getParamData() {
    this.getProjectData(this.paramData);
  }
  getProjectData(param) {
    this.service.getApi(this.endPoints.endPointObj.getProjectDetail + param.id, 1).subscribe(success => {
      if (success.status === 200) {
        this.selectedProject = success.body;
      }
    });
  }
  async removeSelectedAsset(){
    this.selectedAsset = null;
    let outputUrl: Output;
    outputUrl = { 
      type:"Asset",
      url:'',
      fileData:{}
    };
    await this.service.changeValFromPropertyTab(this.mainDraggedArray, outputUrl, this.field);
    this.service.draggedArray.next(this.mainDraggedArray);
  }
  
}
