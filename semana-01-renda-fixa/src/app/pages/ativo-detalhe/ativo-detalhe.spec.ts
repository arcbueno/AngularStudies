import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtivoDetalhe } from './ativo-detalhe';

describe('AtivoDetalhe', () => {
  let component: AtivoDetalhe;
  let fixture: ComponentFixture<AtivoDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtivoDetalhe],
    }).compileComponents();

    fixture = TestBed.createComponent(AtivoDetalhe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
