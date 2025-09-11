import { Component } from '@angular/core';
import { TodoService } from '../../services/todo';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo',
  standalone: false,
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class TodoComponent  {
  newTask: string = '';

  constructor(private todoService: TodoService) {}

  get tasks(): Todo[] {
    return this.todoService.getTodos();
  }

  addTask() {
    if (this.newTask.trim()) {
      this.todoService.addTodo(this.newTask);
      this.newTask = '';
    }
  }



  toggleTask(task: Todo) {
    this.todoService.toggleTodo(task);
  }

  editTask(task: Todo) {
    task.editing = true;
  }

  saveTask(task: Todo) {
    if (task.title.trim()) {
      this.todoService.updateTodo(task, task.title);
      task.editing = false;  // exit edit mode
    }
  }

  cancelEdit(task: Todo) {
    task.editing = false;
  }

  deleteTask(task: Todo) {
    this.todoService.deleteTodo(task);
  }
handleEditKey(event: KeyboardEvent, task: Todo) {
    if (event.shiftKey) {
      // allow newline inside textarea
      return;
    } else {
      event.preventDefault(); // prevent default newline
      task.editing = false; // save edit
    }
  }
  onEnterKey(event: KeyboardEvent) {
    console.log(event);
  }

  // ✅ NEW: Handles Enter (save) and Shift+Enter (newline)
  handleEditEnter(event: KeyboardEvent, task: Todo) {
    if (event.shiftKey) {
      return; // allow newline
    }
    event.preventDefault(); // prevent creating a newline
    task.editing = false; // exit edit mode
  }
}


