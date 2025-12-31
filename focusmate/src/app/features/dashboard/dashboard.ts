import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { TimerComponent } from '../../shared/components/timer/timer';
import { TaskListComponent } from '../../shared/components/task-list/task-list';
import { StatsCardComponent } from '../../shared/components/stats-card/stats-card';
import { WeeklyChartComponent } from '../../shared/components/weekly-chart/weekly-chart';

import { TaskService } from '../../core/services/task.service';
import { AnalyticsService } from '../../core/services/analytics.service';
import { TimerService, CompletedSession } from '../../core/services/timer.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    TimerComponent,
    TaskListComponent,
    StatsCardComponent,
    WeeklyChartComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class DashboardComponent implements OnDestroy {

  pomodorosToday = 0;
  tasksCompleted = 0;

  private subscriptions = new Subscription();

  constructor(
    private taskService: TaskService,
    private analyticsService: AnalyticsService,
    private timerService: TimerService
  ) {
    // Load initial stats
    this.loadStats();

    // Update task stats on task changes
    this.subscriptions.add(
      this.taskService.tasks.subscribe(tasks => {
        this.tasksCompleted = tasks.filter(t => t.isDone).length;
      })
    );

    // Record completed pomodoro sessions
    this.subscriptions.add(
      this.timerService.sessionCompleted$.subscribe(
        (session: CompletedSession) => {
          this.analyticsService.recordSession(session);
          this.loadStats();
        }
      )
    );
  }

  private loadStats(): void {
    const todayStats = this.analyticsService.getTodayStats();
    this.pomodorosToday = todayStats.pomodoros;
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
