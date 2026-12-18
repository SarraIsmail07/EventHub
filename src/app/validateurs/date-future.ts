import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = control.value;

    if (!valeur) {
      return null;
    }

    const date = new Date(valeur);

    if ( Number.isNaN(date.getTime()) || date.getTime() <= Date.now() ) {
      return { dateFuture: true };
    }

    return null;
  };
}
