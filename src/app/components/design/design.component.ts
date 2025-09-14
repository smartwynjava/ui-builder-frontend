import { Component, AfterViewInit, OnInit, ElementRef, ViewChild, Input, OnDestroy, ChangeDetectorRef, AfterViewChecked, HostListener, NgZone } from "@angular/core";
import { ComponentConfig, FieldConfig, VariableNode, Viewport } from "../../angularMaterial/field.interface";
import { UntypedFormGroup, UntypedFormBuilder, UntypedFormArray, Validators } from "@angular/forms";
import { ServiceService } from "../../provider/service.service";
import { BehaviorSubject, Observable, ReplaySubject, combineLatest, forkJoin, from, of, throwError } from 'rxjs';
import { catchError, concatMap, filter, finalize, map, switchMap, take, takeUntil, tap } from 'rxjs/operators';
import hljs from "highlight.js";
import { EndPoints } from '../../provider/endPoints';
import { MatTreeNestedDataSource } from '@angular/material/tree';
import { NestedTreeControl } from '@angular/cdk/tree';
import { NgxPrettifyService } from '@smartcodelab/ngx-prettify';
import { ManageControls } from 'src/app/provider/manageControlsApi';
import { NgxDndEvent } from 'src/app/model/ngx-dnd.model';
import { ResizeEvent } from 'angular-resizable-element';
import { MonacoEditorConstructionOptions, MonacoEditorLoaderService, MonacoStandaloneCodeEditor } from '@materia-ui/ngx-monaco-editor';
import { ActivatedRoute } from '@angular/router';
import { StyleService } from 'src/app/provider/data/styles.service';
import { FxFLexFillClass } from "src/app/provider/fxFlexFillClass";
import { MatDialog, MatDialogConfig } from "@angular/material/dialog";
import { PreviewDialogBoxComponent } from "../preview-dialog-box/preview-dialog-box.component";
import { NgxSpinnerService } from "ngx-spinner";
import { MatMenuTrigger } from "@angular/material/menu";
import { WidgetService } from "src/app/provider/materialDataObj";
import { constants } from "src/app/models/constants";
import { PropertiesService } from "src/app/provider/data/properties.service";
import { ProjectService } from "../home/project.service";
import { HeadingEnum } from "src/app/provider/data/headings/headings";
import { ControlService } from "src/app/provider/control.service";
import { ThemeService } from "src/app/provider/theme.service";
import { ObjectUtilService } from "src/app/provider/utils/object-util.service";
import { ScriptGeneratorService } from "src/app/provider/code-generator/script-generator/script-generator.service";
import { StringUtilService } from "src/app/provider/utils/string-util.service";
import { JsonUtilService } from "src/app/provider/utils/json-util.service";
import { TableUtilService } from "src/app/angularMaterial/extTable/column-definition-panel/services/table-util.service";
import { DomSanitizer } from "@angular/platform-browser";
import { AttachedComponentScriptGenerator } from "src/app/provider/code-generator/script-generator/component-attached-script-generator.service";
import * as JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { AngularService } from "../sidebar/left-tabbed-side-bar/services-tab/angular.service";
import { FunctionsService } from "../sidebar/left-tabbed-side-bar/services-tab/functions/functions.service";
import { OuterTagCssHandlerService } from "src/app/provider/outer-tag-css-handler.service";
import { GenerateCssService } from "src/app/provider/generate-css.service";
import { ViewportService } from "../sidebar/right-sidebar/viewport.service";
import { ParseCssService } from "src/app/provider/parse-css.service";
import { idGeneratorService } from "src/app/provider/utils/id-generator.service";
import { CodeExportService } from "../code-export/code-export.service";
import { TreeWidget } from "src/app/provider/data/mat-tree/tree";
import { TwoWayBindingService } from "src/app/provider/two-way-binding/two-way-binding.service";
import { GlobalStylesOverlayPanelService } from "src/app/provider/global-styles-overlay-panel.service";

declare var prettier;
declare var prettierPlugins;

declare var Sass;
declare var $: any;
interface ComponentData {
  name: string;
  cssContent: string;
  scriptContent: string;
  htmlContent: string;
  serviceVariables?: any;
  globalCssContent: string;
}
@Component({
  selector: 'app-design',
  templateUrl: './design.component.html',
  styleUrls: ['./design.component.scss']
})
export class DesignComponent implements OnInit, AfterViewInit, AfterViewChecked, OnDestroy {
  @ViewChild('workarea', { static: true }) workarea: ElementRef;
  @Input() fields: FieldConfig[] = [];
  private scriptQueue = new BehaviorSubject<number>(0);
  draggedArray: FieldConfig[] = [];
  form: UntypedFormGroup;
  fileData: any = {};
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  pageData: any = {};
  treeControl = new NestedTreeControl<VariableNode>(node => node.children);
  dataSource = new MatTreeNestedDataSource<any>();
  dataSourceData: any = false;
  variableList: any = [];
  addVariableForm: UntypedFormGroup;
  currentDropResult: NgxDndEvent<FieldConfig>;
  selectedVariable: any = null;
  htmlData: any = '';
  selectedApiResponse: any = false;
  selectedApiData: any = [];
  cssData: any = '';
  globalCssData: any = '';
  scriptData: any = '';
  serviceFileList: any = [];
  methodList: any = [];
  parameterList: any = [];
  parameter: UntypedFormArray;
  serviceKeyValue: UntypedFormArray;
  selectNodeError = { error: false, msg: '' };
  currentSelectedNodeValue: any;
  selectedField: any = null;
  selectedFieldId: any = null;
  formControlStr: any = '';
  outComeForm: UntypedFormGroup;
  outComeList: UntypedFormArray;
  vportheight: any;
  vportwidth: any;
  zoomcanvas: string;
  zoom: any;
  workareawidth: any;
  pagefound = true;
  selectedtab: any = 'design';
  storeScript = '';
  currentPageData: any;
  zoomOptions = [25, 50, 75, 100, 125, 150, 175, 200, 300, 400];
  paramData: any;
  pageFormControl: any = ['input', 'checkbox', 'select', 'textArea', 'datePicker', 'chiplist', 'toggle', 'autoComplete', 'radioButton', 'toggle'];
  selectedProject: any;
  exportComponents: any[] = [];
  currentPage: any;
  sourcePretty: any;
  themeList: any[] = [];
  
