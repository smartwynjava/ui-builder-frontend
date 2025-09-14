import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import {
  FontSelection,
} from "src/app/angularMaterial/field.interface";
import { ThemeService } from "src/app/provider/theme.service";

@Component({
  selector: "app-theme-typography",
  templateUrl: "./theme-typography.component.html",
  styleUrls: ["./theme-typography.component.scss"],
})
export class ThemeTypographyComponent implements OnInit {
  googleFonts;
  all: UntypedFormGroup;
  editing: UntypedFormGroup;
  fontObj : FontSelection = {target:null,family:null,variant:null,spacing:null,lineHeight:null,size:null,capitalized:null};
  form: UntypedFormGroup = new UntypedFormGroup({
    family: new UntypedFormControl()
  });

  variants = ['regular', 'medium', 'light'];
  fonts;
  selectedFonts= []
  keys;
  target;
  selectedFont;
  items;
  constructor(
    fb: UntypedFormBuilder,
    @Inject(MAT_DIALOG_DATA) public data,
    private themeService: ThemeService,
    public dialogRef: MatDialogRef<ThemeTypographyComponent>,
    ) {
      this.fonts = this.data.fonts;
      this.keys = this.data.keys;
      this.target = this.data.target;
      this.selectedFont = this.data.selectedFont
    this.themeService.getAllFonts().subscribe(x => {
      this.googleFonts= x.items;
   });
   this.editing = new UntypedFormGroup({
    target: new UntypedFormControl(this.selectedFont.target),
    family: new UntypedFormControl(this.selectedFont.family),
    variant: new UntypedFormControl(this.selectedFont.variant),
    height: new UntypedFormControl(this.selectedFont.lineHeight),
    size: new UntypedFormControl(this.selectedFont.size),
    spacing: new UntypedFormControl(this.selectedFont.spacing),
  });
  }

  ngOnInit(): void {
  }
  onSubmit(form){
   this.fontObj.target = this.target;
   this.fontObj.family = form.value.family;
   this.fontObj.variant = form.value.variant;
   this.fontObj.size = form.value.size;;
   this.fontObj.spacing = form.value.spacing;
   this.fontObj.lineHeight = form.value.height;
   console.log('made font obj',this.fontObj)
   this.dialogRef.close(this.fontObj);
   //this.updateFontObj(this.fontObj)
  }
  closeDialog(){
    this.dialogRef.close();
  }
  updateFontObj(font){
   this.fonts[font.target]=font;
   this.keys = this.data.keys;
   for(let i = 0;i<this.keys.length;i++){
     this.selectedFonts.push(this.fonts[this.keys[i]])
   }
   this.themeService.fontArray = this.selectedFonts;
  }
}
