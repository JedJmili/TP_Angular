import { Directive } from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
  ValidatorFn,
} from '@angular/forms';

export const BLACKLISTED_EMAILS: readonly string[] = [
  'test@test.com',
  'admin@admin.com',
  'spam@spam.com',
];

// La règle elle-même : une fonction pure, facile à tester.
export function blacklistEmailValidator(
  blacklist: readonly string[] = BLACKLISTED_EMAILS,
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const email = String(control.value ?? '').trim().toLowerCase();
    return email && blacklist.includes(email) ? { blacklisted: true } : null;
  };
}

// TP2, ex. 8 : la directive branche la règle sur un champ ngModel.
// NG_VALIDATORS + multi: true = "ajoute ce validateur à ceux du champ".
@Directive({
  selector: '[appBlacklistEmail][ngModel]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: BlacklistEmailValidatorDirective,
      multi: true,
    },
  ],
})
export class BlacklistEmailValidatorDirective implements Validator {
  private readonly check = blacklistEmailValidator();

  validate(control: AbstractControl): ValidationErrors | null {
    return this.check(control);
  }
}
