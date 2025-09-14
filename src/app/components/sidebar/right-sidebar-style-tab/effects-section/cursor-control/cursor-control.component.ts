import { Component, forwardRef, OnInit } from '@angular/core';
import { NG_VALUE_ACCESSOR, ControlValueAccessor } from '@angular/forms';
import { SelectionProps } from 'src/app/angularMaterial/field.interface';

@Component({
  selector: 'app-cursor-control',
  templateUrl: './cursor-control.component.html',
  styleUrls: ['./cursor-control.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CursorControlComponent),
      multi: true
    }
  ]
})
export class CursorControlComponent implements OnInit, ControlValueAccessor {

  onChange!: (result: any) => void;
  onTouched!: () => void;
  result: string;
  selected: string;
  public values = {};
  intialValue: string;
  public type = [
    {
      label: 'General',
      options: [
        { value: "auto", svgIcon: "cursorAuto" },
        { value: "default", svgIcon: "cursorAuto" },
        { value: "none", svgIcon: "cursorNone" },
      ]
    },
    {
      label: 'Links & Status',
      options: [
        { value: "pointer", svgIcon: "cursorPointer" },
        { value: "not-allowed", svgIcon: "cursorNotAllowed" },
        { value: "wait", svgIcon: "cursorWait" },
        { value: "progress", svgIcon: "cursorProgress" },
        { value: "help", svgIcon: "cursorHelp" },
        { value: "context-menu", svgIcon: "cursorMenu" },
      ]
    },
    {
      label: 'Selection',
      options: [
        { value: "cell", svgIcon: "cursorCell" },
        { value: "crosshair", svgIcon: "cursorCrosshair" },
        { value: "text", svgIcon: "cursorText" },
        { value: "vertical-text", svgIcon: "cursorVtext" },
      ]
    },
    {
      label: 'Drag & Drop',
      options: [
        { value: "grab", svgIcon: "cursorGrab" },
        { value: "grabbing", svgIcon: "cursorGrabbing" },
        { value: "alias", svgIcon: "cursorAlias" },
        { value: "copy", svgIcon: "cursorCopy" },
        { value: "move", svgIcon: "cursorMove" },
      ]
    },
    {
      label: 'Zoom',
      options: [
        { value: "zoom-in", svgIcon: "cursorZoomin" },
        { value: "zoom-out", svgIcon: "cursorZoomout" },
      ]
    },
    {
      label: 'Resize',
      options: [
        { value: "col-resize", svgIcon: "cursorCol" },
        { value: "row-resize", svgIcon: "cursorRow" },
        { value: "nesw-resize", svgIcon: "cursorNesw" },
        { value: "nwse-resize", svgIcon: "cursorNwse" },
        { value: "ew-resize", svgIcon: "cursorEw" },
        { value: "ns-resize", svgIcon: "cursorNs" },
        { value: "n-resize", svgIcon: "cursorN" },
        { value: "w-resize", svgIcon: "cursorW" },
        { value: "s-resize", svgIcon: "cursorS" },
        { value: "e-resize", svgIcon: "cursorE" },
        { value: "nw-resize", svgIcon: "cursorNw" },
        { value: "ne-resize", svgIcon: "cursorNe" },
        { value: "sw-resize", svgIcon: "cursorSw" },
        { value: "se-resize", svgIcon: "cursorSe" },
      ]
    },
  ];

  constructor() { }
  writeValue(obj: any): void {
    this.setDefaultValue(obj);
  }
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  ngOnInit(): void {
  }
  setDefaultValue(obj) {
    this.selected = obj;
  }
  changeValue(event) {
    this.onChange(event);
  }
}