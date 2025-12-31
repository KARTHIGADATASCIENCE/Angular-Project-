import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard';

import { TaskService } from '../../core/services/task.service';
import { AnalyticsService } from '../../core/services/analytics.service';
import { TimerService } from '../../core/services/timer.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        TaskService,
        AnalyticsService,
        TimerService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the dashboard component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize stats values', () => {
    expect(component.pomodorosToday).toBeDefined();
    expect(component.tasksCompleted).toBeDefined();
  });
});
