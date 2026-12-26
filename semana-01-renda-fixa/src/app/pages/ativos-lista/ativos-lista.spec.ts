import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtivosLista } from './ativos-lista';

describe('AtivosLista', () => {
  let component: AtivosLista;
  let fixture: ComponentFixture<AtivosLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtivosLista],
    }).compileComponents();

    fixture = TestBed.createComponent(AtivosLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
