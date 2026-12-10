import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import baseUrl from '../../url';

/** One hit of GET /general/search (see GlobalSearchService on the backend). */
export interface SearchResult {
  type: string;
  typeLabel: string;
  id: number;
  number: string | null;
  title: string | null;
  subtitle: string | null;
  date: string | null;
  route: string;
  editable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GlobalSearchService {

  constructor(private http: HttpClient) {
  }

  /** Current-year records matching {@code q} in every module the user can read. */
  search(q: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(`${baseUrl}/general/search`, {params: new HttpParams().set('q', q)});
  }
}
