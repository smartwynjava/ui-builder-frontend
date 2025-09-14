import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { AllFontSelection, DEFAULT_FONTS } from 'src/app/angularMaterial/field.interface';
import { AddThemeComponent } from '../add-theme/add-theme.component';
import { ThemeTypographyComponent } from '../theme-typography/theme-typography.component';
import { NgModule } from '@angular/core';
import { CdkTableModule } from '@angular/cdk/table';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { Subject } from 'rxjs';
@Component({
  selector: 'app-font-picker',
  templateUrl: './font-picker.component.html',
  styleUrls: ['./font-picker.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FontPickerComponent implements OnInit {
  @Output() fontSelected = new EventEmitter();
  @Input() editFont
  @Input() selectedFont;
  @Input() resetFont: Subject<boolean>;
  keys = Object.keys(DEFAULT_FONTS);
  fonts: AllFontSelection = {};
  search = new UntypedFormControl();
  dataSource = new MatTableDataSource([]);
  table: MatTable<any>;
  displayedColumns = ["target", "family", "variant", "size", "spacing"]
  selectedFonts: any;
  constructor(
    public dialog: MatDialog,
    private changeDetectorRef: ChangeDetectorRef) {

  }
  ngOnInit(): void {
    if (this.selectedFont !== "Roboto") {
      this.setDataSource();
    }
    else {
      for (const k of Object.keys(DEFAULT_FONTS)) {
        this.fonts[k] = { ...DEFAULT_FONTS[k] };
        this.dataSource = new MatTableDataSource(Object.values(this.fonts));
      }
    }
    this.resetFont.subscribe(v => {
      this.resetTableData();
    });
  }
  setDataSource() {
    for (const k of Object.keys(DEFAULT_FONTS)) {
      let newFontObj = this.selectedFont.filter(x => x.target === k)
      this.fonts[k] = { ...newFontObj[0] };
      this.dataSource = new MatTableDataSource(Object.values(this.fonts));
    }
  }
  edit(idx: number, target: string, selectedFont: any) {
    const dialogRef = this.dialog.open(ThemeTypographyComponent, {
      width: "30%",
      height: "60%",
      data: {
        keys: this.keys,
        fonts: this.fonts,
        target: target,
        selectedFont: selectedFont
      }
    });
    dialogRef.afterClosed().subscribe((res) => {
      if (res) {
        this.updateFontObj(res)
      }
    });
  }
  updateFontObj(font) {
    const index = this.dataSource.data.findIndex(obj => obj.target === font.target);
    if (index !== -1) {
      const newData = { ...this.dataSource.data[index], ...font };
      this.dataSource.data[index] = newData;
      this.dataSource._updateChangeSubscription();
      this.fontSelected.emit(this.dataSource);
      this.changeDetectorRef.detectChanges();
    }
  }
  resetTableData() {
    for (const k of Object.keys(DEFAULT_FONTS)) {
      this.fonts[k] = { ...DEFAULT_FONTS[k] };
    }
    this.dataSource.data = Object.values(this.fonts);
  }
}
