import { ControlValueAccessor } from '@angular/forms';

export class InputTextValueAccessor implements ControlValueAccessor {
  writeValue(obj: any) {}
  registerOnChange(fn: any) {}
  registerOnTouched(fn: any) {}
  setDisabledState?(isDisabled: boolean) {}
}
