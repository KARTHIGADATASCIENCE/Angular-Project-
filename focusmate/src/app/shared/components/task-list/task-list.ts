import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss'],
})
export class TaskListComponent {
  tasks: Task[] = [];
  newTask = '';

  constructor(private taskService: TaskService) {
    this.taskService.tasks.subscribe(list => {
      this.tasks = list;
    });
  }

  addTask() {
    if (!this.newTask.trim()) return;
    this.taskService.addTask(this.newTask.trim());
    this.newTask = '';
  }

  toggle(task: Task) {
    this.taskService.toggleTask(task.id);
  }

  delete(task: Task) {
    this.taskService.deleteTask(task.id);
  }
}
