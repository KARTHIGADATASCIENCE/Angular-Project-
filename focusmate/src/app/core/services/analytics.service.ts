import { Injectable } from '@angular/core';
import { TaskService } from './task.service';
import { Session } from '../models/session.model';
import { StorageService } from './storage.service';

const SESSION_KEY = 'focusmate_sessions';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  constructor(
    private taskService: TaskService,
    private storage: StorageService
  ) {}

  private getSessions(): Session[] {
    return this.storage.get<Session[]>(SESSION_KEY, []);
  }

  private saveSessions(list: Session[]) {
    this.storage.set(SESSION_KEY, list);
  }

  recordSession(session: Session) {
    const current = this.getSessions();
    current.push(session);
    this.saveSessions(current);
  }

  getTodayStats() {
    const today = new Date().toDateString();
    const sessions = this.getSessions();

    const todaySessions = sessions.filter(
      s => new Date(s.startedAt).toDateString() === today
    );

    return {
      pomodoros: todaySessions.filter(s => s.type === 'work').length,
      breaks: todaySessions.filter(s => s.type !== 'work').length
    };
  }

  getWeeklyPomodoros() {
    const sessions = this.getSessions();
    const last7 = Array(7).fill(0);

    const now = new Date();
    
    sessions.forEach(session => {
      const dayDiff = Math.floor(
        (now.getTime() - new Date(session.startedAt).getTime()) / (1000 * 3600 * 24)
      );

      if (dayDiff >= 0 && dayDiff < 7 && session.type === 'work') {
        last7[6 - dayDiff] += 1;
      }
    });

    return last7;
  }
}
