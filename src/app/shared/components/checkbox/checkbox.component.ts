import { Component, forwardRef, Input, Optional, Self } from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  NgControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule, NgClass, NgFor } from '@angular/common';

@Component({
  selector: 'app-check-box',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckBoxComponent),
      multi: true,
    },
  ],
})
export class CheckBoxComponent implements ControlValueAccessor {
  @Input() label = 'Opções';
  @Input() variant: 'checkbox' | 'radio' = 'checkbox';
  @Input() options: { label: string; value: any }[] = [];

  value: any[] = [];
  isDisabled = false;

  constructor(@Optional() @Self() public ngControl: NgControl) {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  private onChange = (_: any) => {};
  private onTouched = () => {};

  writeValue(value: any): void {
    this.value = this.variant === 'checkbox' ? value || [] : value;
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

  isChecked(option: any): boolean {
    return this.variant === 'checkbox'
      ? this.value?.includes(option)
      : this.value === option;
  }

  toggle(option: any): void {
    if (this.isDisabled) return;

    if (this.variant === 'checkbox') {
      const newValue = [...this.value];
      const index = newValue.indexOf(option);
      if (index > -1) {
        newValue.splice(index, 1);
      } else {
        newValue.push(option);
      }
      this.value = newValue;
      this.onChange(this.value);
    } else {
      this.value = option;
      this.onChange(option);
    }

    this.onTouched();
  }
}
