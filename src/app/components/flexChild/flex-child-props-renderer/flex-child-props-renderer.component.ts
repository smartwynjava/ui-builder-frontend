import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';

@Component({
  selector: 'app-flex-child-props-renderer',
  templateUrl: './flex-child-props-renderer.component.html',
  styleUrls: ['./flex-child-props-renderer.component.scss']
})
export class FlexChildPropsRendererComponent implements OnInit {
  @Input() flexArray;
  selector;
  flexArrayExpanded=[];
  form;
  expand=false;
  constructor(private fb: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.selector = this.flexArray[0];
    this.createForm();
  }
  addfurtherProps(){
    if(this.flexArrayExpanded?.length>0){
      this.flexArrayExpanded=[];
      this.expand=false;
    }
    else{
      for(let i=1; i<this.flexArray.length;i++){
        this.flexArrayExpanded.push(this.flexArray[i]);
      }
      this.expand=true;
    }
  }
  createForm(){
    if(this.flexArray && this.flexArray.length>0){
      const group = this.fb.group({});
      this.flexArray.forEach((prop,index) => {
        // if(( field.propType !== undefined && field.propType.includes('fxFlex'))){
        //     const control = this.fb.control(field.value);
        //     group.addControl(field.changeableKey, control);
           
        //   }
        //   else{
        //     const control = this.fb.control(field.value);
        //     group.addControl(field.name, control);
        //   }
        const control = this.fb.control(prop.value);
        group.addControl(prop.changeableKey, control);
      })
      this.form=group;
    }
    // return group;
  }
  
}
