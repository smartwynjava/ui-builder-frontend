import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColumnDefinitionPanelComponent } from './column-definition-panel.component';

describe('ColumnDefinitionPanelComponent', () => {
  let component: ColumnDefinitionPanelComponent;
  let fixture: ComponentFixture<ColumnDefinitionPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ColumnDefinitionPanelComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColumnDefinitionPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
