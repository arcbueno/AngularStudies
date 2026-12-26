import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AtivosForm } from './ativos-form';

describe('AtivosForm', () => {
  let component: AtivosForm;
  let fixture: ComponentFixture<AtivosForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtivosForm],
    }).compileComponents();

    fixture = TestBed.createComponent(AtivosForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
