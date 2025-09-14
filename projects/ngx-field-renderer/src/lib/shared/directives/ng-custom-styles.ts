import { Directive, DoCheck, ElementRef, Input, KeyValueChanges, KeyValueDiffer, KeyValueDiffers, Renderer2 } from '@angular/core';


@Directive({ selector: '[ngCustomStyle]' })
export class NgCustomStyle implements DoCheck {
  private style: { [key: string]: string } | null = {};
  private differences: KeyValueDiffer<string, string | number> | null = null;

  constructor(
    private element: ElementRef,
    private keyValueDiffers: KeyValueDiffers,
    private renderer: Renderer2
  ) { }

  $existingStyles: string;
  @Input() set existingStyles(val: string) {
    // work around to remove existing styles and trigger ngdocheck
    this.clearStyles();
    this.style = {
      ...this.style,
      'text-shadow': '1'
    };
    this.$existingStyles = val;
    // this.setExistingStyles();
    this.differences = this.keyValueDiffers.find(this.style).create();
  }
  get existingStyles() {
    return this.$existingStyles;
  }

  @Input('ngCustomStyle')
  set ngStyle(values: { [klass: string]: any } | null) {
    this.style = values;
    if (!this.differences && values) {
      this.differences = this.keyValueDiffers.find(values).create();
    }
  }

  ngDoCheck() {
    if (this.differences) {
      const changes = this.differences.diff(this.style);
      if (changes) {
        this.applyChanges(changes);
      }
    }
  }

  private setStyle(nameAndUnit: string, value: string | number | null | undefined): void {
    const [name, unit] = nameAndUnit.split('.');
    value = value != null && unit ? `${value}${unit}` : value;

    if (value != null) {
      this.renderer.setStyle(this.element.nativeElement, name, value as string);
    } else {
      this.renderer.removeStyle(this.element.nativeElement, name);
    }
  }

  private applyChanges(changes: KeyValueChanges<string, string | number>): void {
    changes.forEachRemovedItem((record) => this.setStyle(record.key, null));
    changes.forEachAddedItem((record) => this.setStyle(record.key, record.currentValue));
    changes.forEachChangedItem((record) => this.setStyle(record.key, record.currentValue));
    this.setExistingStyles();
  }

  private setExistingStyles() {
    // if (!this.differences && this.style) {
    //   this.differences = this.keyValueDiffers.find(this.style || {}).create();
    // }
    const elementStyles = this.element.nativeElement.getAttribute(`style`);
    this.element.nativeElement.setAttribute(`style`, (elementStyles || '') + (this.existingStyles || ''));
  }

  clearStyles() {
    const elementStyles = this.element.nativeElement.getAttribute(`style`);
    this.element.nativeElement.setAttribute(`style`, '');
  }
}