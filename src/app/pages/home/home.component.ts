import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CardComponent } from './card/card.component';
import { PieComponent } from './pie/pie.component';
import { OversightComponent } from './oversight/oversight.component';
import { FiscalizacaoResumo } from '../../core/models/fiscalizacao.model';
import {
  DashboardService,
  DashboardMetrics,
  ChartData,
} from '../../core/services/dashboard.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    CardComponent,
    PieComponent,
    OversightComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  ultimasFiscalizacoes: FiscalizacaoResumo[] = [];
  proximasFiscalizacoes: FiscalizacaoResumo[] = [];
  dashboardMetrics: DashboardMetrics = {
    realizadas: 0,
    agendadas: 0,
    autuacoes: 0,
    empresasAtivas: 0,
  };
  chartData: ChartData = {
    donutData: [],
    gaugeData: [],
  };

  loadingMetrics = true;
  loadingCharts = true;
  loadingUltimasFiscalizacoes = true;
  loadingProximasFiscalizacoes = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.carregarDadosDashboard();
  }

  private carregarDadosDashboard(): void {
    this.carregarMetricas();
    this.carregarDadosGraficos();
    this.carregarUltimasFiscalizacoes();
    this.carregarProximasFiscalizacoes();
  }

  private carregarMetricas(): void {
    this.loadingMetrics = true;
    this.dashboardService.getDashboardMetrics().subscribe({
      next: (metrics) => {
        this.dashboardMetrics = metrics;
        this.loadingMetrics = false;
      },
      error: (error) => {
        console.error('Erro ao carregar métricas do dashboard:', error);
        this.loadingMetrics = false;
      },
    });
  }

  private carregarDadosGraficos(): void {
    this.loadingCharts = true;
    this.dashboardService.getChartData().subscribe({
      next: (data) => {
        this.chartData = data;
        this.loadingCharts = false;
      },
      error: (error) => {
        console.error('Erro ao carregar dados dos gráficos:', error);
        this.loadingCharts = false;
      },
    });
  }

  private carregarUltimasFiscalizacoes(): void {
    this.loadingUltimasFiscalizacoes = true;
    this.dashboardService.getUltimasFiscalizacoes().subscribe({
      next: (fiscalizacoes) => {
        this.ultimasFiscalizacoes = fiscalizacoes;
        this.loadingUltimasFiscalizacoes = false;
      },
      error: (error) => {
        console.error('Erro ao carregar últimas fiscalizações:', error);
        this.loadingUltimasFiscalizacoes = false;
      },
    });
  }

  private carregarProximasFiscalizacoes(): void {
    this.loadingProximasFiscalizacoes = true;
    this.dashboardService.getProximasFiscalizacoes().subscribe({
      next: (fiscalizacoes) => {
        this.proximasFiscalizacoes = fiscalizacoes;
        this.loadingProximasFiscalizacoes = false;
      },
      error: (error) => {
        console.error('Erro ao carregar próximas fiscalizações:', error);
        this.loadingProximasFiscalizacoes = false;
      },
    });
  }

  formatNumber(value: number): string {
    return value.toLocaleString('pt-BR');
  }
}