  getWidgetWithDefaultConfig(draggedArray: FieldConfig[], dropResult: NgxDndEvent<FieldConfig>) {
    const newObj = this.widgetService.getWidgetWithDefaultConfig(dropResult.value.type
    );
    const index = draggedArray.findIndex(e => e.id === dropResult.value.id);
    if (index > -1) {
      draggedArray.splice(index, 1, newObj)
      dropResult.value = newObj;
    }
  }
  openPreviewModal() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.id = "preview-component";
    dialogConfig.width = "94%";
    dialogConfig.height = "94%";
    dialogConfig.maxWidth = "100%"
    dialogConfig.data = {
      viewport: this.selectedViewPort,
      projectId: this.selectedProject?.id
    };
    // dialogConfig.position =  {top: '5%'};
    const modalDialog = this.matDialog.open(PreviewDialogBoxComponent, dialogConfig);
    modalDialog.afterClosed().subscribe(res => {
   
    })
  }
  editorOptionsHtml: MonacoEditorConstructionOptions = {
    theme: 'vs-dark',
    language: 'html',
    automaticLayout: true,
    formatOnType: true,
    autoIndent: 'advanced'
  };
  editorOptionsJS: MonacoEditorConstructionOptions = {
    theme: 'vs-dark',
    language: 'typescript',
    automaticLayout: true,
    formatOnType: true,
    autoIndent: 'advanced'
  };
  editorOptionsCSS: MonacoEditorConstructionOptions = {
    theme: 'vs-dark',
    language: 'scss',
    automaticLayout: true,
    formatOnType: true,
    autoIndent: 'advanced'
  };
  editorOptionsGlobalCss: MonacoEditorConstructionOptions = {
    theme: 'vs-dark',
    language: 'scss',
    automaticLayout: true,
    formatOnType: true,
    autoIndent: 'advanced'
  };
  
  htmlEditor: MonacoStandaloneCodeEditor;
  cssEditor: MonacoStandaloneCodeEditor;
  globalCssEditor: MonacoStandaloneCodeEditor;
  scriptEditor: MonacoStandaloneCodeEditor;

  codeModified = {
    html: false,
    css: false,
    script: false,
    globalCss: false
  }
  
  resize: any = {};
  selectedControl: any = {};

  
  applyFxFlexFillMap: any = {};

  
  variableList1: any = [];
  pageProps = [];
  selectedViewPort: Viewport;
  allViewports: Viewport[];

  noViews = false;
  viewsFetched = false;

  constructor(
    public service: ServiceService,
    public objectUtilService: ObjectUtilService,
    public propService: PropertiesService,
    private SpinnerService: NgxSpinnerService,
    public widgetService: WidgetService,
    private fb: UntypedFormBuilder,
    private endPoints: EndPoints,
    public prettifier: NgxPrettifyService,
    private cd: ChangeDetectorRef,
    private manageControl: ManageControls,
    private activatedRoute: ActivatedRoute,
    private monacoLoaderService: MonacoEditorLoaderService,
    private styleService: StyleService,
    private fxFlexFillClass: FxFLexFillClass,
    private matDialog: MatDialog,
    private projectService: ProjectService,
    private controlService: ControlService,
    private themeService: ThemeService,
    private scriptGeneratorService: ScriptGeneratorService,
    private stringUtilService: StringUtilService,
    private jsonUtilService: JsonUtilService,
    private tableUtil: TableUtilService,
    private sanitizer: DomSanitizer,
    private zone: NgZone,
    private attachedComponentScriptGeneratorService: AttachedComponentScriptGenerator,
    private angularService: AngularService,
    private functionService: FunctionsService,
    public outerTagCssHandler: OuterTagCssHandlerService,
    private cssGenerator: GenerateCssService,
    private viewportService: ViewportService,
    private parseCssService: ParseCssService,
    private treeWidget: TreeWidget,
    private idGenerator: idGeneratorService,
    private codeExportService: CodeExportService,
    private twoWayBindingService: TwoWayBindingService,
    private globalStylesOverlayPanelService: GlobalStylesOverlayPanelService
  ) {
    this.getParamData();
    window.scrollTo(0, 0);
    this.themeService.getAllFonts().subscribe(font => {
      let googleFonts = font?.items;
      googleFonts.forEach(font => {
        if (font) {
          this.styleService.applyFontFamily(font.family);
        }
      });
    });
  }

  hasChild = (_: number, node: any) => !!node.children && node.children.length > 0;
  dndClass = {};
  setdndClass(field) {
    //{'dnd-item':true,'fxflexfillClass': applyFxFlexFillMap[field.id]}
    this.dndClass['dnd-item'] = true;
    this.dndClass['fxflexfillClass'] = this.applyFxFlexFillMap[field.id]
    if (field.class !== '') {
      this.dndClass[field.class] = true;
    }
    else {
      this.dndClass[field.class] = false;
    }
    return this.dndClass;
  }
  menuX: number = 0
  menuY: number = 0

  @ViewChild(MatMenuTrigger, { static: false }) menu: MatMenuTrigger;
  
 
  onTriggerContextMenu(event: any) {
      
    event.preventDefault();
    this.menuX = event.offsetX;
    this.menuY = event.offsetY;
    this.menu.closeMenu() // close existing menu first.
    this.menu.openMenu()

  }
  closeAllMenu() {
    
    this.menu.closeMenu() // close existing menu first.

  }
  
  container(field) {
    if (field) {
      if (['tree', 'flexLayout', 'grid', 'card', 'sideNav', 'accordion', 'toolbar', 'matExpansionPanel', 'tab', 'form', 'tabGroup', 'stepper', 'page', 'matList'].includes(field.type)) {
        return true;
      }
      else {
        return false
      }
    }
  }
  addView() {
    
  }
  ngOnInit() {
    this.service.currentProjectPagesList
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {
        this.noViews = success.length == 0;
        this.viewsFetched = true;
        this.getParamData();
      });
    this.getParamData();
    this.setOutComeForm();
    this.form = this.createControl(this.draggedArray);
    this.service.draggedArray.pipe(takeUntil(this.destroyed$)).subscribe(arr => {
      this.form = this.createControl(arr);
    });
    this.getCurrentPageData();
    this.getSavedDraggedArray();
    this.service.deleteMenu.subscribe((event) => {
      this.onRightClick(event, this.selectedField)
    })
    this.viewportService.allViewportList.subscribe(res => {
      this.allViewports = res;  
    })
    this.createCss();
    this.addVariableFormFunc();
    this.getGlobalStyle();
    this.service.selectedFieldSubject.pipe(takeUntil(this.destroyed$)).subscribe(selectedField => {
      this.selectedField = this.service.selectedField;
      this.resize = {};
      this.selectedControl = {};
      if (this.selectedField) {
        this.resize[this.selectedField.id] = true;
        this.selectedControl[this.selectedField.id] = true;
      }
    });

    this.monacoLoaderService.isMonacoLoaded$.pipe(
      filter(isLoaded => isLoaded),
      take(1),
    ).subscribe(() => {
      // here, we retrieve monaco-editor instance
      monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
        diagnosticCodesToIgnore: [1219, 2792]
      });
    });

    this.service.generateCompData.pipe(takeUntil(this.destroyed$)).subscribe(response => {
      if (response) {
        const observables: Observable<ComponentData>[] = response.components.map((component, index) => {
          return this.controlService.getControlsByPageId(component.pid).pipe(
            takeUntil(this.destroyed$),
            concatMap((res: any[]) => {
              if (res.length) {
                let pgData = res[0];
                return this.publishCode(component.pid, pgData).pipe(
                  catchError((error) => {
                    console.error('Observable error:', error);
                    throw error; // Re-throw the error to propagate it up
                  })
                );
              }
              return of(null);
            })
          )
        });
  
        combineLatest(observables).subscribe((res) => {
          this.handleCodeExport(res, response, false)   
        },(error) => {
          console.error('Error in Observable:', error);
        });
        if(response.components.length == 0){
          this.handleCodeExport('', response, true) 
        }
        
      }
    });
  }

  addBoxSizingToCustomTooltipClass(styles){
    const regex = /\.custom-tooltip-class-[a-zA-Z0-9]+/g;
    const matches = styles.match(regex);
    if (matches) {
      matches.forEach(match => {
          styles = styles.replace(match + " {", match + " { box-sizing: border-box;");
      });
  }
    return styles;
  }

  handleCodeExport(res, response, noComp){
    let styleContent = '';
    let themeData = null;
    let state = this.checkObservableArray(res);
    if(response.projectData && response.projectData.globalStyle){
      response.projectData.globalStyle =  this.addBoxSizingToCustomTooltipClass(response.projectData?.globalStyle)
    }
    if (state || noComp) {
      if (response.style === true) {
        if (response.projectData?.themeId) {
          this.getThemebyId(response.projectData?.themeId).subscribe(res1 => {
            const themeImport = `@import "./${res1.name}.scss";\n`;
            styleContent = themeImport + response.projectData?.globalStyle;
            themeData = response.theme;
            this.createZipFile(res, response.service, themeData, styleContent);
            console.log('All publishCode observables completed.');
          });
        } else {
          styleContent = response.projectData?.globalStyle;
          if (response.theme?.length > 0) {
            themeData = response.theme;
          }
          this.createZipFile(res, response.service, themeData, styleContent);
          console.log('All publishCode observables completed.');
        }
      } else {
        themeData = response.theme;
        this.createZipFile(res, response.service, themeData, styleContent);
        console.log('All publishCode observables completed.');
      }
    }
  }

  checkObservableArray(array) {
    for (const item of array) {
      if (item === null) {
        return false;
      }
    }
    return true;
  }

  @HostListener('window:resize', ['$event'])
  getThemebyId(id) {
    return this.service.getApi(
      this.endPoints.endPointObj.editTheme + id,
      1).pipe(
        takeUntil(this.destroyed$),
        map(success => {
          if (success.status === 200 && success.body) {
            return success.body;
          }
        })
    )
  }

  getThemes() {
    return this.service.getApi(
      this.endPoints.endPointObj.getThemeList + localStorage.getItem("id"),
      1
    ).pipe(
      takeUntil(this.destroyed$),
      map(success => {
        if (success.status === 200 && success.body) {
          return success.body.map((t) => {
            return {
              ...t,
              palette: JSON.parse(t.palette),
              fonts: JSON.parse(t.fonts),
              clientId: localStorage.getItem("id"),
              versiono: 11,
            };
          });
        } else {
          return [];
        }
      }),
      catchError(error => of([]))
    );
  }

  async getThemeName(id) {
    return this.getThemes().pipe(
      map(themeList => {
        const selectedTheme = themeList.find(t => t.id === id);
        if (selectedTheme) {
          return `@import "./${selectedTheme.name}.scss";\n`;
        } else {
          return '';
        }
      })
    );
  }
  onResize(event) {
    this.draggedArray?.forEach(element => {
      this.applyFxFlexFillMap[element.id] = this.fxFlexFillClass.matchScreen(element, event.target.innerWidth);
    });
  }
  async createZipFile(data, service, theme?, style?) {
    const zip = new JSZip();
  
    if (data) {
      for (let i = 0; i < data.length; i++) {
        const script = data[i].scriptContent;
        const html = data[i].htmlContent;
        const css = data[i].cssContent;
        const folder = zip.folder(data[i].name);
  
        folder.file(data[i].name + '.ts', script);
        folder.file(data[i].name + '.html', html);
        folder.file(data[i].name + '.scss', css);
      }
    }
  
    if (service) {
      for (let i = 0; i < service.length; i++) {
        const serv = service[i].string;
        const folder = zip.folder(service[i].name);
        folder.file(service[i].name + '.ts', serv);
      }
    }
  
    if (theme || style) {
      const folder = zip.folder('Styles');
      if (theme) {
        for (let i = 0; i < theme.length; i++) {
          const css = theme[i].string;
          folder.file(theme[i].name + '.scss', css);
        }
      }
      if (style) {
        folder.file('styles.scss', style);
      }
    }
  
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, 'UIBuilder.zip');
  }
  getImageUrl() {
    const regex = /url\(['"]?([^'"]+)['"]?\)/i;
    const matches = this.globalCssData.match(regex);

    if (matches && matches.length > 1) {
      const url = matches[1];
      return url;
    }
  }
  getGlobalStyle(check?) {
    this.projectService.getProject(this.paramData.id).subscribe(data => {
      if (data.globalStyle) {
        this.globalCssData = data.globalStyle;
        if (!check) {
          this.applyGlobalStyle();
        }
      }
    })
  }
  async getStyle() {
    return new Promise((resolve, reject) => {
      this.projectService.getProject(this.paramData.id).subscribe(data => {
        if (data.globalStyle) {
          resolve(data.globalStyle);
        } else {
          reject('No global style found');
        }
      }, error => {
        reject(error);
      });
    });
  }
 
  async getParamData() {
    this.activatedRoute.params.subscribe(param => {
      this.paramData = param;
      this.projectService.getProject(parseInt(this.paramData.id)).subscribe(res => {
        this.selectedProject = res;
      });
    });
  }

  ngAfterViewInit() {
    this.workareawidth = this.workarea?.nativeElement?.offsetWidth;
    // this.fullscreen();
  }

  ngAfterViewChecked() {
    // your code to update the model
    this.cd.detectChanges();
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }

  viewport(selectedViewport: Viewport) {
    this.selectedViewPort = selectedViewport;
    if(selectedViewport) {
      this.vportwidth = selectedViewport.width + 'px';
      this.vportheight = selectedViewport.height + 'px';
    }
  }

  get currentZoom(){
    return this.selectedtab === 'design' ? this.zoomcanvas : '100%';
  }
  get currentVportheight(){
    return this.selectedtab === 'design' ? this.vportheight : '100%';
  }
  get currentVportwidth(){
    return this.selectedtab === 'design' ? this.vportwidth : '100%';
  }

  zoomFunc(event) {
    this.zoomcanvas = event.value + '%';
  }

  zoomIn() {
    const z = this.zoomcanvas.substring(0, this.zoomcanvas.length - 1);
    this.zoom = z;
    if (this.zoom < 250) {
      this.zoom = parseInt(this.zoom, 10) + 5;
      this.zoomcanvas = this.zoom + '%';
    }
  }

  zoomOut() {
    const z = this.zoomcanvas.substring(0, this.zoomcanvas.length - 1);
    this.zoom = z;
    if (this.zoom > 30) {
      this.zoom = parseInt(this.zoom, 10) - 5;
      this.zoomcanvas = this.zoom + '%';
    }
  }

  fullscreen() {
    const w = this.vportwidth.substring(0, this.vportwidth.length - 2);
    this.zoom = (this.workareawidth / w) * 100;
    this.zoomcanvas = this.zoom + '%';
  }

  addVariableFormFunc() {
    this.addVariableForm = this.fb.group({
      option: 'exVariable',
      variable: 'null',
      variableName: null,
      selectedApiUrl: '',
      requestMethod: 'get',
      serviceName: '',
      methodName: '',
      parameter: this.fb.array([]),
      serviceKeyValue: this.fb.array([this.createItem()])
    });
  }

  setOutComeForm() {
    this.outComeForm = this.fb.group({
      outComeType: 'predefine',
      outComeList: this.fb.array([this.createOutCome({ id: '', name: '' })])
    });
  }

  createOutCome(value) {
    const obj = {};
    obj['id'] = value.id || this.idGenerator.generateNumericId();
    obj['name'] = [value.name, Validators.required];
    return this.fb.group(obj);
  }

  addOutCome(value): void {
    this.outComeList = this.outComeForm.get('outComeList') as UntypedFormArray;
    this.outComeList.push(this.createOutCome(value));
  }

  removeOutCome(i) {
    this.outComeList = this.outComeForm.get('outComeList') as UntypedFormArray;
    this.outComeList.removeAt(i);
  }

  removeAllOutComes() {
    this.outComeList = this.outComeForm.get('outComeList') as UntypedFormArray;
    this.outComeList.clear();
  }

  createItem(): UntypedFormGroup {
    const obj = {};
    obj['keyName'] = '';
    obj['keyValue'] = '';
    return this.fb.group(obj);
  }

  addItem(): void {
    this.serviceKeyValue = this.addVariableForm.get('serviceKeyValue') as UntypedFormArray;
    this.serviceKeyValue.push(this.createItem());
  }

  removeItem(i) {
    this.serviceKeyValue = this.addVariableForm.get('serviceKeyValue') as UntypedFormArray;
    this.serviceKeyValue.removeAt(i);
  }

  addParameterControl(value) {
    return this.fb.group({
      parameterName: value.parameterName,
      parameterValue: '',
      parameterType: value.parameterType
    });
  }

  addParameter(value): void {
    this.parameter = this.addVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.push(this.addParameterControl(value));
  }

  removeAllExisting() {
    this.parameter = this.addVariableForm.get('parameter') as UntypedFormArray;
    this.parameter.clear();
  }

  getSavedDraggedArray() {
    this.service.currentDraggedArray.pipe(takeUntil(this.destroyed$)).subscribe(success => {
      this.draggedArray = success;
    });
  }

  getFieldStyle(field: FieldConfig) {
    return {
      width: ['flexLayout', 'grid', 'matTable', 'form'].includes(field.type) ? '100%' : '',
    };
  }
  updateDraggedArray() {
    let url = this.getImageUrl();
    for (let i = 0; i < this.draggedArray.length; i++) {
      if (this.draggedArray[i].name === "image") {
        this.draggedArray[i].src = url;
    }
    }
  }
  goToHome() {
    this.SpinnerService.show();
    this.selectedtab = 'design';
    this.service.selectedTab.next('tools');
    
    this.service.selectedField = null;
    this.service.selectedFieldSubject.next(null);
    this.updateGlobalStyle();
    this.saveDataFromOtherTabs();
  }
  highlight(scss: string) {
    return hljs.highlightAuto(scss, ["scss"]).value;
  }
  updateGlobalStyle() {
    let project = {};
    this.projectService.getProject(this.paramData.id).subscribe(data => {
      if (data) {
        project = {
          id: data.id,
          globalStyle: this.globalCssData,
          clientId: data.clientId,
          name: data.name,
          modifiedAt: data.modifiedAt,
          themeId: data.themeId
        }
        this.projectService.updateProject(project).subscribe(data2 => {
          console.log(data2);
        });
        this.applyGlobalStyle();
      }
    })
  }
  applyGlobalStyle() {
    this.sourcePretty = this.sanitizer.bypassSecurityTrustHtml(
      this.highlight(this.globalCssData)
    );
    this.zone.runOutsideAngular(() => {
      this.themeService.compileScss(`.custom-global-css { ${this.globalCssData} }`)
      .then((text) => {
        text = this.globalStylesOverlayPanelService.removeCssTagFromOverlayComponents(text);
        text = this.globalStylesOverlayPanelService.addFocusStateForOverlayComponents(text); 
        this.addStyleTag(text);
      })
      .catch((err) => {
        console.error(err);
      });    
      //this.addStyleTag(`.custom-global-css{ ${this.globalCssData} }`);
    })
  }

  addStyleTag(styleSource: string) {
    const body = document.body;
    const existingStyleTag = body.querySelector("#custom-global-css");
    if (existingStyleTag) {
      body.removeChild(existingStyleTag);
    }
    const style = document.createElement("style");
    style.id = "custom-global-css";
    style.type = "text/css";
    style.textContent = `${styleSource}`;
    body.insertBefore(style, body.childNodes.item(0));
  }

  saveDataFromOtherTabs() {
    this.SpinnerService.show();
    setTimeout(async () => {
      this.saveCssAndScript();
      this.SpinnerService.hide();
    }, 1000);
  }

  // generate markup string
  createHTML() {
    this.service.selectedTab.next('tools');
    this.selectedtab = 'othertab';
    this.htmlData = this.service.getHTML({ controlDescription: JSON.stringify(this.draggedArray), pageId: this.pageData?.pid });
    this.prettifyHtml();
    this.htmlEditor.setValue(this.htmlData);
  }

  prettifyHtml() {
    this.htmlData = prettier.format(this.htmlData, {
      parser: "angular",
      plugins: prettierPlugins,
    });
  }

  onHtmlEditorInit(editor: MonacoStandaloneCodeEditor) {
    this.htmlEditor = editor;
    editor.getModel().onDidChangeContent(event => {
      if(!event.isFlush) {
        this.codeModified.html = true;
      }
      this.htmlData = this.htmlEditor.getValue();
    });
  }

  onCssEditorInit(editor: MonacoStandaloneCodeEditor) {
    this.cssEditor = editor;
    editor.getModel().onDidChangeContent(event=> {
      if(!event.isFlush) {
        this.codeModified.css = true;
      }
      this.cssData = this.cssEditor.getValue();
    });
  }

  onGlobalCssEditorInit(editor: MonacoStandaloneCodeEditor) {
    this.globalCssEditor = editor;
    editor.getModel().onDidChangeContent(event=> {
      if(!event.isFlush) {
        this.codeModified.globalCss = true;
      }
      this.globalCssData = this.globalCssEditor.getValue();
    })
  }
  
  onScriptEditorInit(editor: MonacoStandaloneCodeEditor) {
    this.scriptEditor = editor;
    editor.getModel().onDidChangeContent(event=> {
      if(!event.isFlush) {
        this.codeModified.script = true;
      }
      this.scriptData = this.scriptEditor.getValue();
    });
  }

  // draggedarray and event sent from html
  async onDrop(dropResult: NgxDndEvent<FieldConfig>) {
    if (this.globalCssData === '') {
      this.applyGlobalStyle();
    }
    this.currentDropResult = dropResult;
      if(dropResult.value.type==="page"){
        dropResult.value.id = this.idGenerator.generateNumericId();
        dropResult.value.inputs?.forEach(element => {
          element.id=dropResult.value.id;
        });
        dropResult.value.outputs?.forEach(element => {
          element.id=dropResult.value.id;
        });
        dropResult.value.properties?.forEach(element => {
          if(element.changeableKey==="customId"){
            element.value = dropResult.value.id;
            dropResult.value.customId=dropResult.value.id;
          }
          if(element.cssClass){
            element=this.service.updateCssClass(element,dropResult.value.id);
          }
          element.id=dropResult.value.id;
        });
      }
     
     if (['matList'].includes(this.currentDropResult.value.type) && (!this.currentDropResult.value.properties || this.currentDropResult.value.properties?.length <= 0)) {
        this.service.getWidgetWithDefaultConfig(this.draggedArray, dropResult);
      }
      this.drop();
      if(dropResult.value.type=='button'){
      this.service.checkStep(this.draggedArray,false,dropResult)
    }
  }

  async drop() { 
    if (["h1", "h2", "h3", "h4", "h5", "h6", "span", "p", 'input', 'toolbar', 'matList', 'button', 'autoComplete', 'select', 'table', 'checkbox', 'chiplist', 'radioButton', 'div',
      'datePicker', 'textArea', 'divider', 'toggle', 'card', 'tabGroup', 'matExpansionPanel', 'accordion', 'sideNav', 'stepper', 'img', "fileUploader", "spinner", "form"].includes(this.currentDropResult.value.type) && (!this.currentDropResult.value.properties || this.currentDropResult.value.properties?.length <= 0)) {
      const newObj = this.widgetService.getWidgetWithDefaultConfig(this.currentDropResult.value.type);
      this.draggedArray.splice(
        this.draggedArray.findIndex(e => e.id === this.currentDropResult.value.id),
        1,
        newObj
      )
      this.currentDropResult.value = newObj;
    }
    if ((this.currentDropResult.value.type === 'tree' || this.currentDropResult.value.type === 'menu' || this.currentDropResult.value.type === 'badge' || this.currentDropResult.value.type === 'tooltip' || this.currentDropResult.value.type === 'buttonToggle') && (!this.currentDropResult.value.properties || this.currentDropResult.value.properties?.length<=0 )) {
      const newObj = this.widgetService.getWidgetWithDefaultConfig(this.currentDropResult.value.type);
      this.draggedArray.splice(
        this.draggedArray.findIndex(e => e.id === this.currentDropResult.value.id),
        1,
        newObj
      )
      this.currentDropResult.value = newObj;
    }
    if(this.currentDropResult.value.type === 'slider' || this.currentDropResult.value.type === 'progressBar') {
      const newObj = this.widgetService.getWidgetWithDefaultConfig(this.currentDropResult.value.type);
      this.draggedArray.splice(
        this.draggedArray.findIndex(e => e.id === this.currentDropResult.value.id),
        1,
        newObj
      )
      this.currentDropResult.value = newObj;
    }
    if (this.currentDropResult.value.type === 'matList' && (!this.currentDropResult.value.properties || this.currentDropResult.value.properties?.length<=0 )) {
      const newObj = this.widgetService.getWidgetWithDefaultConfig('matList');
      this.draggedArray.splice(
        this.draggedArray.findIndex(e => e.id === this.currentDropResult.value.id),
        1,
        newObj
      )
      this.currentDropResult.value = newObj;
    }
    if (this.currentDropResult.value.type === 'select') {
      this.currentDropResult.value.bindKey = [];
    }
    if (this.currentDropResult.value.type === 'radioButton') {
      this.currentDropResult.value.bindKey = [];
    }
    this.form = await this.createControl(this.draggedArray);
    // this.service.draggedArrayStatus = "update"
    this.service.draggedArray.next(this.draggedArray);
    this.service.pushInUndoArray(this.draggedArray);
    this.service.selectedField = this.currentDropResult.value;
    this.service.selectedFieldSubject.next(null);
    this.service.draggedArrayMouseDownElement = this.currentDropResult.value;
    this.service.selectedTab.next('property');
    $('#connect-table-variable').modal('hide');
  }
  
  // generate form controls
  createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }
  
  // change selected field on select control
  getSelectedData(event,field) {
    event.stopPropagation();
    if (this.service.mouseDownBubbled) {
      this.service.mouseDownBubbled = false;
      return;
    }
    let previousField = this.service.selectedField || {};
    if (previousField.type) {
      if (previousField['id'] === field['id']) {
        return;
      }
    }
    
    this.service.selectedTab.next('property');
    this.service.draggedArrayMouseDownElement = field;
    this.service.selectedField = field ;
    this.service.selectedFieldSubject.next(null);
  }

  // get current selected page data
  getCurrentPageData() {
    this.pagefound = true;
    this.SpinnerService.show();
    this.service.currentPageDataForNotes.pipe(takeUntil(this.destroyed$)).subscribe(pageData => {
      this.pageData = pageData.pageData;
      this.getCssAndAppendInHeader();
      $('#myTab a[href="#design"]').tab('show')
      if (this.pageData && (pageData.pageType === 'oldPage')) {
        this.getCurrentPageControls();
      }
      else {
        this.SpinnerService.hide();
      }
    });
  }

  // get current page control array
  async getCurrentPageControls() {
    if (!this.pageData || !this.pageData.pid) {
      return;
    }
    this.SpinnerService.show();
    this.service.draggedArray.next([]);
    this.service.draggedArrayStatus = 'add';
    this.draggedArray = [];
    this.controlService.getControlsByPageId(this.pageData.pid).pipe(takeUntil(this.destroyed$)).subscribe(res => {
      if (res.length) {
        this.service.currentControlId = res[0].id;
        const data = res[0].controlDescription;
        this.service.pushInUndoArray(JSON.parse(data));
        this.form = this.createControl(JSON.parse(data));
        this.service.draggedArrayStatus = "donotUpdate";
        this.service.draggedArray.next(JSON.parse(data));
        this.draggedArray = JSON.parse(data);
        this.service.draggedArrayStatus = 'update';
        this.SpinnerService.hide();
      }
    }, error => {
      this.draggedArray = [];
      this.service.draggedArrayStatus = 'add';
      this.service.draggedArray.next([]);
      this.SpinnerService.hide();
    });
    this.SpinnerService.hide();
  }

  // remove control from dragged array
  delete(fieldId: any) {
    this.draggedArray = JSON.parse(JSON.stringify(this.spliceMethod(this.draggedArray, this.selectedField)));
    this.service.selectedField = null;
    this.service.selectedFieldSubject.next(null);
    this.service.draggedArray.next(this.draggedArray);
  }
  private spliceMethod(draggedArray: FieldConfig[], field: FieldConfig) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (['tree', 'sideNavContainer','sideNavRight','tabGroup','tabLabel','tabContent','form',
        'grid', 'gridTile', 'flexLayout', 'panelContent', 'panelActions', 'panelTitle', 'panelDescription', 'panelHeader', 'matList'
        , 'card', 'cardContent', 'cardAction', 'cardFooter', 'cardHeader','cardGroup','stepper','simpleNodeChilds','nestedNodeChilds'
       ,'step','accordion','toolbar','toolbarRow','matExpansionPanel','sideNavLeft','tab','sideNav','matList','simpleList','actionList','navigationList','selectionList'].includes(draggedArray[i].type)) {
        draggedArray[i].value = this.spliceMethod(draggedArray[i].value,field);
      }
      if (draggedArray[i].id === field.id) {
            draggedArray.splice(i, 1);
      }
      else if(draggedArray[i].id === field.parentId && field.columnName){
        draggedArray[i] = this.tableUtil.deleteControls(draggedArray[i],field)
      }
    }
    return draggedArray;
  }

  splitCss(css:string,cssdata:string){
    let startindex=0, endIndex=0;
    let strPart1='',strPart2='';
    let prev = '', current = '';
    css=css.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g,'');;
    cssdata=cssdata.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g,'');
    for (let index = 0; index < this.draggedArray.length; index++) {
      const element = this.draggedArray[index];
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

  async getCssAndAppendInHeader() {
    if(this.pageData?.id || this.pageData?.pid){
      await this.service.getApi(this.endPoints.endPointObj.getCssString + `?pageId=${this.pageData?.id || this.pageData?.pid}`, 1).pipe(takeUntil(this.destroyed$)).toPromise().then(success => {
        if (success.status === 200) {
          let sucessData = '';
          sucessData = success.body.data || '';
          this.styleService.appendStylesInDocument(sucessData);
        } else {
        }
      }, error => {
      });
    }
  }
  createCssWrapper(): void {
    this.createCss();
  }
  // generate css string
  createCss(appendAutogeneratedCss?, pgControl?): Observable<any> {
    const pageControl = pgControl !== undefined ? pgControl : this.draggedArray;
    this.service.selectedTab.next('tools');
    this.cssData = '';

    if (!this.pageData || !this.pageData.pid) {
      this.service.openSnackBar('Please add a page first!', 'close');
      return of(null); // or throwError, or any other observable strategy for an error case
    }

    this.service.getApi(this.endPoints.endPointObj.getCssString + `?pageId=${this.pageData.pid}`, 1).pipe(
      takeUntil(this.destroyed$),
      concatMap((success) => {
        if (success.status === 200) {
          const successData = success.body.data || '';
          return of(this.cssGenerator.getCSS(JSON.stringify(pageControl), this.allViewports, successData));
        } else {
          throw new Error('Failed to retrieve CSS data'); // or throwError, or any other observable strategy for an error case
        }
      }),
      catchError(error => {
        console.error("Error in observable", error);
        return throwError(error);
      }),
      concatMap(cssData => {
        if (!cssData) {
          return of(null); // or throwError, or any other observable strategy for an error case
        }

        const mainCss = this.cssGenerator.splitCss(cssData.customGeneratedCss, cssData.autoGeneratedCss, pageControl).part2;
        const enterStr = mainCss.replace(/{/g, '{\n\t').replace(/}/g, '\t\n}\n').replace(/;/g, ';\n\t');
        this.cssData = enterStr;

        this.cssEditor?.setValue(this.cssData);
        this.globalCssEditor?.setValue(this.globalCssData);
        this.styleService.appendStylesInDocument(this.cssData);
        if (appendAutogeneratedCss) {
          this.styleService.appendStylesInDocument(cssData.autoGeneratedCss);
        }
        cssData['cssData'] = this.cssData;
        this.SpinnerService.hide();

        return of(cssData); // or any other observable strategy for a successful completion
      }),
      tap(data => {
        this.service.cssData.next(data.cssData);
      })
    ).subscribe();
  }
  
  createCssForExport(appendAutogeneratedCss?, pgControl?): Observable<any> {
    const pageControl = pgControl !== undefined ? pgControl : this.draggedArray;
    this.service.selectedTab.next('tools');
    this.cssData = '';

    if (!this.pageData || !this.pageData.pid) {
      this.service.openSnackBar('Please add a page first!', 'close');
      return of(null); // or throwError, or any other observable strategy for an error case
    }

    return this.service.getApi(this.endPoints.endPointObj.getCssString + `?pageId=${this.pageData.pid}`, 1).pipe(
      takeUntil(this.destroyed$),
      concatMap((success) => {
        if (success.status === 200) {
          const successData = success.body.data || '';
          return of(this.cssGenerator.getCSS(JSON.stringify(pageControl), this.allViewports, successData));
        } else {
          throw new Error('Failed to retrieve CSS data'); // or throwError, or any other observable strategy for an error case
        }
      }),
      concatMap(cssData => {
        if (!cssData) {
          return of(null); // or throwError, or any other observable strategy for an error case
        }

        const mainCss = this.cssGenerator.splitCss(cssData.customGeneratedCss, cssData.autoGeneratedCss, pageControl).part2;
        const enterStr = mainCss.replace(/{/g, '{\n\t').replace(/}/g, '\t\n}\n').replace(/;/g, ';\n\t');
        this.cssData = enterStr;
  
        this.cssEditor?.setValue(this.cssData);
        this.globalCssEditor?.setValue(this.globalCssData);
        this.styleService.appendStylesInDocument(this.cssData);
        if (appendAutogeneratedCss) {
          this.styleService.appendStylesInDocument(cssData.autoGeneratedCss);
        }
        cssData['cssData'] = this.cssData;
        this.SpinnerService.hide();

        return of(cssData); // or any other observable strategy for a successful completion
      }),
      tap(data => {
        this.service.cssData.next(data.cssData);
      })
    );
  }

  getScriptWrapper(): void {
    this.getScript().subscribe(
      () => {
        console.log('getScript completed successfully.');
      },
      (error) => {
        console.error('Error in getScript:', error);
      }
    );
  }
  // get script api
  getScript(id?: number, pgControl?): Observable<{ scriptData: string }> {
    const pageControl = pgControl !== undefined ? pgControl : this.draggedArray;
  
    if (!this.pageData.pid) {
      this.service.openSnackBar('Please add a page first!', 'close');
      return throwError(new Error('Please add a page first!')); // Throw an error
    }
  
    this.service.selectedTab.next('tools');
    this.SpinnerService.show();
  
    let pageId = id ? id : this.pageData?.pid;
    return this.service
      .getApi(this.endPoints.endPointObj.getScriptString + `?pageId=${pageId}`, 1)
      .pipe(
        tap(response => console.log('API Response:', response)),
        concatMap((success) => {
          const responseData = success.body && success.body.data;

          if (success.status === 200 && responseData !== undefined) {
            this.scriptData = responseData || '';
            let componentDefaultInjectionAdded: boolean = this.scriptGeneratorService.addDefaultInjection(
              pageControl
            );
            const type = pageControl[0].type;
            const isBottomSheetOrDialogOrSnackbar = !["bottomSheet", "dialog", "snackbar"].includes(type);
            return from(
              this.saveScriptData(pageControl, responseData, pageId, isBottomSheetOrDialogOrSnackbar, componentDefaultInjectionAdded)
            ).pipe(
              map((res) => {
                return { scriptData: res }
              }),
              finalize(() => {
                this.SpinnerService.hide();
                this.selectedtab = 'other';
              })
            );
          } else {
            console.error('Unexpected status code or missing data:', success.status);
            this.scriptData = '';
            throw new Error('Failed to retrieve script data');
          }
        }),
        catchError((error) => {
          console.error('Error in switchMap block:', error);
          this.scriptData = '';
          throw error; // Propagate the error
        })
      );
  }

  getValidationStr(element){
    let str='';
    if(element){
      if(element.variable !== undefined){
        if(element.variable.variableType && element.variable.variableType==="expression" ){
          str= `${element.variable.variableData ? (" this." +this.service.expToHTML(element.variable.variableData)) : null}`;
        }
        else if(element.variable.variableData && element.variable.variableData.variableName!==""){
          if(element.variable.variableData.isList==="true" && element.variable.variableData.variableType!=="objectStructured"){
            let currentSelectedValue=element.value;
            console.log("herelist");

            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            console.log("curent vlaue sel>>", currentSelectedValue);
            let index=dataValue.findIndex(dv=>dv.dataValue===currentSelectedValue);
            console.log("datavalue=", dataValue);
            str= `${element.variable.variableData ? (" this." + this.service.expToHTML(currentSelectedValue)) : null}`;
          }
          else if(element.variable.variableData.variableType==="objectStructured" && !element.variable.variableData.isList ){
            let currentSelectedValue=element.value;
            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  }
                }
              }

            }
            let index=key;
            str = `${element.variable.variableData ? (" this." +this.service.expToHTML(currentSelectedValue)) : null}`;


          }
          else if(element.variable.variableData.variableType==="objectStructured" && element.variable.variableData.isList ){
            let currentSelectedValue= element.value;
             
            let dataValue = JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            let index=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  index=c;
                  }
                }
              }

            }
            str =`${element.variable.variableData ? (" this." +this.service.expToHTML(currentSelectedValue)) : null}`;

          }
          else{
            if(element.variable.variableData.variableName !== undefined)
            str = `${(" this." +element.variable.variableData.variableName + "")}`;
            else{
              str = `(${("null")}`;

            }
          }
          }
          else{
            str = `${element.value ? ("'" +element.value + "'") : null}`;

          }
        
      }
      else{
        str = `${element.value ? ("'" +element.value + "'") : null}`;

      }

      return str;


    }

  }
  getdisabledScript(draggedArray:any[], i:number, disableType, disabledPropKey: string = 'disabled'){
    let str="";
    let element = draggedArray[i]?draggedArray[i]:null;
    let propObj;
    if(disableType && disableType==="start"){
      propObj = draggedArray[i].properties
      && draggedArray[i].properties.find(prop=>prop.name==="disabledStart")
      ?draggedArray[i].properties.find(prop=>prop.name==="disabledStart"):null;
    }
    else if(disableType && disableType==="end"){
      propObj = draggedArray[i].properties
      && draggedArray[i].properties.find(prop=>prop.name==="disabledEnd")
      ?draggedArray[i].properties.find(prop=>prop.name==="disabledEnd"):null;
    }
    else
    propObj = draggedArray[i].properties
                     && draggedArray[i].properties.find(prop=>prop.changeableKey=== disabledPropKey)
                     ?draggedArray[i].properties.find(prop=>prop.changeableKey=== disabledPropKey):null;
    if(propObj){
    if(propObj && propObj.variable && propObj.variable.variableData && propObj.variable.variableData.variableName!==""){
      //variable bound
      if(propObj.variable.variableData.isList==="true"){
        let currentSelectedValue=propObj.value;
        let dataValue= JSON.parse(propObj.variable.variableData.dataValue);
        let index=dataValue.findIndex(dv=>dv.dataValue===currentSelectedValue);
        console.log("datavalue=", dataValue);
        str = `, disabled:" this."${propObj.variable.variableData.variableName}[${index}]`;
      }
      else{
        str = `, disabled: this.${propObj.variable.variableData.variableName}`;

      }
    }
    else if(propObj.variable && propObj.variable.variableType && propObj.variable.variableType==="expression" ){
      str = `, disabled:  ${this.service.expToHTML(propObj.variable.variableData)}`;

    }
    else{
        if(disableType==="start")
        {
          str = `, disabled: ${element.disabledStart}`;

        }
        else if (disableType === "end"){
          str = `, disabled: ${element.disabledEnd}`;

        }
        else
        str = `, disabled: ${element[disabledPropKey]}`;
    }
    }
    return str;

  }
  getStartEndDateScript(matcherStr:string,draggedArray:any[], i:number){
    let str='',str1=''; let element;
    if(draggedArray[i].formControlStart && draggedArray[i].generateFormControlStart){
      element=draggedArray[i].properties.find(prop=>prop.name==="valueStart");
      if(element.variable !== undefined){
        if(element.variable.variableType && element.variable.variableType==="expression" ){
          str1= matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +this.service.expToHTML(element.variable.variableData)) : null} ${this.getdisabledScript(draggedArray,i,'start')}}, [${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
  
        }
        else if(element.variable.variableData && element.variable.variableData.variableName!==""){
          if(element.variable.variableData.isList==="true" && element.variable.variableData.variableType!=="objectStructured"){
            let currentSelectedValue=element.value;
            console.log("herelist");
            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            console.log("curent vlaue sel>>", currentSelectedValue);
            let index=dataValue.findIndex(dv=>dv.dataValue===currentSelectedValue);
            console.log("datavalue=", dataValue);
            str1= matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]") : null} ${this.getdisabledScript(draggedArray,i,'start')}}, [${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
          }
          else if(element.variable.variableData.variableType==="objectStructured" && !element.variable.variableData.isList ){
            let currentSelectedValue=element.value;
            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  }
                }
              }
  
            }
            let index=key;
            str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]") : null} ${this.getdisabledScript(draggedArray,i,'start')}} ,[${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
  
  
          }
          else if(element.variable.variableData.variableType==="objectStructured" && element.variable.variableData.isList ){
            let currentSelectedValue= element.value;
             
            let dataValue = JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            let index=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  index=c;
                  }
                }
              }
  
            }
            str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]"+"['"+key+"']") : null} ${this.getdisabledScript(draggedArray,i,'start')}}, [${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
  
          }
          else{
            if(element.variable.variableData.variableName !== undefined)
            str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${(" this." +element.variable.variableData.variableName + "")} ${this.getdisabledScript(draggedArray,i,'start')}},[${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
            else{
              str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${("null")} ${this.getdisabledScript(draggedArray,i,'start')}},[${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
  
            }
          }
          }
          else{
            str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("new Date('" +new Date(element.value) + "')") : null} ${this.getdisabledScript(draggedArray,i,'start')}},[${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
          }
        
      }
      else{
        str1 = matcherStr+(draggedArray[i].formControlStart || ('start'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("new Date('" +new Date(element.value) + "')") : null} ${this.getdisabledScript(draggedArray,i,'start')}},[${this.createValidationStrStartEnd(draggedArray[i],'start')}]);`;
  
      }
      
  
    }
  if( draggedArray[i].formControlEnd && draggedArray[i].generateFormControlEnd){
      element=draggedArray[i].properties.find(prop=>prop.name==="valueEnd");
      if(element.variable !== undefined){
        if(element.variable.variableType && element.variable.variableType==="expression" ){
          str= matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +this.service.expToHTML(element.variable.variableData)) : null} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
        }
        else if(element.variable.variableData && element.variable.variableData.variableName!==""){
          if(element.variable.variableData.isList==="true" && element.variable.variableData.variableType!=="objectStructured"){
            let currentSelectedValue=element.value;
            console.log("herelist");
            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            console.log("curent vlaue sel>>", currentSelectedValue);
            let index=dataValue.findIndex(dv=>dv.dataValue===currentSelectedValue);
            console.log("datavalue=", dataValue);
            str= matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]") : null} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
          }
          else if(element.variable.variableData.variableType==="objectStructured" && !element.variable.variableData.isList ){
            let currentSelectedValue=element.value;
            let dataValue= JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  }
                }
              }
  
            }
            let index=key;
            str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]") : null} ${this.getdisabledScript(draggedArray,i,'end')}} ,[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
  
          }
          else if(element.variable.variableData.variableType==="objectStructured" && element.variable.variableData.isList ){
            let currentSelectedValue= element.value;
             
            let dataValue = JSON.parse(element.variable.variableData.dataValue);
            let keys = JSON.parse(element.variable.variableData.objectValue);
            let key=0;
            let index=0;
            for(let c = 0; c < dataValue.length; c++){
              for (let j = 0; j < keys.length; j++) {
                if(dataValue[c]){
                  let x= keys[j].keyName;
                  let y= dataValue[c][x];
                  if(y===currentSelectedValue){
                  key=keys[j].keyName;
                  index=c;
                  }
                }
              }
  
            }
            str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." +element.variable.variableData.variableName + "["+index+"]"+"['"+key+"']") : null} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
          }
          else{
            if(element.variable.variableData.variableName !== undefined)
            str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${(" this." +element.variable.variableData.variableName + "")} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
            else{
              str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${("null")} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
            }
          }
          }
          else{
            str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("new Date('" +new Date(element.value) + "')") : null} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
          }
        
      }
      else{
        str = matcherStr+(draggedArray[i].formControlEnd || ('end'+draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("new Date('" +new Date(element.value) + "')") : null} ${this.getdisabledScript(draggedArray,i,'end')}},[${this.createValidationStrStartEnd(draggedArray[i],'end')}]);`;
  
      }
    }
    
    return '\n'+str1+'\n'+str+'\n'.trim();
  }
  getScriptStrComma(type: string, matcherStr: string, str1: string, draggedArray: any[], i: number) {
    let element;
    if (draggedArray[i]?.generateFormControl) {
      let disabledStr: string = this.getdisabledScript(draggedArray, i, '')
      if (type == 'radioButton') {
        disabledStr = this.getdisabledScript(draggedArray, i, '', 'disabledGroup')
      }
      if (type === "input") {
        element = draggedArray[i];
      }
      else if (type === "autoComplete") {
        element = draggedArray[i];
      }
      else if (type === "checkbox") {
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'value');
      }
      else if (type === "select") {
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'value');
      }
      else if (type === "chiplist") {
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'value');
      }
      else if (type === "textArea") {
        element = draggedArray[i];
      }
      else if (type === "datePicker" && draggedArray[i].pickerOrRange === "datePicker") {
        // element=draggedArray[i];
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'dateValue');

      }
      if (element) {
        if (element.variable !== undefined) {
          if (element.variable && element.variable.variableType && element.variable.variableType === "expression") {
            str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.variable.variableData ? (" this." + this.service.expToHTML(element.variable.variableData)) : null} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]),`;

          }
          else if (element.variable && element.variable.variableData && element.variable.variableData.variableName !== "") {
            if (element.variable.variableData.isList === "true" && element.variable.variableData.variableType !== "objectStructured") {
              let currentSelectedValue = element.value;
              console.log("herelist");
              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              console.log("curent vlaue sel>>", currentSelectedValue);
              let index = dataValue.findIndex(dv => dv.dataValue === currentSelectedValue);
              console.log("datavalue=", dataValue);
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]") : null} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]),`;
            }
            else if (element.variable.variableData.variableType === "objectStructured" && !element.variable.variableData.isList) {
              let currentSelectedValue = element.value;
              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              let keys = JSON.parse(element.variable.variableData.objectValue);
              let key = 0;
              for (let c = 0; c < dataValue.length; c++) {
                for (let j = 0; j < keys.length; j++) {
                  if (dataValue[c]) {
                    let x = keys[j].keyName;
                    let y = dataValue[c][x];
                    if (y === currentSelectedValue) {
                      key = keys[j].keyName;
                    }
                  }
                }

              }
              let index = key;
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;


            }
            else if (element.variable.variableData.variableType === "objectStructured" && element.variable.variableData.isList) {
              let currentSelectedValue = element.value;

              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              let keys = JSON.parse(element.variable.variableData.objectValue);
              let key = 0;
              let index = 0;
              for (let c = 0; c < dataValue.length; c++) {
                for (let j = 0; j < keys.length; j++) {
                  if (dataValue[c]) {
                    let x = keys[j].keyName;
                    let y = dataValue[c][x];
                    if (y === currentSelectedValue) {
                      key = keys[j].keyName;
                      index = c;
                    }
                  }
                }

              }
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]" + "['" + key + "']") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;

            }
            else {
              if (element.variable.variableData.variableName !== undefined)
                str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${(" this." + element.variable.variableData.variableName + "")} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]),`;
              else {
                str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${("null")} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;

              }
            }
          }
          else {
            if (type === "datePicker") {
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.value ? ("'" + new Date(element.value) + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;

            }
            else
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.value ? ("'" + element.value + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;

          }

        }
        else {
          if (type === "datePicker") {
            str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.value ? ("'" + new Date(element.value) + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;

          }
          else
            str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` : new FormControl({ value: ${element.value ? ("'" + element.value + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]),`;

        }
        // if(type==="textArea" && element.disabled && element.disabled===true){
        //     str1+= (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id))+`.disable()`;
        // }
      }
    }
    if (type === "datePicker" && (draggedArray[i].formControlStart || draggedArray[i].formControlEnd) && draggedArray[i].pickerOrRange === "dateRangePicker") {
      str1 += this.getStartEndDateScript(matcherStr, draggedArray, i);
    }
    return str1;
  }
  getScriptStr(type: string, matcherStr: string, str1: string, draggedArray: any[], i: number) {
    let element;
    let simplewidgets: string[] = ["input", "autoComplete", "textArea"];
    let valueOrientedWidgets: string[] = ["checkbox", "select", "chiplist"];
    let checkedWidgets: string[] = ["toggle", "radioButton"];
    if (draggedArray[i].generateFormControl) {
      let disabledStr: string = this.getdisabledScript(draggedArray, i, '')
      if (type == 'radioButton') {
        disabledStr = this.getdisabledScript(draggedArray, i, '', 'disabledGroup')
      }
      if (simplewidgets?.includes(type)) {
        element = draggedArray[i];
      }
      else if (valueOrientedWidgets.includes(type)) {
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'value');
      }
      else if (checkedWidgets.includes(type)) {
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'checked');
      }
      else if (type === "datePicker" && draggedArray[i].pickerOrRange === "datePicker") {
        // element=draggedArray[i];
        element = draggedArray[i].properties.find(prop => prop.changeableKey === 'dateValue');
      }
      if (element) {
        if (element.variable !== undefined) {
          if (element.variable && element.variable.variableType && element.variable.variableType === "expression") {
            str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${!element?.variable?.variableData?.includes('item') ? element.variable.variableData ? (" this." + this.service.expToHTML(element.variable.variableData)) : null : `''`} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]);`;
          }
          else if (element.variable && element.variable.variableData && element.variable.variableData.variableName !== "") {
            if (element.variable.variableData.isList === "true" && element.variable.variableData.variableType !== "objectStructured") {
              let currentSelectedValue = element.value;
              console.log("herelist");
              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              console.log("curent vlaue sel>>", currentSelectedValue);
              let index = dataValue.findIndex(dv => dv.dataValue === currentSelectedValue);
              console.log("datavalue=", dataValue);
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]") : null} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]);`;
            }
            else if (element.variable.variableData.variableType === "objectStructured" && !element.variable.variableData.isList) {
              let currentSelectedValue = element.value;
              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              let keys = JSON.parse(element.variable.variableData.objectValue);
              let key = 0;
              for (let c = 0; c < dataValue.length; c++) {
                for (let j = 0; j < keys.length; j++) {
                  if (dataValue[c]) {
                    let x = keys[j].keyName;
                    let y = dataValue[c][x];
                    if (y === currentSelectedValue) {
                      key = keys[j].keyName;
                    }
                  }
                }

              }
              let index = key;
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;

            }
            else if (element.variable.variableData.variableType === "objectStructured" && element.variable.variableData.isList) {
              let currentSelectedValue = element.value;

              let dataValue = JSON.parse(element.variable.variableData.dataValue);
              let keys = JSON.parse(element.variable.variableData.objectValue);
              let key = 0;
              let index = 0;
              for (let c = 0; c < dataValue.length; c++) {
                for (let j = 0; j < keys.length; j++) {
                  if (dataValue[c]) {
                    let x = keys[j].keyName;
                    let y = dataValue[c][x];
                    if (y === currentSelectedValue) {
                      key = keys[j].keyName;
                      index = c;
                    }
                  }
                }

              }
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.variable.variableData ? (" this." + element.variable.variableData.variableName + "[" + index + "]" + "['" + key + "']") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;

            }
          }
          else {
            if (element.variable.variableData.variableName !== undefined) {
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${(" this." + element.variable.variableData.variableName + "")} ${disabledStr}},[${this.createValidationStr(draggedArray[i])}]);`;
            }
            if (type === "datePicker") {
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("'" + new Date(element.value) + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
            }
            else {
              if (draggedArray[i].checked && type == 'toggle') {
                str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${draggedArray[i].checked} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
              }
              else if (draggedArray[i].checked && type == 'checkbox') { 
                str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${draggedArray[i].checked} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
              }
              else {
                str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${("null")} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
              }

              }
            }
          }
          else {
            if (type === "datePicker") {
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("'" + new Date(element.value) + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
            }
            else
              str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl({ value: ${element.value ? ("'" + element.value + "'") : null} ${disabledStr}} ,[${this.createValidationStr(draggedArray[i])}]);`;
          }
        }
      }
    
    if (type === "datePicker" && (draggedArray[i].formControlStart || draggedArray[i].formControlEnd) && draggedArray[i].pickerOrRange === "dateRangePicker") {
      str1 += this.getStartEndDateScript(matcherStr, draggedArray, i);
    }
    return str1;
  }
  
  publishCode(pageId, pgData): Observable<ComponentData> {
    const data = pgData.controlDescription;
    const pgControl = JSON.parse(data);

    return this.getScript(pageId, pgControl).pipe(
      concatMap((scriptData) => {
        const script = scriptData.scriptData;
        const html$ = of(this.service.getHTML({ controlDescription: JSON.stringify(pgControl) }));
        const css$ = this.createCssForExport(false, pgControl);

        return forkJoin({ html: html$, css: css$ }).pipe(
          map(({ html, css }) => {
            const cssContent = css.cssData; // Corrected variable name
            const scriptWithoutComments = this.removeComments(script);
            const htmlData = prettier.format(html, {
                          parser: "angular",
                          plugins: prettierPlugins,
                      });
            const compData: ComponentData = {
              htmlContent: htmlData,
              cssContent: cssContent,
              scriptContent: scriptWithoutComments,
              name: pgData.pageName,
              globalCssContent: ""
            };
            return compData;
          })
        );
      })
    );
  }

  removeComments(script: string): string {
    return script
      .replace(constants.nonEditableMsgPart1, '')
      .replace(constants.nonEditableMsgPart2, '')
      .replace(constants.editableMsgPart1, '')
      .replace(constants.editableMsgPart2, '')
      .replace(constants.autoGeneratedEditableComponentsMsg.start, '')
      .replace(constants.autoGeneratedEditableComponentsMsg.end, '')
      .replace(constants.ngOnInitNonEditableMsg.start, '')
      .replace(constants.ngOnInitNonEditableMsg.end, '')
      .replace(constants.generatedFunctionsMsg.start, '')
      .replace(constants.generatedFunctionsMsg.end, '')
      .replace(`//ALL FUNCTION CALLS GOES HERE. DONT REMOVE THIS LINE.\n`, '')
      .replace(`//END OF FUNCTION PART`, '');
  }
  getCurrentPageDataNoSave() {
    this.service.currentPageDataForNotes
      .pipe(takeUntil(this.destroyed$))
      .subscribe(success => {

        this.currentPageData = success.pageData;
      });
      return this.currentPageData;

  }

  // create and update (if already exist) form and save script api integration
  async saveScriptData(draggedArray, scriptData: string, pageId: number, mainCall?, addDefaultInjection?: boolean) {
    console.log("pageID", pageId);
    console.log("pageData", draggedArray);
    this.formControlStr = '';
    let str = '';
    let str1 = '';
    let originalScriptData = scriptData;
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(scriptData, constants.autoGeneratedEditableComponentsMsg.start, constants.autoGeneratedEditableComponentsMsg.end);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(scriptData, constants.ngOnInitNonEditableMsg.start, constants.ngOnInitNonEditableMsg.end);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(scriptData, constants.generatedFunctionsMsg.start, constants.generatedFunctionsMsg.end);

    let dialogServiceInjection: string = "private dialog: MatDialog,";
    let snackbarServiceInjection: string = "private snackbar: MatSnackBar,";
    let bottomSheetServiceInjection: string = "private bottomSheet: MatBottomSheet,";
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, scriptData, dialogServiceInjection)
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, scriptData, bottomSheetServiceInjection)
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, scriptData, snackbarServiceInjection)

    const startIndex = originalScriptData.indexOf(constants.nonEditableMsgPart1) + `${constants.nonEditableMsgPart1}`.length;
    const lastIndex = originalScriptData.indexOf(constants.nonEditableMsgPart2);
    if(startIndex>=0 && lastIndex>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndex, lastIndex), "");
    }

    const startIndexT = originalScriptData.indexOf(constants.editableTreePart1) + `${constants.editableTreePart1}`.length;
    const lastIndexT = originalScriptData.indexOf(constants.editableTreePart2);
    if(startIndexT>=0 && lastIndexT>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexT, lastIndexT), "");
    }
    let startIndexFC = originalScriptData.indexOf(`${constants.ngOnInitNonEditableMsg.needleStart}`)
    if (startIndexFC >= 0) {
      let sIndexFC = originalScriptData.indexOf(`${constants.ngOnInitNonEditableMsg.needleStart}`) + `${constants.ngOnInitNonEditableMsg.needleStart}`.length;
      let eIndexFC = originalScriptData.indexOf('}', originalScriptData.indexOf(`${constants.ngOnInitNonEditableMsg.needleStart}`))
      originalScriptData = originalScriptData.replace(originalScriptData.substring(sIndexFC, eIndexFC), "");
    }
    
    const startIndexV = originalScriptData.indexOf(constants.editableMsgPart1) + constants.editableMsgPart1.length;
    const lastIndexV = originalScriptData.indexOf(constants.editableMsgPart2);
    if(startIndexV>=0 && lastIndexV>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexV, lastIndexV), "");
    }

    const startIndexF = originalScriptData.indexOf('DONT REMOVE THIS LINE.') + `DONT REMOVE THIS LINE.`.length;
    const lastIndexF = originalScriptData.indexOf('//END OF FUNCTION PART');
    if(startIndexF>=0 && lastIndexF>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexF, lastIndexF), "");
    }
    const startIndexC = originalScriptData.indexOf('constructor(') + `constructor(`.length;
    let lastIndexC = originalScriptData.indexOf(') {', startIndexC);
    if (lastIndexC < 0) {
      lastIndexC = originalScriptData.indexOf('){', startIndexC);
    }
    if (startIndexC >= 0 && lastIndexC >= 0 && !addDefaultInjection) {
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexC, lastIndexC), "");
    }


    for (let i = 0; i < draggedArray.length; i++) {
      if (['grid', 'gridTile', 'flexLayout', 'accordion', 'toolbar', 'toolbarRow', 'card', 'matList', 'dialog', 'matDialogActions', 'matDialogContent', 'matDialogTitle',
      'cardHeader','cardAction','cardFooter',
        'cardContent', 'cardGroup', 'matList', 'div', 'bottomSheet', 'snackbar',
        'matExpansionPanel', 'panelHeader', 'panelActions', 'simpleNodeChilds', 'nestedNodeChilds',
      'panelContent','sideNav','sideNavLeft','sideNavRight','sideNavContainer','tabGroup','tab','tabContent','tabLabel'].includes(draggedArray[i].type)) {
        scriptData = await this.saveScriptData(draggedArray[i].value, scriptData, pageId, false, addDefaultInjection);
        continue;
      }
      if (draggedArray[i].type === "table") {
        let scriptDataObj: { editableData: string, nonEditableData: string, nonEditableColumnTemplatePart: string, controls: FieldConfig[] } = this.scriptGeneratorService.getWidgetScript(draggedArray[i]);
        scriptData = this.scriptGeneratorService.appendStringEditableAutoGeneratedScriptMsg(scriptData, scriptDataObj?.editableData);
        scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(scriptData, scriptDataObj?.nonEditableData);
        if(scriptDataObj.nonEditableColumnTemplatePart){
          scriptData = this.scriptGeneratorService.appendStringInNgOnInitNonEditable(scriptData, scriptDataObj.nonEditableColumnTemplatePart);
        }
        if (scriptDataObj?.controls?.length > 0) {
          this.saveScriptData(scriptDataObj?.controls, scriptData, pageId, false, addDefaultInjection);
        }
        continue;
      }
      else if(draggedArray[i].type==="agGrid"){
        // this.addFrameworkComponent(draggedArray[i]);
        // this.addRowData(draggedArray[i]);
        this.addFieldRendererProps(draggedArray[i]);
        this.addApiProps(draggedArray[i]);
        this.addRowData(draggedArray[i]);
        this.addContextStr(draggedArray[i]) //function call add
        this.addColumnAgGrid(draggedArray[i]);
        this.addModules(draggedArray[i]);
        continue;
      }
      else if(draggedArray[i].type==="matTable"){
          this.addDataSource(draggedArray[i]);
          this.addFiltering(draggedArray[i]);
          this.addPagination(draggedArray[i]);
          this.addSorting(draggedArray[i]);
          this.addDrag(draggedArray[i]);
          this.addColumnArray(draggedArray[i]);
          this.addHeadersArray(draggedArray[i]);
          continue;
      }   
      else if(draggedArray[i].type==="stepper" && draggedArray[i].formControl && draggedArray[i].generateFormControl){
        str="";
          const formStartIndex = scriptData.indexOf(draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id));
          const formEndIndex = scriptData.indexOf(');', formStartIndex);
          let matcherStr = '';
          str1='';
          str += (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormGroup({${this.createFormControl(draggedArray[i].value)}});`;

          if (formEndIndex >= 0 && formStartIndex >= 0) { // str found //replace the str with the new one
            if (formEndIndex > formStartIndex) {
              str1 = str1 + '\n';
              str += str1;
              const classData = scriptData;
              const startClassPart = classData.slice(0, formStartIndex);
              const endClassPart = classData.slice(formEndIndex + 2, scriptData.length);
              scriptData = startClassPart + str + endClassPart;

            } else {
              scriptData = str + scriptData;
            }
          } else {
            str += str1;
            scriptData = `${this.scriptGeneratorService.appendStringAfterNonEditableMessage(scriptData, str)}\t`;
          }
        continue;
      }
      else if(draggedArray[i].type==="stepper"){
        this.saveScriptData(draggedArray[i].value, scriptData, pageId, false, addDefaultInjection);
        continue;
      }
      else if(draggedArray[i].generateFormControl && (draggedArray[i].type==="form" || (draggedArray[i].type==="step" && draggedArray[i].formControl))){
        str="";
          const formStartIndex = scriptData.indexOf(draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id));
          const formEndIndex = scriptData.indexOf(');', formStartIndex);
          let matcherStr = '';
          str1='';
          // if(draggedArray[i].type==="step" && draggedArray[i].stepControl){
          //   str += (draggedArray[i].stepControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormGroup({${this.createFormControl(draggedArray[i].value)}});`;
          // }
          if(draggedArray[i].type==="step" && draggedArray[i].formControl){
            str += (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormGroup({${this.createFormControl(draggedArray[i].value)}});`;
          }
          else if(draggedArray[i].type==="form"){
            str += (draggedArray[i].formControl || draggedArray[i].customName || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormGroup({${this.createFormControl(draggedArray[i].value)}});`;
          }

          if (formEndIndex >= 0 && formStartIndex >= 0) { // str found //replace the str with the new one
            if (formEndIndex > formStartIndex) {
              str1 = str1 + '\n';
              str += str1;
              const classData = scriptData;
              const startClassPart = classData.slice(0, formStartIndex);
              const endClassPart = classData.slice(formEndIndex + 2, scriptData.length);
              scriptData = startClassPart + str + endClassPart;

            } else {
              scriptData = str + scriptData;
            }
          } else {
            // str1 = str1+'\n';
            str += str1;
            // if(scriptData.indexOf(constants.nonEditableMsgPart1)<0 && scriptData.indexOf(constants.nonEditableMsgPart2)>=0){
            //   scriptData = scriptData.replace(constants.needleStart,constants.needleStart + '\n' + constants.nonEditableMsgPart1);
            // }
            // if(scriptData.indexOf(constants.nonEditableMsgPart1)<0 && scriptData.indexOf(constants.nonEditableMsgPart2)<0){
            //   scriptData = scriptData.replace(constants.needleStart,constants.needleStart + '\n' + constants.nonEditableMsgPart1 + '\n' + constants.nonEditableMsgPart2);
            // }
            scriptData = `${this.scriptGeneratorService.appendStringAfterNonEditableMessage(scriptData, str)}\t`;
          
          }
        continue;
      }
      else if(draggedArray[i].type=="step"){
        this.saveScriptData(draggedArray[i].value, scriptData, pageId, false, addDefaultInjection);
        continue;
      }
      else if (draggedArray[i].type == "tree") {
        scriptData = this.treeWidget.getScript(draggedArray[i], scriptData);
        this.saveScriptData(draggedArray[i].value, scriptData, pageId, false, addDefaultInjection);
        continue;
      }
      else {
        str='';
        if (this.pageFormControl.includes(draggedArray[i].type)) {
          const formStartIndex = scriptData.indexOf(draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id));
          const formEndIndex = scriptData.indexOf(');', formStartIndex);
          let matcherStr = '';
          str1='';
          // let errorMatcherCheck=scriptData.indexOf('new MyErrorStateMatcher();');
          // if(errorMatcherCheck < 0){
            //   matcherStr += draggedArray[i].errorMatcher + `=new MyErrorStateMatcher();\n`
            // }
            // add variable name changes here
          if (draggedArray[i].type === "input" || draggedArray[i].type === "select" ) {
            str1 = this.getScriptStr('input', matcherStr, str1, draggedArray, i);
          } 
          else if (draggedArray[i].type === "radioButton") {
            str1 = this.getScriptStr('radioButton', matcherStr, str1, draggedArray, i);
          }
          else if (draggedArray[i].type === "checkbox") {
            str1 = this.getScriptStr('checkbox', matcherStr, str1, draggedArray, i);
          }
          else if (draggedArray[i].type === "textArea") {
            str1 = this.getScriptStr('textArea', matcherStr, str1, draggedArray, i);
          }
          else if (draggedArray[i].type === "datePicker") {
            str1 = this.getScriptStr('datePicker', matcherStr, str1, draggedArray, i);
          }
          else if (draggedArray[i].type === "autoComplete") {
            str1 = this.getScriptStr('autoComplete', matcherStr, str1, draggedArray, i);
          }else if (draggedArray[i].type === "toggle") {
            str1 = this.getScriptStr('toggle', matcherStr, str1, draggedArray, i);
          }
          else if (draggedArray[i].type === "chiplist" && (draggedArray[i].objectType==="input" || draggedArray[i].objectType==="autocomplete") ) {
            str1 = this.getScriptStr('input', matcherStr, str1, draggedArray, i);
           
          }
          // else if(draggedArray[i].type==="select")
          // str1=this.getScriptStr('select',matcherStr,str1,draggedArray,i);
          // let str1 = matcherStr + (draggedArray[i].formControl || (draggedArray[i].type + draggedArray[i].id)) + ` = new FormControl(${draggedArray[i].value ? ("'" +draggedArray[i].value + "'") : null},[${this.createValidationStr(draggedArray[i])}]);\n`;
          
          if (formEndIndex >= 0 && formStartIndex >= 0) { // str found //replace the str with the new one
            if (formEndIndex > formStartIndex) {
              str1 = str1 + '\n';
              str += str1;
              const classData = scriptData;
              const startClassPart = classData.slice(0, formStartIndex);
              const endClassPart = classData.slice(formEndIndex + 2, scriptData.length);
              scriptData = startClassPart + str + endClassPart;

            } else {
              scriptData = str + scriptData;
            }
          } else {
            // str1 = str1+'\n';
            str+=str1.trim();
            //here just check if constants.nonEditablePartMessage is there in script or not?
            //if not there then replace needle start with it and and then do replace the str with the constants.nonEditablePartMessage
            scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(scriptData,str);
            // if(scriptData.indexOf(constants.nonEditableMsgPart1)<0 && scriptData.indexOf(constants.nonEditableMsgPart2)>=0){
            //   scriptData = scriptData.replace(constants.needleStart,constants.needleStart + '\n' + constants.nonEditableMsgPart1);
            // }
            // if(scriptData.indexOf(constants.nonEditableMsgPart1)<0 && scriptData.indexOf(constants.nonEditableMsgPart2)<0){
            //   scriptData = scriptData.replace(constants.needleStart,constants.needleStart + '\n' + constants.nonEditableMsgPart1 + '\n' + constants.nonEditableMsgPart2);
            // }
            // scriptData = scriptData
            // .replace(constants.nonEditablePartMessage, `${constants.nonEditablePartMessage}\n\t${str}\n\t`);
          }
        }
      }
    }

    
    if (mainCall) {
      let attachedComponentsFunctionsStr: string = await this.attachedComponentScriptGeneratorService.fetchAttachedComponentsStr(this.pageData?.id | this.pageData?.pid);
      scriptData = this.scriptGeneratorService.appendStringInAutoGeneratedFunctions(scriptData, attachedComponentsFunctionsStr);
      scriptData = this.scriptGeneratorService.addImports(scriptData, 'dialog')
      scriptData = this.scriptGeneratorService.addImports(scriptData, 'bottomSheet')
      scriptData = this.scriptGeneratorService.addImports(scriptData, 'snackbar')
      let attachedComponents: ComponentConfig[] = await this.attachedComponentScriptGeneratorService.getAttachedComponents(this.pageData?.pid | this.pageData?.id);
      scriptData = await this.getVariableScript(scriptData, attachedComponents, addDefaultInjection);
    }

    
    let nonEditableData = this.scriptGeneratorService.getGeneratedScriptToReplace(scriptData, constants.nonEditableMsgPart1, constants.nonEditableMsgPart2);
    //place noneditable data in the start of the script 
    if (nonEditableData?.length > 0) {
      scriptData = scriptData.replace(nonEditableData, '').replace(constants.needleStartRegex, `${constants.needleStartStr + '\n' + nonEditableData}`)
    }

    let editableData = this.scriptGeneratorService.getGeneratedScriptToReplace(scriptData, constants.editableMsgPart1, constants.editableMsgPart2);
    //place editable data in the start of the script 
    if (editableData?.length > 0) {
      scriptData = scriptData.replace(editableData, '').replace(constants.needleStartRegex, `${constants.needleStartStr + '\n' + editableData}`)
    }

    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(originalScriptData, constants.autoGeneratedEditableComponentsMsg.start, constants.autoGeneratedEditableComponentsMsg.end);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(originalScriptData, constants.ngOnInitNonEditableMsg.start, constants.ngOnInitNonEditableMsg.end);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(originalScriptData, constants.generatedFunctionsMsg.start, constants.generatedFunctionsMsg.end);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(originalScriptData, constants.editableTreePart1, constants.editableTreePart2);
    originalScriptData = this.scriptGeneratorService.removeGeneratedDataFromScript(originalScriptData, constants.functionCallPart1, constants.functionCallPart1);
    
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, originalScriptData, bottomSheetServiceInjection);
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, originalScriptData, dialogServiceInjection);
    originalScriptData = this.scriptGeneratorService.removeInjectionsFromScript(originalScriptData, originalScriptData, snackbarServiceInjection);

    const startIndex1 = originalScriptData.indexOf(constants.nonEditableMsgPart1) + `${constants.nonEditableMsgPart1}`.length;
    const lastIndex1 = originalScriptData.indexOf(constants.nonEditableMsgPart2);
    if(startIndex1>=0 && lastIndex1>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndex1, lastIndex1), "");
    }   

    const startIndexT1 = originalScriptData.indexOf(constants.editableTreePart1) + `${constants.editableTreePart1}`.length;
    const lastIndexT1 = originalScriptData.indexOf(constants.editableTreePart2);
    if(startIndexT1>=0 && lastIndexT1>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexT1, lastIndexT1), "");
    }   
    
    const startIndexV1 = originalScriptData.indexOf(constants.editableMsgPart1) + constants.editableMsgPart1.length;
    const lastIndexV1 = originalScriptData.indexOf(constants.editableMsgPart2);
    if(startIndexV1>=0 && lastIndexV1>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexV1, lastIndexV1), "");
    }    

    const startIndexF1 = originalScriptData.indexOf('DONT REMOVE THIS LINE.') + `DONT REMOVE THIS LINE.`.length;
    const lastIndexF1 = originalScriptData.indexOf('//END OF FUNCTION PART');
    if(startIndexF1>=0 && lastIndexF1>=0){
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexF1, lastIndexF1), "");
    } 

    const startIndexC1 = originalScriptData.indexOf('constructor(') + `constructor(`.length;
    let lastIndexC1 = originalScriptData.indexOf(') {', startIndexC1);
    if (lastIndexC1 < 0) {
      lastIndexC1 = originalScriptData.indexOf('){', startIndexC1);
    }
    if (startIndexC1 >= 0 && lastIndexC1 >= 0 && !addDefaultInjection) {
      originalScriptData = originalScriptData.replace(originalScriptData.substring(startIndexC1, lastIndexC1), "");
    }
    await this.editJs({ target: { textContent: originalScriptData } }, pageId);
    scriptData = this.prettifyScript(scriptData);
    this.htmlData = this.htmlData.replace(/\s*-\s*/g, '-');
    this.scriptEditor.setValue(scriptData);
    return scriptData;
  }



  prettifyScript(scriptData) {
    return scriptData = prettier.format(scriptData, {
      parser: "typescript",
      plugins: prettierPlugins,
      angularWhitespace: "ignore",
      trailingComma : "none"
    });
  }

  addDrag(element: any) {
    let str="";
    for (let index = 0; index < element.mainColumns.length; index++) {
      const data = element.mainColumns[index];
      if(data.draggable){
        let prop = `mainHeaders${element.id}`;
        if(element["mainHeaders"]){
          str += `drop${element.id}(event: CdkDragDrop<string[]>) {
            moveItemInArray(this.${prop}, event.previousIndex, event.currentIndex);
          }`
          break;
        }
      }
    }

    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);

  }
  addFiltering(element: any) {
    let str="";
    if(element && element.addFiltering){
      str+=`applyFilter${element.id}(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        ${element.dataSource.length>0?`this.dataSource${element.id}.filter = filterValue.trim().toLowerCase();`:''}
        
      }`
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
  }
  addPagination(element: any) {
    let str="";
    if(element && element.addPagination){
      str+=`@ViewChild('MatPaginator${element.id}',{static:true}) paginator${element.id}: MatPaginator;`
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
  }
  addSorting(element: any) {
    let str="";
    for (let index = 0; index < element.mainColumns.length; index++) {
      const data = element.mainColumns[index];
      if(data.sort){
        str+=`@ViewChild('MatSort${element.id}',{static:true}) sort${element.id}: MatSort;`
        break;
      }
    }
  
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
  }

  addDataSource(element: any) {
    let str='';
    if(element && element.dataSource ){
      let prop = element.properties.find(p=>p.name==="dataSource");
      if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "exVariable"){
        str+= `dataSource${element.id} = new MatTableDataSource(this.${prop.variable.variableData.variableName});`
      }
      else{
        if(prop && prop.variable && prop.variable.variableData && prop.variable.variableType === "expression"){
          str+= `dataSource${element.id} = new MatTableDataSource(${this.service.expToHTML(prop.variable.variableData)});`
        }
      }
    }
    
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
  }
  addHeadersArray(element:any){
    let str="";
    
    if(element.columns && element.mainHeadersFooters.length>0){
      str+=`mainHeadersFooters${element.id}=[`;
      let objArr="";
      let mainObj="";
      for (let index = 0; index < element.mainHeadersFooters.length; index++) {
        let innerArr=element.mainHeadersFooters[index].headerColumn;
        let objStr="";
        objArr="[";
        for (let i = 0; i < innerArr.length; i++) {
          const data = innerArr[i];
          objStr+=`{
            colDef:'${data.colDef!==undefined?data.colDef:''}',
            headerText: '${data.headerText!==undefined?data.headerText:''}',
            stickyHeaderCol:${data.stickyHeaderCol?data.stickyHeaderCol:false},
            stickyEndHeaderCol:${data.stickyEndHeaderCol?data.stickyEndHeaderCol:false},
            footerText: '${data.footerText!==undefined?data.footerText:''}',
            stickyFooterCol:${data.stickyFooterCol?data.stickyFooterCol:false},
            stickyEndFooterCol:${data.stickyEndFooterCol?data.stickyEndFooterCol:false}
          }`;
          if(i+1 < innerArr.length){
            objStr+=',';
          }
        }
        objArr+=objStr+"]";
        //store this objStr([]) in obj and and add sticky property to that object and store that in array
        let stickyHeader,stickyFooter;
        if(element && element.mainHeadersFooters){
          stickyHeader=element?.mainHeadersFooters[index]?.stickyHeader;
          stickyFooter=element?.mainHeadersFooters[index]?.stickyFooter;
        }
        mainObj+=`{
          headerColumn:${objArr},
          stickyHeader:${stickyHeader?stickyHeader:false},
          stickyFooter:${stickyFooter?stickyFooter:false}
        }`
        if(index+1 < element.mainHeadersFooters.length){
          mainObj+=',';
        }
      }
      if(mainObj.includes(']')){
        str+=mainObj+']';
      }

      if(element.mainHeadersRow.length>0 || element.mainFootersRow.length>0){
        let funcStr=`\n\tmapMainHeadersFootersArray${element.id}() {
          this.mainHeadersFooters${element.id}.forEach((row) => {
            ${this.addMainHeadersRow(element)}
            ${this.addMainFootersRow(element)}
          });
        }`;
        
      if(element.mainHeadersRow.length>0){
        let colStr=`mainHeadersRow${element.id}: any = [];`;
        this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, colStr);
      }

      if(element.mainFootersRow.length>0){
        let colStr=`mainFootersRow${element.id}: any = [];`;
        this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, colStr);
      }
      
      this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, funcStr);
        
      }
      this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    }
   
  }

  

  addMainHeadersRow(field){
    let str="";
    if(field.mainHeadersRow.length>0){
      str+=`
      let header=[];
      header=row.headerColumn?.filter((res) => !!res.headerText).map((res) => res.colDef);
      if(header.length>0){
        let obj:any={};
        obj['headers']=header;
        obj['stickyHeader']=row.stickyHeader;
        if(obj && Object.entries(obj).length>0)
        this.mainHeadersRow${field.id}.push(obj);
      }`;
    }
    return str;
  }
  addMainFootersRow(field){
    let str="";
    if(field.mainFootersRow.length>0){
      str+=`
      let footer=[];
      footer=row.headerColumn?.filter((res) => !!res.footerText).map((res) => res.colDef);
      if(footer.length>0){
        let obj:any={};
        obj['footers']=footer;
        obj['stickyFooter']=row.stickyFooter;
        if(obj && Object.entries(obj).length>0)
        this.mainFootersRow${field.id}.push(obj);
      }`;
    }
    return str;
  }
  checkboolean(data){
    if(typeof(data)==='object'){
      return data;
    }
    else if(data===true || data===false){
      return data;
    }
    else if(!isNaN(Number(data.toString()))){
      return data;
    }
    else if(data.includes('this.')){
      return data;
    }
    else
    return `'${data}'`;
  }
  propTypes =['properties','behavior','accessibility','matFormFieldProperties','validation'];

  searchProperties(control,prop){
    let foundControl;
    for (let i = 0; i < this.propTypes.length; i++) {
      const proptype = this.propTypes[i];
      if(control[proptype] && control[proptype].length>0){
        foundControl= control[proptype].find(p=>p.changeableKey===prop);
        if(foundControl){
          break;
        }
      }
    }
    return foundControl;
  }
  getEventsStr(control){
    let str='';
    str += '{';
    let keys =  Object.keys(control);
    keys.forEach((key,index)=>{
      if(!['body','args'].includes(key)){
        if(key=='functionCB'){
          str += `${key}:${control[key]}`;
        }
        else{
          str += `${key}:${JSON.stringify(control[key])}`;
        }
        if(index+1 < keys.length){
          str+=',';
        }
      }
    })
    str += '}';
    return str;
  }
  getControlStr(control){
    let str='';
    let keys =  Object.keys(control);
    str += '{';
    keys.forEach((key,index)=>{
      if(key=='value' && Array.isArray(control[key]) && control[key].length && control[key].length>0){
        //container
        str+='value:['
        control[key].forEach((subControl,sIndex)=>{
          str+=this.cleanControlStr(JSON.parse(JSON.stringify(subControl)));
          if(sIndex+1 < control[key].length){
            str+=',';
          }
        });
        str+=']';
        if(index+1 < keys.length){
          str+=',';
        }
      }
      let prop = this.searchProperties(control,key);
      if(['id','customName','name','type','parentId','columnIndex'].includes(key)
       || (!prop && !this.propTypes.includes(key))){
        str += `${key}:${this.checkboolean(control[key])}`;
        if(index+1 < keys.length){
          str+=',';
        }
      }
      else{
        //prop contains all information of control[key] foreg label for button 
        //now check if this prop is attached with a variable
        if(prop && prop.type=="events"){
          str+= `${key}:${this.getEventsStr(control[key])}`
        }
        else if(prop && prop.linkVariable && prop.variable 
          && prop.variable.variableData &&
          prop.variable.variableType==="exVariable" ){
            let variableValue=`this.${this.service.expToHTML(prop.value)}`;
            str += `${prop.changeableKey}:${this.checkboolean(variableValue)}`
        }
        else if(prop){
          if(prop.functype && prop.value){
            //deal with functions over here
            str += `${prop.changeableKey}:this.${prop.value}`
          }
          else if(prop.value){
            str += `${prop.changeableKey}:${this.checkboolean(prop.value)}`;
          }          
        }
        if(index+1 < keys.length && prop && prop.value){
          str+=',';
        }
      }
    })
    str += '}';
    return str;
  }
  cleanControlStr(control){
    let str='';
    let keys =  Object.keys(control);
    let renderingProps;
    if(control['type']=='flexLayout'){
      renderingProps = this.service.componentMapper[control['type']].getRenderingProps('flexLayout');
    }
    else if([HeadingEnum.H1,HeadingEnum.H2,
      HeadingEnum.H3,HeadingEnum.H4,
      HeadingEnum.H5,HeadingEnum.H6, 
      HeadingEnum.P,HeadingEnum.Span].includes(control['type'])){
      renderingProps = this.service.componentMapper[control['type']].getRenderingProps(control['type']);
    }
    else{
      if(this.service.componentMapper[control['type']]){
        renderingProps = this.service.componentMapper[control['type']].getRenderingProps();
      }
    }
    keys.forEach(key=>{
      if(!renderingProps?.includes(key) && !this.propTypes.includes(key) ){
        delete control[key]
      }
      else if(control[key]==='' || !control[key] || control[key]===null || control[key].length<=0){
        delete control[key]
      }
    });
    str+=`${this.getControlStr(control)}`
    return str;
  }
  getAgGridControlsStr(prop){
    let str=`cellRenderer:"fieldRendererComponent",
    cellRendererParams:{
      value:{
        controls:[
      `;
    if(prop.controls && prop.controls.length>0){
      prop.controls.forEach((control,index)=>{
        str+=`${this.cleanControlStr(JSON.parse(JSON.stringify(control)))}`;
        if(index+1 < prop.controls.length){
          str+=',';
        }
      })
    }
    str+=`]
      }
    }`;
    return str;
  }
  returnColDefStr(props){ //element.colDefs.extended
    let str='{';
    let newProps = [];
    props.forEach((prop)=>{
      if(prop.type==='propsArr' && prop?.columnDefs && prop?.columnDefs?.length>0){
        newProps.push(prop);
      }
      else{
        if(prop.value===null || !prop || !prop.value || prop.value==='' || prop?.value?.length<=0){
        }
        else{
          newProps.push(prop);
        }
      }
    })
    props = newProps;
    let length=props.length;
    props.forEach((prop,index)=>{
      if(prop.type!=='propsArr'){
        let variableValue;
        if(prop.changeableKey==='advanced' && prop.value){
          str += `${this.getAgGridControlsStr(prop)}`;
        }
        if(prop.changeableKey!=='advanced'){
          if(prop.linkVariable && prop.variable 
            && prop.variable.variableData &&
            prop.variable.variableType==="exVariable"){
              variableValue=`this.${this.service.expToHTML(prop.value)}`;
              str += `${prop.changeableKey}:${this.checkboolean(variableValue)}`;
          }
          else{
            if(prop.functype && prop.value){
              //deal with functions over here
              str += `${prop.changeableKey}:this.${prop.value}`
            }
            else if(prop.value){
              str += `${prop.changeableKey}:${this.checkboolean(prop.value)}`;
            }          
          }
        }
      }
      else if (prop.type==='propsArr' && prop?.columnDefs?.length>0){
        str += `children:[`;
        let lengthChild=prop?.columnDefs?.length;
        // let indexChild=0;
        prop?.columnDefs?.forEach((column,indexChild)=>{
          let value = this.returnColDefStr(JSON.parse(JSON.stringify(column.extendedProps)));
          if(value!==''){
            str+=`${value}`;
          }
          else{
            lengthChild--;
          }
          if(indexChild+1 < lengthChild && value!==''){
            str+=',';
          }
        })
        str += `]`;
      }
      // if(!prop || prop.value===null || !prop.value || prop.value===''){
      //   length--;
      // }
      if(index+1 < length){
        str+=',';
      }   
    });
    str+='}'
    return str;
  }
  addColumnArrayGrid(element:any){
    let str='';
    let props= [...this.propService.getColDefProps(element.id)]
    if(element && element.colDefs && element.colDefs.length>0){
      str+=`colDefs${element.id}=[`;
      for (let index = 0; index < element.colDefs.length; index++) {
        const data = element.colDefs[index]; //object//one col def
        str+='{'
        Object.keys(data).forEach((key,kIndex)=>{
          if(this.service.checkfunctionProps(key,props)){
            //deal with functions over here
            str += `${key}:this.${data[key]}`
          }
          else{
            str += `${key}:${this.checkboolean(data[key])}`
          }
          if(kIndex+1 < Object.keys(data).length){
            str+=',';
          }
        });
        str+='}'
        if(index+1 < element.colDefs.length){
          str+=',';
        }
      }
      str+="]";
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    return str;
  }
  getContextStr(colDefs,field){
    let str='',varStr='';
    if(colDefs && colDefs.length>0){
      for (let i = 0; i < colDefs.length; i++) {
        const col = colDefs[i];
        if(col.cellRenderer=="fieldRendererComponent"){
          let cIndex = field.properties.findIndex(p=>p.changeableKey=="context");
          if(cIndex>=0){
            varStr+=`${field.properties[cIndex].value};`
            str+=`this.${field.properties[cIndex].value}={
              componentParent:this
            }`;
            break;
          }
        }
        else if(col.children && col.children.length>0){
          let mainStr=this.getContextStr(col.children,field)
          str+=`${mainStr.funcStr}`;
          varStr+=`${mainStr.varStr}`;
          break
        }
      }
    }
    return {
      funcStr:str.trim(),
      varStr:varStr.trim()
    };
  }
  getStrForRowData(colDefs,field){
    let str="";
    for (let i = 0; i < colDefs.length; i++) {
      const col = colDefs[i];
      if(col.cellRenderer=="fieldRendererComponent"){
        let rIndex = field.properties.findIndex(p=>p.changeableKey=="rowData");
        if(rIndex>=0 && field.rowData?.length>0 && field.rowData[0]?.data==''){
          str+=`${field.properties[rIndex].value}=[{
            data:''
          }]`;
          break;
        }
      }
      else if(col.children && col.children.length>0){
        str+=`${this.getStrForRowData(col.children,field)}`;
        break
      }
    }
    return str.trim();
  }
  getStrForFieldRendererProps(colDefs,field){
    let str='';
    for (let i = 0; i < colDefs.length; i++) {
      const col = colDefs[i];
      if(col.cellRenderer=="fieldRendererComponent"){
        let fcIndex = field.properties.findIndex(p=>p.changeableKey=="frameworkComponents");
        if(fcIndex>=0){
          str+=`${field.properties[fcIndex].value}={
            'fieldRendererComponent':FieldRendererComponent
          }`;
          break;
        }
      }
      else if(col.children && col.children.length>0){
        str+=`${this.getStrForFieldRendererProps(col.children,field)}`;
        break
      }
    }
    return str.trim();
  }
  addFieldRendererProps(field){
    let str='';
    if(field && field.colDefs && field.colDefs.length>0){
      str+=`${this.getStrForFieldRendererProps(field.colDefs,field)}`;
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    return str;
  }
  addApiProps(field){
    let str='';
    if(field && field.api){
      str+=`${field.api};`;
    }
    if(field && field.gridApi){
      str+=`${field.gridApi};`;
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    return str;
  }
  addRowData(field){
    let str='';
    if(field && field.colDefs && field.colDefs.length>0){
      str+=`${this.getStrForRowData(field.colDefs,field)}`;
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    return str;
  }
  addContextStr(field){
    let str = '';
    let varStr = '';
    let contextStr = this.getContextStr(field.colDefs,field);
    if(field && field.colDefs && field.colDefs.length>0){
      str+=`${contextStr.funcStr}`;
      varStr+=`${contextStr.varStr}`;
    }
    this.scriptData = this.appendInFunctionStr(this.scriptData,str);
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, varStr);
    return str;
  }
  appendInFunctionStr(scriptData,str){
    if(this.scriptData.indexOf(constants.functionCallPart1)<0 && this.scriptData.indexOf(constants.functionCallPart2)>=0){
      this.scriptData = this.scriptData.replace(constants.functionNeedleStart,constants.functionNeedleStart + '\n' + constants.functionCallPart1);
    }
    if(this.scriptData.indexOf(constants.functionCallPart1)<0 && this.scriptData.indexOf(constants.functionCallPart2)<0){
      this.scriptData = this.scriptData.replace(constants.functionNeedleStart,constants.functionNeedleStart + '\n' + constants.functionCallPart1+'\n'+constants.functionCallPart2+'\n');
    }
    return str ? scriptData
      .replace(constants.nonEditableFunctionCall, `${constants.nonEditableFunctionCall} \n ${str}\n`)
      : scriptData;
  }
  addColumnAgGrid(field){
    let str='';
    if(field){
      let columnField = field.properties.find(prop=>prop.changeableKey==='columns');
      if(columnField && columnField.columnDefs){
        str+=`colDefs${field.id}=[`;
        columnField.columnDefs.forEach((column,index)=>{
          str+=this.returnColDefStr(JSON.parse(JSON.stringify(column.extendedProps)));
          if(index+1 < columnField.columnDefs.length){
            str+=',';
          }
        })
        str+="]";
      }
    }
    this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    return str;
  }
 
  addModules(element){
    let str='';
    let propsArr = [...this.propService.getColDefProps(element.id)]
    if(element && this.service.checkEnterpriseProp(element,propsArr)){
      str+=`public modules: Module[] = AllModules;`;
      this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
    }
  }
  addColumnArray(element: any) {
    let str=``;
    if(element.columns && element.mainColumns.length>0){
      str+=`columns${element.id}=[`
      for (let index = 0; index < element.mainColumns.length; index++) {
        const data = element.mainColumns[index];
        str+=`{
          colDef:'${data.colDef!==undefined?data.colDef:''}',
          headerText: '${data.headerText!==undefined?data.headerText:''}',
          cellDataSourceKey : '${data.cellValue!==undefined?data.cellValue:''}',
          footerText: '${data.footerText!==undefined?data.footerText:''}',
          sticky:${data.sticky?data.sticky:false},
          stickyEnd:${data.stickyEnd?data.stickyEnd:false},
          sort:${data.sort?data.sort:false},
          draggable:${data.draggable?data.draggable:false},
          cssClassFriendlyName:'${data.cssClassFriendlyName?data.cssClassFriendlyName:''}'
        }`;
        if(index+1 < element.mainColumns.length){
          str+=',';
        }
      }
      str+="]";
      if(element.mainHeaders.length>0){
        let colStr=`mainHeaders${element.id} = this.columns${element.id}.filter((res) => !!res.headerText).map(c => c.colDef);`;
        this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, colStr);
      }
      if(element.mainFooters.length>0){
        let colStr = `mainFooters${element.id} = this.columns${element.id}.filter((res) => !!res.footerText).map(c => c.colDef);`;
        this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, colStr);
      }
      
      this.scriptData = this.scriptGeneratorService.appendStringAfterNonEditableMessage(this.scriptData, str);
     
    }
  }



  async getVariableScript(scriptData, attachedComponents: ComponentConfig[], addDefaultInjection?: boolean) {
    this.SpinnerService.show();
    try {
      const success = await this.service.getApi(this.endPoints.endPointObj.getPageVariable + this.pageData?.pid, 1)
        .pipe(takeUntil(this.destroyed$)).toPromise();

      if (success.status === 200) {
        if (success.status === 200) {
          this.variableList = success.body;
          // scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.editableMsgPart1, constants.editableMsgPart2);
          let variableStr = await this.createVariableStr(this.variableList);
          const comparisonVariables = this.getComparisonStr(this.draggedArray);
          const conditionalValidator = this.getConditionalValidator(this.draggedArray);

          if (variableStr === '') {
            scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.editableMsgPart1, constants.editableMsgPart2);
          }
          else {
            if (scriptData.indexOf(constants.editableMsgPart1) < 0) {
              scriptData = scriptData.replace(constants.needleStartRegex, constants.needleStartStr + '\n' + constants.editableMsgPart1 + '\n' + constants.editableMsgPart2);
            }
          }
          if (attachedComponents?.length <= 0) {
            scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.generatedFunctionsMsg.start, constants.generatedFunctionsMsg.end)
          }
          if ((this.scriptGeneratorService.removeNonEditablePartOrNot(this.draggedArray))) {
            if (!this.scriptGeneratorService.containsAutoGeneratedScriptComponents(this.draggedArray, 'nonEditable') && comparisonVariables === '' && conditionalValidator === '') {
              scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.nonEditableMsgPart1, constants.nonEditableMsgPart2);
            }
            if (!this.scriptGeneratorService.containsAutoGeneratedScriptComponents(this.draggedArray, 'editable')) {
              scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.autoGeneratedEditableComponentsMsg.start, constants.autoGeneratedEditableComponentsMsg.end)
            }
            if (!this.scriptGeneratorService.containsAutoGeneratedScriptComponents(this.draggedArray, 'ngOnInitNonEditable')) {
              scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.ngOnInitNonEditableMsg.start, constants.ngOnInitNonEditableMsg.end)
            }
          }
          else {
            if (scriptData.indexOf(constants.nonEditableMsgPart1) < 0 && scriptData.indexOf(constants.nonEditableMsgPart2) >= 0) {
              scriptData = scriptData.replace(constants.needleStartRegex, constants.needleStartStr + '\n' + constants.nonEditableMsgPart1);
            }
            if (scriptData.indexOf(constants.nonEditableMsgPart1) < 0 && scriptData.indexOf(constants.nonEditableMsgPart2) < 0) {
              scriptData = scriptData.replace(constants.needleStartRegex, constants.needleStartStr + '\n' + constants.nonEditableMsgPart1 + '\n' + constants.nonEditableMsgPart2);
            }
          }
          scriptData = scriptData
            .replace(constants.nonEditableMsgPart1, `${constants.nonEditableMsgPart1}\n\t${comparisonVariables}\n\t${conditionalValidator}\n\t`);

          scriptData = scriptData
            .replace(constants.editableMsgPart1, `${constants.editableMsgPart1}\n\t${variableStr}\n\t`);

          const functionCallsStr = this.getfilteredOptionsSTR(this.draggedArray);
          if (functionCallsStr === '' || ((!this.draggedArray || this.draggedArray?.length <= 0)
            || (this.draggedArray?.length > 0 && !this.findAgGrid(this.draggedArray)))) {
            scriptData = this.scriptGeneratorService.removeNeedles(scriptData, constants.functionCallPart1, constants.functionCallPart2);
          }
          else {
            if (scriptData.indexOf(constants.functionCallPart1) < 0 && scriptData.indexOf(constants.functionCallPart2) >= 0) {
              scriptData = scriptData.replace(constants.functionNeedleStart, constants.functionNeedleStart + '\n' + constants.functionCallPart1);
            }
            if (scriptData.indexOf(constants.functionCallPart1) < 0 && scriptData.indexOf(constants.functionCallPart2) < 0) {
              scriptData = scriptData.replace(constants.functionNeedleStart, constants.functionNeedleStart + '\n' + constants.functionCallPart1 + '\n' + constants.functionCallPart2 + '\n');
            }
          }
          scriptData = scriptData.replace('DONT REMOVE THIS LINE.', `DONT REMOVE THIS LINE. \n ${functionCallsStr}\n\t`);

          //constructor service injections
          if (scriptData.indexOf('constructor(') >= 0) {
            let serviceInjectionCode = this.getServiceInjectionCode(this.variableList);
            scriptData = scriptData.replace('constructor(', `constructor(${serviceInjectionCode}${serviceInjectionCode !== '' && addDefaultInjection ? ',' : ''}`)
          }
          this.storeScript = scriptData;
          this.scriptData = scriptData;
          this.SpinnerService.hide();
          this.service.scriptData.next(this.storeScript);
          return scriptData;
        }
      }
    }
    catch {
      this.variableList = [];
    }
  }
  getTreeControlAndFlattenerStr(id) {
    return `treeControl${id} = new FlatTreeControl<any>(
            item => item.level,
            item => item.expandable,
          );
          treeFlattener${id} = new MatTreeFlattener(
            this._transformer${id},
            item => item.level,
            item => item.expandable,
            item => item.children,
          );
          dataSource${id} = new MatTreeFlatDataSource<any>(this.treeControl${id}, this.treeFlattener${id});
          `
  }
  getTreeNestedControlStr(id) {
    return `nestedTreeControl${id} = new NestedTreeControl<any>(
            item => item.expandable,
          );
          dataSource${id} = new MatTreeNestedDataSource<any>();
          `
  }
  findAgGrid(draggedArray: FieldConfig[]) {
    let flag = false;
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(['grid', 'gridTile', 'flexLayout','accordion','toolbar','card',
      'cardHeader','cardAction','cardFooter','matList',
      'cardContent','cardGroup',
      'matExpansionPanel','panelHeader','panelActions',
      'panelContent','sideNav','sideNavLeft','sideNavRight','sideNavContainer','tabGroup','tab','tabContent','tabLabel'].includes(element.type)){
        flag = this.findAgGrid(element.value);
        continue;
      }
      if(element.type==='agGrid' || element.type==='autoComplete'){
        flag = true;
      }
    }
    return flag;
  }

  addFunctionCallAdditionalHeaderFooter(draggedArray: FieldConfig[]) {
    let str='';
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(element.name==="matTable"){
        if(element?.mainHeadersRow?.length>0){
          str=`this.mapMainHeadersFootersArray${element.id}();`;
          break;
        }
      }
    }
    return str;
  }
  addSortingStr(draggedArray: FieldConfig[]) {
    let str="";
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(element.name==="matTable"){
        for (let index = 0; index < element.mainColumns.length; index++) {
          const data = element.mainColumns[index];
        if(data.sort){
          str+=`this.dataSource${element.id}.sort = this.sort${element.id};\n\t`;
          break;
        }
        }
      }
    }
    return str;
  }
  addPaginationStr(draggedArray: FieldConfig[]) {
    let str="";
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(element.name==="matTable"){
        if(element.addPagination && element.dataSource.length>0){
          str+=`this.dataSource${element.id}.paginator = this.paginator${element.id};\n\t`;
        }
      }
    }
    return str;
    }

  getComparisonStr(draggedArray: any[]) {
    let str='';
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      const property1 = draggedArray[index].properties.find(prop=>prop.name==="comparisonStart");
      const property2 = draggedArray[index].properties.find(prop=>prop.name==="comparisonEnd");

      if(element.comparisonStart && property1 && property1.variable && (property1.variable.variableData==="" || property1.variable.variableData===null) ){
        str += `comparisonStart${element.id} = new Date('${element.comparisonStart}');\n`;
      }
      if(element.comparisonEnd && property2 && property2.variable && (property2.variable.variableData==="" || property2.variable.variableData===null)){
        str += `comparisonEnd${element.id} = new Date('${element.comparisonEnd}');\n`;
      }
    }

    return str;
  }
  getConditionalValidator(draggedArray: any[]) {
    let str='';
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if(['grid','form' ,'gridTile', 'div','stepper','accordion','toolbar','toolbarRow','step','card','matList',
      'cardHeader','cardAction','cardFooter','cardContent', 'cardGroup','matExpansionPanel', 'dialog', 'bottomSheet',
      'matDialogContent', 'matDialogActions', 'matDialogTitle','snackbar',
      'panelHeader','panelActions','panelContent','sideNav','sideNavContainer','sideNavLeft',
      'sideNavRight','tab','tabGroup','tabContent','tabLabel'].includes(element.type)){
        str+= this.getConditionalValidator(element.value);
        if(str.includes(this.conditionalValidatorFuncStr)){
          return str;
        }
      }
      if (element.generateFormControl && element.validation && element.validation.length) { 
        for (let i = 0; i < element.validation.length; i++) {
          if(element.validation[i].name==="required" && !str.includes(this.conditionalValidatorFuncStr)){
            str+=this.conditionalValidatorFuncStr;
            return str;
          }
        }
      }
    }

    return str;
  }
 
  getfilteredOptionsSTR(draggedArray,type?,group?){
    let str='';
    for (let index = 0; index < draggedArray.length; index++) {
      const element = draggedArray[index];
      if (['grid', 'matList','gridTile', 'flexLayout','stepper','accordion','toolbar','toolbarRow','step','card','cardHeader','cardAction','cardFooter','cardContent','cardGroup','matExpansionPanel','panelHeader','panelActions','panelContent','sideNav','sideNavLeft','sideNavRight','sideNavContainer'].includes(element.type)) {
        str += this.getfilteredOptionsSTR(element.value);
      }
      else if(element.type==="form"){
        str += this.getfilteredOptionsSTR(element.value,'form',element.customName);
      }
      else{
        if(element.type==="autoComplete"){

          let prop = element.properties.find(prop=>prop.name==="filteredOptions")
          if(element.filterFunc){
            if(element.filteredOptions && prop && prop.variable
              && prop.variable.variableData && prop.variable.variableData!==null
               && prop.variable.variableType==="exVariable"
              ){ 
                if(type && type==="form" && group){
                  str += `this.${group}.controls.${element.formControl}.valueChanges.subscribe(res=>{
                    this.${prop.variable.variableData.variableName}=this.${element.filterFunc}(res);
                  });`;
                } 
                else{
                  str += `this.${element.formControl}.subscribe(res=>{
                    this.${prop.variable.variableData.variableName}=this.${element.filterFunc}(res);
                  });`;
                }            
                
            }
            else if(element.filteredOptions && prop && prop.variable
               && prop.variable.variableData && prop.variable.variableData!=="" 
               && prop.variable.variableType==="expression"){
                str += `this.${element.formControl}.subscribe(res=>{
                  this.${prop.variable.variableData}=this.${element.filterFunc}(res);
                });`;
            }
          }
        }
       else if(element.type==="chiplist" && element.objectType && element.objectType==="autocomplete"){

        let prop = element.properties.find(prop=>prop.name==="filteredOptions")
        if(element.filterFunc){
          if(element.filteredOptions && prop && prop.variable
            && prop.variable.variableData && prop.variable.variableData!==null
             && prop.variable.variableType==="exVariable"
            ){ 
              if(type && type==="form" && group){
                str += `this.${group}.controls.${element.formControl}.valueChanges.subscribe(res=>{
                  this.${prop.variable.variableData.variableName}=this.${element.filterFunc}(res);
                });`;
              } 
              else{
                str += `this.${element.formControl}.subscribe(res=>{
                  this.${prop.variable.variableData.variableName}=this.${element.filterFunc}(res);
                });`;
              }            
              
          }
          else if(element.filteredOptions && prop && prop.variable
             && prop.variable.variableData && prop.variable.variableData!=="" 
             && prop.variable.variableType==="expression"){
              str += `this.${element.formControl}.subscribe(res=>{
                this.${prop.variable.variableData}=this.${element.filterFunc}(res);
              });`;
          }
        }
      }

      }
      }
      
    return str;
  }
  
  createFunctionCallStr(variableList: any) {
    var str = '';
    for (var i = 0; i < variableList.length; i++) {
      if (variableList[i].targetAction === "restApi" || variableList[i].targetAction === "serviceVariable") {
        str=str+`this.get${variableList[i].variableName}();\n`;
      }
    }
    return str;

  }
  getServiceMap(variableList){
    let serviceMap=new Map();
    variableList?.forEach((variable,i) => {
      if(variable.targetAction==="serviceVariable" || variable.targetAction==="restApi"){
        let sName = 'service';
        try {
          const sNameArr = variable.serviceName.split('/');
          sName = sNameArr[sNameArr.length - 1].split('.')[0];
        } catch(e){}
        serviceMap.set(sName,sName);
      }
    });
    return serviceMap;
  }
  getServiceInjectionCode(variableList){
    let str="";
    let serviceMap = [...this.getServiceMap(variableList).keys()];
    let length=serviceMap.length;
    serviceMap?.forEach((sName,i) => {
     
      str += `private ${sName[0].toLowerCase() + sName.slice(1)}:${sName[0].toUpperCase() + sName.slice(1)}`;
        if(i+1!==length){
          str+=',';
        }
    });
    return str;
  }
  //create variables string created for a page
  async createVariableStr(variableList) {
    var str = '';
    for (var i = 0; i < variableList.length; i++) {
      if (variableList[i].dataValue) {
        var dataValue = JSON.parse(variableList[i].dataValue);
      } else {
        dataValue = undefined;
      }
      var  params= {};
      var  headers= {};
      var  parameters = {};
      let prefix = '';

      if (variableList[i].targetAction === "input") {
        prefix = '@Input() ';
      }
      if (variableList[i].variableType === "date") {
        if (variableList[i].isList == "true") {
          str += `${prefix}${variableList[i].variableName}: Date[] =[`;
          for (let index in dataValue) {
            str += `${Number(index) > 0 ? ',' : ''} new Date("${dataValue[index]}")`;
          }
          str += `];\n\t`;
        } else if (dataValue[0].dataValue) {
          str += `${prefix}${variableList[i].variableName}: Date=`;
          str += `new Date("${dataValue[0].dataValue}");\n\t`;
        }
        
      }

      else if (variableList[i].variableType === "string" || variableList[i].variableType === "number" || variableList[i].variableType === "boolean") {
        if (variableList[i].isList == "true") {
          if (dataValue[0]) {
            var list = '[';
            for (var j = 0; j < dataValue.length; j++) {
              if(variableList[i].variableType === "string") {
                list += `'${dataValue[j]}'`
              } else {
                list += `${dataValue[j]}`
              }
              if(j+1 < dataValue.length) {
                list += ', ';
              }
            }
            list += ']';
            str += `${prefix}${variableList[i].variableName}: ${['objectStructured','objectJson'].includes(variableList[i].variableType)?'any':variableList[i].variableType}[] = ${list};\n\t`
          }
          else {
            str += `${prefix}${variableList[i].variableName}: ${['objectStructured','objectJson'].includes(variableList[i].variableType)?'any':variableList[i].variableType}[] = [];\n\t`;
          }
        } else {
          if (dataValue[0].dataValue != undefined) {
            if(variableList[i].variableType === "string"){
              str += `${prefix}${variableList[i].variableName}: ${['objectStructured','objectJson'].includes(variableList[i].variableType)?'any':variableList[i].variableType} = '${dataValue[0].dataValue}';\n\t`
            } else {
              str += `${prefix}${variableList[i].variableName}: ${['objectStructured','objectJson'].includes(variableList[i].variableType)?'any':variableList[i].variableType} = ${dataValue[0].dataValue};\n\t`
            }
          } else {
            str += `${prefix}${variableList[i].variableName}: ${['objectStructured','objectJson'].includes(variableList[i].variableType)?'any':variableList[i].variableType};\n\t`
          }
        }
      }  else if (variableList[i].targetAction === "output") {
        str = str + `  @Output() ${variableList[i].variableName} = new EventEmitter<any>();\n\t`;
      }  else if (variableList[i].targetAction === "viewChild") {
        str = str + `  @ViewChild('${variableList[i].variableName}') ${variableList[i].variableName}: ElementRef;\n\t`;
      } else {
        
        if (variableList[i].targetAction === "restApi") {
          // variableList[i].requestParams = [];
          // variableList[i].requestHeaders = [];
          let sName = 'service';
          try {
            const sNameArr = variableList[i].serviceName.split('/');
            sName = sNameArr[sNameArr.length - 1].split('.')[0] + 'Service';
          } catch(e){}
          // str = str + ` ${variableList[i].variableName} = this.${sName}.${variableList[i].methodName}(`;
          str = str + `\n\t${variableList[i].variableName};\n\t get${variableList[i].variableName}(){
            ${variableList[i].functionBody?variableList[i].functionBody.trim():''}
            this.${sName}.${variableList[i].methodName}(`;
          if(variableList[i].requestHeaders){
            if(this.jsonUtilService.IsJsonString(variableList[i].requestHeaders)){
              var headerArr = JSON.parse(variableList[i].requestHeaders);
              if(headerArr.length>0 && headerArr[0].key!==''){
                  str = str + `{`;
                // var headerArr = variableList[i].requestHeaders;
                  for (let j = 0; j < headerArr.length; j++) {
                  str = str + `'${headerArr[j].key}' : '${headerArr[j].value}'`
                  if(j < headerArr.length -1){
                    str = str + ','
                  }
                  }
                  str = str + `},`;
                }
                else{
                  str = str+'{},';
                }
            }
            else{
              //expression
              str=str+this.service.expToHTML(variableList[i].requestHeaders)+',';
            }
          }
          else {
            '{},';
          }

          if(variableList[i].requestParams){
            if(this.jsonUtilService.IsJsonString(variableList[i].requestParams)){
              var paramArr = JSON.parse(variableList[i].requestParams);
              if(paramArr.length>0 && paramArr[0].key!==''){
                str = str + `{`;
                for (let j = 0; j < paramArr.length; j++) {
                str = str + `'${paramArr[j].key}' : '${paramArr[j].value}'`
                if(j < paramArr.length -1){
                  str = str + ','
                }
                }
                str = str + `}`;
              }
              else{
                str=str+'{}';
              }
            }
            else{
              str=str+this.service.expToHTML(variableList[i].requestParams);
            }
          } 
          else {
            '{}';
          }
          if(variableList[i].requestBody && variableList[i].apiMethod==="post"){
            if(this.jsonUtilService.IsJsonString(variableList[i].requestBody)){
              var bodyArr = JSON.parse(variableList[i].requestBody);
              if(variableList[i].requestBody){
                str=str+','+variableList[i].requestBody.trim();
              }
              else{
                str=str+',{}';
              }
            }
            else{
              str=str+','+this.service.expToHTML(variableList[i].requestBody);
            }
          } 
          else {
            '{}';
          }


          str = str + `)${variableList[i].responseBody?variableList[i].responseBody:''}`+`\n\t}\n\t`;
        }
        else if (variableList[i].targetAction == "serviceVariable") {
          await this.getServiceFunction(variableList[i].projectId, variableList[i].serviceName, variableList[i].methodName)
            .then(result => {
              if (result['targetAction'] === 'restApi') {
                // Handle the result here
                console.log(result);
                variableList[i]['parameters'] = result['parameters'];
                variableList[i].requestHeaders = result['requestHeaders'];
                variableList[i].requestParams = result['requestParams'];
                variableList[i].requestBody = result['requestBody'];
                variableList[i].responseBody = `.subscribe(response => {\n\n\t\tthis.${variableList[i].variableName}=response;\n\t\t\tconsole.log(response);\n});\n`;
                variableList[i].apiMethod = result['apiMethod'];
              }
              if (result['apiMethod'] === 'post') {
                variableList[i].requestBody = 'qwerty';
              }
            })
            .catch(error => {
              // Handle any errors here
              console.error(error);
            });
          // variableList[i].parameters= [{parameterName:"id", parameterValue:"1"}, {parameterName:"name", parameterValue:"asdf"}];
       
          let sName = 'service';
          try {
            const sNameArr = variableList[i].serviceName.split('/');
            sName = sNameArr[sNameArr.length - 1].split('.')[0];
            sName = sName[0].toLowerCase() + sName.slice(1);
            
          } catch(e){}
          // str = str + ` ${variableList[i].variableName} = this.${sName}.${variableList[i].methodName}(`;
          str = str + `\n\t${variableList[i].variableName};\n\t get${variableList[i].variableName}(){
            ${variableList[i].functionBody?variableList[i].functionBody.trim():''}
            this.${variableList[i].variableName} = this.${sName}.${variableList[i].methodName}(`;
            if(variableList[i].requestHeaders){
              if(this.jsonUtilService.IsJsonString(variableList[i].requestHeaders)){
                var headerArr = JSON.parse(variableList[i].requestHeaders);
                if (headerArr.length > 0 && headerArr[0].key !== '') {
                  str = str + `{`;
                  // var headerArr = variableList[i].requestHeaders;
                  for (let j = 0; j < headerArr.length; j++) {
                    if (headerArr[j].key !== '') {
                      str = str + `'${headerArr[j].key}' : '${headerArr[j].value}'`
                      if (j < headerArr.length - 1) {
                        str = str + ','
                      }
                    }
                  }
                  str = str + `},`;
                }
              }
              else{
                //expression
                str=str+this.service.expToHTML(variableList[i].requestHeaders)+',';
              }
            }
          if(variableList[i].requestParams){
            if(this.jsonUtilService.IsJsonString(variableList[i].requestParams)){
              var paramArr = JSON.parse(variableList[i].requestParams);
              if(paramArr.length>0 && paramArr[0].key!==''){
                // str = str + `(`;
                for (let j = 0; j < paramArr.length; j++) {
                  let key = this.getParamKey(paramArr[j]);
                  str = str + `${paramArr[j]['keyType' + key] != 'boolean' ? "\"" : ''}${paramArr[j][key]}${paramArr[j]['keyType' + key] != 'boolean' ? "\"" : ''}`
                    if (j < paramArr.length - 1) {
                      str = str + ','
                  }
                }
                // str = str + `)`;
              }
            }
          }
          if(variableList[i].requestBody && variableList[i].apiMethod==="post"){
            if(this.jsonUtilService.IsJsonString(variableList[i].requestBody)){
              var bodyArr = JSON.parse(variableList[i].requestBody);
              if(variableList[i].requestBody){
                str=str+','+variableList[i].requestBody.trim();
              }
            }
            else{
              str=str+','+this.service.expToHTML(variableList[i].requestBody);
            }
          }
          if (variableList[i].parameters) {
            // str = str + `{`;
            var paramsArr = JSON.parse(variableList[i].parameters);
            for (let j = 0; j < paramsArr.length; j++) {
              str =str+`${paramsArr[j].parameterValue}`;
              if(j < paramsArr.length -1){
                str = str + ','
              }
            }
            // str = str + `}`;
          } else {
            '';
          }
          str = str + `)${variableList[i].responseBody?variableList[i].responseBody:''} 
        }\n\t`;
        
        }
        else {
        if (!dataValue || !dataValue.length || dataValue[0].dataValue === null) {
            str = str + `  ${prefix}${variableList[i].variableName};\n\t`;
        }
        else if(variableList[i].variableType=="objectJson"){
          str = str + `  ${prefix}${variableList[i].variableName}: any = ${JSON.parse(variableList[i].dataValue)};\n\t`;
        }
        else if(variableList[i].variableType=="objectStructured" && variableList[i].isList == "false"){
          
          let value = this.getObjectTypeVariableStringValueSingle(variableList[i].objectValue, variableList[i].dataValue);
          str = str + `  ${prefix}${variableList[i].variableName}: any = ${value};\n\t`;
        }
        else if(variableList[i].variableType=="objectStructured" && variableList[i].isList == "true"){
          let valueStr = this.getObjectTypeVariableStringValue(variableList[i].objectValue,variableList[i].dataValue)

          str = str + `  ${prefix}${variableList[i].variableName}:any[] = ${valueStr};\n\t`;
        }
        else
        str = str + `  ${prefix}${variableList[i].variableName}:any = ${variableList[i].dataValue};\n\t`;
            
        }
      }
    }
    return str;
  }

  getObjectTypeVariableStringValue(keysString: string, valuesString: string) {
    let values = JSON.parse(valuesString) || [];
    let keys = JSON.parse(keysString) || [];

    var valueString = "[";
    values.forEach((value: any, valueIndex: number) => {
      valueString += "\n{";
      keys.forEach((key: any, keyIndex: number) => {
        if (key.keyType == "jsonType") {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        } else if (key.keyType == "date") {
          valueString += `"${key.keyName}" : new Date("${value[key.keyName]}")`;
        } else if (key.keyType == "string") {
          valueString += `"${key.keyName}" : "${value[key.keyName]}"`;
        } else if (key.keyType == "boolean") {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        } else {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        }
        if (keyIndex < keys.length - 1) {
          valueString += ",\n";

        }
      })
      valueString += "\n}";
      if (valueIndex < values.length - 1) {
        valueString += ",";

      }


    })
    return valueString + "]";

  }
  
  getObjectTypeVariableStringValueSingle(keysString: string, valuesString: string) {
    let values = JSON.parse(valuesString) || [];
    let keys = JSON.parse(keysString) || [];

    var valueString = "";
    values.forEach((value: any, valueIndex: number) => {
      valueString += "\n{";
      keys.forEach((key: any, keyIndex: number) => {
        if (key.keyType == "jsonType") {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        } else if (key.keyType == "date") {
          valueString += `"${key.keyName}" : new Date("${value[key.keyName]}")`;
        } else if (key.keyType == "string") {
          valueString += `"${key.keyName}" : "${value[key.keyName]}"`;
        } else if (key.keyType == "boolean") {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        } else {
          valueString += `"${key.keyName}" : ${value[key.keyName]}`;
        }
        if (keyIndex < keys.length - 1) {
          valueString += ",\n";

        }
      })
      valueString += "\n}";
      if (valueIndex < values.length - 1) {
        valueString += ",";

      }


    })
    return valueString;

  }

  getParamKey(data) {
    let value;
    Object.keys(data).forEach(key => {
      if (!key.includes("keyType")) {
        value = key;
      }
    })
    return value;
  }
  async getServiceFunction(id, serviceName, functionName): Promise<boolean> {
        return new Promise((resolve, reject) => {
          let serviceList;
          let functionList;
          let val = 'false';
          let serList = true;
          this.angularService.getAngularServicesByProjectId(id, serList).subscribe(res => {
            if (res) {
              serviceList = res;
              for (let i = 0; i < serviceList.length; i++){
                if (serviceList[i].name === serviceName) {
                    this.functionService.getFunctionById(serviceList[i].id).subscribe(res => {
                      if (res.status === 200) {
                        functionList = res.body;
                        for (let index = 0; index < functionList.length; index++){
                          if (functionList[index].name === functionName) {
                            resolve(functionList[index]);
                          }
                        }
                      }
                    })
                }
              }
            }
          });
        });
    
  }


  // create form control string
  createFormControl(draggedArrayObj) {
    // this.formControlStr = "";
    let str1="";
    for (let j = 0; j < draggedArrayObj.length; j++) {
      if (['grid', 'gridTile', 'flexLayout','accordion'].includes(draggedArrayObj[j].type)) {
        str1 += this.createFormControl(draggedArrayObj[j].value);
      }
      else if(['stepper'].includes(draggedArrayObj[j].type) && draggedArrayObj[j].formControl){
        str1 += `${draggedArrayObj[j].customName  || (draggedArrayObj[j].type + draggedArrayObj[j].id)} : new FormGroup({${this.createFormControl(draggedArrayObj[j].value)}})${draggedArrayObj.length-1!==j?',':''}`;
      }
      else if(['stepper'].includes(draggedArrayObj[j].type) && (draggedArrayObj[j].formControl==="" || draggedArrayObj[j].formControl===null)){
        str1 += this.createFormControl(draggedArrayObj[j].value);
      }
      else if(['step','form'].includes(draggedArrayObj[j].type)){
        if(draggedArrayObj[j].type=='step' && (draggedArrayObj[j].formControl || draggedArrayObj[j]?.stepControl)){
          str1 += `${draggedArrayObj[j].formControl  || draggedArrayObj[j]?.stepControl ||(draggedArrayObj[j].type + draggedArrayObj[j].id)} : new FormGroup({${this.createFormControl(draggedArrayObj[j].value)}})${draggedArrayObj.length-1!==j?',':''}`;
        }
        else if(draggedArrayObj[j].type=='form'){
          str1 += `${draggedArrayObj[j].formControl  || (draggedArrayObj[j].type + draggedArrayObj[j].id)} : new FormGroup({${this.createFormControl(draggedArrayObj[j].value)}})${draggedArrayObj.length-1!==j?',':''}`;
        }
      }
      // else{
        let str='';
      if (draggedArrayObj[j].type === "input" || draggedArrayObj[j].type === "select") {
        str = this.getScriptStrComma('input', "", str1, draggedArrayObj, j);
      } else if (draggedArrayObj[j].type === "checkbox") {
        str = this.getScriptStrComma('checkbox', '', str1, draggedArrayObj, j);
      }
      else if (draggedArrayObj[j].type === "textArea") {
        str = this.getScriptStrComma('textArea', '', str1, draggedArrayObj, j);
      }
      else if (draggedArrayObj[j].type === "datePicker") {
        str = this.getScriptStrComma('datePicker', '', str1, draggedArrayObj, j);
      }
      else if (draggedArrayObj[j].type === "autoComplete") {
        str = this.getScriptStrComma('autoComplete', '', str1, draggedArrayObj, j);
      }
      else if (draggedArrayObj[j].type === "chiplist" && (draggedArrayObj[j].objectType==="input" || draggedArrayObj[j].objectType==="autocomplete") ) {
        str = this.getScriptStrComma('input', '', str1, draggedArrayObj, j);
        
      }
      str1+=str;
      // }
  
    }
    
    return str1;
  }
  //add only if validation exists only required validation
  conditionalValidatorFuncStr=`conditionalValidator(predicate:any, validator:any) {
      return ((formControl:any) => {
        if (!formControl.parent) {
          return null;
        }
        if (predicate()) {
          return validator(formControl); 
        }
        return null;
      })
    }`;

  // create validation array value string
  createValidationStr(obj) {
    let validationStr = '';
    if (obj.validation) {
      if (obj.validation.length) {
        for (let i = 0; i < obj.validation.length; i++) {
          if(obj.validation[i].name==="required" && obj.validation[i].value){
            validationStr += `this.conditionalValidator(() => ${this.
              getValidationStr(obj.validation[i])}, Validators.required),`
          }
          else{
          if (obj.validation[i].addToValidators) {
            if (obj.validation[i].value) {
              validationStr += 'Validators.' + obj.validation[i].name + this.addValidatorValue(obj.validation[i]) + ',';
            }
          }
        }
        }
      }
    }
    return validationStr;
  }
  // create validation array value string
  createValidationStrStartEnd(obj,startOrEnd) {
    let validationStr = '';
    if (obj.properties) {
      if (obj.properties.length) {
        for (let i = 0; i < obj.properties.length; i++) {
          if ((obj.properties[i].name==="requiredStart" && startOrEnd==="start") || (obj.properties[i].name==="requiredEnd" && startOrEnd==="end")) {
            if (obj.properties[i].value) {
              validationStr += 'Validators.' + 'required' + this.addValidatorValue(obj.properties[i]);
            }
          }
        }
      }
    }
    return validationStr;
  }

  // add validator value like minlength or maxlength value
  addValidatorValue(validator) {
    let valueStr = '';
    // if (validator.name !== 'required') {
      if (validator.value) {
        valueStr += `(${this.
          getValidationStr(validator)})`;
      } else {
        valueStr = ',';
      }
    // }
    return valueStr;
  }

  // edit script data api (to update existing controls of form)
  async editJs(event, pageId) {
    // if (!this.pageData || !this.pageData.pid) {
    //   this.service.openSnackBar('Please add page first!', 'close');
    //   return;
    // }

    const apireq = {
      pageId: pageId,
      scriptString: event.target.textContent
    };
    this.service.postApi(this.endPoints.endPointObj.saveScriptString, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.service.openSnackBar('Script saved successfully!', 'close');
        this.SpinnerService.hide();  

      } else {
        this.service.openSnackBar(success.body.message, 'close');
      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
    });
  }

  saveCssAndScript() {
    this.draggedArray = this.service.resetCssArr(this.draggedArray);
    this.saveDataFromCssTab(this.cssData).then(async (arr: any) => {
      this.service.completeDraggedArrayBk = [...arr];
      this.draggedArray = await this.twoWayBindingService.saveCss(this.draggedArray, this.cssData, this.paramData.id);
      this.service.draggedArray.next(this.objectUtilService.copyObject(this.draggedArray));
      if (this.scriptData) {
        this.SpinnerService.show();
        let addDefaultInjection: boolean = this.scriptGeneratorService.addDefaultInjection(this.draggedArray);
        this.saveScriptData(this.draggedArray, this.scriptData, this.pageData.pid, false, addDefaultInjection);
      }
    });
  }

  async saveDataFromCssTab(event) {
    return new Promise(async (resolve, reject) => {
      event = event.replace(/(\r\n|\n|\r)/gm, "").trim().replace(/\t/g, '');
      //sending updated dragged array
      const draggedArrayFromCss = this.draggedArray;
      if (draggedArrayFromCss) {
        draggedArrayFromCss.forEach(element => {
          element.cssString = event;
        });
        this.service.cssData.next(event);
        this.styleService.appendStylesInDocument(event);
      }
      event = this.parseCssService.deleteAppDefinedCssMediaQueries(this.allViewports, draggedArrayFromCss, event);
      const apireq = {
        pageId: this.pageData.pid,
        cssString: event
      };
      this.SpinnerService.show();
      this.service.postApi(this.endPoints.endPointObj.saveCssString, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
        if (success.status === 200) {
          this.SpinnerService.hide();
          this.service.openSnackBar('Style saved successfully!', 'close');
        } else {
          this.service.openSnackBar(success.body.message, 'close');
        }
      }, error => {
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      });
      this.service.draggedArray.next(draggedArrayFromCss);
      resolve(draggedArrayFromCss);

    })
    console.log('event', event);
  }

  // add out come start
  saveOutComes() {
    if (this.outComeForm.value.outComeType === 'custom') {
      if (this.outComeForm.invalid) {
        return;
      }
    }
    this.manageOutComesArray(this.draggedArray);
    this.service.draggedArray.next(this.draggedArray);
  }

  manageOutComesArray(draggedArray) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (draggedArray[i].type === 'grid' || draggedArray[i].type === 'gridTile') {
        this.manageOutComesArray(draggedArray[i].value);
      }
      if (draggedArray[i].type === 'form') {
        if (this.outComeForm.value.outComeType === 'custom') {
          draggedArray[i]['outcomes'] = this.outComeForm.value.outComeList;
        } else {
          draggedArray[i]['outcomes'] = [];
        }
      }
    }
    return draggedArray;
  }
  // add out come end

  // find and set outcomes start

  setOutComeList() {
    this.selectedtab = 'other';
    this.removeAllOutComes();
    this.getOutComeList(this.draggedArray);
  }

  getOutComeList(draggedArray) {
    for (let i = 0; i < draggedArray.length; i++) {
      if (draggedArray[i].type === 'grid' || draggedArray[i].type === 'gridTile') {
        this.getOutComeList(draggedArray[i].value);
      }
      if (draggedArray[i].type === 'form') {
        if (draggedArray[i].outcomes) {
          if (draggedArray[i].outcomes.length) {
            this.outComeForm.patchValue({
              outComeType: 'custom'
            });
            for (let j = 0; j < draggedArray[i].outcomes.length; j++) {
              this.addOutCome(draggedArray[i].outcomes[j]);
            }
          }
        }
      }
    }
  }

  setFieldHeightWidth(value, field, property){
    let tag = this.service.getWidgetTag(field);
    if(property === 'width'){
      if(field.type!=='card'){
        field[('fxFlex'+tag).trim()] = null;
        if(field.properties.find(prop=>prop.changeableKey===('fxFlex'+tag).trim()))
        field.properties.find(prop=>prop.changeableKey===('fxFlex'+tag).trim()).value = null;
      }
      field[('width'+tag).trim()] = value.toString() + "px";
      field.properties.find(prop => prop.changeableKey === ('width'+tag).trim()).value = value.toString() + "px";
    }
    else if(property === 'height'){
      field[('height'+tag).trim()] = (value - 55).toString() + "px";
      field.properties.find(prop => prop.changeableKey === ('height'+tag).trim()).value = (value).toString() + "px";
    }
    return field;
  }
  onResizeEnd(event: ResizeEvent, field1) {
    let field;
    this.draggedArray.forEach(arr=>{
      if(arr.id===field1.id){
        field={...arr};
        if (event.edges.right || event.edges.left) {
          field = this.setFieldHeightWidth(event.rectangle.width,field,'width');
        }
        if (event.edges.bottom || event.edges.top ) {
          field = this.setFieldHeightWidth(event.rectangle.height,field,'height');
        }
      }
    })
    if (field) {

      let index=this.draggedArray.findIndex(arr=>arr.id===field.id);
      this.draggedArray[index]=field;
      this.service.draggedArray.next(this.draggedArray);
    }
    
    
  }
 resetItems(){
   this.service.selectedTab.next('');
 }
 @HostListener("window:keydown", ['$event'])
 onKeyDown(event:KeyboardEvent) {

  if(event.key==='Delete'){
    this.delete(this.selectedField?.id);
    this.service.selectedTab.next('');
 }
  }
 menuTopLeftPosition =  {x: '0', y: '0'} 
 
 @ViewChild(MatMenuTrigger) matMenuTrigger: MatMenuTrigger; 
 onRightClick(event,field){
   this.service.selectedField = field;
   this.service.selectedFieldSubject.next(null);
      if(event.x>=0){      
      event.preventDefault(); 
      this.menuTopLeftPosition.x = event.clientX + 'px'; 
      this.menuTopLeftPosition.y = event.clientY + 'px';  
      this.matMenuTrigger.openMenu(); 
    }
 }
 deSelectItem(){
   this.service.selectedField = null;
   this.service.selectedFieldSubject.next(null);
   this.service.selectedTab.next('');
 }
 public moveItem=true;
 setMoveOnMouseDown(){
   this.moveItem=false;
 }
 setMoveOnMouseUp(){
   this.moveItem=true;
 }

 getCustomStyle(field: FieldConfig, viewport: Viewport){
  let customStyle = {
    'position': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'position', viewport),
    'clear': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'clear', viewport),
    'float': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'float', viewport),
    'top': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'top', viewport),
    'bottom': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'bottom', viewport),
    'left': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'left', viewport),
    'right': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'right', viewport),
    'z-index': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'zIndex', viewport),
    'margin-left': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginLeft', viewport),
    'margin-top': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginTop', viewport),
    'margin-right': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginRight', viewport),
    'margin-bottom': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginBottom', viewport),
    'margin': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'margin', viewport) ? this.outerTagCssHandler.determineWidgetBasedProperty(field, 'margin', viewport) : '  ',
    'max-width': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'maxWidth', viewport),
    'min-width': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'minWidth', viewport),
    'width': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'width', viewport),
    'height': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'height', viewport),
    'min-height': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'minHeight', viewport),
    'max-height': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'maxHeight', viewport),
    'display': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'display', viewport)
  };
  return customStyle
 }
 
 getCustomStyleSpecialProps(field: FieldConfig, viewport: Viewport){
  let customStyle = {
    'position': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'position', viewport),
    'clear': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'clear', viewport),
    'float': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'float', viewport),
    'top': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'top', viewport),
    'bottom': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'bottom', viewport),
    'left': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'left', viewport),
    'right': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'right', viewport),
    'z-index': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'zIndex', viewport),
    'margin-left': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginLeft', viewport),
    'margin-top': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginTop', viewport),
    'margin-right': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginRight', viewport),
    'margin-bottom': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'marginBottom', viewport),
    'margin': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'margin', viewport) ? this.outerTagCssHandler.determineWidgetBasedProperty(field, 'margin', viewport) : '  ',
    'display': this.outerTagCssHandler.determineWidgetBasedProperty(field, 'display', viewport)
  };
  return customStyle
 }
}
