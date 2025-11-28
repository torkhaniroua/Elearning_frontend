import { TestBed } from '@angular/core/testing';

import { GoPremService } from './go-prem.service';

describe('GoPremService', () => {
  let service: GoPremService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoPremService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
