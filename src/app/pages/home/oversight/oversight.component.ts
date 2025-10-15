import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FiscalizacaoResumo } from '../../../core/models/fiscalizacao.model';

@Component({
  selector: 'app-oversight',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './oversight.component.html',
  styleUrl: './oversight.component.scss',
})
export class OversightComponent {
  @Input() fiscalizacoes: FiscalizacaoResumo[] = [];
  @Input() title: string = 'Fiscalizações';
  @Input() headerColor: string = 'bg-green-200';
  @Input() headerTextColor: string = 'text-green-800';
  @Input() maxHeight: string = 'max-h-[480px]';
  @Input() loading: boolean = false;

  getStatusClasses(statusColor: string): string {
    const classes = {
      success: 'bg-green-100 text-green-800',
      warning: 'bg-yellow-100 text-yellow-800',
      primary: 'bg-blue-100 text-blue-800',
    };
    return (
      classes[statusColor as keyof typeof classes] ||
      'bg-gray-100 text-gray-800'
    );
  }
}
