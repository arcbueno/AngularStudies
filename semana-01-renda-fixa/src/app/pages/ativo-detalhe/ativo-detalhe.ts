import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AtivosService } from '../../services/ativo';
import { Ativo } from '../../../models/ativo.model';
import { ActivatedRoute } from '@angular/router';
import { AtivoCard } from '../../components/ativo-card/ativo-card';

@Component({
  imports: [AtivoCard],
  selector: 'app-ativo-detalhe',
  styleUrl: './ativo-detalhe.css',
  templateUrl: './ativo-detalhe.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AtivoDetalhe {
  private readonly ativosService = inject(AtivosService);
  private readonly ativoId = inject(ActivatedRoute).snapshot.paramMap.get('id');
  ativo = signal<Ativo | undefined>(
    this.ativosService.getById(this.ativoId ? parseInt(this.ativoId, 10) : NaN),
  );
}
