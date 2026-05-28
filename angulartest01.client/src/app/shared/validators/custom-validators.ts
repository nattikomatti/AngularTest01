import { AbstractControl, ValidationErrors } from '@angular/forms';

export class CustomValidators { 
  static phone(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    return /^0\d{9}$/.test(control.value) ? null : { phone: true };
  }
}
