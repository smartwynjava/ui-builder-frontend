import { Component, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl, UntypedFormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NgxSpinnerService } from 'ngx-spinner';
import { PropertiesService } from 'src/app/provider/data/properties.service';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { WidgetUtilsService } from 'src/app/provider/widget-utils.service';

@Component({
  selector: 'app-properties-renderer',
  templateUrl: './properties-renderer.component.html',
  styleUrls: ['./properties-renderer.component.scss']
})
export class PropertiesRendererComponent implements OnInit {
  form: UntypedFormGroup = new UntypedFormGroup({
    extField: new UntypedFormControl('')
  });
  formGroupMap;
  selectedField;
  propPanels;
  variableBindValue;
  currentPropPanels;
  selectiveProperty=[];
  updateField = new EventEmitter();
  /**
   * data{
   *  name:"column1",
   *  props:[],
   *  value:[],
   *  panels:[],
   *  propsToAdd:[],
   *  index:0,
   *  arrayName:columns/children
   *  advpanelType:''
   *  functionArray
   * }
   */
  data;
  constructor(private dialogRef: MatDialogRef<PropertiesRendererComponent>,
    @Inject(MAT_DIALOG_DATA) data,
    public service: ServiceService,
    private fb: UntypedFormBuilder,
    private endPoints: EndPoints,
    private SpinnerService: NgxSpinnerService,
    public propService: PropertiesService,
    private widgetUtilsService: WidgetUtilsService,
  ) { 
      this.data = data;
      this.service.currentSelectedField.subscribe((field: any) => {
        if(this.service.selectedField){
          this.selectedField = this.service.selectedField;
        }
      })
      this.createFormForProps();
      // this.currentPropPanels=[];
      if(this.data.panels && this.data.panels.length>0){
        this.data.props.forEach((prop,i) => {
          if(prop.propType=='selectiveProperty'+this.data.advpanelType){
            this.selectiveProperty.push(prop);
          }
          this.currentPropPanels=this.getPanels(prop);
          // this.currentPropPanels=this.getPanels(prop);
        });
        this.propPanels = JSON.parse(JSON.stringify(this.currentPropPanels));
      }
    }

