import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nomComplet(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nom = String(control.value ?? '').trim();
    const mots = nom.split(/\s+/).filter(mot => mot.length > 0);

    return mots.length >= 2 ? null : { nomComplet: true };
  };
}
