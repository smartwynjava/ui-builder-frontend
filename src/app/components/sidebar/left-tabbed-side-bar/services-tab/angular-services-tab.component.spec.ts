import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularServicesTabComponent } from './angular-services-tab.component';

describe('ServicesTabComponent', () => {
  let component: AngularServicesTabComponent;
  let fixture: ComponentFixture<AngularServicesTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AngularServicesTabComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AngularServicesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
