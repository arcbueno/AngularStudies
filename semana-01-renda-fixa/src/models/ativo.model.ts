export interface Ativo {
  id: number;
  nome: string;
  tipo: 'CDB' | 'LCI' | 'LCA' | 'Tesouro Direto';
  taxa: string;
  liquidezDiaria: boolean;
}
