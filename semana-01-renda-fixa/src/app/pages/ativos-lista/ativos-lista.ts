import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Ativo } from '../../../models/ativo.model';
import { TipoAtivoFiltro } from '../../../enums/tipoFiltroAtivo.enum';
import { AtivosService } from '../../services/ativo';
import { AtivoCard } from '../../components/ativo-card/ativo-card';
import { Router } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

@Component({
  imports: [AtivoCard],
  selector: 'app-ativos-lista',
  styleUrl: './ativos-lista.css',
  templateUrl: './ativos-lista.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AtivosLista {
  private readonly ativosService = inject(AtivosService);
  private readonly router = inject(Router);
  protected readonly filtroTipo = signal<TipoAtivoFiltro>(TipoAtivoFiltro.TODOS);
  protected readonly termoBusca = signal<string>('');
  protected readonly resultadosBusca = toSignal(
    toObservable(this.termoBusca).pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((termo) => this.ativosService.getByName(termo)),
    ),
    { initialValue: this.ativosService.getByType(TipoAtivoFiltro.TODOS) },
  );

  readonly tiposAtivoFiltro = Object.values(TipoAtivoFiltro);

  ativosFiltrados = computed(() => {
    const lista = this.resultadosBusca();
    if (this.filtroTipo() === TipoAtivoFiltro.TODOS) {
      return lista;
    }
    return lista.filter((ativo) => ativo.tipo === this.filtroTipo());
  });

  aoSelecionar($event: Ativo) {
    this.router.navigate(['/detalhe', $event.id]);
    console.log('Ativo selecionado:', $event);
  }

  aoSelecionarNovo() {
    this.router.navigate(['/novo']);
  }
}
