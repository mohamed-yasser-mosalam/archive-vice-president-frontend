import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {of, Subject} from 'rxjs';
import {catchError, debounceTime, distinctUntilChanged, switchMap} from 'rxjs/operators';
import {FileHits, GlobalSearchService, SearchArea} from '../../Services/search/global-search.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnDestroy {
  static readonly MIN_FILE_QUERY = 2;

  enterSearchValue: any;
  @Output()
  searchTextChange:EventEmitter<string>=new EventEmitter<string>()
  /** Also search the attachment text of this module's records and emit the matches as {@link fileHitsChange}. */
  @Input() area?: SearchArea;
  @Output() fileHitsChange = new EventEmitter<FileHits>();

  private fileTerms = new Subject<string>();
  private fileSearch = this.fileTerms.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(term => term.length < SearchComponent.MIN_FILE_QUERY || !this.area
      ? of(new Map() as FileHits)
      : this.globalSearch.attachmentHits(this.area, term).pipe(catchError(() => of(new Map() as FileHits))))
  ).subscribe(hits => this.fileHitsChange.emit(hits));

  constructor(private globalSearch: GlobalSearchService) {
  }

  onsearchTextChange(){
    this.searchTextChange.emit(this.enterSearchValue)
    if (this.area) {
      this.fileTerms.next((this.enterSearchValue ?? '').trim());
    }
  }

  ngOnDestroy(): void {
    this.fileSearch.unsubscribe();
  }
}
