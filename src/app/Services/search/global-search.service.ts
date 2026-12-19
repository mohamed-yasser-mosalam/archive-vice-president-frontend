import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import baseUrl from '../../url';

/** Attachment of a hit whose text contains the query; `match` is the part to highlight. */
export interface FileMatch {
  path: string;
  name: string;
  before: string;
  match: string;
  after: string;
}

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
  file: FileMatch | null;
}

/** Modules whose records have attachments. */
export type SearchArea = 'IMPORT' | 'EXPORT' | 'SPECIAL' | 'DEAN_DECISION' | 'INVESTIGATION';

/** Record id -> its first attachment whose text contains the table search text. */
export type FileHits = Map<number, FileMatch>;

/** URL opening a hit; the record page's file viewer opens the attachment named by ?file= instead of the first one. */
export function resultUrl(result: SearchResult): string {
  return result.file
    ? `${result.route}${result.route.includes('?') ? '&' : '?'}file=${encodeURIComponent(result.file.path)}`
    : result.route;
}

@Injectable({
  providedIn: 'root'
})
export class GlobalSearchService {

  constructor(private http: HttpClient) {
  }

  /** Current-year records matching {@code q}, in their fields or attachment text, in every module the user can read. */
  search(q: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(`${baseUrl}/general/search`, {params: new HttpParams().set('q', q)});
  }

  /** Like {@link search}, over every year. */
  searchAllYears(q: string): Observable<SearchResult[]> {
    return this.http.get<SearchResult[]>(`${baseUrl}/general/search/all-years`, {params: new HttpParams().set('q', q)});
  }

  /** Records of {@code area}, of any year, whose PDF, Word or Excel attachments contain {@code q}. */
  attachmentHits(area: SearchArea, q: string): Observable<FileHits> {
    const params = new HttpParams().set('area', area).set('q', q);
    return this.http.get<{recordId: number, file: FileMatch}[]>(`${baseUrl}/general/search/attachments`, {params})
      .pipe(map(hits => new Map(hits.map(h => [h.recordId, h.file]))));
  }
}
