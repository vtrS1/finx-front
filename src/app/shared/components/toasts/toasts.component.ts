import { CommonModule, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ToastService } from '../../../core/services/toast.service';
import { MatIconModule } from '@angular/material/icon';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-toasts',
  standalone: true,
  imports: [
    NgClass,
    CommonModule,
    MatProgressBarModule,
    MatIconModule,
    ButtonModule,
  ],
  templateUrl: './toasts.component.html',
  styleUrl: './toasts.component.scss',
})
export class ToastsComponent {
  toastService = inject(ToastService);

  getIconPath(type: string): string {
    switch (type) {
      case 'success':
        return 'assets/check_circle.svg';
      case 'error':
        return 'assets/cancel.svg';
      case 'info':
        return 'assets/info.svg';
      case 'warning':
        return 'assets/warning.svg';
      default:
        return 'assets/icons/info.svg';
    }
  }
}
