import {Component, EventEmitter, Input, Output} from '@angular/core';
import {SearchResult} from '../../../Services/search/global-search.service';

/** Results of one module, in the order the server returned them. */
interface SearchGroup {
  label: string;
  items: SearchResult[];
}

/** Global search results grouped by record type, with the loading and empty states. */
@Component({
  selector: 'app-search-results',
  templateUrl: './search-results.component.html',
  styleUrls: ['./search-results.component.css']
})
export class SearchResultsComponent {
  groups: SearchGroup[] = [];
  @Input() searching = false;
  @Input() showCounts = false;
  /** A result the user may open was clicked. */
  @Output() open = new EventEmitter<SearchResult>();

  @Input() set results(results: SearchResult[]) {
    const groups = new Map<string, SearchResult[]>();
    for (const r of results) {
      groups.set(r.typeLabel, [...(groups.get(r.typeLabel) ?? []), r]);
    }
    this.groups = Array.from(groups, ([label, items]) => ({label, items}));
  }

  select(result: SearchResult): void {
    if (result.editable) {
      this.open.emit(result);
    }
  }
}
