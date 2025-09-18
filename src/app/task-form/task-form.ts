import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {TasksApiService} from '../../services/tasks-api.service';
import {CreateTasksDto, UpdateTasksDto} from '../../models/tasks.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskForm implements OnInit {
  form!: FormGroup;
  id: string | null = null;

  priorities = ['Low','Medium','High'];
  statuses = ['New','InProgress','Completed','Archived'];

  constructor(private fb: FormBuilder, private api: TasksApiService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    this.form = this.fb.group({
      Title: ['', [Validators.required, Validators.maxLength(200)]],
      Description: ['', Validators.maxLength(1000)],
      DueDate: ['', Validators.required],
      Priority: ['Medium'],
      Status: ['New']
    });

    if (this.id) {
      this.api.getTask(this.id).subscribe(t => {
        // Convert ISO to local datetime for input
        const due = new Date(t.DueDate);
        const isoLocal = due.toISOString().slice(0,16);
        this.form.patchValue({
          ...t,
          DueDate: isoLocal
        });
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;

    const payload = {
      ...this.form.value,
      DueDate: new Date(this.form.value.DueDate).toISOString()
    };

    if (this.id) {
      const dto: UpdateTasksDto = payload;
      this.api.updateTask(this.id, dto).subscribe(() => this.router.navigate(['/tasks']));
    } else {
      const dto: CreateTasksDto = payload;
      this.api.createTask(dto).subscribe(() => this.router.navigate(['/tasks']));
    }
  }
}
