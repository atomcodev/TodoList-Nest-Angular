import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task';
import { Task } from '../models/task.model';
import 'zone.js/testing';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch tasks', () => {
    const mockTasks: Task[] = [
      { id: 1, title: 'Task 1', description: 'Desc 1', createdAt: '2025-11-06T00:00:00Z' },
    ];
    service.getTasks().subscribe((tasks) => {
      expect(tasks).toEqual(mockTasks);
    });
    const req = httpMock.expectOne('http://localhost:3000/api/tasks');
    expect(req.request.method).toBe('GET');
    req.flush(mockTasks);
  });

  it('should create a task', () => {
    const newTask: Task = {
      id: 2,
      title: 'New Task',
      description: 'New Desc',
      createdAt: '2025-11-06T00:00:00Z',
    };
    service.createTask('New Task', 'New Desc').subscribe((task) => {
      expect(task).toEqual(newTask);
    });
    const req = httpMock.expectOne('http://localhost:3000/api/tasks');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ title: 'New Task', description: 'New Desc' });
    req.flush(newTask);
  });
});
