import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TimerService } from '../../../core/services/timer.service';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timer.html',
  styleUrls: ['./timer.scss'],
})
export class TimerComponent implements OnInit {
  displayTime = '25:00';
  running = false;

  constructor(private timerService: TimerService) {}

  ngOnInit() {
    this.timerService.timeLeft.subscribe(seconds =>
      this.displayTime = this.format(seconds)
    );

    this.timerService.isRunning.subscribe(state =>
      this.running = state
    );
  }

  start25() {
    this.timerService.startTimer(25 * 60);
  }

  startShortBreak() {
    this.timerService.startTimer(5 * 60);
  }

  startLongBreak() {
    this.timerService.startTimer(15 * 60);
  }

  pause() {
    this.timerService.pauseTimer();
  }

  resume() {
    this.timerService.resumeTimer();
  }

  stop() {
    this.timerService.stopTimer();
  }

  private format(sec: number): string {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }
}
