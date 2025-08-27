import {
  Component,
  forwardRef,
  Input,
  Output,
  EventEmitter,
  Optional,
  Self,
  ViewChild,
  ElementRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  NgControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule, NgIf } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-file-input',
  standalone: true,
  templateUrl: './file-input.component.html',
  styleUrls: ['./file-input.component.scss'],
  imports: [ReactiveFormsModule, MatIconModule, NgIf, CommonModule],
})
export class FileInputComponent implements ControlValueAccessor {
  @Input() label = 'Label';
  @Input() hint = 'Texto de suporte.';
  @Input() accept = '*/*';
  @Input() multiple = false;
  @Input() style?: string = 'standard';
  @Input() imgUri: string = '';
  @Input() titleDocument: string = '';
  @Input() documentSubtitle: string = '';
  @Input() status: 'default' | 'success' | 'error' = 'default';
  @Output() filesSelected = new EventEmitter<File[]>();
  @Input() downloadUrl?: string = '';

  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>;

  value: File[] = [];
  isDisabled = false;

  constructor(
    @Optional() @Self() public ngControl: NgControl,
    private toast: ToastService
  ) {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  get statusInputClasses(): string {
    const variantMap = {
      default:
        'rounded-lg  p-4  border-2 border-solid border-[#D1D1D1] trace cursor-pointer transition hover:border-[#1A82DD]',
      success:
        'rounded-lg border-2  p-4 border-solid border-[#00D68F] trace cursor-pointer transition hover:border-[#007F3F]',
      error:
        'rounded-lg border-2  p-4 border-solid border-[#F83B3F] trace cursor-pointer transition hover:border-[#801010]',
    };

    return [variantMap[this.status]].join(' ');
  }

  private onChange = (_: any) => {};
  private onTouched = () => {};

  writeValue(value: File[] | null): void {
    this.value = value || [];
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files || []);

    const allowedTypes = ['image/png', 'image/jpeg', 'application/pdf'];
    const validFiles = files.filter((file) => allowedTypes.includes(file.type));

    if (validFiles.length !== files.length) {
      this.toast.error(
        'Só é permitido enviar arquivos nos formatos PNG, JPG ou PDF.'
      );
    }

    this.value = validFiles;

    this.onChange(validFiles);
    this.filesSelected.emit(validFiles);

    // ⚠️ Reseta o input para permitir reenviar o mesmo arquivo
    input.value = '';
  }

  triggerInputClick(fileInput: HTMLInputElement) {
    if (!this.isDisabled) {
      fileInput.click();
    }
  }
}
