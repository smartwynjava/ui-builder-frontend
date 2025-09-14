import { Component, OnInit, NgZone, ElementRef } from "@angular/core";
import { UntypedFormGroup, FormBuilder, FormArray, UntypedFormControl } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSelect } from "@angular/material/select";
import { DomSanitizer } from "@angular/platform-browser";
import { IconSelection, Palette, Theme } from "src/app/angularMaterial/field.interface";
import { ServiceService } from "src/app/provider/service.service";
import hljs from 'highlight.js';
import { map } from "rxjs/operators";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import {ThemeService} from "src/app/provider/theme.service";
import { ReplaySubject, Subject } from "rxjs";


declare var Sass;
@Component({
  selector: "app-left-sidebar-theme",
  templateUrl: "./left-sidebar-theme.component.html",
  styleUrls: ["./left-sidebar-theme.component.scss"],
})
export class LeftSidebarThemeComponent implements OnInit {
  myForm: UntypedFormGroup;
  colors: any[] = [];
  border: any;
  primaryLight: any;
  theme: Theme = {
    name: null,
    palette: {
      primary: { default: null, darker: null, lighter: null },
      accent: { default: null, darker: null, lighter: null },
      warn: { default: null, darker: null, lighter: null },
      darkText: null,
      darkBackground: null,
      lightBackground: null,
      lightText: null,
    },
    fonts: null,
    icons: null,
    lightness: null,
    elevation: null,
    version: 11,
  };
  source: any;
  sourcePretty: any;
  css: any;
  $themeScss: Promise<void>;
  
  constructor(
    public dialogRef: MatDialogRef<LeftSidebarThemeComponent>,
    public service: ServiceService,
    private sanitizer: DomSanitizer,
    private zone : NgZone,
    private el: ElementRef,
    private http: HttpClient,
    private themeService: ThemeService
  ) {
    this.$themeScss = this.loadThemingScss();
  }

