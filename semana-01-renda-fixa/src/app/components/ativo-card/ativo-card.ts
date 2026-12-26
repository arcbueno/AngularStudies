import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Ativo } from '../../../models/ativo.model';

@Component({
  imports: [],
  selector: 'app-ativo-card',
  styleUrl: './ativo-card.css',
  templateUrl: './ativo-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AtivoCard {
  ativo = input.required<Ativo | undefined>();
  selecionar = output<Ativo>();
}
