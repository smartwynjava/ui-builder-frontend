import { Component, Input, OnInit } from '@angular/core';
import { FieldConfig } from '../../../../angularMaterial/field.interface';
import { WidgetService } from '../../../../provider/materialDataObj';
import { ServiceService } from '../../../../provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-widgets-tab',
  templateUrl: './widgets-tab.component.html',
  styleUrls: ['./widgets-tab.component.scss']
})
export class WidgetsTabComponent implements OnInit {
  data: FieldConfig[] = [];
  formFieldArray: FieldConfig[] = [];
  othersArray: FieldConfig[] = [];
  layoutArray: FieldConfig[] = [];
  fxLayoutArray: FieldConfig[] = [];
  textArray: FieldConfig[] = [];
  selectedFormFieldArray: FieldConfig[]=[];
  selectedOthersArray: FieldConfig[]=[];
  selectedLayoutArray: FieldConfig[]=[];
  selectedfxLayoutArray: FieldConfig[]=[];
  selectedTextArray: FieldConfig[]=[];
  selectedPages=[];
  @Input() pagesArray:any;

  searchValue:any;
 
  constructor(
    public widgetService: WidgetService,
    private service: ServiceService,
    private activatedRoute: ActivatedRoute,
  ) { 

  }

  ngOnInit() {
    let finalData = [];
    let materialData = [];
    
    this.widgetService.widgetList$.subscribe((matData: FieldConfig[]) => {
      this.data = matData;
      materialData = matData;
      this.formFieldArray = [];
      this.othersArray = [];
      this.layoutArray = [];
      this.textArray = [];
      this.data.sort( (a, b) => a.sideBarToolData.label.localeCompare(b.sideBarToolData.label));

      this.data.forEach(element => {
        if (element.formField && element.type!=='flexLayout') {
          this.formFieldArray.push(element);
          this.selectedFormFieldArray.push(element);
        }
        else if (element.type==='flexLayout' && element.structure){
          this.layoutArray.push(element);
          this.selectedLayoutArray.push(element);
        }
        else if ((element.type==='flexLayout' && element.formField)){
          this.layoutArray.unshift(element);
          this.selectedLayoutArray.unshift(element);
        }
        else if (element.textWidgets){
          this.textArray.push(element);
          this.selectedTextArray.push(element);
        }
        else {
          this.othersArray.push(element);
          this.selectedOthersArray.push(element);
        }
      });
    });
    this.service.currentSelectedField.subscribe((success: any) => {
      finalData = [];
      if (success && success.field) {
        
        if (success.field.type === 'form') {
          for (let i = 0; i < this.data.length; i++) {
            if (this.data[i].formField) {
              finalData.push(this.data[i])
            }
          }
          this.data = finalData;
        }
      } else {
        this.data = materialData;
      }
    });

  }
  searchWidgets(searchValue){
    this.formFieldArray= this.selectedFormFieldArray.filter(item => {
      return item.sideBarToolData.label.toLowerCase().includes(searchValue.toLowerCase());
    });
    this.othersArray = this.selectedOthersArray.filter(item => {
      return item.sideBarToolData.label.toLowerCase().includes(searchValue.toLowerCase());
    });
    this.layoutArray = this.selectedLayoutArray.filter(item => {
      return item.sideBarToolData.label.toLowerCase().includes(searchValue.toLowerCase());
    });
    this.textArray = this.selectedTextArray.filter(item => {
      return item.sideBarToolData.label.toLowerCase().includes(searchValue.toLowerCase());
    });
    this.pagesArray = this.selectedPages.filter(item => {
      return item.sideBarToolData.label.toLowerCase().includes(searchValue.toLowerCase());
    });
  }
}
