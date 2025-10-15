import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { FiscalizacaoResumo } from '../models/fiscalizacao.model';

export interface DashboardMetrics {
  realizadas: number;
  agendadas: number;
  autuacoes: number;
  empresasAtivas: number;
}

export interface ChartData {
  donutData: { label: string; value: number; color: string }[];
  gaugeData: { label: string; percentage: number; color: string }[];
}

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor() {}

  getDashboardMetrics(): Observable<DashboardMetrics> {
    const mockData: DashboardMetrics = {
      realizadas: 1728,
      agendadas: 1230,
      autuacoes: 1680,
      empresasAtivas: 3680,
    };

    return of(mockData).pipe(delay(400));
  }

  getChartData(): Observable<ChartData> {
    const mockData: ChartData = {
      donutData: [
        { label: 'Concluídas', value: 65, color: '#10B981' },
        { label: 'Pendentes', value: 25, color: '#F59E0B' },
        { label: 'Agendadas', value: 10, color: '#3B82F6' },
      ],
      gaugeData: [
        { label: 'Meta Mensal', percentage: 78, color: '#8B5CF6' },
        { label: 'Eficiência', percentage: 85, color: '#06B6D4' },
      ],
    };

    return of(mockData).pipe(delay(600));
  }

  getUltimasFiscalizacoes(): Observable<FiscalizacaoResumo[]> {
    const mockData: FiscalizacaoResumo[] = [
      {
        empresa: 'Academia Forma Física',
        responsavel: 'Carlos Silva',
        data: '15/10/2024',
        status: 'Concluída',
        statusColor: 'success',
      },
      {
        empresa: 'Centro de Treinamento Pro',
        responsavel: 'Ana Santos',
        data: '14/10/2024',
        status: 'Pendente',
        statusColor: 'warning',
      },
      {
        empresa: 'Fitness Club Elite',
        responsavel: 'João Oliveira',
        data: '13/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
      {
        empresa: 'Power Gym Academy',
        responsavel: 'Maria Costa',
        data: '12/10/2024',
        status: 'Concluída',
        statusColor: 'success',
      },
      {
        empresa: 'Studio Pilates Plus',
        responsavel: 'Pedro Almeida',
        data: '11/10/2024',
        status: 'Pendente',
        statusColor: 'warning',
      },
    ];

    return of(mockData).pipe(delay(500));
  }

  getProximasFiscalizacoes(): Observable<FiscalizacaoResumo[]> {
    const mockData: FiscalizacaoResumo[] = [
      {
        empresa: 'CrossFit Revolution',
        responsavel: 'Lucas Ferreira',
        data: '16/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
      {
        empresa: 'Aqua Fitness Club',
        responsavel: 'Marina Souza',
        data: '17/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
      {
        empresa: 'Body Tech Academia',
        responsavel: 'Rafael Lima',
        data: '18/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
      {
        empresa: 'Yoga & Wellness',
        responsavel: 'Fernanda Costa',
        data: '19/10/2024',
        status: 'Pendente',
        statusColor: 'warning',
      },
      {
        empresa: 'Iron Gym Elite',
        responsavel: 'Bruno Oliveira',
        data: '20/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
      {
        empresa: 'Natação Master',
        responsavel: 'Carla Santos',
        data: '21/10/2024',
        status: 'Agendada',
        statusColor: 'primary',
      },
    ];

    return of(mockData).pipe(delay(2100));
  }
}
