import { HttpClient } from "@angular/common/http";
import { Component, ElementRef, Inject, Input, NgZone, OnInit } from "@angular/core";
import { FormControl, UntypedFormGroup } from "@angular/forms";
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { DomSanitizer } from "@angular/platform-browser";
import hljs from "highlight.js";
import { ReplaySubject } from "rxjs";
import { map, takeUntil } from "rxjs/operators";
import { Theme } from "src/app/angularMaterial/field.interface";
import { ProjectService } from "src/app/components/home/project.service";
import { EndPoints } from "src/app/provider/endPoints";
import { ServiceService } from "src/app/provider/service.service";
import { ThemeService } from "src/app/provider/theme.service";
import { LeftSidebarThemeComponent } from "../../left-sidebar-theme/left-sidebar-theme.component";
import { AddThemeComponent } from "./add-theme/add-theme.component";
import { ConfirmationDialogComponent, ConfirmationType } from "src/app/shared/components/confirmation-dialog/confirmation-dialog.component";
import { ActivatedRoute } from "@angular/router";
declare var Sass;
declare var $: any;
@Component({
  selector: "app-themes-tab",
  templateUrl: "./themes-tab.component.html",
  styleUrls: ["./themes-tab.component.scss"],
})
export class ThemesTabComponent implements OnInit {
  @Input() selectedProject: any;
  appliedThemeTooltip = "You cannot delete an applied theme. Apply some other theme to delete this one."
  myForm: UntypedFormGroup;
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  source: string;
  sourcePretty: any;
  $themeScss: Promise<void>;
  theme: Theme = {
    name: null,
    palette: {
      primary: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null
      },
      accent: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null
      },
      warn: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null
      },
      lightThemeBg: { default: null },
      lightThemeFg: { default: null },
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
  dialogRef: any;
  themeList: [];

  constructor(
    public dialog: MatDialog,
    public service: ServiceService,
    private endPoints: EndPoints,
    private sanitizer: DomSanitizer,
    private zone: NgZone,
    private http: HttpClient,
    private themeService: ThemeService,
    private projectService: ProjectService,
    private router: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.loadThemingScss();
    this.getThemes(this.router.snapshot.params.id);
  }

  getThemes(projectId: number) {
    this.themeService.getByProjectId(projectId)
      .pipe(takeUntil(this.destroyed$))
      .subscribe(
        (res) => {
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
            
            const existingTheme = this.themeList.find(
              (t: any) => t.id === this.selectedProject?.themeId
            );
            if (existingTheme) {
              this.applyTheme(existingTheme, true);
            }
          }
        },
        (error) => {
          this.themeList = [];
        }
      );
  }

  openDialogTheme(): void {
    const dialogRef = this.dialog.open(AddThemeComponent, {
      width: '55%',
      height: '70%',
      data: {
        clientId: localStorage.getItem("id"),
        pagecontent: "addTheme",
        projectId: this.selectedProject.id
      },
    });
    dialogRef.afterClosed().subscribe((res) => {
      if (res) {

        this.getThemes(this.selectedProject.id);
      }
    });
  }

  openEditDialog(theme: Theme) {
    const dialogRef = this.dialog.open(AddThemeComponent, {
      width: '55%',
      height: '70%',
      data: {
        pagecontent: "editTheme",
        selectedTheme: theme,
        clientId: localStorage.getItem("id"),
        projectId: this.selectedProject.id
      },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getThemes(this.selectedProject.id);
      }
    });
  }
  openDeleteDialog(theme: Theme) {
    this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: "Delete Theme",
        message: "Are you sure you want to delete this theme?",
        type: ConfirmationType.Delete
      },
      panelClass: 'confirmation-dialog'
    }).afterClosed().subscribe((result) => {
      if (result) {
        this.deleteTheme(theme.id)
      }
    });
  }
  deleteTheme(themeId) {
    this.service.deleteApi(this.endPoints.endPointObj.deleteTheme + themeId, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 204) {
        this.service.openSnackBar('Theme deleted successfully!', 'close');
        this.service.addAnimation('delete-theme-yes', 'animated shake');
        this.getThemes(this.selectedProject.id);

      }
    }, error => {
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      this.service.addAnimation('delete-theme-yes', 'animated shake');
    });
  }
  exportTheme(theme: Theme) {}

  applyTheme(theme: Theme, updateProject) {
    
    if (updateProject) {
      this.projectService
        .updateProject({
          ...this.selectedProject,
          themeId: theme.id,
        })
        .subscribe((res) => {
          this.selectedProject = res;
          this.updateTheme(theme);
        });
    }
  }

  updateTheme(theme: Theme) {
    if (!theme.palette || !theme.fonts) {
      return;
    }
    this.source = this.themeService.getTemplate(theme);
    console.log(this.source)
    this.sourcePretty = this.sanitizer.bypassSecurityTrustHtml(
      this.highlight(this.source)
    );
    this.zone.runOutsideAngular(() => {
      this.compileScssTheme(`.custom-theme { ${this.source} }`)
        .then((text) => {
          this.addStyleTag(text);
        })
        .catch((err) => {
          console.error(err);
        });
    });
  }

  addStyleTag(styleSource: string) {
    const body = document.body;
    const existingStyleTag = body.querySelector("#custom-theme");
    if (existingStyleTag) {
      body.removeChild(existingStyleTag);
    }
    const style = document.createElement("style");
    style.id = "custom-theme";
    style.type = "text/css";
    style.textContent = `${styleSource}`;
    body.insertBefore(style, body.childNodes.item(0));
  }

  clearTheme() {
    this.addStyleTag("");
  }

  async compileScssTheme(src: string) {
    await this.$themeScss;
    src = src.replace("@include angular-material-theme($altTheme);", "");
    return this.themeService.compileScss(src);
  }

  highlight(scss: string) {
    return hljs.highlightAuto(scss, ["scss"]).value;
  }

  loadThemingScss() {
    return this.http
      .get("/assets/scss/angular_11_theming.scss", { responseType: "text" })
      .pipe(
        map((x) => {
          return x
            .replace(/\n/gm, "??")
            .replace(
              /\$mat-([^:?]+)\s*:\s*\([? ]*50:[^()]*contrast\s*:\s*\([^)]+\)[ ?]*\);\s*?/g,
              (all, name) => (name === "grey" ? all : "")
            )
            .replace(/\/\*.*?\*\//g, "")
            .split(/[?][?]/g)
            .map((l) =>
              l
                .replace(/^\s*(\/\/.*)?$/g, "")
                .replace(/^\$mat-blue-gray\s*:\s*\$mat-blue-grey\s*;\s*/g, "")
                .replace(/^\s*|\s*$/g, "")
                .replace(/:\s\s+/g, ": ")
            )
            .filter((l) => !!l)
            .join("\n");
        }),
        map((txt) => Sass.writeFile("~@angular/material/theming", txt))
      )
      .toPromise();
  }
}