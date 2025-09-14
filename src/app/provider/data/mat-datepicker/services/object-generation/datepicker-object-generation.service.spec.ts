import { TestBed } from '@angular/core/testing';

import { DatepickerObjectGenerationService } from './datepicker-object-generation.service';

describe('DatepickerObjectGenerationService', () => {
  let service: DatepickerObjectGenerationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatepickerObjectGenerationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
