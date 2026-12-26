import { TestBed } from '@angular/core/testing';
import { Ativo } from './ativo';

describe('Ativo', () => {
  let service: Ativo;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Ativo);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
