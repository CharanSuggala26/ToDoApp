import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos';
import { Todo } from '../model/todo.type';  // ✅ import model
import { catchError } from 'rxjs';
import { NgIf, UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [NgIf,UpperCasePipe],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos implements OnInit {
  todoServices = inject(TodosService);
  todoItems = signal<Todo[]>([]);

  ngOnInit(): void {
    // console.log(this.todoServices.todoItems);
    // this.todoItems.set(this.todoServices.todoItems);
    this.todoServices.getTodosfromApi().
    pipe(
      catchError((e)=>{
        console.log(e);
        throw e;
      })
    )
    .subscribe((todos)=>{
      this.todoItems.set(todos);
    });
  }
}
