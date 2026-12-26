import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Ativo } from '../../../models/ativo.model';
import { TipoAtivoFiltro } from '../../../enums/tipoFiltroAtivo.enum';
import { AtivosService } from '../../services/ativo';
import { AtivoCard } from '../../components/ativo-card/ativo-card';
import { Router } from '@angular/router';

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
  ativosFiltrados = computed(() => {
    return this.ativosService.getByType(this.filtroTipo());
  });
  readonly tiposAtivoFiltro = Object.values(TipoAtivoFiltro);
  aoSelecionar($event: Ativo) {
    this.router.navigate(['/detalhe', $event.id]);
    console.log('Ativo selecionado:', $event);
  }
}
