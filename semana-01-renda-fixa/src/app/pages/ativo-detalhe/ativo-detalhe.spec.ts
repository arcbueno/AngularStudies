import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtivoDetalhe } from './ativo-detalhe';
import { APP_VERSION } from '../../tokens';
import { ActivatedRoute, convertToParamMap } from '@angular/router';

describe('AtivoDetalhe', () => {
  let component: AtivoDetalhe;
  let fixture: ComponentFixture<AtivoDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtivoDetalhe],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '1' }),
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AtivoDetalhe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
