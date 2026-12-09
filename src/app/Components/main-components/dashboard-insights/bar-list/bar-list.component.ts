import {Component, Input} from '@angular/core';

export interface BarItem { name: string; count: number; }

/** Horizontal bars for a ranked list: one series, value printed beside each bar. */
@Component({
  selector: 'app-bar-list',
  templateUrl: './bar-list.component.html',
  styleUrls: ['./bar-list.component.css']
})
export class BarListComponent {
  @Input() items: BarItem[] | null | undefined = [];
  /** Scale bars against this instead of the largest item (e.g. a funnel's first step). */
  @Input() max?: number;
  @Input() emptyText = 'لا توجد بيانات لهذه السنة';

  get scale(): number {
    const top = this.max ?? Math.max(0, ...(this.items ?? []).map(i => i.count));
    return top > 0 ? top : 1;
  }

  pct(item: BarItem): number {
    return Math.max(item.count > 0 ? 2 : 0, item.count * 100 / this.scale);
  }
}
