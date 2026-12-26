import { TestBed } from '@angular/core/testing';
import { AtivosService } from './ativo';
import { TipoAtivoFiltro } from '../../enums/tipoFiltroAtivo.enum';
import { Ativo } from '../../models/ativo.model';

describe('Ativo', () => {
  let service: AtivosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AtivosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get ativos by CDB type', () => {
    const cdbAtivos = service.getByType(TipoAtivoFiltro.CDB);
    expect(cdbAtivos.length).toBe(1);
    expect(cdbAtivos[0].tipo).toBe('CDB');
  });

  it('shoud create a new ativo and verify its existence', () => {
    const novoAtivo = {
      nome: 'Novo Ativo Teste',
      tipo: 'LCI',
      taxa: '7% ao ano',
      liquidezDiaria: false,
    };

    service.createNew(novoAtivo as Omit<Ativo, 'id'>);

    const ativos = service.getByType(TipoAtivoFiltro.LCI);
    const ativoCriado = ativos.find((ativo) => ativo.nome === novoAtivo.nome);

    expect(ativoCriado).toBeDefined();
    expect(ativoCriado?.tipo).toBe(novoAtivo.tipo);
  });
});
