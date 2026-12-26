import { inject, Service, signal, Signal, WritableSignal } from '@angular/core';
import { Ativo } from '../../models/ativo.model';
import { TipoAtivoFiltro } from '../../enums/tipoFiltroAtivo.enum';
import { delay, map, Observable, of, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Service()
export class AtivosService {
  private readonly http = inject(HttpClient);
  ativos: WritableSignal<Ativo[]> = signal([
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
  ]);

  getByType(type: TipoAtivoFiltro): Ativo[] {
    if (type === TipoAtivoFiltro.TODOS) {
      return this.ativos();
    }
    return this.ativos().filter((ativo) => ativo.tipo === type);
  }

  getById(id: number): Ativo | undefined {
    return this.ativos().find((ativo) => ativo.id === id);
  }

  getByName(name: string): Observable<Ativo[]> {
    return of(this.ativos).pipe(
      tap(() => console.log(`Buscando ativos com nome: "${name}"`)),
      delay(1000), // Simula um atraso na resposta,
      map((ativos) =>
        ativos().filter((ativo) => ativo.nome.toLowerCase().includes(name.toLowerCase())),
      ),
      tap((ativos) => console.log(`Ativos encontrados para "${name}":`, ativos)),
    );
  }

  createNew(ativo: Omit<Ativo, 'id'>) {
    this.ativos.update((ativos: Ativo[]) => {
      const novoId = ativos.length > 0 ? Math.max(...ativos.map((a) => a.id)) + 1 : 1;
      const novoAtivo: Ativo = { ...ativo, id: novoId };
      return [...ativos, novoAtivo];
    });
  }
}
