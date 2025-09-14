import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PositionPropertyMenuComponent } from './position-property-menu.component';

describe('PositionPropertyMenuComponent', () => {
  let component: PositionPropertyMenuComponent;
  let fixture: ComponentFixture<PositionPropertyMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PositionPropertyMenuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PositionPropertyMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
