import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {of, Subject, Subscription} from 'rxjs';
import {catchError, debounceTime, switchMap} from 'rxjs/operators';
import {GlobalSearchService, resultUrl, SearchResult} from '../../../Services/search/global-search.service';

/** Search over every year, opened from the tools page. The navbar search covers the current year only. */
@Component({
  selector: 'app-global-search-page',
  templateUrl: './global-search-page.component.html',
  styleUrls: ['./global-search-page.component.css']
})
export class GlobalSearchPageComponent implements OnInit, OnDestroy {
  static readonly MIN_QUERY = 2;
  /** GlobalSearchService.LIMIT_PER_MODULE_ALL_YEARS on the backend. */
  readonly limit = 50;
  text = '';
  searching = false;
  failed = false;
  results: SearchResult[] = [];
  /** Some type has at least {@link limit} results, so older ones may be missing. */
  truncated = false;
  private requested = '';
  private terms = new Subject<string>();
  private subs = new Subscription();

  constructor(private globalSearch: GlobalSearchService, private route: ActivatedRoute, private router: Router) {
  }

  ngOnInit(): void {
    this.text = this.route.snapshot.queryParamMap.get('q') ?? '';
    // The term lives in the URL (?q=) so that going back from an opened record shows the results again.
    this.subs.add(this.terms.pipe(debounceTime(300)).subscribe(term =>
      this.router.navigate([], {relativeTo: this.route, queryParams: {q: term || null}, replaceUrl: true})));
    this.subs.add(this.route.queryParamMap.pipe(
      switchMap(params => {
        this.requested = (params.get('q') ?? '').trim();
        this.failed = false;
        this.searching = this.requested.length >= GlobalSearchPageComponent.MIN_QUERY;
        return this.searching
          ? this.globalSearch.searchAllYears(this.requested).pipe(catchError(() => of(null)))
          : of([] as SearchResult[]);
      })
    ).subscribe(results => {
      this.searching = false;
      this.failed = results === null;
      this.results = results ?? [];
      const counts = new Map<string, number>();
      this.results.forEach(r => counts.set(r.type, (counts.get(r.type) ?? 0) + 1));
      this.truncated = Array.from(counts.values()).some(n => n >= this.limit);
    }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  get hasTerm(): boolean {
    return this.text.trim().length >= GlobalSearchPageComponent.MIN_QUERY;
  }

  onInput(): void {
    const term = this.text.trim();
    this.searching = this.hasTerm && term !== this.requested;
    this.terms.next(term);
  }

  open(result: SearchResult): void {
    this.router.navigateByUrl(resultUrl(result));
  }
}
