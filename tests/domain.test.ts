import '@angular/compiler';
import { describe, it, expect, vi } from 'vitest';
import { TtcComponent } from '../src/app/ttc/ttc.component';
import { TodoService } from '../src/app/todo/todo.service';
import { EmbaucheService } from '../src/app/cv/embauche.service';
import { FAKE_CVS } from '../src/app/cv/fake-cvs';
import { CvImagePipe, DEFAULT_AVATAR } from '../src/app/shared/cv-image.pipe';
import { blacklistEmailValidator } from '../src/app/auth/blacklist-email.validator';
import { FormControl } from '@angular/forms';

describe('TTC : bornes de remise imposées par le TP', () => {
  it.each([
    [9, 0, 1062],
    [10, 0.2, 944],
    [15, 0.2, 1416],
    [16, 0.3, 1321.6],
  ])('quantité %i', (quantity, rate, total) => {
    const component = new TtcComponent();
    component.prix.set(100);
    component.quantite.set(quantity);
    component.tva.set(18);
    expect(component.tauxRemise()).toBe(rate);
    expect(component.prixTotalTTC()).toBeCloseTo(total);
  });
  it('respecte le prix initial et les changements de TVA', () => {
    const component = new TtcComponent();
    expect(component.prix()).toBe(0);
    expect(component.quantite()).toBe(1);
    expect(component.tva()).toBe(18);
    expect(component.prixTotalTTC()).toBe(0);
    component.prix.set(50);
    component.quantite.set(2);
    component.tva.set(0);
    expect(component.prixTotalTTC()).toBe(100);
    component.tva.set(20);
    expect(component.prixUnitaireTTC()).toBe(60);
    expect(component.prixTotalTTC()).toBe(120);
  });
  it.each([
    [null, 1, 18],
    [100, null, 18],
    [100, 1, null],
    [-1, 1, 18],
    [100, 1, -1],
    [100, 0, 18],
    [100, 1.5, 18],
    [NaN, 1, 18],
    [100, Infinity, 18],
    [Number.MAX_VALUE, 2, 18],
    [Number.MAX_VALUE / 2, 3, 0],
  ])('refuse la saisie invalide (%s, %s, %s)', (prix, quantite, tva) => {
    const component = new TtcComponent();
    component.prix.set(prix);
    component.quantite.set(quantite);
    component.tva.set(tva);
    expect(component.saisieValide()).toBe(false);
    expect(component.prixTotalTTC()).toBeNull();
  });
  it('recalcule après correction d’une saisie invalide', () => {
    const component = new TtcComponent();
    component.prix.set(100);
    component.quantite.set(null);
    expect(component.saisieValide()).toBe(false);
    component.quantite.set(10);
    expect(component.saisieValide()).toBe(true);
    expect(component.prixTotalTTC()).toBeCloseTo(944);
    component.quantite.set(16);
    expect(component.prixUnitaireTTC()).toBe(118);
    expect(component.remise()).toBeCloseTo(566.4);
    expect(component.prixTotalTTC()).toBeCloseTo(1321.6);
  });
});
describe('TodoService', () => {
  it('valide, ajoute, récupère et supprime sans confondre les doublons', () => {
    const s = new TodoService();
    expect(s.addTodo(' ', 'x')).toBe(false);
    expect(s.addTodo('nom', ' ')).toBe(false);
    s.addTodo(' Nom ', ' Contenu ');
    s.addTodo('Nom', 'Contenu');
    expect(s.getTodos()).toHaveLength(2);
    expect(s.getTodos()[0].name).toBe('Nom');
    s.deleteTodo(s.getTodos()[0].id);
    expect(s.getTodos()).toHaveLength(1);
    expect(s.getTodos()[0].id).toBe(2);
  });
  it('conserve une suppression inconnue sans modifier la liste', () => {
    const s = new TodoService();
    s.addTodo('TP', 'Angular');
    const before = s.getTodos();
    s.deleteTodo(404);
    expect(s.getTodos()).toBe(before);
  });
  it('isole les listes de chaque instance (WeekTodo)', () => {
    const lundi = new TodoService(),
      mardi = new TodoService();
    lundi.addTodo('TP', 'Angular');
    expect(mardi.getTodos()).toEqual([]);
  });
  it('journalise la liste', () => {
    const s = new TodoService();
    const spy = vi.spyOn(console, 'table').mockImplementation(() => {});
    s.addTodo('TP', 'Angular');
    s.logTodos();
    expect(spy).toHaveBeenCalledWith(s.getTodos());
    spy.mockRestore();
  });
});
describe('EmbaucheService', () => {
  it('bloque les doublons et autorise un quatrième recrutement pour signaler le budget', () => {
    const s = new EmbaucheService(),
      cvs = FAKE_CVS;
    expect(s.embaucher(cvs[0])).toBe(true);
    expect(s.embaucher(cvs[0])).toBe(false);
    for (const cv of cvs.slice(1, 4)) s.embaucher(cv);
    expect(s.embauches()).toHaveLength(4);
    s.retirer(cvs[0].id);
    expect(s.embauches()).toHaveLength(3);
    expect(s.isHired(cvs[0].id)).toBe(false);
  });
});

describe('FAKE_CVS (factorisation de la création des CV)', () => {
  it('crée 5 CV complets avec des id uniques', () => {
    expect(FAKE_CVS).toHaveLength(5);
    expect(new Set(FAKE_CVS.map((cv) => cv.id)).size).toBe(5);
    for (const cv of FAKE_CVS) expect(cv.path).toBe(DEFAULT_AVATAR);
  });
});
describe('cvImage pipe', () => {
  const pipe = new CvImagePipe();
  it.each([
    ['', DEFAULT_AVATAR],
    [null, DEFAULT_AVATAR],
    ['tim_logo.png', DEFAULT_AVATAR],
    ['avatars/candidate.svg', 'avatars/candidate.svg'],
    ['https://exemple.tn/photo.jpg', 'https://exemple.tn/photo.jpg'],
  ])('%s', (path, expected) => {
    expect(pipe.transform(path)).toBe(expected);
  });
});
describe('Validateur blacklist (TP2, ex. 8)', () => {
  const validate = blacklistEmailValidator(['spam@spam.com']);
  it('refuse un email blacklisté, même avec majuscules et espaces', () => {
    expect(validate(new FormControl(' SPAM@spam.com '))).toEqual({ blacklisted: true });
  });
  it('accepte un autre email et laisse "required" gérer le vide', () => {
    expect(validate(new FormControl('baha@rt4.tn'))).toBeNull();
    expect(validate(new FormControl(''))).toBeNull();
  });
});
