import { CommonModule } from "@angular/common";
import {
  Component,
  forwardRef,
  inject,
  Injector,
  input,
  Input,
  Optional,
  Self,
} from "@angular/core";
import {
  ControlValueAccessor,
  FormControl,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControl,
  ReactiveFormsModule,
} from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { NgxMaskDirective, provideNgxMask } from "ngx-mask";
import { InputTextModule } from "primeng/inputtext";
import { InputGroupModule } from "primeng/inputgroup";
import { InputMask, InputMaskModule } from "primeng/inputmask";
import { FloatLabelModule } from "primeng/floatlabel";
import { InputGroupAddonModule } from "primeng/inputgroupaddon";
import { IconFieldModule } from "primeng/iconfield";
import { InputIconModule } from "primeng/inputicon";

@Component({
  selector: "app-input-text",
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule,
    NgxMaskDirective,
    FormsModule,
    InputTextModule,
    InputGroupModule,
    InputMaskModule,
    FloatLabelModule,
    InputGroupAddonModule,
    InputIconModule,
    IconFieldModule,
  ],
  templateUrl: "./input-text.component.html",
  styleUrl: "./input-text.component.scss",
})
export class InputTextComponent implements ControlValueAccessor {
  @Input() label = "Label";
  @Input() placeholder = "";
  @Input() hint = "";
  @Input() type: string = "text";
  @Input() icon: string = "";
  @Input() mask: string = "";
  @Input() maxlength: number | undefined;
  @Input() blocked: boolean = false;
  @Input() loading: boolean = false;
  isFocused: boolean = false;

  /** status pode ser definido manualmente ou automaticamente se omitido */
  @Input() status: "default" | "error" | "success" | undefined;

  value = "";

  injector = inject(Injector);
  public ngControl = inject(NgControl, { self: true, optional: true });

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  get isDisabled(): boolean {
    return this.blocked;
  }

  ngOnInit(): void {}

  private onChange = (_: any) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  get control(): FormControl {
    return this.ngControl?.control as FormControl;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.blocked = isDisabled;
  }

  updateValue(value: string) {
    this.value = value;
    this.onChange(value);
    this.onTouched();
  }

  handleInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.updateValue(input.value);
  }

  clear() {
    this.updateValue("");
  }

  get color(): "primary" | "warn" | "accent" {
    const formControl = this.ngControl?.control;
    if (this.status) {
      if (this.status === "error") return "warn";
      if (this.status === "success") return "accent";
      return "primary";
    }

    if (formControl?.invalid && formControl?.touched) return "warn";
    if (formControl?.valid && formControl?.touched) return "accent";
    return "primary";
  }

  get hasSuccess(): boolean {
    const control = this.ngControl?.control;
    return (
      (this.status === "success" ||
        ((control?.valid === true || control?.disabled) && control?.value)) &&
      !!this.value
    );
  }

  get hasError(): boolean {
    const control = this.ngControl?.control;
    return (
      (this.status === "error" ||
        (control?.invalid === true && control?.value)) &&
      !!this.value
    );
  }
}
