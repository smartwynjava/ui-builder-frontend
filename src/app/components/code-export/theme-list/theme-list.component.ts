import { Component, OnInit, Input, Output, NgZone, EventEmitter } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ReplaySubject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EndPoints } from 'src/app/provider/endPoints';
import { ServiceService } from 'src/app/provider/service.service';
import { ThemeService } from 'src/app/provider/theme.service';
import hljs from "highlight.js";
@Component({
  selector: 'app-theme-list',
  templateUrl: './theme-list.component.html',
  styleUrls: ['./theme-list.component.scss']
})
export class ThemeListComponent implements OnInit {
  @Output() selectedTheme = new EventEmitter();

  paramId$;
  @Input() set paramId(val) {
    this.paramId$ = val;
    if(val) {
      this.getThemes();
    }
  }
  get paramId() {
    return this.paramId$;
  }

  source: string;
  $themeScss: Promise<void>;
  sourcePretty: any;
  themeList: any[] = [];
  selectedThemeList: any[] = [];
  selectedThemes: any[] = [];
  selectedStyle: any[] = [];
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  constructor(
    public service: ServiceService,
    private endPoints: EndPoints,
    private themeService: ThemeService,
    private sanitizer: DomSanitizer,
    private zone: NgZone,

  ) { 
    // this.getThemes();
  }

  ngOnInit(): void {
    
  }

  getThemes() {
    this.themeService.getByProjectId(this.paramId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(res => {
          if (res) {
            this.themeList = res.map((t) => {
              return {
                ...t,
                palette: JSON.parse(t.palette),
                fonts:JSON.parse(t.fonts),
                clientId: localStorage.getItem("id"),
                versiono: 11,
              };
            });
          }
      });
  }

  highlight(scss: string) {
    return hljs.highlightAuto(scss, ["scss"]).value;
  }
  getThemeStr(theme) {
    this.source = this.themeService.getTemplate(theme);
    console.log(this.source)
    this.sourcePretty = this.sanitizer.bypassSecurityTrustHtml(
      this.highlight(this.source)
    );
    console.log(this.sourcePretty);
    this.selectedThemeList.push(this.sourcePretty);
    console.log(this.selectedThemeList);
  }

  async compileScssTheme(src: string) {
   
    src = src.replace("@include angular-material-theme($altTheme);", "");
    return this.themeService.compileScss(src);
  }
  
  onClick(event, theme?) {
    this.source = this.themeService.getTemplate(theme);
    this.getThemeStr(theme);
    console.log(this.selectedThemeList);
    console.log(this.selectedThemes);
  }
  getTheme(event) {
    this.selectedTheme.emit(this.selectedThemes);
  }
}

