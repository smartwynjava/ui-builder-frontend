import { TestBed } from '@angular/core/testing';

import { DatepickerCommonService } from './datepicker-common.service';

describe('DatepickerCommonService', () => {
  let service: DatepickerCommonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatepickerCommonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
