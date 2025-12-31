import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { AnalyticsService } from '../../../core/services/analytics.service'
@Component({
  selector: 'app-weekly-chart',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './weekly-chart.html',
  styleUrls: ['./weekly-chart.scss'],
})
export class WeeklyChartComponent implements OnInit {

  chartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['6d', '5d', '4d', '3d', '2d', '1d', 'Today'],
    datasets: [
      {
        label: 'Pomodoros',
        data: [],
      },
    ],
  };
  chartOptions: ChartConfiguration<'bar'>['options'] = {
  responsive: true,
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1,
      },
      suggestedMax: 5   // 🔴 IMPORTANT
    }
  }
};

  constructor(private analytics: AnalyticsService) {}

  ngOnInit() {
    this.chartData.datasets[0].data =
      this.analytics.getWeeklyPomodoros();
  }
}
