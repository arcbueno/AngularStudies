import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Ativo } from '../../../models/ativo.model';
import { AtivosService } from '../../services/ativo';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-ativos-form',
  styleUrl: './ativos-form.css',
  templateUrl: './ativos-form.html',
})
export class AtivosForm {
  private readonly ativosService = inject(AtivosService);
  protected readonly form = new FormGroup({
    nome: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    tipo: new FormControl<Ativo['tipo']>('CDB', { nonNullable: true }),
    taxa: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    liquidezDiaria: new FormControl(true, { nonNullable: true }),
  });

  aoSalvar() {
    if (this.form.valid) {
      const novoAtivo: Omit<Ativo, 'id'> = this.form.value as Omit<Ativo, 'id'>;
      this.ativosService.createNew(novoAtivo);
      console.log('Novo ativo criado:', novoAtivo);
      this.form.reset({
        nome: '',
        tipo: 'CDB',
        taxa: '',
        liquidezDiaria: true,
      });
    } else {
      console.log('Formulário inválido:', this.form.errors);
    }
  }
}
