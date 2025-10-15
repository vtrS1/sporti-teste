import {
  Component,
  OnInit,
  OnChanges,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Inject,
  PLATFORM_ID,
  Input,
} from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { ChartData } from '../../../core/services/dashboard.service';

@Component({
  selector: 'app-pie',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pie.component.html',
  styleUrl: './pie.component.scss',
})
export class PieComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() loading: boolean = false;
  @Input() chartData: ChartData | null = null;
  @ViewChild('donutChart', { static: false }) donutChart!: ElementRef;
  @ViewChild('gaugeChart', { static: false }) gaugeChart!: ElementRef;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      Chart.register(...registerables);
    }
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId) && this.chartData && !this.loading) {
      this.createDonutChart();
      this.createGaugeChart();
    }
  }

  ngOnChanges(): void {
    if (isPlatformBrowser(this.platformId) && this.chartData && !this.loading) {
      setTimeout(() => {
        this.createDonutChart();
        this.createGaugeChart();
      }, 0);
    }
  }

  createDonutChart(): void {
    if (
      !isPlatformBrowser(this.platformId) ||
      !this.donutChart ||
      !this.chartData
    ) {
      return;
    }

    const ctx = this.donutChart.nativeElement.getContext('2d');

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.chartData.donutData.map((item) => item.label),
        datasets: [
          {
            data: this.chartData.donutData.map((item) => item.value),
            backgroundColor: this.chartData.donutData.map((item) => item.color),
            borderWidth: 3,
            borderColor: '#ffffff',
            hoverBorderWidth: 5,
            hoverOffset: 12,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: true,
            backgroundColor: 'rgba(0,0,0,0.9)',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            borderColor: '#ffffff',
            borderWidth: 1,
            titleFont: {
              size: 14,
              weight: 'bold',
            },
            bodyFont: {
              size: 13,
            },
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              title: function (context) {
                return context[0].label;
              },
              label: function (context) {
                return `${context.parsed}% das empresas`;
              },
              afterLabel: function (context) {
                const total = 1000;
                const value = Math.round((context.parsed / 100) * total);
                return `${value} empresas`;
              },
            },
          },
        },
        interaction: {
          intersect: false,
          mode: 'index',
        },
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 1000,
          easing: 'easeOutQuart',
        },
      },
    });
  }

  createGaugeChart(): void {
    if (
      !isPlatformBrowser(this.platformId) ||
      !this.gaugeChart ||
      !this.chartData
    ) {
      return;
    }

    const ctx = this.gaugeChart.nativeElement.getContext('2d');
    const gaugeData = this.chartData.gaugeData[0];
    const percentage = gaugeData.percentage;
    const remaining = 100 - percentage;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        datasets: [
          {
            data: [percentage, remaining],
            backgroundColor: [gaugeData.color, '#E5E7EB'],
            borderWidth: 2,
            borderColor: '#ffffff',
            hoverBorderWidth: 3,
            hoverOffset: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '75%',
        circumference: 180,
        rotation: 270,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: true,
            backgroundColor: 'rgba(0,0,0,0.8)',
            titleColor: '#ffffff',
            bodyColor: '#ffffff',
            callbacks: {
              label: function (context) {
                const labels = ['Realizadas', 'Restante'];
                return labels[context.dataIndex] + ': ' + context.parsed;
              },
            },
          },
        },
        interaction: {
          intersect: false,
          mode: 'index',
        },
      },
    });
  }
}