  ngOnInit(): void {
    this.form = this.createControl();
    this.dialogRef.updatePosition({ top: `6%`,
    left: `58%`});
  }
  getPanels(prop){
    let panels = this.data.panels
    if(this.selectedField.type==="agGrid"){
      if(panels.find(panel=>panel.propType==prop.propType) ){
        if(this.selectedField?.enterpriseOrNot==='Community' && !prop.enterprise){
          panels.find(panel=>panel.propType==prop.propType).value.push(prop);
        }
        else if(this.selectedField?.enterpriseOrNot==='Enterprise'){
          panels.find(panel=>panel.propType==prop.propType).value.push(prop);
        }
      }
      else{
        panels.find(panel=>panel.propType==prop.propType)?.value.push(prop);
      }
    }
    else{
      let flexIndex=panels.findIndex(panel=>panel.flexPanel)
      if(flexIndex>-1){
        let proptypes = panels[flexIndex].propTypes;
        if(proptypes && proptypes.includes(prop.propType)){
          panels[flexIndex].value[prop.propType].push(prop);
        }
      }
      if(['Icon','IconSuffix','IconPrefix','IconToggle','IconButton','IconStep','PostIconButton'].includes(this.data.advpanelType)){
        panels.forEach(panel => {
          if(['fontSet'+this.data.advpanelType,'fontIcon'+this.data.advpanelType].includes(prop.changeableKey) && this.selectedField['iconType'+this.data.advpanelType]==='fontGlyph' && panel.propType===prop.propType){
            panel.value.push(prop);
          }
          else if(['fontSet'+this.data.advpanelType,'icon'+this.data.advpanelType].includes(prop.changeableKey) && this.selectedField['iconType'+this.data.advpanelType]==='fontLigature' && panel.propType===prop.propType){
            panel.value.push(prop);
          }
          else if(['svgIcon'+this.data.advpanelType].includes(prop.changeableKey) && this.selectedField['iconType'+this.data.advpanelType]==='svgIcon' && panel.propType===prop.propType){
            panel.value.push(prop);
          }
          else if(!['fontSet'+this.data.advpanelType,'fontIcon'+this.data.advpanelType,'icon'+this.data.advpanelType,'svgIcon'+this.data.advpanelType].includes(prop.changeableKey) && panel.propType===prop.propType){
            panel.value.push(prop);
          }
        });
      }
      else{
        if(panels.find(panel=>panel.propType==prop.propType) ){
          panels.find(panel=>panel.propType==prop.propType)?.value.push(prop);
        }
      }     
    }
    return panels;
  }
  checkEmpty(panel){
    if(panel.propTypes.length<0){
      return true;
    }
    for(let i=0;i<panel.propTypes.length;i++){
      let proptype = panel.propTypes[i];
      if(panel.value[proptype].length>0){
        return false;
      }
    }
    return true;
  }
  attachVariable(event){
    // let i = this.data.props?.findIndex(p=>p.changeableKey===event.field.changeableKey);
    // this.data.props[i]=event.field;
    this.updateField.emit(event.field);
  }
  returnVariableBindValue(event){
    let i = this.data.props?.findIndex(p=>p.changeableKey===event.field.changeableKey);
    event.setVBValue(this.service.getVariableBindValueAgGrid(this.data.props[i]));

  }
  clearVariableBinding(field){
    this.updateField.emit(field);
  }
  setProperty(prop){
    let i = this.data.props?.findIndex(p=>p.changeableKey===prop.changeableKey);
    this.data.props[i]=prop;
    this.updateField.emit(this.data.props[i]);
  }
  setPropertyNested(event){//secondlevel //parent is coldef
    let i = this.data.props?.findIndex(p=>p.changeableKey==='children');
    let secIndex = this.data.props[i].columnDefs[event.index]?this.data.props[i].columnDefs[event.index].extendedProps?.findIndex(p=>p.changeableKey===event.prop.changeableKey):-1;
    if(secIndex>=0){
      this.data.props[i].columnDefs[event.index].extendedProps[secIndex]=event.prop;
    }
    this.setProperty(this.data.props[i]);
  }
  changeNestedAdvancedProp(event){
    let i = this.data.props?.findIndex(p=>p.changeableKey==='children');
    this.setProperty(this.data.props[i]);
  }
  removeField(event){
    let i = this.data.props?.findIndex(p=>p.changeableKey==='children');
    // let secIndex = this.data.props[i].columnDefs[event.index].extendedProps?.findIndex(p=>p.changeableKey===event.prop.changeableKey);
    // this.data.props[i].columnDefs[event.index].extendedProps.splice(secIndex,1);
    this.setProperty(this.data.props[i]);
  }
  onSearch(value:string){
    if(value===""){
      this.currentPropPanels=JSON.parse(JSON.stringify(this.propPanels));
    }   
    this.currentPropPanels=this.filterPanels(JSON.parse(JSON.stringify(this.propPanels)),value.toLowerCase());

  }
  filterPanels(panels,value){
    let p=panels
    p.forEach(panel=>{
      panel.value = panel.value.filter(prop=>prop.label.toLowerCase().includes(value));
    })
    return p;
  }
  close(data){
    this.dialogRef.close(data);
  }
  createControl() {
    const group = this.fb.group({});
    if(this.data){
      const control = this.fb.control(this.data.value);
      group.addControl(this.data.name, control);
    }
    return group;
  }
  createFormForProps(){
    if(this.data && this.data.props){
      const group = this.fb.group({});
      this.data.props.forEach((prop,index) => {
        let value = prop.type == "imgSource" ? this.widgetUtilsService.getImgSourceFormCtrlValue(prop) : prop.value;
        const control = this.fb.control(value);
        group.addControl(prop.name, control);
      })
      this.formGroupMap=group;
    }
    // return group;
  }


}
