import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TasksDto, CreateTasksDto, UpdateTasksDto, TasksListDto, EnumPriority, EnumStatus } from '../models/tasks.model';

@Injectable({
  providedIn: 'root'
})
export class TasksApiService {
  private baseUrl = 'https://localhost:7183/api/Tasks'; // change port to your API port

  constructor(private http: HttpClient) { }

  getAll(title: string | null = null, page = 1, pageSize = 10, status?: EnumStatus, priority?: EnumPriority): Observable<TasksListDto> {
    let params = new HttpParams().set('page', page.toString()).set('pageSize', pageSize.toString());
    if (title) params = params.set('Title', title);
    if (status) params = params.set('status', status as string);
    if (priority) params = params.set('priority', priority as string);
    return this.http.get<TasksListDto>(`${this.baseUrl}/GetAllTasks`, { params });
  }

  getTask(id: string) { return this.http.get<TasksDto>(`${this.baseUrl}/GetTask/${id}`); }

  createTask(dto: CreateTasksDto) { return this.http.post<TasksDto>(`${this.baseUrl}/CreateTask`, dto); }

  updateTask(id: string, dto: UpdateTasksDto) { return this.http.put<TasksDto>(`${this.baseUrl}/UpdateTask/${id}`, dto); }

  deleteTask(id: string) { return this.http.delete(`${this.baseUrl}/DeleteTask/${id}`, { responseType: 'text' }); }
}
