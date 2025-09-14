import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCustomComponentsRenderer } from './table-custom-components-renderer.component';

describe('TableCustomComponentsRenderer', () => {
  let component: TableCustomComponentsRenderer;
  let fixture: ComponentFixture<TableCustomComponentsRenderer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TableCustomComponentsRenderer ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableCustomComponentsRenderer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
