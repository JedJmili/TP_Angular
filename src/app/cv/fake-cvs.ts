import { Cv } from './cv.model';
import { DEFAULT_AVATAR } from '../shared/cv-image.pipe';

// Factorisation : une seule fonction crée un CV, au lieu de répéter
// chaque objet (et le même avatar) à la main.
function createCv(
  id: number,
  firstname: string,
  name: string,
  age: number,
  job: string,
  path = DEFAULT_AVATAR,
): Cv {
  return { id, firstname, name, age, cin: 10000000 + id, job, path };
}

// CV de démonstration : affichés si l'API ne répond pas (TP2, ex. 4).
export const FAKE_CVS: readonly Cv[] = [
  createCv(1, 'Amine', 'Ben Ali', 25, 'Développeur Angular'),
  createCv(2, 'Nour', 'Trabelsi', 27, 'Ingénieure réseaux'),
  createCv(3, 'Sami', 'Mansour', 24, 'Développeur full stack'),
  createCv(4, 'Ines', 'Ayari', 26, 'Ingénieure cloud'),
  createCv(5, 'Mehdi', 'Haddad', 28, 'Analyste cybersécurité'),
];
