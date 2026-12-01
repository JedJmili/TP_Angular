import { Pipe, PipeTransform } from '@angular/core';
import { Cv } from './cv.model';

@Pipe({ name: 'cvSearch', pure: true })
export class CvSearchPipe implements PipeTransform {
  transform(cvs: readonly Cv[] | null, query: string): readonly Cv[] {
    if (!cvs) return [];
    const q = query.trim().toLowerCase();
    if (!q) return cvs;
    return cvs.filter(
      (cv) =>
        cv.firstname.toLowerCase().includes(q) ||
        cv.name.toLowerCase().includes(q) ||
        cv.job.toLowerCase().includes(q),
    );
  }
}
