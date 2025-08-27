import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '../../../core/services/loading.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-buttons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buttons.component.html',
  styleUrls: ['./buttons.component.scss'],
})
export class ButtonsComponent {
  @Input() color: 'primary' | 'secondary' | 'third' = 'primary';
  @Input() typeButton: 'full' | 'outline' | 'segmented' = 'full';
  @Input() buttonSize: 'simpleButton' | 'iconLabel' | 'iconOnly' = 'iconLabel';
  @Input() sizeButton: 'small' | 'medium' | 'large' = 'large';
  @Input() icon?: string;
  @Input() typeIcon?: string;
  loading: boolean = false;
  id: string = uuidv4();
  lastClick: string = '';
  @Input() type?: string;
  @Input() label?: string;
  @Input() disabled: boolean = false;
  @Input() class: string = '';
  @Input() rounded: 'left' | 'right' | 'none' = 'none';
  @Input() width: string = '';
  @Input() height: string = '';
  @Input() customClass: string = '';

  constructor(private loaderService: LoadingService) {
    this.loaderService.isLoading$.subscribe((value) => {
      this.loading = value;
    });
    this.loaderService.idClickedg$.subscribe((value) => {
      this.lastClick = value;
    });
  }

  sizeStyles = {
    simpleButton: 'w-full h-[48px]',
    iconLabel: 'w-full h-[48px]',
    iconOnly: 'w-full h-[48px]',
  };

  handlePreClick() {
    this.loaderService.setIdClicked(this.id);
  }

  get buttonSizeStyles() {
    return this.sizeStyles[this.buttonSize];
  }

  get roundedStyle() {
    if (this.rounded === 'left') {
      return 'rounded-l-full';
    } else if (this.rounded === 'right') {
      return 'rounded-r-full';
    } else if (this.rounded === 'none') {
      return 'rounded-full';
    }
    return '';
  }

  buttonStyles = {
    full: {
      primary:
        'bg-[#0D66BC] text-white hover:bg-[##1A82DD] rounded w-[108px] h-[40px] active:bg-[#113B69]',
      secondary: 'text-[#0D66BC] hover:bg-[#F1F9FE] rounded',
      third: '',
    },
    outline: {
      primary: '',
      secondary:
        'border border-[2px] border-[#0D66BC] text-[#0D66BC] hover:bg-[#F1F9FE] hover:border-[#1A82DD] rounded w-[108px] h-[40px] active:border-[#113B69]',
      third: '',
    },
    segmented: {
      primary: '',
      secondary: '',
      third:
        'border border-[#AFC7D2] text-[#116493] flex items-center rounded-full w-[108px] h-[40px]',
    },
  };

  get heightSizeClass(): string {
    switch (this.sizeButton) {
      case 'large':
        return 'h-[52px]';
      case 'medium':
        return 'h-[44px]';
      case 'small':
        return 'h-[36px]';
      default:
        return '';
    }
  }
}
