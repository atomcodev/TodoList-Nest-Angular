import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css'], // <-- Corrected here
})
export class TaskList {
  tasks: Task[] = [];
  form: FormGroup; // <-- Added type

  constructor(private fb: FormBuilder, private api: TaskService, private cdr: ChangeDetectorRef) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
    });
  }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    console.log('Loaded data');
    this.api.getTasks().subscribe((tasks) => {
      this.tasks = tasks;
      this.cdr.detectChanges();
    });
  }

  submit() {
    console.log('Submiting Form');
    if (this.form.valid) {
      const { title, description } = this.form.value;
      this.api.createTask(title!, description!).subscribe(() => {
        console.log('New Task Created');
        this.loadTasks();
        this.form.reset();
      });
    }
  }
}
