import {Component, Input} from '@angular/core';

export interface ChartSeries {
  label: string;
  /** CSS class that sets --c, the series colour (see column-chart.component.css). */
  colorClass: string;
  values: number[];
}

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/** Monthly columns for one or two series, with a hover tooltip, a legend and a table view. */
@Component({
  selector: 'app-column-chart',
  templateUrl: './column-chart.component.html',
  styleUrls: ['./column-chart.component.css']
})
export class ColumnChartComponent {
  /** Months as "YYYY-MM", in order. */
  @Input() months: string[] = [];
  @Input() series: ChartSeries[] = [];
  @Input() caption = '';

  hovered: number | null = null;
  showTable = false;

  monthName(key: string): string {
    const m = +key.substring(5, 7);
    return MONTHS[m - 1] ?? key;
  }

  /** A round number at or above the largest value, so the top gridline reads cleanly. */
  get top(): number {
    const max = Math.max(0, ...this.series.flatMap(s => s.values));
    if (max <= 5) return 5;
    const step = Math.pow(10, Math.floor(Math.log10(max)));
    const nice = [1, 2, 2.5, 5, 10].map(f => f * step).find(v => v >= max) ?? max;
    return nice;
  }

  height(v: number): number {
    return v * 100 / this.top;
  }

  total(s: ChartSeries): number {
    return s.values.reduce((a, b) => a + b, 0);
  }
}
