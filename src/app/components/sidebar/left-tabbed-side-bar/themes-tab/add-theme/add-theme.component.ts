import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { ReplaySubject, Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { DEFAULT_FONTS, Theme } from "src/app/angularMaterial/field.interface";
import { EndPoints } from "src/app/provider/endPoints";
import { ServiceService } from "src/app/provider/service.service";
import { ThemeService } from "src/app/provider/theme.service";
import { FontMeta } from "src/app/provider/theme.service" 
@Component({
    selector: "add-theme",
    templateUrl: "./add-theme.component.html",
    styleUrls: ["./add-theme.component.scss"],
})
export class AddThemeComponent implements OnInit {
  selectedFont;
  resetFont: Subject<boolean> = new Subject();
  defaultFonts = Object.values(DEFAULT_FONTS);
  myForm: UntypedFormGroup;
  fonts: FontMeta[]=[];
  source: string;
  surcePretty: any;
  idependentToggle = false;
  isSaveDisabled: boolean = true;
  $themeScss: Promise<void>;
  theme: Theme = {
    name: null,
    palette: {
      primary: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null, locked: null
      },
      accent: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null, locked: null
      },
      warn: {
        default: null, darker: null, lighter: null, text: null,
        defaultColorContrast: null, lighterColorContrast: null, darkerColorContrast: null, locked: null
      },
      lightThemeBg: { default: null },
      lightThemeFg: { default: null },
      darkText: null,
      darkBackground: null,
      lightBackground: null,
      lightText: null,
    },
    fonts: {},
    icons: null,
    lightness: null,
    version: 11,
  };
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  editThemeName: string;
  constructor(
    public dialog: MatDialog,
    public service: ServiceService,
    public dialogRef: MatDialogRef<AddThemeComponent>,
    @Inject(MAT_DIALOG_DATA) public data,
    private themeService: ThemeService,
    private endPoints: EndPoints,
    private router: ActivatedRoute
  ) {
    this.themeService.getAllFonts().subscribe(x => {
      this.fonts= x.items;
    });
    this.defaultForm();
  }
  ngOnInit(): void {
    this.myForm.controls['name'].statusChanges.subscribe(status => {
      this.isSaveDisabled = this.myForm.controls['name'].invalid;
    });
    
    if (this.data.pagecontent === 'editTheme') {
      this.editThemeName = this.data.selectedTheme.name;
      this.patchFormWithValues(this.myForm, this.data.selectedTheme);
      //this.editForm();
    }
    // else {
    //   this.defaultForm();
    // }
  }
  onFontSelected(font) {
    this.myForm.patchValue({
      fonts: font.filteredData,
    });
  }
  contrastColorChange(form: UntypedFormGroup){
    if(this.myForm.get('color').value == 'primary'){
      let contrast = this.themeService.getPalette(form["controls"].primary.value.defaultColorContrast);
      this.myForm.get(this.myForm.value.color).get('lighterColorContrast').setValue(contrast['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColorContrast').setValue(contrast['800']);
    }
    else if(this.myForm.get('color').value == 'accent'){
      let contrast = this.themeService.getPalette(form["controls"].accent.value.defaultColorContrast);
      this.myForm.get(this.myForm.value.color).get('lighterColorContrast').setValue(contrast['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColorContrast').setValue(contrast['800']);
    }
    else if(this.myForm.get('color').value == 'warn'){
      let contrast = this.themeService.getPalette(form["controls"].warn.value.defaultColorContrast);
      this.myForm.get(this.myForm.value.color).get('lighterColorContrast').setValue(contrast['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColorContrast').setValue(contrast['800']);
    }
  }
  colorChange(form: UntypedFormGroup){
    if(this.myForm.get('color').value == 'primary'){
      let primary = this.themeService.getPalette(form["controls"].primary.value.defaultColor);
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(primary['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(primary['800']);
      this.myForm.get(this.myForm.value.color).get('textColor').setValue(primary['800']);
    }
    else if(this.myForm.get('color').value == 'accent'){
      let accent = this.themeService.getPalette(form["controls"].accent.value.defaultColor)
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(accent['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(accent['800']);
      this.myForm.get(this.myForm.value.color).get('textColor').setValue(accent['800']);
    }
    else if(this.myForm.get('color').value == 'warn'){
      let warn = this.themeService.getPalette(form["controls"].warn.value.defaultColor)
      this.myForm.get(this.myForm.value.color).get('lighterColor').setValue(warn['100']);
      this.myForm.get(this.myForm.value.color).get('darkerColor').setValue(warn['800']);
      this.myForm.get(this.myForm.value.color).get('textColor').setValue(warn['800']);
    }
  }
  changeToggle(value ,form, color) {
    this.myForm.get(color).get('locked').setValue(value.checked);
    this.colorMap[color] = value.checked;
    this.setFormValue(this.myForm);
  }
  setFormValue(form) {
    if(!form["controls"].primary.value.locked){
      form["controls"].primary['controls'].lighterColor.disable();
      form["controls"].primary['controls'].lighterColorContrast.disable();
      form["controls"].primary['controls'].darkerColor.disable();
      form["controls"].primary['controls'].darkerColorContrast.disable();
      form["controls"].primary['controls'].textColor.disable();
    }
    else{
      form["controls"].primary['controls'].lighterColor.enable();
      form["controls"].primary['controls'].lighterColorContrast.enable();
      form["controls"].primary['controls'].darkerColor.enable();
      form["controls"].primary['controls'].darkerColorContrast.enable();
      form["controls"].primary['controls'].textColor.enable();
    }
    if(!form["controls"].accent.value.locked){
      form["controls"].accent['controls'].lighterColor.disable();
      form["controls"].accent['controls'].lighterColorContrast.disable();
      form["controls"].accent['controls'].darkerColor.disable();
      form["controls"].accent['controls'].darkerColorContrast.disable();
      form["controls"].accent['controls'].textColor.disable();
    }
    else{
      form["controls"].accent['controls'].lighterColor.enable();
      form["controls"].accent['controls'].lighterColorContrast.enable();
      form["controls"].accent['controls'].darkerColor.enable();
      form["controls"].accent['controls'].darkerColorContrast.enable();
      form["controls"].accent['controls'].textColor.enable();
    }
    if(!form["controls"].warn.value.locked){
      form["controls"].warn['controls'].lighterColor.disable();
      form["controls"].warn['controls'].lighterColorContrast.disable();
      form["controls"].warn['controls'].darkerColor.disable();
      form["controls"].warn['controls'].darkerColorContrast.disable();
      form["controls"].warn['controls'].textColor.disable();
    }
    else{
      form["controls"].warn['controls'].lighterColor.enable();
      form["controls"].warn['controls'].lighterColorContrast.enable();
      form["controls"].warn['controls'].darkerColor.enable();
      form["controls"].warn['controls'].darkerColorContrast.enable();
      form["controls"].warn['controls'].textColor.enable();
    }
  }
  addTheme(form: UntypedFormGroup) {
    this.theme.name = form.value.name;
    this.theme.palette.primary.default = form["controls"].primary.value.defaultColor;
    this.theme.palette.primary.defaultColorContrast = form["controls"].primary.value.defaultColorContrast;
    let primary = this.themeService.getPalette(this.theme.palette.primary.default)
    let primaryContrast = this.themeService.getPalette(this.theme.palette.primary.defaultColorContrast)
    this.theme.palette.primary.lighter = form["controls"].primary['controls'].lighterColor.value;
    this.theme.palette.primary.lighterColorContrast = form["controls"].primary['controls'].lighterColorContrast.value;
    this.theme.palette.primary.darker = form["controls"].primary['controls'].darkerColor.value;
    this.theme.palette.primary.darkerColorContrast = form["controls"].primary['controls'].darkerColorContrast.value;
    this.theme.palette.primary.text = form["controls"].primary["controls"].textColor.value;
    this.theme.palette.primary.locked = form["controls"].primary["controls"].locked.value;
    this.theme.palette.accent.default = form["controls"].accent.value.defaultColor;
    this.theme.palette.accent.defaultColorContrast = form["controls"].accent.value.defaultColorContrast;
    let accent =  this.themeService.getPalette(this.theme.palette.accent.default)
    let accentContrast =  this.themeService.getPalette(this.theme.palette.accent.defaultColorContrast)
    this.theme.palette.accent.lighter = form["controls"].accent["controls"].lighterColor.value;
    this.theme.palette.accent.lighterColorContrast = form["controls"].accent['controls'].lighterColorContrast.value;
    this.theme.palette.accent.darker = form["controls"].accent["controls"].darkerColor.value;
    this.theme.palette.accent.darkerColorContrast = form["controls"].accent['controls'].darkerColorContrast.value;
    this.theme.palette.accent.text = form["controls"].accent["controls"].textColor.value;
    this.theme.palette.accent.locked = form["controls"].accent["controls"].locked.value;
    this.theme.palette.warn.default = form["controls"].warn.value.defaultColor;
    this.theme.palette.warn.defaultColorContrast = form["controls"].warn.value.defaultColorContrast;
    let warn = this.themeService.getPalette(this.theme.palette.warn.default)
    let warnContrast = this.themeService.getPalette(this.theme.palette.warn.defaultColorContrast)
    this.theme.palette.warn.lighter = form["controls"].warn["controls"].lighterColor.value;
    this.theme.palette.warn.lighterColorContrast = form["controls"].warn['controls'].lighterColorContrast.value;
    this.theme.palette.warn.darker = form["controls"].warn["controls"].darkerColor.value;
    this.theme.palette.warn.darkerColorContrast = form["controls"].warn['controls'].darkerColorContrast.value;
    this.theme.palette.warn.text = form["controls"].warn["controls"].textColor.value;
    this.theme.palette.warn.locked = form["controls"].warn["controls"].locked.value;
    this.theme.palette.lightThemeFg.default = form["controls"].lightThemeFg.value.default;
    this.theme.palette.lightThemeBg.default = form["controls"].lightThemeBg.value.default;
    this.theme.lightness = form.value.lightness;
    this.theme.icons = form.value.icon;
    this.theme.fonts = form["controls"].fonts.value;
    this.theme.palette.darkBackground = form.value.darkBackground;
    this.theme.palette.lightBackground = form.value.lightBackground;
    this.theme.palette.darkText = form.value.darkText;
    this.theme.palette.lightText = form.value.lightText;
    console.log('theme obj >> >>', this.theme)
    if (this.theme.fonts === "Roboto") {
      this.theme.fonts = this.defaultFonts;
    }
    this.themeService.getByProjectIdandName(this.data.projectId, this.theme.name).pipe(takeUntil(this.destroyed$)).subscribe(
      response => {
        if (response == null) {
          this.createTheme({
            ...this.theme,
            palette: JSON.stringify(this.theme.palette),
            fonts:JSON.stringify(this.theme.fonts),
            clientId: this.data.clientId,
            projectId: this.data.projectId
          });
          this.dialogRef.close("dialog closed");
        }
        else {
          this.myForm.get('name').setErrors({ alreadyExists: true });
        }
      },
      error => {
        console.error(error);
      }
    )
    
  }
  closeDialog() {
    this.dialogRef.close("dialog closed");
  }
  createTheme(theme){
    let apireq = theme;
    this.service.postApi(this.endPoints.endPointObj.createTheme, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(async success => {
      if (success.status === 200) {
        this.dialogRef.close("dialog closed");
      } else {
      
      }
    }, error => {
        if (error.status === 500) {
          this.myForm.get('name').setErrors({ alreadyExists: true });
        }
        this.service.openSnackBar(this.service.returnError(error).msg, 'close');
        this.service.addAnimation('add-theme-yes', 'animated shake');
    });
  }
  
  editForm() {
    this.myForm.patchValue({
      name: this.data.selectedTheme.name,
      color: "primary",
      themeColor: "lightThemeBg",
      primary: {
        defaultColor: this.data.selectedTheme.palette.primary.default,
        lighterColor: { value: this.data.selectedTheme.palette.primary.lighter, disabled: true },
        darkerColor: { value: this.data.selectedTheme.palette.primary.darker, disabled: true },
        textColor: { value: this.data.selectedTheme.palette.primary.text, disabled: true },
        defaultColorContrast: this.data.selectedTheme.palette.primary.defaultColorContrast,
        lighterColorContrast: { value: this.data.selectedTheme.palette.primary.lighterColorContrast, disabled: true },
        darkerColorContrast: { value: this.data.selectedTheme.palette.primary.darkerColorContrast, disabled: true },
        locked: this.data.selectedTheme.palette.primary.locked
      },
      accent: {
        defaultColor: this.data.selectedTheme.palette.accent.default,
        lighterColor: { value: this.data.selectedTheme.palette.accent.lighter, disabled: true },
        darkerColor: { value: this.data.selectedTheme.palette.accent.darker, disabled: true },
        textColor: { value: this.data.selectedTheme.palette.accent.text, disabled: true },
        defaultColorContrast: this.data.selectedTheme.palette.accent.defaultColorContrast,
        lighterColorContrast: { value: this.data.selectedTheme.palette.accent.lighterColorContrast, disabled: true },
        darkerColorContrast: { value: this.data.selectedTheme.palette.accent.darkerColorContrast, disabled: true },
        locked: this.data.selectedTheme.palette.accent.locked
      },
      warn: {
        defaultColor: this.data.selectedTheme.palette.warn.default,
        lighterColor: { value: this.data.selectedTheme.palette.warn.lighter, disabled: true },
        darkerColor: { value: this.data.selectedTheme.palette.warn.darker, disabled: true },
        textColor: { value: this.data.selectedTheme.palette.warn.text, disabled: true },
        defaultColorContrast: this.data.selectedTheme.palette.warn.defaultColorContrast,
        lighterColorContrast: { value: this.data.selectedTheme.palette.warn.lighterColorContrast, disabled: true },
        darkerColorContrast: { value: this.data.selectedTheme.palette.warn.darkerColorContrast, disabled: true },
        locked: this.data.selectedTheme.palette.warn.locked
      },
      lightThemeBg: {
        default: this.data.selectedTheme.palette.lightThemeBg.default,
        appBar: { value: "#FFB3B3", disabled: true },
        background: { value: "#FF0000", disabled: true },
        hover: "#ff0000",
        card: { value: "#FFB3B3", disabled: true },
        dialog: { value: "#FF0000", disabled: true },
        disabledButton: { value: "#FF0000", disabled: true },
        raisedButton: { value: "#FF0000", disabled: true },
        focusedButton: { value: "#FF0000", disabled: true },
        selectedButton: { value: "#FF0000", disabled: true },
        selectedDisabledButton: { value: "#FF0000", disabled: true },
        disabledButtonToggle: { value: "#FF0000", disabled: true },
        unselectedChip: { value: "#FF0000", disabled: true },
        disabledListOption: { value: "#FF0000", disabled: true },
        tooltip: { value: "#FF0000", disabled: true },
        locked: false
      },
      lightThemeFg: {
        default: this.data.selectedTheme.palette.lightThemeFg.default,
        divider: { value: "#FFB3B3", disabled: true },
        dividers: { value: "#FF0000", disabled: true },
        disabled: "#ff0000",
        disabledButton: { value: "#FFB3B3", disabled: true },
        disabledText: { value: "#FF0000", disabled: true },
        hintText: { value: "#FF0000", disabled: true },
        secondaryText: { value: "#FF0000", disabled: true },
        icon: { value: "#FF0000", disabled: true },
        icons: { value: "#FF0000", disabled: true },
        text: { value: "#FF0000", disabled: true },
        sliderMin: { value: "#FF0000", disabled: true },
        sliderOff: { value: "#FF0000", disabled: true },
        sliderOffActive: { value: "#FF0000", disabled: true },
        locked: false
      },
      lightness: this.data.selectedTheme.lightness,
      icon: this.data.selectedTheme.icons,
      lightText: this.data.selectedTheme.palette.lightText,
      lightBackground: this.data.selectedTheme.palette.lightBackground,
      darkText: this.data.selectedTheme.palette.darkText,
      darkBackground: this.data.selectedTheme.palette.darkBackground,
      fonts: this.data.selectedTheme.fonts,
    });
    
    this.changeColorMap();
  }
  getControls(formGroupKey: string): any[] {
    const formGroup = this.myForm.get(formGroupKey) as FormGroup;
    return Object.entries(formGroup.controls);
  }
  defaultForm() {
    this.myForm = new UntypedFormGroup({
      name: new UntypedFormControl("", [Validators.required]),
      color: new UntypedFormControl("primary"),
      themeColor: new UntypedFormControl("lightThemeBg"),
      primary: new UntypedFormGroup({
        defaultColor: new UntypedFormControl("#22303c"),
        lighterColor:  new UntypedFormControl({value : "#BDC1C4", disabled: true}),
        darkerColor: new UntypedFormControl({value: "#141D25", disabled: true}),
        textColor: new UntypedFormControl({ value: "#141D25", disabled: true }),
        defaultColorContrast: new UntypedFormControl("#22303c"),
        lighterColorContrast:  new UntypedFormControl({value : "#BDC1C4", disabled: true}),
        darkerColorContrast: new UntypedFormControl({value: "#141D25", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      accent: new UntypedFormGroup({
        defaultColor: new UntypedFormControl("#ff8f00"),
        lighterColor:  new UntypedFormControl({value: "#FFDEB3", disabled: true}),
        darkerColor: new UntypedFormControl({ value: "#FF7400", disabled: true }),
        defaultColorContrast: new UntypedFormControl("#ff8f00"),
        lighterColorContrast:  new UntypedFormControl({value: "#FFDEB3", disabled: true}),
        darkerColorContrast: new UntypedFormControl({value: "#FF7400", disabled: true}),
        textColor: new UntypedFormControl({value: "#FF7400", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      warn: new UntypedFormGroup({
        defaultColor: new UntypedFormControl("#ff0000"),
        lighterColor:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        darkerColor: new UntypedFormControl({ value: "#FF0000", disabled: true }),
        defaultColorContrast: new UntypedFormControl("#ff0000"),
        lighterColorContrast:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        darkerColorContrast: new UntypedFormControl({value: "#FF0000", disabled: true}),
        textColor: new UntypedFormControl({value: "#FF0000", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      lightThemeBg: new UntypedFormGroup({
        default: new UntypedFormControl("#ff0000"),
        appBar:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        background: new UntypedFormControl({ value: "#FF0000", disabled: true }),
        hover: new UntypedFormControl("#ff0000"),
        card:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        dialog: new UntypedFormControl({value: "#FF0000", disabled: true}),
        disabledButton: new UntypedFormControl({value: "#FF0000", disabled: true}),
        raisedButton: new UntypedFormControl({value: "#FF0000", disabled: true}),
        focusedButton: new UntypedFormControl({value: "#FF0000", disabled: true}),
        selectedButton: new UntypedFormControl({value: "#FF0000", disabled: true}),
        selectedDisabledButton: new UntypedFormControl({value: "#FF0000", disabled: true}),
        disabledButtonToggle: new UntypedFormControl({value: "#FF0000", disabled: true}),
        unselectedChip: new UntypedFormControl({value: "#FF0000", disabled: true}),
        disabledListOption: new UntypedFormControl({value: "#FF0000", disabled: true}),
        tooltip: new UntypedFormControl({value: "#FF0000", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      lightThemeFg: new UntypedFormGroup({
        default: new UntypedFormControl("#ff0000"),
        divider:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        dividers: new UntypedFormControl({ value: "#FF0000", disabled: true }),
        disabled: new UntypedFormControl("#ff0000"),
        disabledButton:  new UntypedFormControl({value: "#FFB3B3", disabled: true}),
        disabledText: new UntypedFormControl({value: "#FF0000", disabled: true}),
        hintText: new UntypedFormControl({value: "#FF0000", disabled: true}),
        secondaryText: new UntypedFormControl({value: "#FF0000", disabled: true}),
        icon: new UntypedFormControl({value: "#FF0000", disabled: true}),
        icons: new UntypedFormControl({value: "#FF0000", disabled: true}),
        text: new UntypedFormControl({value: "#FF0000", disabled: true}),
        sliderMin: new UntypedFormControl({value: "#FF0000", disabled: true}),
        sliderOff: new UntypedFormControl({value: "#FF0000", disabled: true}),
        sliderOffActive: new UntypedFormControl({value: "#FF0000", disabled: true}),
        locked: new UntypedFormControl(false)
      }),
      lightness: new UntypedFormControl(true),
      fonts: new UntypedFormControl("Roboto"),
      icon: new UntypedFormControl("Filled"),
      lightText: new UntypedFormControl("#000000", []),
      lightBackground: new UntypedFormControl("#ffffff", []),
      darkText: new UntypedFormControl("#e8e8e8", []),
      darkBackground: new UntypedFormControl("#000000", [])
    });
    this.changeColorMap();
  }
  editTheme(form) {
    this.theme.name = form.value.name;
    this.theme.palette.primary.default = form["controls"].primary.value.defaultColor;
    this.theme.palette.primary.defaultColorContrast = form["controls"].primary.value.defaultColorContrast;
    let primary = this.themeService.getPalette(this.theme.palette.primary.default)
    let primaryContrast = this.themeService.getPalette(this.theme.palette.primary.defaultColorContrast)
    this.theme.palette.primary.lighter = form["controls"].primary['controls'].lighterColor.value;
    this.theme.palette.primary.lighterColorContrast = form["controls"].primary['controls'].lighterColorContrast.value;
    this.theme.palette.primary.darker = form["controls"].primary['controls'].darkerColor.value;
    this.theme.palette.primary.darkerColorContrast = form["controls"].primary['controls'].darkerColorContrast.value;
    this.theme.palette.primary.text = form["controls"].primary["controls"].textColor.value;
    this.theme.palette.primary.locked = form["controls"].primary["controls"].locked.value;
    this.theme.palette.accent.default = form["controls"].accent.value.defaultColor;
    this.theme.palette.accent.defaultColorContrast = form["controls"].accent.value.defaultColorContrast;
    let accent =  this.themeService.getPalette(this.theme.palette.accent.default)
    let accentContrast =  this.themeService.getPalette(this.theme.palette.accent.defaultColorContrast)
    this.theme.palette.accent.lighter = form["controls"].accent["controls"].lighterColor.value;
    this.theme.palette.accent.locked = form["controls"].accent["controls"].locked.value;
    this.theme.palette.accent.lighterColorContrast = form["controls"].accent['controls'].lighterColorContrast.value;
    this.theme.palette.accent.darker = form["controls"].accent["controls"].darkerColor.value;
    this.theme.palette.accent.darkerColorContrast = form["controls"].accent['controls'].darkerColorContrast.value;
    this.theme.palette.accent.text =  form["controls"].accent["controls"].textColor.value;
    this.theme.palette.warn.default = form["controls"].warn.value.defaultColor;
    this.theme.palette.warn.defaultColorContrast = form["controls"].warn.value.defaultColorContrast;
    let warn = this.themeService.getPalette(this.theme.palette.warn.default)
    let warnContrast = this.themeService.getPalette(this.theme.palette.warn.defaultColorContrast)
    this.theme.palette.warn.lighter = form["controls"].warn["controls"].lighterColor.value;
    this.theme.palette.warn.locked = form["controls"].warn["controls"].locked.value;
    this.theme.palette.warn.lighterColorContrast = form["controls"].warn['controls'].lighterColorContrast.value;
    this.theme.palette.warn.darker = form["controls"].warn["controls"].darkerColor.value;
    this.theme.palette.warn.darkerColorContrast = form["controls"].warn['controls'].darkerColorContrast.value;
    this.theme.palette.warn.text = form["controls"].warn["controls"].textColor.value;
    this.theme.palette.lightThemeFg.default = form["controls"].lightThemeFg.value.default;
    this.theme.palette.lightThemeBg.default = form["controls"].lightThemeBg.value.default;
    this.theme.lightness = form.value.lightness;
    this.theme.icons = form.value.icon;
    this.theme.fonts = form["controls"].fonts.value;
    this.theme.palette.darkBackground = form.value.darkBackground;
    this.theme.palette.lightBackground = form.value.lightBackground;
    this.theme.palette.darkText = form.value.darkText;
    this.theme.palette.lightText = form.value.lightText;
    this.themeService.getByProjectIdandName(this.data.projectId, this.theme.name).pipe(takeUntil(this.destroyed$)).subscribe(
      response => {
        if (response == null || response.name === this.editThemeName) {
          this.editThemeMsg({
            ...this.theme,
            palette: JSON.stringify(this.theme.palette),
            fonts:JSON.stringify(this.theme.fonts),
            clientId: this.data.clientId,
            id:this.data.selectedTheme.id,
            projectId: this.data.projectId
          })
          this.dialogRef.close("dialog closed");
        }
        else {
          this.myForm.get('name').setErrors({ alreadyExists: true });
        }
      },
      error => {
        console.error(error);
      }
    )
    
  }
  editThemeMsg(theme) { 
    let themeId = this.data.selectedTheme.id;
    let apireq = theme;
    this.service.putApi(this.endPoints.endPointObj.editTheme + themeId, apireq, 1).pipe(takeUntil(this.destroyed$)).subscribe(success => {
      if (success.status === 200) {
        this.service.openSnackBar('Theme updated successfully!', 'close');
        this.dialogRef.close("dialog closed");
      } else {
        this.service.openSnackBar('Internal server error', 'close');
        this.service.addAnimation('edit-theme-yes', 'animated shake');
      }
    }, error => {
      if (error.status === 500) {
        this.myForm.get('name').setErrors({ alreadyExists: true });
      }
      console.log('edit error theme',error)
      this.service.openSnackBar(this.service.returnError(error).msg, 'close');
      this.service.addAnimation('edit-theme-yes', 'animated shake');
    });
  }
  colorMap = {
    primary: false,
    accent: false,
    warn: false,
  }
  changeColorMap() {
    this.colorMap = {
      primary: this.myForm.controls.primary['controls'].locked.value,
      accent: this.myForm.controls.accent['controls'].locked.value,
      warn: this.myForm.controls.warn['controls'].locked.value
    }
  }
  onColorChange(event, form, value) {
    this.colorMap[value] = form.value[value].locked;
  }
  isToggleOn(value) {
    if (this.myForm.controls[value]['controls'].locked.value === true) {
      return false;
    }
    else {
      return true;
    }
  }
  patchFormWithValues(form: UntypedFormGroup, values: any) {
    form.patchValue({
      name: values.name,
      fonts: values.fonts,
      icon: values.icons,
      lightness: values.lightness === "true",
      lightText: values.palette.lightText,
      lightBackground: values.palette.lightBackground,
      darkText: values.palette.darkText,
      darkBackground: values.palette.darkBackground,
    });
  
    const palette = values.palette;
    if (palette) {
      const primary = palette.primary;
      if (primary) {
        form.patchValue({
          primary: {
            defaultColor: primary.default,
            darkerColor: primary.darker,
            lighterColor: primary.lighter,
            textColor: primary.text,
            defaultColorContrast: primary.defaultColorContrast,
            lighterColorContrast: primary.lighterColorContrast,
            darkerColorContrast: primary.darkerColorContrast,
            locked: primary.locked,
          },
        });
      }
  
      const accent = palette.accent;
      if (accent) {
        form.patchValue({
          accent: {
            defaultColor: accent.default,
            darkerColor: accent.darker,
            lighterColor: accent.lighter,
            textColor: accent.text,
            defaultColorContrast: accent.defaultColorContrast,
            lighterColorContrast: accent.lighterColorContrast,
            darkerColorContrast: accent.darkerColorContrast,
            locked: accent.locked,
          },
        });
      }
  
      const warn = palette.warn;
      if (warn) {
        form.patchValue({
          warn: {
            defaultColor: warn.default,
            darkerColor: warn.darker,
            lighterColor: warn.lighter,
            textColor: warn.text,
            defaultColorContrast: warn.defaultColorContrast,
            lighterColorContrast: warn.lighterColorContrast,
            darkerColorContrast: warn.darkerColorContrast,
            locked: warn.locked,
          },
        });
      }
  
      const lightThemeBg = palette.lightThemeBg;
      if (lightThemeBg) {
        form.patchValue({
          lightThemeBg: {
            default: lightThemeBg.default,
            appBar: lightThemeBg.appBar,
            background: lightThemeBg.background,
            hover: lightThemeBg.hover,
            card: lightThemeBg.card,
            dialog: lightThemeBg.dialog,
            disabledButton: lightThemeBg.disabledButton,
            raisedButton: lightThemeBg.raisedButton,
            focusedButton: lightThemeBg.focusedButton,
            selectedButton: lightThemeBg.selectedButton,
            selectedDisabledButton: lightThemeBg.selectedDisabledButton,
            disabledButtonToggle: lightThemeBg.disabledButtonToggle,
            unselectedChip: lightThemeBg.unselectedChip,
            disabledListOption: lightThemeBg.disabledListOption,
            tooltip: lightThemeBg.tooltip,
            locked: lightThemeBg.locked,
          },
        });
      }
  
      const lightThemeFg = palette.lightThemeFg;
      if (lightThemeFg) {
        form.patchValue({
          lightThemeFg: {
            default: lightThemeFg.default,
            divider: lightThemeFg.divider,
            dividers: lightThemeFg.dividers,
            disabled: lightThemeFg.disabled,
            disabledButton: lightThemeFg.disabledButton,
            disabledText: lightThemeFg.disabledText,
            hintText: lightThemeFg.hintText,
            secondaryText: lightThemeFg.secondaryText,
            icon: lightThemeFg.icon,
            icons: lightThemeFg.icons,
            text: lightThemeFg.text,
            sliderMin: lightThemeFg.sliderMin,
            sliderOff: lightThemeFg.sliderOff,
            sliderOffActive: lightThemeFg.sliderOffActive,
            locked: lightThemeFg.locked,
          },
        });
      }
    }
  }
  resetThemeValues() {
    this.myForm.patchValue(
      {
        color: "primary",
        themeColor: "lightThemeBg",
        primary: {
          defaultColor: "#22303c",
          lighterColor: { value: "#BDC1C4", disabled: true },
          darkerColor: { value: "#141D25", disabled: true },
          textColor: { value: "#141D25", disabled: true },
          defaultColorContrast: "#22303c",
          lighterColorContrast: { value: "#BDC1C4", disabled: true },
          darkerColorContrast: { value: "#141D25", disabled: true },
          locked: false
        },
        accent: {
          defaultColor: "#ff8f00",
          lighterColor: { value: "#FFDEB3", disabled: true },
          darkerColor: { value: "#FF7400", disabled: true },
          defaultColorContrast: "#ff8f00",
          lighterColorContrast: { value: "#FFDEB3", disabled: true },
          darkerColorContrast: { value: "#FF7400", disabled: true },
          textColor: { value: "#FF7400", disabled: true },
          locked: false
        },
        warn: {
          defaultColor: "#ff0000",
          lighterColor: { value: "#FFB3B3", disabled: true },
          darkerColor: { value: "#FF0000", disabled: true },
          defaultColorContrast: "#ff0000",
          lighterColorContrast: { value: "#FFB3B3", disabled: true },
          darkerColorContrast: { value: "#FF0000", disabled: true },
          textColor: { value: "#FF0000", disabled: true },
          locked: false
        },
        lightThemeBg: {
          default: "#ff0000",
          appBar: { value: "#FFB3B3", disabled: true },
          background: { value: "#FF0000", disabled: true },
          hover: "#ff0000",
          card: { value: "#FFB3B3", disabled: true },
          dialog: { value: "#FF0000", disabled: true },
          disabledButton: { value: "#FF0000", disabled: true },
          raisedButton: { value: "#FF0000", disabled: true },
          focusedButton: { value: "#FF0000", disabled: true },
          selectedButton: { value: "#FF0000", disabled: true },
          selectedDisabledButton: { value: "#FF0000", disabled: true },
          disabledButtonToggle: { value: "#FF0000", disabled: true },
          unselectedChip: { value: "#FF0000", disabled: true },
          disabledListOption: { value: "#FF0000", disabled: true },
          tooltip: { value: "#FF0000", disabled: true },
          locked: false
        },
        lightThemeFg: {
          default: "#ff0000",
          divider: { value: "#FFB3B3", disabled: true },
          dividers: { value: "#FF0000", disabled: true },
          disabled: "#ff0000",
          disabledButton: { value: "#FFB3B3", disabled: true },
          disabledText: { value: "#FF0000", disabled: true },
          hintText: { value: "#FF0000", disabled: true },
          secondaryText: { value: "#FF0000", disabled: true },
          icon: { value: "#FF0000", disabled: true },
          icons: { value: "#FF0000", disabled: true },
          text: { value: "#FF0000", disabled: true },
          sliderMin: { value: "#FF0000", disabled: true },
          sliderOff: { value: "#FF0000", disabled: true },
          sliderOffActive: { value: "#FF0000", disabled: true },
          locked: false
        },
        lightness: true,
        fonts: "Roboto",
        icon: "Filled",
        lightText: "#000000",
        lightBackground: "#ffffff",
        darkText: "#e8e8e8",
        darkBackground: "#000000",
      })
    this.changeColorMap();
    this.resetFont.next(true)
  }
}