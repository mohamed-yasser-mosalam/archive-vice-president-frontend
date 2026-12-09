import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import baseUrl from '../../url';

export interface NamedCount { name: string; count: number; }
export interface MonthCount { month: string; count: number; }
export interface MonthlyLetters { month: string; imports: number | null; exports: number | null; }

export interface Correspondence {
  expectingResponse: number | null;
  responded: number | null;
  responseRatePct: number | null;
  avgResponseDays: number | null;
  overdue1to7: number | null;
  overdue8to30: number | null;
  overdueOver30: number | null;
  dueThisWeek: number | null;
  notDelivered: number | null;
  oldestNotDelivered: string | null;
  topSenders: NamedCount[] | null;
  remindersSent: number | null;
  mostReminded: NamedCount[] | null;
  topReceivers: NamedCount[] | null;
  monthly: MonthlyLetters[];
}

export interface AreaFiling { area: string; label: string; total: number; notFiled: number | null; withoutScans: number; }

export interface Investigations {
  total: number;
  open: number;
  byKind: NamedCount[];
  byDepartment: NamedCount[];
  byTerm: NamedCount[];
  results: NamedCount[];
}

export interface TaskItem { id: number; subject: string; date: string; }
export interface Tasks { overdue: number; nextSevenDays: number; upcoming: TaskItem[]; late: TaskItem[]; }
export interface UserEntries { username: string; thisMonth: number; thisYear: number; }

export interface BackupHealth {
  count: number;
  totalBytes: number;
  lastName: string | null;
  lastAt: string | null;
  daysSinceLast: number | null;
  scheduleEnabled: boolean;
  scheduleDay: string | null;
  scheduleTime: string | null;
  nextRun: string | null;
  error: string | null;
}

/** One financial year of dashboard statistics; a section is null when the user may not read its area. */
export interface DashboardStats {
  financialYear: string;
  from: string;
  to: string;
  correspondence: Correspondence | null;
  filing: AreaFiling[] | null;
  busiestArchiveFiles: NamedCount[] | null;
  investigations: Investigations | null;
  deanDecisionsPerMonth: MonthCount[] | null;
  specialsByType: NamedCount[] | null;
  tasks: Tasks | null;
  userEntries: UserEntries[] | null;
  backup: BackupHealth | null;
}

@Injectable({providedIn: 'root'})
export class DashboardStatsService {
  constructor(private http: HttpClient) {
  }

  /** @param year a financial year such as "2025-2026"; omit for the current one. */
  getStats(year?: string): Observable<DashboardStats> {
    const params = year ? new HttpParams().set('year', year) : undefined;
    return this.http.get<DashboardStats>(`${baseUrl}/general/dashboard-stats`, {params});
  }

  getYears(): Observable<string[]> {
    return this.http.get<string[]>(`${baseUrl}/general/years`);
  }
}
