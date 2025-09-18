import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import {TasksListDto} from '../../models/tasks.model';
import {TasksApiService} from '../../services/tasks-api.service';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-tasks-list',
  templateUrl: './tasks-list.html',
  imports: [
    DatePipe
  ],
  styleUrls: ['./tasks-list.css']
})
export class TasksList implements OnInit {
  tasksList: TasksListDto | null = null;
  titleFilter = '';
  page = 1;
  pageSize = 10;

  constructor(private api: TasksApiService, private router: Router) {}

  ngOnInit(): void { this.loadTasks(); }

  loadTasks(): void {
    this.api.getAll(this.titleFilter, this.page, this.pageSize).subscribe(res => this.tasksList = res);
  }

  onFilterChange(): void { this.page = 1; this.loadTasks(); }

  editTask(id: string) { this.router.navigate(['/tasks/edit', id]); }
  createTask() { this.router.navigate(['/tasks/create']); }
  deleteTask(id: string) {
    if (!confirm('Delete this task?')) return;
    this.api.deleteTask(id).subscribe(() => this.loadTasks());
  }
}
