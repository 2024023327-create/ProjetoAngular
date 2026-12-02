import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TbaService } from '../../services/tba.service';
import { ArquivoRegistro } from '../../models/tba.model';

@Component({
  selector: 'edicao-arquivos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edicao-arquivos.html',
})
export class EdicaoArquivos {
  tbaService = inject(TbaService);

  // Estado do formulário e controle de edição
  editandoId: number | null = null;

  titulo = '';
  categoria = 'B.O.W.';
  nivelAmeaca: 'Baixo' | 'Médio' | 'Alto' | 'Crítico' = 'Médio';
  descricao = '';

  salvarRegistro(): void {
    if (!this.titulo.trim() || !this.descricao.trim()) {
      return;
    }

    if (this.editandoId !== null) {
      // UPDATE
      this.tbaService.atualizarArquivo({
        id: this.editandoId,
        titulo: this.titulo.trim(),
        categoria: this.categoria,
        nivelAmeaca: this.nivelAmeaca,
        descricao: this.descricao.trim(),
      });
    } else {
      // CREATE
      this.tbaService.adicionarArquivo({
        titulo: this.titulo.trim(),
        categoria: this.categoria,
        nivelAmeaca: this.nivelAmeaca,
        descricao: this.descricao.trim(),
      });
    }

    this.limparFormulario();
  }

  prepararEdicao(item: ArquivoRegistro): void {
    this.editandoId = item.id;
    this.titulo = item.titulo;
    this.categoria = item.categoria;
    this.nivelAmeaca = item.nivelAmeaca;
    this.descricao = item.descricao;
  }

  removerRegistro(id: number): void {
    // DELETE
    this.tbaService.excluirArquivo(id);
    if (this.editandoId === id) {
      this.limparFormulario();
    }
  }

  limparFormulario(): void {
    this.editandoId = null;
    this.titulo = '';
    this.categoria = 'B.O.W.';
    this.nivelAmeaca = 'Médio';
    this.descricao = '';
  }
}
