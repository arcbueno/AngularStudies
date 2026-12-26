import { Service } from '@angular/core';
import { Ativo } from '../../models/ativo.model';
import { TipoAtivoFiltro } from '../../enums/tipoFiltroAtivo.enum';

@Service()
export class AtivosService {
  ativos: Ativo[] = [
    {
      id: 1,
      nome: 'CDB Banco do Brasil',
      tipo: 'CDB',
      taxa: '10% ao ano',
      liquidezDiaria: true,
    },
    {
      id: 2,
      nome: 'LCI Santander',
      tipo: 'LCI',
      taxa: '8% ao ano',
      liquidezDiaria: false,
    },
    {
      id: 3,
      nome: 'Tesouro Selic',
      tipo: 'Tesouro Direto',
      taxa: '6% ao ano',
      liquidezDiaria: true,
    },
  ];

  getByType(type: TipoAtivoFiltro): Ativo[] {
    if (type === TipoAtivoFiltro.TODOS) {
      return this.ativos;
    }
    return this.ativos.filter((ativo) => ativo.tipo === type);
  }

  getById(id: number): Ativo | undefined {
    return this.ativos.find((ativo) => ativo.id === id);
  }
}
