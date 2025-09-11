import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private idCounter = 0;

  getTodos(): Todo[] {
    return this.todos;
  }

  // addTodo(title: string): void {
  //   this.todos.push({
  //     id: this.idCounter++,
  //     title,
  //     completed: false,
  //     editing: false
  //   });
  // }

  addTodo(title: string) {
  this.todos.push({
    id: this.idCounter++,
    title: title,
    completed: false,
    editing: false,
    createdAt: new Date()   // ✅ required field
  });
}
  toggleTodo(todo: Todo): void {
    todo.completed = !todo.completed;
  }

  deleteTodo(todo: Todo): void {
    this.todos = this.todos.filter(t => t.id !== todo.id);
  }

  updateTodo(todo: Todo, newTitle: string): void {
    todo.title = newTitle;
    todo.editing = false;
    todo.updatedAt = new Date(); // ✅ set updatedAt when edited  
  }
}
