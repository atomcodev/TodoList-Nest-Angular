import { TestBed, ComponentFixture } from '@angular/core/testing';
import { TaskList } from './task-list';
import { TaskService } from '../../services/task';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

describe('TaskList', () => {
  let component: TaskList;
  let fixture: ComponentFixture<TaskList>;
  let taskServiceSpy: jasmine.SpyObj<TaskService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('TaskService', ['getTasks', 'createTask']);
    TestBed.configureTestingModule({
      imports: [TaskList, ReactiveFormsModule],
      providers: [{ provide: TaskService, useValue: spy }],
    });
    fixture = TestBed.createComponent(TaskList);
    component = fixture.componentInstance;
    taskServiceSpy = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
    taskServiceSpy.getTasks.and.returnValue(of([]));
    taskServiceSpy.createTask.and.returnValue(
      of({
        id: 1,
        title: 'Test',
        description: 'Desc',
        createdAt: new Date().toISOString(),
      })
    );
    fixture.detectChanges();
  });

  it('should call createTask and reset form on submit', () => {
    component.form.setValue({ title: 'Test', description: 'Desc' });
    component.submit();
    expect(taskServiceSpy.createTask).toHaveBeenCalledWith('Test', 'Desc');
    expect(component.form.value).toEqual({ title: null, description: null });
  });
});