  ngOnInit(): void {
    this.myForm = new UntypedFormGroup({
      name: new UntypedFormControl(""),
      color: new UntypedFormControl("primary"),
      primary: new UntypedFormGroup({
        mainColor: new UntypedFormControl("#22303c"),
        lighterColor:  new UntypedFormControl({value : "#BDC1C4", disabled: true}),
        darkerColor: new UntypedFormControl({value: "#141D25", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      accent: new UntypedFormGroup({
        mainColor: new UntypedFormControl("#ff8f00"),
        lighterColor:  new UntypedFormControl({value: "#FFDEB3", disabled: true}),
        darkerColor: new UntypedFormControl({value: "#FF7400", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      warn: new UntypedFormGroup({
        mainColor: new UntypedFormControl("#ff0000"),
        lighterColor:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        darkerColor: new UntypedFormControl({value: "#FF0000", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      lightness: new UntypedFormControl(true),
      fonts: new UntypedFormControl("Roboto"),
      icon: new UntypedFormControl("Filled"),
      lightText: new UntypedFormControl("#000000", []),
      lightBackground: new UntypedFormControl("#ffffff", []),
      darkText: new UntypedFormControl("#e8e8e8", []),
      darkBackground: new UntypedFormControl("#000000", []),
      elevation: new UntypedFormControl("#000000", []),
    });
  }
  colorChange(form: UntypedFormGroup){
    if(this.myForm.get('color').value == 'primary'){
      let primary = this.themeService.getPalette(form["controls"].primary.value.mainColor)
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(primary['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(primary['800']);
    }
    else if(this.myForm.get('color').value == 'accent'){
      let accent = this.themeService.getPalette(form["controls"].accent.value.mainColor)
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(accent['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(accent['800']);
    }
    else if(this.myForm.get('color').value == 'warn'){
      let warn = this.themeService.getPalette(form["controls"].warn.value.mainColor)
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(warn['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(warn['800']);
    }
  }
  changeToggle(form: UntypedFormGroup){
    if(!form["controls"].primary.value.locked){
      form["controls"].primary['controls'].lighterColor.disable();
      form["controls"].primary['controls'].darkerColor.disable();
    }
    else{
      form["controls"].primary['controls'].lighterColor.enable();
      form["controls"].primary['controls'].darkerColor.enable();
    }
    if(!form["controls"].accent.value.locked){
      form["controls"].accent['controls'].lighterColor.disable();
      form["controls"].accent['controls'].darkerColor.disable();
    }
    else{
      form["controls"].accent['controls'].lighterColor.enable();
      form["controls"].accent['controls'].darkerColor.enable();
    }
    if(!form["controls"].warn.value.locked){
      form["controls"].warn['controls'].lighterColor.disable();
      form["controls"].warn['controls'].darkerColor.disable();
    }
    else{
      form["controls"].warn['controls'].lighterColor.enable();
      form["controls"].warn['controls'].darkerColor.enable();
    }
  }
  onSubmit(form: UntypedFormGroup) {
    this.theme.name = form.value.name;
    this.theme.palette.primary.default = form["controls"].primary.value.mainColor;
    let primary = this.themeService.getPalette(this.theme.palette.primary.default)
    this.theme.palette.primary.lighter = primary['100']
    this.theme.palette.primary.darker =  primary['800']
    this.theme.palette.accent.default = form["controls"].accent.value.mainColor;
    let accent =  this.themeService.getPalette(this.theme.palette.accent.default)
    this.theme.palette.accent.lighter = accent['100']
    this.theme.palette.accent.darker =  accent['800']
    this.theme.palette.warn.default = form["controls"].warn.value.mainColor;
    let warn = this.themeService.getPalette(this.theme.palette.warn.default)
    this.theme.palette.warn.lighter = warn['100']
    this.theme.palette.warn.darker = warn['800'];
    this.theme.lightness = form.value.lightness;
    this.theme.icons = form.value.icon;
    this.theme.fonts = form.value.fonts;
    this.theme.elevation = form.value.elevation;
    this.theme.palette.darkBackground = form.value.darkBackground;
    this.theme.palette.lightBackground = form.value.lightBackground;
    this.theme.palette.darkText = form.value.darkText;
    this.theme.palette.lightText = form.value.lightText;
    console.log("theme", this.theme);
    console.log('scss theme', this.themeService.getTemplate(this.theme))

    this.updateTheme(this.theme);
    // this.dialogRef.close("dialog closed");
  }
  closeDialog() {
    this.dialogRef.close("dialog closed");
  }
  updateTheme(theme: Theme) {

    if (!theme.palette || !theme.fonts) {
      return;
    }
    this.source = this.themeService.getTemplate(theme);
    const workarea = (this.el.nativeElement as HTMLElement).querySelector(
      ".custom-theme"
    );
    const body = workarea.ownerDocument.body;
    this.sourcePretty = this.sanitizer.bypassSecurityTrustHtml(
      this.highlight(this.source)
    );
    this.zone.runOutsideAngular(() => {
      this.compileScssTheme(`.custom-theme { ${this.source} }`)
      .then((text) => {
        text = text.replace(/\.custom-theme\s\.mat-dialog-/g, '.mat-dialog-');
        text = text.replace(/\.custom-theme\s\.cdk-overlay-/g, '.cdk-overlay-');
        text = text.replace(/\.custom-theme\s\.cdk-global-overlay-/g, '.cdk-global-overlay-');
        text = text.replace(/\.custom-theme\s\.mat-button/g, '.mat-button');
        text = text.replace(/\.custom-theme\s\.mat-icon-/g, '.mat-icon-');
        text = text.replace(/\.custom-theme\s\.mat-stroked-/g, '.mat-stroked-');
        text = text.replace(/\.custom-dialog\s\.mat-mini-fab-/g, '.mat-mini-fab-');
        text = text.replace(/\.custom-theme\s\.mat-flat-/g, '.mat-flat-');
        console.log('compiled theme', text)
          if (
            body.childNodes &&
            body.childNodes.item(0) &&
            (body.childNodes.item(0) as HTMLElement).tagName &&
            (body.childNodes.item(0) as HTMLElement).tagName.toLowerCase() ===
              "style"
          ) {
            body.removeChild(body.childNodes.item(0));
          }
          const style = workarea.ownerDocument.createElement("style");
          style.type = "text/css";
          style.textContent = `${text}`;
          body.insertBefore(style, body.childNodes.item(0));
        })
        .catch((err) => {
          console.error(err);
        });
    });
  }
  async compileScssTheme(src: string) {
    await this.$themeScss;
    console.log('scss theme', src)
    return new Promise<string>((res, rej) =>
      Sass.compile(src.replace('@include angular-material-theme($altTheme);', ''), v => {
        if (v.status === 0) {
          res(v.text);
        } else {
          rej(v);
        }
      })
    );
  }
  
  highlight(scss: string) {
    return hljs.highlightAuto(scss, ["scss"]).value;
  }

  loadThemingScss() {
    return this.http.get('/assets/scss/angular_11_theming.scss', { responseType: 'text' })
      .pipe(
        map(x => {
          return x
            .replace(/\n/gm, '??')
            .replace(/\$mat-([^:?]+)\s*:\s*\([? ]*50:[^()]*contrast\s*:\s*\([^)]+\)[ ?]*\);\s*?/g,
              (all, name) => name === 'grey' ? all : '')
            .replace(/\/\*.*?\*\//g, '')
            .split(/[?][?]/g)
            .map(l => l
              .replace(/^\s*(\/\/.*)?$/g, '')
              .replace(/^\$mat-blue-gray\s*:\s*\$mat-blue-grey\s*;\s*/g, '')
              .replace(/^\s*|\s*$/g, '')
              .replace(/:\s\s+/g, ': ')
            )
            .filter(l => !!l)
            .join('\n');
        }),
        map(txt =>
          Sass.writeFile('~@angular/material/theming', txt))
      ).toPromise();
  }
}

