import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ServiceService } from 'src/app/provider/service.service';
import { EndPoints } from 'src/app/provider/endPoints';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { AngularMaterialData } from '../../provider/angularMaterialData';
import { DomSanitizer } from '@angular/platform-browser';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { FieldConfig, Viewport } from 'src/app/angularMaterial/field.interface';
import { NgxSpinnerService } from 'ngx-spinner';
import { ControlService } from 'src/app/provider/control.service';
import { OuterTagCssHandlerService } from 'src/app/provider/outer-tag-css-handler.service';
import { StyleService } from 'src/app/provider/data/styles.service';
import { ViewportService } from '../sidebar/right-sidebar/viewport.service';
import { ThemeService } from 'src/app/provider/theme.service';
@Component({
  selector: 'app-preview',
  templateUrl: './preview.component.html',
  styleUrls: ['./preview.component.scss']
})
export class PreviewComponent implements OnInit {

  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  html: any = '';
  control: any = [];
  form: UntypedFormGroup;
  group: UntypedFormGroup;
  childCustomStyle: any = {};
  viewport: Viewport;
  sizeViewport;
  allViewports: Viewport[];
  pageData;
  projectData;

  constructor(
    public service: ServiceService,
    private endPoints: EndPoints,
    private angularMaterialData: AngularMaterialData,
    protected sanitizer: DomSanitizer,
    private themeService: ThemeService,
    private fb: UntypedFormBuilder,
    private SpinnerService: NgxSpinnerService,
    private cd: ChangeDetectorRef,
    private controlService: ControlService,
    private outerTagCssHandler: OuterTagCssHandlerService,
    private styleService: StyleService,
    private viewportService: ViewportService

  ) {
    this.themeService.getAllFonts().subscribe(font => {
      let googleFonts = font?.items;
      googleFonts.forEach(font => {
        if (font) {
          this.styleService.applyFontFamily(font.family);
        }
      });
    }); 
    this.childCustomStyle = this.outerTagCssHandler.setOuterTagStylesForControls(this.control, this.viewport)
    if(window?.parent) {
      window.parent.addEventListener('message', (event) => {
        var origin = event.origin; // For Chrome, the origin property is in the event.originalEvent object.
        // if (origin !== /*the container's domain url*/)
        //     return;
        if (event.data.eventId === 'pageData') {
          this.SpinnerService.show();
          this.pageData = event.data.pageData;
          this.sizeViewport = event.data.size;
          this.viewport = event.data.viewport;
          this.projectData = event.data.projectId ? event.data?.projectId : event?.data?.pageData?.projectId;
          this.service.currentPageData = event.data.pageData;
          this.viewportService.getViewportsByProjectId(this.projectData).subscribe(res => {
            this.allViewports = res;
          })
          this.controlService.getControlsByPageId(this.pageData.pid).subscribe(async res => {
            if(res.length > 0) {
              this.control = JSON.parse(res[0].controlDescription)
              this.form = this.createControl(this.control);
              this.childCustomStyle = this.outerTagCssHandler.setOuterTagStylesForControls(this.control, this.viewport);
              this.getCssAndAppendInHeader();
              this.cd.detectChanges();
              this.SpinnerService.hide();
            }
          });
          // Do something with event.data.value;
        }
      }, false);
      
    }
  }

   // generate form controls
   createControl(array: FieldConfig[]) {
    const group = this.fb.group({});
    return this.service.addControl(array, group);
  }
  ngOnInit() {
    // this.service.currentpreview.subscribe(preview => {
    //   this.viewport = preview;
    // });
    // this.service.currentDraggedArray.subscribe(success => {
    //   this.control = success;
    //   this.form = this.createControl(this.control);
    // });
    this.childCustomStyle = this.outerTagCssHandler.setOuterTagStylesForControls(this.control, this.viewport)
  }

  getCurrentPageControls() {
    this.SpinnerService.show();
    this.service.getApi(this.endPoints.endPointObj.getControls + this.pageData.pageId, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        if (success.body.length) {
          this.html = this.getHTML({ controlDescription: success.body[0].controlDescription });
          this.control = JSON.parse(success.body[0].controlDescription.replace(/'/gi, '"'));
          this.form = this.createControl(this.control);
          this.childCustomStyle = this.outerTagCssHandler.setOuterTagStylesForControls(this.control);
          this.getCssAndAppendInHeader();
          this.SpinnerService.hide();
        }
      }
    }, error => {
      this.SpinnerService.hide();
    });
  }

  getHTML(pageData) {
    let html = '';
    if (pageData.controlDescription) {
      const controlData = JSON.parse(pageData.controlDescription.replace(/'/gi, '"'));
      controlData.forEach(element => {
        html += this.angularMaterialData.matData(element,`${element.customName || (element.type + element.id)}`,'')[element.type];
      });
      return html;
    } else {
      return html;
    }
  }

  bypassHTML(value) {
    return this.sanitizer.bypassSecurityTrustHtml(value);

  }

  async getCssAndAppendInHeader() {
    await this.service.getApi(this.endPoints.endPointObj.getCssString + `?pageId=${this.pageData.pid}`, 1).pipe(takeUntil(this.destroyed$)).toPromise().then(success => {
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
