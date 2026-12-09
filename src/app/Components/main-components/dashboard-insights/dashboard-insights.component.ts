import {Component, OnInit} from '@angular/core';
import {
  BackupHealth,
  DashboardStats,
  DashboardStatsService
} from '../../../Services/dashboard-stats/dashboard-stats.service';
import {ChartSeries} from './column-chart/column-chart.component';

type Health = { tone: 'good' | 'warning' | 'critical'; label: string };

/** The statistics half of the home page, for one financial year at a time. */
@Component({
  selector: 'app-dashboard-insights',
  templateUrl: './dashboard-insights.component.html',
  styleUrls: ['./dashboard-insights.component.css']
})
export class DashboardInsightsComponent implements OnInit {
  stats?: DashboardStats;
  years: string[] = [];
  year?: string;
  loading = false;
  failed = false;

  letterSeries: ChartSeries[] = [];
  letterMonths: string[] = [];
  deanSeries: ChartSeries[] = [];
  deanMonths: string[] = [];

  constructor(private service: DashboardStatsService) {
  }

  ngOnInit(): void {
    this.service.getYears().subscribe({
      next: years => this.years = [...new Set((years ?? []).filter(Boolean))].sort().reverse(),
      error: () => this.years = []
    });
    this.load();
  }

  load(): void {
    this.loading = true;
    this.failed = false;
    this.service.getStats(this.year).subscribe({
      next: stats => {
        this.stats = stats;
        this.year = stats.financialYear;
        if (!this.years.includes(stats.financialYear))
          this.years = [stats.financialYear, ...this.years];
        this.prepare(stats);
        this.loading = false;
      },
      error: () => {
        this.failed = true;
        this.loading = false;
      }
    });
  }

  private prepare(s: DashboardStats): void {
    const c = s.correspondence;
    this.letterMonths = c?.monthly.map(m => m.month) ?? [];
    this.letterSeries = [];
    if (c?.monthly.some(m => m.imports !== null))
      this.letterSeries.push({label: 'الوارد', colorClass: 's-imports', values: c.monthly.map(m => m.imports ?? 0)});
    if (c?.monthly.some(m => m.exports !== null))
      this.letterSeries.push({label: 'الصادر', colorClass: 's-exports', values: c.monthly.map(m => m.exports ?? 0)});

    this.deanMonths = s.deanDecisionsPerMonth?.map(m => m.month) ?? [];
    this.deanSeries = s.deanDecisionsPerMonth
      ? [{label: 'قرارات العميد', colorClass: 's-single', values: s.deanDecisionsPerMonth.map(m => m.count)}]
      : [];
  }

  get overdueTotal(): number {
    const c = this.stats?.correspondence;
    return (c?.overdue1to7 ?? 0) + (c?.overdue8to30 ?? 0) + (c?.overdueOver30 ?? 0);
  }

  responseHealth(rate: number | null): Health | null {
    if (rate === null || rate === undefined) return null;
    if (rate >= 80) return {tone: 'good', label: 'جيد'};
    if (rate >= 50) return {tone: 'warning', label: 'يحتاج متابعة'};
    return {tone: 'critical', label: 'منخفض'};
  }

  backupHealth(b: BackupHealth): Health {
    if (b.error) return {tone: 'critical', label: 'تعذر القراءة'};
    if (b.daysSinceLast === null) return {tone: 'critical', label: 'لا توجد نسخ'};
    if (b.daysSinceLast <= 7) return {tone: 'good', label: 'محدثة'};
    if (b.daysSinceLast <= 14) return {tone: 'warning', label: 'قديمة نسبياً'};
    return {tone: 'critical', label: 'قديمة'};
  }

  size(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    if (bytes < 1024 * 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + ' MB';
    return (bytes / 1024 / 1024 / 1024).toFixed(2) + ' GB';
  }
}
