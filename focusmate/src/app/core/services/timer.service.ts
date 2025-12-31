import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Subscription, Subject } from 'rxjs';
import { v4 as uuid } from 'uuid';

export type TimerType = 'work' | 'short-break' | 'long-break';

export interface CompletedSession {
  id: string;
  startedAt: string;
  durationSec: number;
  type: TimerType;
}

@Injectable({ providedIn: 'root' })
export class TimerService {

  private timeLeft$ = new BehaviorSubject<number>(25 * 60);
  timeLeft = this.timeLeft$.asObservable();

  private isRunning$ = new BehaviorSubject<boolean>(false);
  isRunning = this.isRunning$.asObservable();

  private tickSub?: Subscription;

  // 🔴 NEW: session completed event
  private sessionCompletedSubject = new Subject<CompletedSession>();
  sessionCompleted$ = this.sessionCompletedSubject.asObservable();

  // track current session
  private sessionStart = 0;
  private sessionDuration = 0;
  private sessionType: TimerType = 'work';

  startTimer(seconds: number, type: TimerType = 'work') {
    this.stopTimer();

    this.sessionStart = Date.now();
    this.sessionDuration = seconds;
    this.sessionType = type;

    this.timeLeft$.next(seconds);
    this.isRunning$.next(true);

    this.tickSub = interval(1000).subscribe(() => {
      const current = this.timeLeft$.getValue();

      if (current <= 1) {
        this.emitCompletedSession();
        this.stopTimer();
      } else {
        this.timeLeft$.next(current - 1);
      }
    });
  }

  pauseTimer() {
    this.tickSub?.unsubscribe();
    this.tickSub = undefined;
    this.isRunning$.next(false);
  }

  resumeTimer() {
    if (!this.tickSub) {
      this.startTimer(this.timeLeft$.getValue(), this.sessionType);
    }
  }

  stopTimer() {
    this.tickSub?.unsubscribe();
    this.tickSub = undefined;
    this.isRunning$.next(false);
  }

  // 🔴 NEW: notify analytics
  private emitCompletedSession() {
    const session: CompletedSession = {
      id: uuid(),
      startedAt: new Date(this.sessionStart).toISOString(),
      durationSec: this.sessionDuration,
      type: this.sessionType,
    };

    this.sessionCompletedSubject.next(session);
  }
}
