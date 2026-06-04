import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, CreateTaskInput } from './task.model';

const API_BASE = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_BASE}/tasks`;

  list(): Observable<Task[]> {
    return this.http.get<Task[]>(this.url);
  }

  create(input: CreateTaskInput): Observable<Task> {
    return this.http.post<Task>(this.url, input);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
