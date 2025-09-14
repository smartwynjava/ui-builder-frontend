import { TestBed } from '@angular/core/testing';

import { DatepickerCodeGenerartionService } from './datepicker-code-generartion.service';

describe('DatepickerCodeGenerartionService', () => {
  let service: DatepickerCodeGenerartionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatepickerCodeGenerartionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
