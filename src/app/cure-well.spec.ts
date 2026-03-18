import { TestBed } from '@angular/core/testing';

import { CureWell } from './cure-well';

describe('CureWell', () => {
  let service: CureWell;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CureWell);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
