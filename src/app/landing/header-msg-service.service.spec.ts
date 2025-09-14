import { TestBed } from '@angular/core/testing';

import { HeaderMsgServiceService } from './header-msg-service.service';

describe('HeaderMsgServiceService', () => {
  let service: HeaderMsgServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeaderMsgServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
