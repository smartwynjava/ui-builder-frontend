import { Component, OnInit, EventEmitter, OnDestroy, Output, Input } from '@angular/core';
import { ServiceService } from '../../../provider/service.service';
import { takeUntil } from 'rxjs/operators';
import { ReplaySubject } from 'rxjs';
import { agGridWidget } from 'src/app/provider/data/agGrid';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CreateViewportComponent } from './create-viewport/create-viewport.component';
import { ViewportService } from './viewport.service';
import { ActivatedRoute } from '@angular/router';
import { Viewport } from 'src/app/angularMaterial/field.interface';

declare var $: any;

@Component({
  selector: 'app-right-sidebar',
  templateUrl: './right-sidebar.component.html',
  styleUrls: ['./right-sidebar.component.scss']
})
export class RightSidebarComponent implements OnInit, OnDestroy {
  @Input() selectedViewPort: Viewport
  selectedTab: any = 'property';
  private destroyed$: ReplaySubject<boolean> = new ReplaySubject(1);
  columnField;
  properties;
  constructor(
    private service: ServiceService,
    private activatedRoute: ActivatedRoute,
  ) { }

  ngOnInit() {
    this.service.currentSelectedTab.pipe(takeUntil(this.destroyed$)).subscribe(tab => {
      this.getClickedTab(tab);
    });
  }

  getClickedTab(event) {
    this.selectedTab = event;
  }

  ngOnDestroy() {
    this.destroyed$.next(true);
    this.destroyed$.unsubscribe();
  }
}
