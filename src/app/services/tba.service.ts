import { Injectable, signal } from '@angular/core';
import dadosJson from '../data/tba-dados.json';
import { ArquivoRegistro, LoreItem, MidiaItem } from '../models/tba.model';

@Injectable({
  providedIn: 'root',
})
export class TbaService {
  private readonly STORAGE_KEY = 'tba_arquivos_crud';

  // Dados estáticos vindos diretamente do JSON
  readonly lore: LoreItem[] = dadosJson.lore;
  readonly midias: MidiaItem[] = dadosJson.midias;

  // Estado reativo do CRUD usando Angular Signal
  readonly arquivos = signal<ArquivoRegistro[]>(this.carregarEstadoInicial());

  private carregarEstadoInicial(): ArquivoRegistro[] {
    const salvo = localStorage.getItem(this.STORAGE_KEY);
    if (salvo) {
      return JSON.parse(salvo);
    }
    return [...(dadosJson.arquivosIniciais as ArquivoRegistro[])];
  }

  private sincronizarStorage(lista: ArquivoRegistro[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(lista));
  }

  // CREATE
  adicionarArquivo(dados: Omit<ArquivoRegistro, 'id'>): void {
    const novoRegistro: ArquivoRegistro = {
      ...dados,
      id: Date.now(),
    };
    this.arquivos.update((listaAtual) => {
      const novaLista = [novoRegistro, ...listaAtual];
      this.sincronizarStorage(novaLista);
      return novaLista;
    });
  }

  // UPDATE
  atualizarArquivo(registroEditado: ArquivoRegistro): void {
    this.arquivos.update((listaAtual) => {
      const novaLista = listaAtual.map((item) =>
        item.id === registroEditado.id ? { ...registroEditado } : item,
      );
      this.sincronizarStorage(novaLista);
      return novaLista;
    });
  }

  // DELETE
  excluirArquivo(id: number): void {
    this.arquivos.update((listaAtual) => {
      const novaLista = listaAtual.filter((item) => item.id !== id);
      this.sincronizarStorage(novaLista);
      return novaLista;
    });
  }

  // Restaurar dados originais do JSON (útil para demonstração)
  resetarDadosJson(): void {
    const originais = [...(dadosJson.arquivosIniciais as ArquivoRegistro[])];
    this.arquivos.set(originais);
    this.sincronizarStorage(originais);
  }
}
