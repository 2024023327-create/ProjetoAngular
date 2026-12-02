export interface LoreItem {
  id: number;
  titulo: string;
  ano: string;
  categoria: string;
  resumo: string;
}

export interface MidiaItem {
  id: number;
  titulo: string;
  tipo: string;
  lancamento: string;
  protagonistas: string;
  sinopse: string;
}

export interface ArquivoRegistro {
  id: number;
  titulo: string;
  categoria: string;
  nivelAmeaca: 'Baixo' | 'Médio' | 'Alto' | 'Crítico';
  descricao: string;
}
