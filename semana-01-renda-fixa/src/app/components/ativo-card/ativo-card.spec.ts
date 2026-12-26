import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtivoCard } from './ativo-card';

describe('AtivoCard', () => {
  let component: AtivoCard;
  let fixture: ComponentFixture<AtivoCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtivoCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AtivoCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('ativo', {
      id: 1,
      nome: 'Ativo Teste',
      tipo: 'Ações',
      valor: 1000,
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
