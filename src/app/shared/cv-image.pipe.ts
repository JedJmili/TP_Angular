import { Pipe, PipeTransform } from '@angular/core';

export const DEFAULT_AVATAR = 'avatars/candidate.svg';

// L'API renvoie souvent un path vide ou un nom de fichier qui n'existe pas
// chez nous : on garde les URL complètes et nos avatars, sinon l'avatar par défaut.
@Pipe({ name: 'cvImage' })
export class CvImagePipe implements PipeTransform {
  transform(path: string | null | undefined): string {
    if (!path) return DEFAULT_AVATAR;
    return /^https?:\/\//.test(path) || path.startsWith('avatars/')
      ? path
      : DEFAULT_AVATAR;
  }
}
