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
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
