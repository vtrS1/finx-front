import { CommonModule } from "@angular/common";
import { Component, Input, forwardRef, inject, Injector } from "@angular/core";
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  NgControl,
  FormsModule,
} from "@angular/forms";
import { MultiSelectModule } from "primeng/multiselect";

@Component({
  selector: "app-multiselect",
  standalone: true,
  imports: [CommonModule, MultiSelectModule, FormsModule],
  templateUrl: "./multiselect.component.html",
  styleUrl: "./multiselect.component.scss",
})
export class MultiselectComponent implements ControlValueAccessor {
  @Input() label = "";
  @Input() placeholder = "Selecione...";
  @Input() options: any[] = [];
  @Input() optionLabel = "name";
  @Input() optionValue = "id";
  @Input() defaultLabel = "Nenhum item selecionado";
  @Input() selectedItemsLabel = "{0} itens selecionados";
  @Input() maxSelectedLabels = 3;
  @Input() showToggleAll = false;
  @Input() filter = true;
  @Input() resetFilterOnHide = true;
  @Input() disabled = false;
  @Input() hint = "";

  value: any[] = [];
  isFocused = false;

  injector = inject(Injector);
  public ngControl = inject(NgControl, { self: true, optional: true });

  private onChange = (value: any) => {};
  private onTouched = () => {};

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  get hasError(): boolean {
    return !!(
      this.ngControl?.invalid &&
      (this.ngControl?.dirty || this.ngControl?.touched)
    );
  }

  get isDisabled(): boolean {
    return this.disabled || this.ngControl?.disabled || false;
  }

  writeValue(value: any[]): void {
    this.value = value || [];
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onSelectionChange(selectedValues: any[]): void {
    this.value = selectedValues || [];
    this.onChange(this.value);
    this.onTouched();
  }

  onFocus(): void {
    this.isFocused = true;
  }

  onBlur(): void {
    this.isFocused = false;
    this.onTouched();
  }
}
