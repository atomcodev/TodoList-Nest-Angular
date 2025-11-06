import { Controller, Body, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getAllTasks() {
    return this.tasksService.findAll();
  }

  @Post()
  createTask(
    @Body('title') title: string,
    @Body('description') description?: string,
  ) {
    return this.tasksService.create(title, description);
  }
}
