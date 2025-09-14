import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EffectsSectionComponent } from './effects-section.component';

describe('EffectsSectionComponent', () => {
  let component: EffectsSectionComponent;
  let fixture: ComponentFixture<EffectsSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EffectsSectionComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EffectsSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
