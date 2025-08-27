import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  forwardRef,
  input,
} from "@angular/core";
import {
  FormsModule,
  ReactiveFormsModule,
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from "@angular/forms";

@Component({
  selector: "app-input-search",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: "./input-search.component.html",
  styleUrl: "./input-search.component.scss",
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputSearchComponent),
      multi: true,
    },
  ],
})
export class InputSearchComponent implements ControlValueAccessor {
  @Output() searchEvent: EventEmitter<string> = new EventEmitter<string>();
  @Input() placeholder: string = "Buscar...";

  searchQuery: string = "";
  isDisabled: boolean = false;

  // ControlValueAccessor methods
  private onChange = (value: string) => {};
  private onTouched = () => {};

  writeValue(value: string): void {
    this.searchQuery = value || "";
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onInputChange(value: string) {
    this.searchQuery = value;
    this.onChange(value);
    this.onTouched();
    this.searchEvent.emit(value);
  }

  onBlur() {
    this.onTouched();
  }

  onEnterKey(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.searchEvent.emit(this.searchQuery);
  }
}
