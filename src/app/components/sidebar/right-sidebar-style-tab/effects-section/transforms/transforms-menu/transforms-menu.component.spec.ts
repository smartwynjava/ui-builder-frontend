import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransformsMenuComponent } from './transforms-menu.component';

describe('TransformsMenuComponent', () => {
  let component: TransformsMenuComponent;
  let fixture: ComponentFixture<TransformsMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TransformsMenuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TransformsMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
