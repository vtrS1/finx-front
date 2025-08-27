import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  @Input() text?: string;
  @Input() icon?: string;
  @Input() iconPosition: 'left' | 'right' = 'left';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled: boolean = false;

  @Input() variant: 'primary' | 'secondary' | 'outline' | 'danger' = 'primary';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() fullWidth: boolean = false;
  @Input() customClass: string = '';

  get buttonClasses(): string {
    const base = 'inline-flex items-center justify-center rounded-xl font-medium gap-2 transition-colors duration-200';

    const sizeMap = {
      small: 'px-2 py-1 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg'
    };

    const variantMap = {
      primary: 'bg-blue-600 text-white hover:bg-blue-700',
      secondary: 'bg-gray-500 text-white hover:bg-gray-600',
      outline: 'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white',
      danger: 'bg-red-600 text-white hover:bg-red-700'
    };

    const widthClass = this.fullWidth ? 'w-full' : '';
    const disabledClass = this.disabled ? 'opacity-50 cursor-not-allowed' : '';

    return [
      base,
      sizeMap[this.size],
      variantMap[this.variant],
      widthClass,
      disabledClass,
      this.customClass
    ].join(' ');
  }

  get iconClasses(): string {
    return 'text-xl';
  }
}
