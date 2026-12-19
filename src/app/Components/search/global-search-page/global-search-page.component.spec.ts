import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {FormsModule} from '@angular/forms';
import {ActivatedRoute, convertToParamMap, ParamMap, Router} from '@angular/router';
import {BehaviorSubject, of, throwError} from 'rxjs';
import {GlobalSearchService, SearchResult} from '../../../Services/search/global-search.service';
import {FileMatchComponent} from '../file-match.component';
import {SearchResultsComponent} from '../search-results/search-results.component';
import {GlobalSearchPageComponent} from './global-search-page.component';

const hit = (over: Partial<SearchResult>): SearchResult => ({
  type: 'IMPORT', typeLabel: 'وارد', id: 5, number: '12', title: 'خطاب', subtitle: null, date: '2024-01-02',
  route: '/last-import-pagination?page=5', editable: true, file: null, ...over
});

describe('GlobalSearchPageComponent', () => {
  let fixture: ComponentFixture<GlobalSearchPageComponent>;
  let params: BehaviorSubject<ParamMap>;
  let service: jasmine.SpyObj<GlobalSearchService>;
  let router: jasmine.SpyObj<Router>;

  const create = (q?: string) => {
    params = new BehaviorSubject(convertToParamMap(q ? {q} : {}));
    service = jasmine.createSpyObj('GlobalSearchService', ['search', 'searchAllYears']);
    service.searchAllYears.and.returnValue(of([hit({}), hit({id: 6}), hit({type: 'EXPORT', typeLabel: 'صادر'})]));
    router = jasmine.createSpyObj('Router', ['navigate', 'navigateByUrl']);
    router.navigate.and.callFake((_c, extras) => {
      params.next(convertToParamMap(extras?.queryParams?.['q'] ? {q: extras.queryParams['q']} : {}));
      return Promise.resolve(true);
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [GlobalSearchPageComponent, SearchResultsComponent, FileMatchComponent],
      providers: [
        {provide: GlobalSearchService, useValue: service},
        {provide: Router, useValue: router},
        {provide: ActivatedRoute, useValue: {snapshot: {queryParamMap: params.value}, queryParamMap: params}},
      ]
    });
    fixture = TestBed.createComponent(GlobalSearchPageComponent);
    fixture.detectChanges();
  };

  const text = () => fixture.nativeElement.textContent as string;
  const type = (value: string) => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    input.value = value;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const settle = () => {
    tick(300);
    fixture.detectChanges();
  };

  it('searches every year once typing stops and groups results by type', fakeAsync(() => {
    create();
    type('خط');
    type('خطاب');
    expect(text()).toContain('جارٍ البحث');
    settle();
    expect(service.searchAllYears).toHaveBeenCalledOnceWith('خطاب');
    expect(service.search).not.toHaveBeenCalled();
    const labels = Array.from(fixture.nativeElement.querySelectorAll('.search-group-label')) as HTMLElement[];
    expect(labels.map(l => l.textContent)).toEqual(['وارد (2)', 'صادر (1)']);
  }));

  it('does not search a single character', fakeAsync(() => {
    create();
    type('خ');
    settle();
    expect(service.searchAllYears).not.toHaveBeenCalled();
    expect(text()).not.toContain('جارٍ البحث');
  }));

  it('restores the search from the URL', () => {
    create('خطاب');
    expect(fixture.componentInstance.text).toBe('خطاب');
    expect(service.searchAllYears).toHaveBeenCalledOnceWith('خطاب');
  });

  it('stops the spinner when the shown term is retyped', fakeAsync(() => {
    create('خطاب');
    type('خطا');
    type('خطاب');
    settle();
    expect(text()).not.toContain('جارٍ البحث');
    expect(text()).toContain('وارد (2)');
  }));

  it('tells a failed search from an empty one and can search again', fakeAsync(() => {
    create();
    service.searchAllYears.and.returnValue(throwError(() => new Error('500')));
    type('خطاب');
    settle();
    expect(text()).toContain('تعذر إجراء البحث');
    expect(text()).not.toContain('لا توجد نتائج');
    service.searchAllYears.and.returnValue(of([]));
    type('خطابات');
    settle();
    expect(text()).toContain('لا توجد نتائج');
  }));

  it('opens a result, with the matching attachment when there is one', () => {
    create('خطاب');
    fixture.nativeElement.querySelector('.search-result').click();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/last-import-pagination?page=5');
    fixture.componentInstance.open(hit({file: {path: 'a b.pdf', name: 'a b.pdf', before: '', match: '', after: ''}}));
    expect(router.navigateByUrl).toHaveBeenCalledWith('/last-import-pagination?page=5&file=a%20b.pdf');
  });

  it('does not open a result the user may not edit', () => {
    create();
    service.searchAllYears.and.returnValue(of([hit({editable: false})]));
    params.next(convertToParamMap({q: 'خطاب'}));
    fixture.componentInstance.text = 'خطاب';
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.search-result').click();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });
});
