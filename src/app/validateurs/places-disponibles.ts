import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function placesDisponibles(placesRestantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nombre = Number(control.value);

    if (!Number.isInteger(nombre) || nombre < 1 || nombre > placesRestantes) {
      return { placesDisponibles: true };
    }

    return null;
  };
}
