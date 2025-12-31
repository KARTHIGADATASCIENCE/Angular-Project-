import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';
import { StorageService } from './storage.service';
import { v4 as uuid } from 'uuid';

const TASK_KEY = 'focusmate_tasks';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks$ = new BehaviorSubject<Task[]>([]);
  public tasks = this.tasks$.asObservable();

  constructor(private storage: StorageService) {
    const savedTasks = this.storage.get<Task[]>(TASK_KEY, []);
    this.tasks$.next(savedTasks);
  }

  private saveChanges() {
    this.storage.set(TASK_KEY, this.tasks$.getValue());
  }

  addTask(title: string) {
    const newTask: Task = {
      id: uuid(),
      title,
      isDone: false,
      createdAt: new Date().toISOString()
    };

    const updated = [newTask, ...this.tasks$.getValue()];
    this.tasks$.next(updated);
    this.saveChanges();
  }

  toggleTask(id: string) {
    const updated = this.tasks$.getValue().map(task =>
      task.id === id ? { ...task, isDone: !task.isDone } : task
    );

    this.tasks$.next(updated);
    this.saveChanges();
  }

  deleteTask(id: string) {
    const updated = this.tasks$.getValue().filter(task => task.id !== id);
    this.tasks$.next(updated);
    this.saveChanges();
  }
}
