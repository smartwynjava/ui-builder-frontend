import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import tinycolor from 'tinycolor2';
import { DEFAULT_FONTS, FontSelection, MaterialPalette, RGBA, SubPalette, Theme } from '../angularMaterial/field.interface';
import { Observable } from 'rxjs';
import { ServiceService } from './service.service';
import { EndPoints } from './endPoints';
import { map, takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { environment } from 'src/environments/environment';
declare var Sass;
export interface FontMeta {
  kind: string;
  family: string;
  category: string;

  files: any[];
  variants: string[];
}
@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  url = environment.baseUrl + "theme";
  themeList: [];
  fontArray = Object.values(DEFAULT_FONTS);
  key = 'AIzaSyBEwOMTH5dow4xvNp-o2JgGgBqFHRdghEc';

  headers = new HttpHeaders({
    "Content-Type": "application/json"
  });

  constructor(
    private http: HttpClient,
    private service: ServiceService,
    private endPoints: EndPoints
  ) { }

  //Theme building start

  getTemplate(theme: Theme) {
    // tslint:disable:no-trailing-whitespace
    // tslint:disable:max-line-length
    const primary = theme.version >= 13 ?
      `@use '@angular/material' as mat;` :
      theme.version >= 12 ?
        `@use '~@angular/material' as mat;` :
        `@import '~@angular/material/theming';`;
    const coreImport = theme.version >= 12 ? `mat.core` : `mat-core`;
    const themeImport = theme.version >= 12 ? `mat.all-component-themes` : `angular-material-theme`;

    const primaryTheme = theme.version >= 12 ? `(
add  primary: $theme.palette.primary.default,
  accent: $theme.palette.accent.default,
  warn: $theme.palette.warn.default,
  is-dark: ${!theme.lightness},
  foreground: $mat-${theme.lightness ? 'light' : 'dark'}-theme-foreground,
  background: $mat-${theme.lightness ? 'light' : 'dark'}-theme-background,
)` : `${!theme.lightness ? 'mat-dark-theme' : 'mat-light-theme'}($theme-primary, $theme-accent, $theme-warn)`;

    const altTheme = theme.version >= 12 ? `(
  primary: $theme.palette.primary.default,
  accent: $theme.palette.accent.default,
  warn: $theme.palette.warn.default,
  is-dark: ${theme.lightness},
  foreground: $mat-${!theme.lightness ? 'light' : 'dark'}-theme-foreground,
  background: $mat-${!theme.lightness ? 'light' : 'dark'}-theme-background,
)` : `${!theme.lightness ? 'mat-light-theme' : 'mat-dark-theme'}($theme-primary, $theme-accent, $theme-warn)`;
    const tpl = `
      @import '~@angular/material/theming'; //uncomment for prod
      //@import './node_modules/@angular/material/_theming.scss'; //for unit test purpose
      
      // Include the common styles for Angular Material. We include this here so that you only
      // have to load a single css file for Angular Material in your app.
      // Be sure that you only ever include this mixin once!
      //@include mat-core();
      //$fc-theme-primary: mat-palette($mat-light-green);
      //==========new content=============//
      // Light Theme Text
      $dark-text: ${theme.palette.lightText};
      $dark-primary-text: rgba($dark-text, 0.87);
      $dark-accent-text: rgba($dark-primary-text, 0.54);
      $dark-disabled-text: rgba($dark-primary-text, 0.38);
      $dark-dividers: rgba($dark-primary-text, 0.12);
      $dark-focused: rgba($dark-primary-text, 0.12);
      
      $mat-light-theme-foreground: (
        base:              black,
        divider:           $dark-dividers,
        dividers:          $dark-dividers,
        disabled:          $dark-disabled-text,
        disabled-button:   rgba($dark-text, 0.26),
        disabled-text:     $dark-disabled-text,
        elevation:         ${theme.elevation},
        secondary-text:    $dark-accent-text,
        hint-text:         $dark-disabled-text,
        accent-text:       $dark-accent-text,
        icon:              $dark-accent-text,
        icons:             $dark-accent-text,
        text:              $dark-primary-text,
        slider-min:        $dark-primary-text,
        slider-off:        rgba($dark-text, 0.26),
        slider-off-active: $dark-disabled-text,
      );
      
      // Dark Theme text
      $light-text: ${theme.palette.darkText};
      $light-primary-text: $light-text;
      $light-accent-text: rgba($light-primary-text, 0.7);
      $light-disabled-text: rgba($light-primary-text, 0.5);
      $light-dividers: rgba($light-primary-text, 0.12);
      $light-focused: rgba($light-primary-text, 0.12);
      
      $mat-dark-theme-foreground: (
        base:              $light-text,
        divider:           $light-dividers,
        dividers:          $light-dividers,
        disabled:          $light-disabled-text,
        disabled-button:   rgba($light-text, 0.3),
        disabled-text:     $light-disabled-text,
        elevation:         ${theme.elevation},
        hint-text:         $light-disabled-text,
        secondary-text:    $light-accent-text,
        accent-text:       $light-accent-text,
        icon:              $light-text,
        icons:             $light-text,
        text:              $light-text,
        slider-min:        $light-text,
        slider-off:        rgba($light-text, 0.3),
        slider-off-active: rgba($light-text, 0.3),
      );
      
      // Background config
      // Light bg
      $light-background:    ${theme.palette.lightBackground};
      $light-bg-darker-5:   darken($light-background, 5%);
      $light-bg-darker-10:  darken($light-background, 10%);
      $light-bg-darker-20:  darken($light-background, 20%);
      $light-bg-darker-30:  darken($light-background, 30%);
      $light-bg-lighter-5:  lighten($light-background, 5%);
      $dark-bg-tooltip:     lighten(${theme.palette.darkBackground}, 20%);
      $dark-bg-alpha-4:     rgba(${theme.palette.darkBackground}, 0.04);
      $dark-bg-alpha-12:    rgba(${theme.palette.darkBackground}, 0.12);
      
      $mat-light-theme-background: (
          background:               $light-background,
          status-bar:               $light-bg-darker-20,
          app-bar:                  $light-bg-darker-5,
          hover:                    $dark-bg-alpha-4,
          card:                     $light-bg-lighter-5,
          dialog:                   $light-bg-lighter-5,
          tooltip:                  $dark-bg-tooltip,
          disabled-button:          $dark-bg-alpha-12,
          raised-button:            $light-bg-lighter-5,
          focused-button:           $dark-focused,
          selected-button:          $light-bg-darker-20,
          selected-disabled-button: $light-bg-darker-30,
          disabled-button-toggle:   $light-bg-darker-10,
          unselected-chip:          $light-bg-darker-10,
          disabled-list-option:     $light-bg-darker-10,
      );
      
      
      // Dark bg
      $dark-background:     ${theme.palette.darkBackground};
      $dark-bg-lighter-5:   lighten($dark-background, 5%);
      $dark-bg-lighter-10:  lighten($dark-background, 10%);
      $dark-bg-lighter-20:  lighten($dark-background, 20%);
      $dark-bg-lighter-30:  lighten($dark-background, 30%);
      $light-bg-alpha-4:    rgba(${theme.palette.lightBackground}, 0.04);
      $light-bg-alpha-12:   rgba(${theme.palette.lightBackground}, 0.12);
      
      // Background palette for dark themes.
      $mat-dark-theme-background: (
        background:               $dark-background,
        status-bar:               $dark-bg-lighter-20,
        app-bar:                  $dark-bg-lighter-5,
        hover:                    $light-bg-alpha-4,
        card:                     $dark-bg-lighter-5,
        dialog:                   $dark-bg-lighter-5,
        tooltip:                  $dark-bg-lighter-20,
        disabled-button:          $light-bg-alpha-12,
        raised-button:            $dark-bg-lighter-5,
        focused-button:           $light-focused,
        selected-button:          $dark-bg-lighter-20,
        selected-disabled-button: $dark-bg-lighter-30,
        disabled-button-toggle:   $dark-bg-lighter-10,
        unselected-chip:          $dark-bg-lighter-20,
        disabled-list-option:     $dark-bg-lighter-10,
      );
      
      //==========new content=============//
        //font Config
        @import 'https://fonts.googleapis.com/css?family=${this.FONT_FAMILY_MAPPING[theme.icons].replace(/ /g, '+')}';
        ${Array.from(new Set((theme.fonts || []).map(x => x.family.replace(/ /g, '+'))))
        .map(x => `@import url('https://fonts.googleapis.com/css?family=${x}:300,400,500');`).join('\n')}
     
$fontConfig: (
  ${(theme.fonts || []).map(x => `${x.target}: ${this.fontRule(x, theme)}`).join(',\n  ')}
);
         @include ${coreImport}($fontConfig);
         // // Theme Config
          ${['primary', 'accent', 'warn'].map(x => this.getScssPalette(x, theme.palette[x], theme)).join('\n')};
          
          $theme: ${primaryTheme};
          $altTheme: ${altTheme};
          
          // Theme Init
          @include ${themeImport}($theme);
          
          .theme-alternate {
            @include ${themeImport}($altTheme);
          }
          .mat-standard-chip {
            padding: .5em .85em;
            min-height: 2.5em;
          }  
      .material-icons {
         font-size: 24px;
         font-family: '${this.FONT_FAMILY_MAPPING[theme.icons]}', 'Material Icons';  
         .mat-badge-content {
          $fontConfig: (
            ${(theme.fonts || []).map(x => `'${x.target}': ${this.fontRule(x, theme)}`).join(',\n            ')}
          );
         }
       }`
    return tpl;
  }
  getScssPalette(name: string, p: SubPalette, theme: Theme) {

    `body {
            --${name}-color: ${p.default};
            --${name}-lighter-color: ${p.lighter};
            --${name}-darker-color: ${p.darker};
            --text-${name}-color: #{${this.getTextColor(p.default)}};
            --text-${name}-lighter-color: #{${this.getTextColor(p.lighter)}};
            --text-${name}-darker-color: #{${this.getTextColor(p.darker)}};
          }   
          $mat-${name}: (
            default: ${p.default},
            lighter: ${p.lighter},
            darker: ${p.darker},
            text: ${p.text},
            200: ${p.default}, // For slide toggle,
            contrast : (
              default: ${p.defaultColorContrast},
              lighter: ${p.lighterColorContrast},
              darker: ${p.darkerColorContrast},
            )
          );
          $theme-${name}: ${`mat.define-palette`}($mat-${name}, default, lighter, darker);
          `;
    return `
          body {
            --${name}-color: ${p.default};
            --${name}-lighter-color: ${p.lighter};
            --${name}-darker-color: ${p.darker};
            --text-${name}-color: #{${this.getTextColor(p.default)}};
            --text-${name}-lighter-color: #{${this.getTextColor(p.lighter)}};
            --text-${name}-darker-color: #{${this.getTextColor(p.darker)}};
          }   
          $mat-${name}: (
            default: ${p.default},
            lighter: ${p.lighter},
            darker: ${p.darker},
            200: ${p.default}, // For slide toggle,
            contrast : (
              default: ${p.defaultColorContrast},
              lighter: ${p.lighterColorContrast},
              darker: ${p.darkerColorContrast},
            )
          );
          $theme-${name}: ${theme.version >= 12 ? `mat.define-palette` : 'mat-palette'}($mat-${name}, default, lighter, darker);`
  }

  getTextColor(col: string) {
    return `$${tinycolor(col).isLight() ? 'dark' : 'light'}-primary-text`;
  }
  fontRule(x: FontSelection, ctx: Theme) {
    const weight = x.variant === 'light' ? '300' : (x.variant === 'medium' ? '500' : '400');

    const fn = ctx.version >= 12 ? `mat.define-typography-level` : `mat-typography-level`;

    return !!x.size ?
      `${fn}(${x.size}px, ${x.lineHeight}, ${weight}, '${x.family}', ${(x.spacing / x.size).toFixed(4)}em)` :
      `${fn}(inherit, ${x.lineHeight}, ${weight}, '${x.family}', 1.5px)`;
  }
  getPalette(color: string): MaterialPalette {
    const baseLight = tinycolor('#ffffff');
    const baseDark = this.multiply(tinycolor(color).toRgb(), tinycolor(color).toRgb());
    const [, , , baseTriad] = tinycolor(color).tetrad();

    const primary = Object.keys(this.MIX_AMOUNTS_PRIMARY)
      .map(k => {
        const [light, amount] = this.MIX_AMOUNTS_PRIMARY[k];
        return [k, tinycolor.mix(light ? baseLight : baseDark, tinycolor(color), amount)] as [string, tinycolor.Instance];
      });

    const accent = Object.keys(this.MIX_AMOUNTS_SECONDARY)
      .map(k => {
        const [amount, sat, light] = this.MIX_AMOUNTS_SECONDARY[k];
        return [k, tinycolor.mix(baseDark, baseTriad, amount)
          .saturate(sat).lighten(light)] as [string, tinycolor.Instance];
      });

    return [...primary, ...accent].reduce((acc, [k, c]) => {
      acc[k] = c.toHexString();
      return acc;
    }, {});
  }
  multiply(rgb1: RGBA, rgb2: RGBA) {
    rgb1.b = Math.floor(rgb1.b * rgb2.b / 255);
    rgb1.g = Math.floor(rgb1.g * rgb2.g / 255);
    rgb1.r = Math.floor(rgb1.r * rgb2.r / 255);
    return tinycolor('rgb ' + rgb1.r + ' ' + rgb1.g + ' ' + rgb1.b);
  }
  MIX_AMOUNTS_PRIMARY = {
    50: [true, 12],
    100: [true, 30],
    200: [true, 50],
    300: [true, 70],
    400: [true, 85],
    500: [true, 100],
    600: [false, 87],
    700: [false, 70],
    800: [false, 54],
    900: [false, 25]
  };

  MIX_AMOUNTS_SECONDARY = {
    A100: [15, 80, 65],
    A200: [15, 80, 55],
    A400: [15, 100, 45],
    A700: [15, 100, 40]
  };
  FONT_FAMILY_MAPPING = {
    Rounded: 'Material Icons Round',
    TwoTone: 'Material Icons Two Tone',
    Filled: 'Material Icons',
    Outlined: 'Material Icons Outlined',
    Sharp: 'Material Icons Sharp'
  };
  //Theme building ends
  public getAllFonts() {
    return this.http.get<{ items: FontMeta[] }>(`https://www.googleapis.com/webfonts/v1/webfonts`,
      { params: { key: this.key } });
  }

  compileScss(scssStr: string) {
    return new Promise<string>((res, rej) =>
      Sass.compile(scssStr,
        (v) => {
          if (v.status === 0) {
            res(v.text);
          } else {
            rej(v);
          }
        }
      )
    );
  }

  compileScssSync(scssStr: string, callback) {
    return Sass.compile(scssStr, callback);
  }

  getByProjectId(projectId) {
    return this.http.get<any>(`${this.url}/project/${projectId}`, {headers: this.headers});
  }
  
  getByProjectIdandName(projectId, name) {
    return this.http.get<any>(`${this.url}/projectAndName/${projectId}/${name}`, {headers: this.headers});
  }

  getById(themeId) {
    return this.http.get(`${this.url}/${themeId}`, {headers: this.headers});
  }
  createTheme(theme) {
    return this.http.post(this.url, theme).pipe(map((res: any) => { 
      return {
        ...res,
        palette: JSON.parse(res.palette),
        fonts: JSON.parse(res.fonts),
        clientId: localStorage.getItem("id"),
        versiono: 11,
      };
    }));
  }
  
  async getThemes() {
    return new Promise<void>((resolve, reject) => {
      this.service
      .getApi(
        this.endPoints.endPointObj.getThemeList + localStorage.getItem("id"),
        1
      )
      .pipe(takeUntil(this.destroyed$))
      .subscribe(
        (success) => {
          if (success.status === 200) {
            if (success && success.body) {
              this.themeList = success.body.map((t) => {
                return {
                  ...t,
                  palette: JSON.parse(t.palette),
                  fonts: JSON.parse(t.fonts),
                  clientId: localStorage.getItem("id"),
                  versiono: 11,
                };
              });
              resolve();
            }
          }
        },
        (error) => {
          reject(error);
        }
      );
    });
  }

  async deleteThemes(id) {
    let count = 0;
    let indexArray = [];
    let theme = null;
  
    if (this.themeList) {
      const deletions = [];
      for (let i = 0; i < this.themeList.length; i++) {
        if (this.themeList[i]['name'] === "Figma Custom Theme" && this.themeList[i]['id'] !== id) {
          deletions.push(this.deleteTheme(this.themeList[i]['id']));
        }
        if (this.themeList[i]['id'] == id) {
          theme = this.themeList[i];
        }
      }
      await Promise.all(deletions);
    }
  
    return theme;
  }

  async deleteTheme(themeId) {
    return this.service.deleteApi(this.endPoints.endPointObj.deleteTheme + themeId, 1).pipe(takeUntil(this.destroyed$)).toPromise();
  }

  async getDefaultTheme(id) {
    await this.getThemes();
    return await this.deleteThemes(id);
  }
  
}
