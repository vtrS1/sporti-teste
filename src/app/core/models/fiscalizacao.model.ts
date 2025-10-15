export interface Fiscalizacao {
  id: string;
  empresa: string;
  cnpj: string;
  responsavel: string;
  dataFiscalizacao: Date;
  status: 'concluida' | 'pendente' | 'agendada' | 'cancelada';
  tipo: 'rotina' | 'denuncia' | 'especial';
  observacoes?: string;
  autuacoes?: number;
  score?: number;
}

export interface FiscalizacaoResumo {
  empresa: string;
  responsavel: string;
  data: string;
  status: 'Concluída' | 'Pendente' | 'Agendada';
  statusColor: 'success' | 'warning' | 'primary';
}
