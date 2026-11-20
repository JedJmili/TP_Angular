import { Injectable, signal } from '@angular/core';
import { Cv } from './cv.model';
@Injectable({ providedIn: 'root' })
export class CvService {
  // Données fictives ; plusieurs CV permettent de tester le dépassement de budget.
  private readonly state = signal<readonly Cv[]>([
    {
      id: 1,
      name: 'Ben Ali',
      firstname: 'Amine',
      age: 25,
      cin: '00000001',
      job: 'Développeur Angular',
      path: 'avatars/candidate.svg',
    },
    {
      id: 2,
      name: 'Trabelsi',
      firstname: 'Nour',
      age: 27,
      cin: '00000002',
      job: 'Ingénieure réseaux',
      path: 'avatars/candidate.svg',
    },
    {
      id: 3,
      name: 'Mansour',
      firstname: 'Sami',
      age: 24,
      cin: '00000003',
      job: 'Développeur full stack',
      path: 'avatars/candidate.svg',
    },
    {
      id: 4,
      name: 'Ayari',
      firstname: 'Ines',
      age: 26,
      cin: '00000004',
      job: 'Ingénieure cloud',
      path: 'avatars/candidate.svg',
    },
    {
      id: 5,
      name: 'Haddad',
      firstname: 'Mehdi',
      age: 28,
      cin: '00000005',
      job: 'Analyste cybersécurité',
      path: 'avatars/candidate.svg',
    },
  ]);
  readonly cvs = this.state.asReadonly();
}
