import { Component, Input, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, Inject  } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Observable, ReplaySubject } from 'rxjs';
import { mapTo, takeUntil, tap } from 'rxjs/operators';
import { FieldConfig } from 'src/app/angularMaterial/field.interface';
import { ControlService } from 'src/app/provider/control.service';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { CodeExportService } from './code-export.service';
import { PageService } from 'src/app/provider/page.service';
import { ProjectService } from '../home/project.service';

@Component({
  selector: 'app-code-export',
  templateUrl: './code-export.component.html',
  styleUrls: ['./code-export.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CodeExportComponent implements OnInit {
  isSaveDisabled: boolean = true;
  serviceList;
  themeList;
  items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  selectedComponents: any[] = [];
  displayList: any[] = [];
  form: UntypedFormGroup;
  @Input() pages: string[];
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  pageList: any[];
  pagesArray: any[];
  paramData: any;
  currentPage;
  customComponent: any;
  pageListCopy: any = [];
  currPage: any;
  serviceStr = '';
  draggedArray: any;
  selectedData: any[] = [];
  pageName: string[] = [];
  checkPage: boolean = false;
  style: any;
  selectedProject: any;
  constructor(
    public dialogRef: MatDialogRef<CodeExportComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private activatedRoute: ActivatedRoute,
    private endPoints: EndPoints,
    private service: ServiceService,
    private controlService: ControlService,
    private fb: UntypedFormBuilder,
    private cdRef: ChangeDetectorRef,
    private codeExportService: CodeExportService,
    private pageService: PageService,
    private projectService: ProjectService,
  ) { 
    this.getPageList();
  }
  ngOnInit(): void {
  }
  getServiceList(event) {
    this.serviceList = this.createServiceStr(event);
    this.changeExportState();
  }
  getThemeList(event) {
    this.themeList = this.createThemeStr(event);
    this.changeExportState();
  }
  getStyle(event) {
    this.style = event;
    this.changeExportState();
  }
  onSelectionChange(event) {
    this.selectedComponents = event;
    this.changeExportState();
  }
  onNoClick(): void {
    this.dialogRef.close("cancel");
  }
  exportCode() {
    this.projectService.getProject(this.data.paramId).subscribe(res => {
      let data = {
        components: this.selectedComponents,
        service: this.serviceList,
        theme: this.themeList?.__zone_symbol__value,
        style: this.style,
        projectData: res
      }
      this.dialogRef.close(data);
    });
  }
  onClick(event, data) {
    this.currentPage = data;
  }
 
  getPageList() {
    this.pageService.getPagesByProjectId(this.data.paramId).subscribe(res => {
      this.pageList = res;
      res.forEach(element => {
        element.pid=element.id;
      });
      this.pageList.forEach(element => {
        element.pid=element.id;
      });
      this.cdRef.detectChanges();
    })
  }
  getPageDetails(data) {
    this.displayList = data.source._value;
    this.checkPage = false; 
    this.changeExportState();
    for (let i = 0; i < data.source._value.length; i++){
      this.getselectedPageData(data.source._value[i], data);
    }
  }
  changeExportState() {
    if (
      (this.displayList && this.displayList.length > 0) ||
      (this.serviceList && this.serviceList.length > 0) ||
      this.style === true ||
      (this.themeList && this.themeList.__zone_symbol__state !== true) ||
      (this.themeList && this.themeList.__zone_symbol__state == true && this.themeList.__zone_symbol__value.length > 0
        )
    ) {
      this.isSaveDisabled = false;
    } else {
      this.isSaveDisabled = true;
    }
  }
  removeDependancy(data, allPages) {
    for (const obj of this.pageList) {
      if (obj.hasOwnProperty('hasDependency')) {
        obj['hasDependency'] = obj['hasDependency'].filter((dep: string) =>
          allPages.every((page: any) => !page.pageName.includes(dep))
        );
      }
    }
    this.cdRef.detectChanges();
  }
  getselectedPageData(page, allPages) {
    this.controlService.getControlsByPageId(page.pid).pipe(takeUntil(this.destroyed$)).subscribe(res => {
      if (res.length) {
        const data = res[0].controlDescription;
        this.draggedArray = JSON.parse(data);
        this.selectedData.push(this.draggedArray); 
        this.checkPage = this.checkNestedPage(this.draggedArray, page.pageName);
        this.removeDependancy(page, allPages.source._value);
      } 
    }, error => {
      this.draggedArray = [];
    });
  }
  addDependency(dependency, page) {
    for (let i = 0; i < this.pageList.length; i++){
      if (this.pageList[i].pageName === page) {
        if (this.pageList[i].hasDependency) {
          this.pageList[i]["hasDependency"].push(dependency);
        }
        else {
          this.pageList[i]["hasDependency"] = [];
          this.pageList[i]["hasDependency"].push(dependency);
        }
      }
    }
  }
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }
  checkNestedPage(data, pageName) {
    data.forEach((item: any) => {
      if (item.value && item.value.length > 0) {
        this.checkValue(item.value, pageName);
      }
      if (item.pageName) {
        this.addDependency(item.pageName, pageName);
      }
    })
    return this.checkPage;
  }
  checkValue(data, pageName) {
    let result = false;
    for (let i = 0; i < data.length; i++) {
      if (data[i].value && data[i].value.length > 0) {
        this.checkValue(data[i].value, pageName)
      }
      if (data[i].pageName) {
        this.pageName.push(data[i].pageName);
        this.checkPage = true;
        this.addDependency(data[i].pageName, pageName);
      }
    }
  }
  getCodeStrings(result) {
    var variable = '';
    var str = '';
    for (let i = 0; i < result.length; i++){
      if (result[i].variable) {
        variable=variable + result[i].variable
      }
      if (result[i].string) {
        str=str + result[i].string
      }
    }
    return { variable: variable, string: str };
  }
  
  createServiceStr(serviceList) {
    let list: any[] = [];
    for (var i = 0; i < serviceList.length; i++) {
      var code = '';
      let functionList: any[] = [];
      let variable = '';
      let codeStr = '';
      let result = this.codeExportService.createRestApiStr(serviceList[i].functions);
      let res= this.getCodeStrings(result);
      functionList.push(res);
      let result2 = this.codeExportService.createFunctionStr(serviceList[i].functions, serviceList[i].name);
      let res2 = this.getCodeStrings(result2);
      functionList.push(res2);
      for (let i = 0; i < functionList.length; i++){
        if (functionList[i].variable) {
          variable = variable + functionList[i].variable;
        }
        if (functionList[i].string) {
          codeStr = codeStr + functionList[i].string;
        }
      }
      let strFinal = { string: codeStr, variable: variable };
      code = this.codeExportService.codeGeneration(strFinal, serviceList[i].name, serviceList[i].functions);
      let listDetail = { string: code, name: serviceList[i].name };
      list.push(listDetail);
    }
    return list;
  }
  async createThemeStr(themeList) {
    let result;
    let selectedThemeList: any[] = [];
    for (let i = 0; i < themeList.length; i++){
      result = await this.codeExportService.getThemeStr(themeList[i]);
      let obj = { string: result , name: themeList[i].name, id: themeList[i].id };
      selectedThemeList.push(obj);
    }
    return selectedThemeList;
  }
}
