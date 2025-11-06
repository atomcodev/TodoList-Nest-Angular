import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  description?: string;
  createdAt: string;
}

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private id = 1;

  findAll(): Task[] {
    return [...this.tasks].sort((a, b) => b.id - a.id);
  }

  create(title: string, description?: string): Task {
    const task: Task = {
      id: this.id++,
      title,
      description,
      createdAt: new Date().toISOString(),
    };
    this.tasks.push(task);
    return task;
  }
}
