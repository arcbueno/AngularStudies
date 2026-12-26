import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AtivoCard } from './components/ativo-card/ativo-card';
import { Ativo } from '../models/ativo.model';
import { TipoAtivoFiltro } from '../enums/tipoFiltroAtivo.enum';

@Component({
  imports: [RouterOutlet, AtivoCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('semana-01-renda-fixa');
  protected readonly ativos = signal<Ativo[]>([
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
  protected readonly filtroTipo = signal<TipoAtivoFiltro>(TipoAtivoFiltro.TODOS);
  ativosFiltrados = computed(() => {
    if (this.filtroTipo() === TipoAtivoFiltro.TODOS) {
      return this.ativos();
    }
    return this.ativos().filter((ativo) => ativo.tipo === this.filtroTipo());
  });
  readonly tiposAtivoFiltro = Object.values(TipoAtivoFiltro);
  aoSelecionar($event: Ativo) {
    console.log('Ativo selecionado:', $event);
  }
}
