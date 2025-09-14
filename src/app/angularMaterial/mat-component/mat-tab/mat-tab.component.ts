import { Component, OnInit } from '@angular/core';
import { ThemePalette } from '@angular/material/core';

@Component({
  selector: 'app-mat-tab',
  template: `
   <!-- [ngStyle]="{'background': '#454545', 'color': '#fff'}" -->
    <mat-tab-group [backgroundColor]="'primary'" [color]="'warn'" [ngStyle]="{'background': '#454545', 'color': '#fff', 'font-size.px':'30'}">
      <mat-tab label="First"> Content 1 </mat-tab>
      <mat-tab label="Second"> Content 2 </mat-tab>
      <mat-tab label="Third"> Content 3 </mat-tab>
    </mat-tab-group>
    <nav mat-tab-nav-bar [backgroundColor]="background">
      <a mat-tab-link *ngFor="let link of links"
        (click)="activeLink = link"
        [active]="activeLink == link"> {{link}} </a>
      <a mat-tab-link disabled>Disabled Link</a>
    </nav>
  `,
  styles: []
})
export class MatTabComponent implements OnInit {
  links = ['First', 'Second', 'Third'];
  activeLink = this.links[0];
  background: ThemePalette = undefined;
  constructor() { }

  ngOnInit() {
  }

}
