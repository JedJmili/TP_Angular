import '@angular/compiler';
import { describe, it, expect, vi } from 'vitest';
import { calculateTtc } from '../src/app/ttc/ttc-calculation';
import { TodoService } from '../src/app/todo/todo.service';
import { EmbaucheService } from '../src/app/cv/embauche.service';
import { CvService } from '../src/app/cv/cv.service';

describe('TTC : bornes de remise imposées par le TP',()=>{
 it.each([[9,0,1062],[10,.2,944],[15,.2,1416],[16,.3,1321.6]])('quantité %i',(quantity,rate,total)=>{
  const result=calculateTtc(100,quantity,18);expect(result.discountRate).toBe(rate);expect(result.total).toBeCloseTo(total);
 });
 it('respecte le prix initial et les changements de TVA',()=>{
  expect(calculateTtc(0,1,18).total).toBe(0);expect(calculateTtc(50,2,0).total).toBe(100);expect(calculateTtc(50,2,20).total).toBe(120);
 });
});
describe('TodoService',()=>{
 it('valide, ajoute, récupère et supprime sans confondre les doublons',()=>{
  const s=new TodoService();expect(s.addTodo(' ','x')).toBe(false);expect(s.addTodo('nom',' ')).toBe(false);
  s.addTodo(' Nom ',' Contenu ');s.addTodo('Nom','Contenu');expect(s.getTodos()).toHaveLength(2);
  expect(s.getTodos()[0].name).toBe('Nom');s.deleteTodo(s.getTodos()[0].id);expect(s.getTodos()).toHaveLength(1);expect(s.getTodos()[0].id).toBe(2);
 });
 it('conserve une suppression inconnue sans modifier la liste',()=>{
  const s=new TodoService();s.addTodo('TP','Angular');const before=s.getTodos();
  s.deleteTodo(404);expect(s.getTodos()).toBe(before);
 });
 it('isole les listes de chaque instance (WeekTodo)',()=>{
  const lundi=new TodoService(),mardi=new TodoService();lundi.addTodo('TP','Angular');expect(mardi.getTodos()).toEqual([]);
 });
 it('journalise la liste',()=>{
  const s=new TodoService();const spy=vi.spyOn(console,'table').mockImplementation(()=>{});s.addTodo('TP','Angular');s.logTodos();expect(spy).toHaveBeenCalledWith(s.getTodos());spy.mockRestore();
 });
});
describe('EmbaucheService',()=>{
 it('bloque les doublons et autorise un quatrième recrutement pour signaler le budget',()=>{
  const s=new EmbaucheService(),cvs=new CvService().cvs();
  expect(s.embaucher(cvs[0])).toBe(true);expect(s.embaucher(cvs[0])).toBe(false);
  for(const cv of cvs.slice(1,4))s.embaucher(cv);expect(s.embauches()).toHaveLength(4);
  s.retirer(cvs[0].id);expect(s.embauches()).toHaveLength(3);expect(s.isHired(cvs[0].id)).toBe(false);
 });
});
