import {Component, ElementRef, HostBinding, HostListener, OnDestroy, OnInit} from '@angular/core';
import {Subject, Subscription, of} from 'rxjs';
import {catchError, debounceTime, filter, switchMap} from 'rxjs/operators';
import {GlobalSearchService, SearchResult} from '../../../Services/search/global-search.service';
import {Router} from "@angular/router";
import {FormControl} from "@angular/forms";
import {OverlayContainer} from "@angular/cdk/overlay";
import {AuthenticationServiceService} from "../../../Services/Security/authentication-service.service";
import {UserService} from "../../../Services/user/user.service";
import baseUrl from "../../../url";
import {TaskService} from "../../../Services/Task/task.service";
import {DarkModeService} from "../../../Services/dark_mode/dark-mode.service";

/** Results of one module, in the order the server returned them. */
interface SearchGroup {
  label: string;
  items: SearchResult[];
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  static readonly MIN_QUERY = 2;
  searchText = '';
  searchOpen = false;
  searching = false;
  searchGroups: SearchGroup[] = [];
  private searchTerms = new Subject<string>();
  private lastRequested = '';
  private searchSub?: Subscription;

  name: string;
  img: string;
  id: string;
  userName: string;
  pathOfDeleteImage: any
  base = baseUrl + '/'
  notify: boolean = false;
  imgFailed = false;


  constructor(
    private auth: AuthenticationServiceService,
    private overlay: OverlayContainer,
    private taskService: TaskService,
    public theme: DarkModeService,
    private globalSearch: GlobalSearchService,
    private router: Router,
    private host: ElementRef<HTMLElement>
  ) {
  }

  ngOnInit(): void {
    this.name = this.auth.getName()
    this.img = this.base + this.auth.getUserImage()
    this.id = this.auth.getuserId()
    this.userName = this.auth.getUserName()
    this.taskService.findByDate().subscribe((res) => {
      this.notify = res.length > 0;
    })
    this.searchSub = this.searchTerms.pipe(
      debounceTime(300),
      // Skip a term that is already shown (typed away and back within the debounce window).
      filter(term => term.length < NavbarComponent.MIN_QUERY || term !== this.lastRequested),
      switchMap(term => {
        if (term.length < NavbarComponent.MIN_QUERY) {
          this.lastRequested = '';
          return of(null);
        }
        this.lastRequested = term;
        return this.globalSearch.search(term).pipe(catchError(() => of([] as SearchResult[])));
      })
    ).subscribe(results => {
      if (results === null) {
        return;
      }
      this.searching = false;
      this.searchGroups = this.groupResults(results);
    });
  }

  ngOnDestroy(): void {
    this.searchSub?.unsubscribe();
  }

  get hasSearchTerm(): boolean {
    return this.searchText.trim().length >= NavbarComponent.MIN_QUERY;
  }

  onSearchInput(): void {
    const term = this.searchText.trim();
    this.searchOpen = true;
    // Show the spinner (not older results) from the first keystroke until the matching response arrives.
    this.searching = term.length >= NavbarComponent.MIN_QUERY && term !== this.lastRequested;
    this.searchTerms.next(term);
  }

  /** Re-runs the search on focus so results reflect edits made since the last search. */
  onSearchFocus(): void {
    if (this.hasSearchTerm) {
      this.lastRequested = '';
      this.onSearchInput();
    }
  }

  openResult(result: SearchResult): void {
    if (!result.editable) {
      return;
    }
    this.closeSearch();
    // The record page's file viewer opens the attachment named by ?file= instead of the first one.
    const route = result.file
      ? `${result.route}${result.route.includes('?') ? '&' : '?'}file=${encodeURIComponent(result.file.path)}`
      : result.route;
    // Edit pages read their id once; moving between two records of the same page (e.g. /update-import/5 ->
    // /update-import/9) would reuse the component and keep -- and save -- the old record's form.
    // Leave the page first so the target is created fresh.
    if (this.firstSegment(this.router.url) === this.firstSegment(route)) {
      this.router.navigateByUrl('/home', {skipLocationChange: true})
        .then(() => this.router.navigateByUrl(route));
    } else {
      this.router.navigateByUrl(route);
    }
  }

  closeSearch(): void {
    this.searchOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.searchOpen && !this.host.nativeElement.querySelector('.global-search')?.contains(event.target as Node)) {
      this.closeSearch();
    }
  }

  private firstSegment(url: string): string {
    return url.split(/[/?#]/).filter(Boolean)[0] ?? '';
  }

  private groupResults(results: SearchResult[]): SearchGroup[] {
    const groups: SearchGroup[] = [];
    for (const r of results) {
      let group = groups.find(g => g.label === r.typeLabel);
      if (!group) {
        group = {label: r.typeLabel, items: []};
        groups.push(group);
      }
      group.items.push(r);
    }
    return groups;
  }
}
