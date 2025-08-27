import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-number-input',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonModule],
  templateUrl: './number-input.component.html',
  styleUrls: ['./number-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NumberInputComponent),
      multi: true,
    },
  ],
})
export class NumberInputComponent implements ControlValueAccessor {
  @Input() quantity: number = 6;
  @Input() label?: string = '';
  @Output() codeFilled = new EventEmitter<string>();
  @Output() resend = new EventEmitter<void>();
  @Input() requestSend?: boolean = false;
  @Input() customClass: string = '';
  @Input() filledClass = 'bg-[#BEDCF9] text-[#0E467F] font-bold';
  @Input() emptyClass = 'bg-[#F1F9FE] text-[#0E467F] font-bold';
  @Input() styleType: 'blue' | 'grey' = 'grey';

  senha: string[] = [];

  onChange: (_: any) => void = () => {};
  onTouched: () => void = () => {};

  ngOnInit() {
    this.senha = Array(this.quantity).fill('');
  }

  writeValue(value: string): void {
    this.senha = Array(this.quantity).fill('');
    if (value) {
      value.split('').forEach((char, index) => {
        if (index < this.quantity) this.senha[index] = char;
      });
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    // opcional, não aplicável aqui no momento
  }

  get boxClass(): string {
    return this.styleType === 'blue'
      ? 'bg-[#BEDCF9] text-[#0E467F] font-bold'
      : 'bg-gray-100 text-gray-700 font-medium';
  }

  onDigitInput(position: number, event: any) {
    const input = event.target;
    const value = input.value;

    if (value) {
      this.senha[position] = value;
      if (position + 1 < this.quantity) {
        const nextInput = document.getElementById(`digit-${position + 1}`);
        nextInput?.focus();
      }
    } else {
      this.senha[position] = '';
      input.value = '';
    }

    const joined = this.senha.join('');
    this.onChange(joined); // atualiza o valor do form control
    if (!this.senha.includes('')) {
      this.codeFilled.emit(joined);
    }
  }

  onKeyDown(position: number, event: KeyboardEvent) {
    if (event.key === 'Backspace' && !this.senha[position] && position > 0) {
      const prevInput = document.getElementById(`digit-${position - 1}`);
      prevInput?.focus();
    }
  }

  requestCodeAgain() {
    this.requestSend = true;
    this.resend.emit();
    setTimeout(() => (this.requestSend = false), 2000);
  }

  onPaste(startIndex: number, event: ClipboardEvent) {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text') || '';
  
    // Preenche a senha a partir do índice atual
    const chars = pastedData.slice(0, this.quantity - startIndex).split('');
  
    chars.forEach((char, i) => {
      const idx = startIndex + i;
      if (idx < this.quantity) {
        this.senha[idx] = char.toUpperCase();
        const input = document.getElementById(`digit-${idx}`) as HTMLInputElement;
        if (input) input.value = char.toUpperCase();
      }
    });
  
    const joined = this.senha.join('');
    this.onChange(joined);
    if (!this.senha.includes('')) {
      this.codeFilled.emit(joined);
    }
  
    // Foca no próximo input após o último colado
    const nextIndex = startIndex + chars.length;
    const nextInput = document.getElementById(`digit-${nextIndex}`);
    if (nextInput) nextInput.focus();
  }
  
}
