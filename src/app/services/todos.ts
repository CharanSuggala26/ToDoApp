import { inject, Injectable } from '@angular/core';
import { Todo } from '../model/todo.type';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  http = inject(HttpClient);
  //  todoItems: Array<Todo> = [
  //   {
  //     userId: 1,
  //     id: 0,
  //     title: 'CHUBB Training',
  //     completed: false
  //   },
  //   {
  //     userId: 1,
  //     id: 1,
  //     title: 'GUVI Course',
  //     completed: true
  //   },
  //   {
  //     userId: 1,
  //     id: 2,
  //     title: 'Mentor Meeting',
  //     completed: false
  //   }
  //  ];
   getTodosfromApi(){
    const url = `https://jsonplaceholder.typicode.com/todos`;
    return this.http.get<Array<Todo>>(url);
   }
}
