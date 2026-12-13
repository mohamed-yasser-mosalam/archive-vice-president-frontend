import {Component, DoCheck, ElementRef, EventEmitter, HostListener, Input, OnDestroy, Output, ViewChild} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';
import {ActivatedRoute} from '@angular/router';
import {firstValueFrom, Subscription} from 'rxjs';
import {AlertService} from '../../../Services/alert/alert.service';
import {AttachmentService} from '../../../Services/attachments/attachment.service';
import {
  AttachmentKind,
  attachmentKind,
  displayName,
  extensionOf,
  KIND_BADGES
} from '../../../Services/attachments/attachment-types';

interface SheetView {
  name: string;
  columns: string[];
  rows: unknown[][];
  truncated: boolean;
}

/** Larger sheets are cut off to keep the page responsive; the full file is still downloadable. */
const MAX_SHEET_ROWS = 500;
const LOAD_ERROR = 'تعذر عرض هذا الملف داخل التطبيق. يمكنك تنزيله وفتحه على جهازك.';

let nextViewerId = 0;

/** Previews a record's attachments (images, PDF, Word, Excel) with download, print and delete actions. */
@Component({
  selector: 'app-file-viewer',
  templateUrl: './file-viewer.component.html'
})
export class FileViewerComponent implements DoCheck, OnDestroy {
  /** Stored attachment paths as returned by the API, e.g. `images\imports\12-scan.png`. */
  @Input() paths: string[] | null = [];
  /** Permission that shows the delete button; omit for read-only pages. */
  @Input() deletePermission?: string;
  /** Emits the index of the attachment the user confirmed for deletion. */
  @Output() remove = new EventEmitter<number>();

  @ViewChild('docxHost') docxHost?: ElementRef<HTMLElement>;
  @ViewChild('pdfFrame') pdfFrame?: ElementRef<HTMLIFrameElement>;

  readonly printId = `file-viewer-print-${nextViewerId++}`;
  readonly badges = KIND_BADGES;
  readonly maxSheetRows = MAX_SHEET_ROWS;
  readonly loadError = LOAD_ERROR;
  readonly imagePrintStyle = {
    img: {'display': 'block', 'height': '83vh', 'max-width': '100%', 'margin': '0 auto', 'object-fit': 'contain'}
  };

  index = 0;
  expanded = false;
  state: 'loading' | 'ready' | 'error' = 'loading';
  imageUrl = '';
  pdfUrl: SafeResourceUrl | null = null;
  docParagraphs: string[] = [];
  sheets: SheetView[] = [];
  activeSheet = 0;
  downloading = false;

  private loadedPath: string | null = null;
  private objectUrl: string | null = null;
  private request?: Subscription;
  /** Bumped on every load so late results for a previous attachment are dropped. */
  private generation = 0;

  /** Attachment named by the page's ?file= (set by search results), opened once it is in the list. */
  private requestedPath: string | null = null;
  private routeSub: Subscription;

  constructor(private attachments: AttachmentService,
              private alert: AlertService,
              private sanitizer: DomSanitizer,
              route: ActivatedRoute) {
    this.routeSub = route.queryParamMap.subscribe(params => this.requestedPath = params.get('file'));
  }

  get list(): string[] {
    return this.paths ?? [];
  }

  get current(): string {
    return this.list[this.index] ?? '';
  }

  get kind(): AttachmentKind {
    return attachmentKind(this.current);
  }

  get isDocx(): boolean {
    return extensionOf(this.current) === 'docx';
  }

  kindOf(path: string): AttachmentKind {
    return attachmentKind(path);
  }

  nameOf(path: string): string {
    return displayName(path);
  }

  url(path: string): string {
    return this.attachments.url(path);
  }

  /** Pages remove deleted attachments by splicing the array they passed in, so watch the contents, not the reference. */
  ngDoCheck(): void {
    const requested = this.requestedPath ? this.list.indexOf(this.requestedPath) : -1;
    if (requested >= 0) {
      this.index = requested;
      this.requestedPath = null;
    }
    this.index = Math.min(this.index, Math.max(this.list.length - 1, 0));
    if (this.current !== this.loadedPath) {
      this.load();
    }
  }

  ngOnDestroy(): void {
    this.routeSub.unsubscribe();
    this.clear();
    this.setExpanded(false);
  }

  select(index: number): void {
    if (index !== this.index) {
      this.index = index;
      this.load();
    }
  }

  next(): void {
    this.select((this.index + 1) % this.list.length);
  }

  prev(): void {
    this.select((this.index - 1 + this.list.length) % this.list.length);
  }

  setExpanded(expanded: boolean): void {
    this.expanded = expanded;
    document.body.classList.toggle('file-viewer-open', expanded);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.expanded) {
      return;
    }
    if (event.key === 'Escape') {
      this.setExpanded(false);
    } else if (this.list.length > 1 && event.key === 'ArrowLeft') {
      this.next();
    } else if (this.list.length > 1 && event.key === 'ArrowRight') {
      this.prev();
    }
  }

  download(): void {
    if (!this.current || this.downloading) {
      return;
    }
    this.downloading = true;
    this.attachments.download(this.current).subscribe({
      next: () => this.downloading = false,
      error: err => {
        this.downloading = false;
        this.alert.error(err);
      }
    });
  }

  printPdf(): void {
    this.pdfFrame?.nativeElement.contentWindow?.print();
  }

  async confirmRemove(): Promise<void> {
    if (await this.alert.confirm(`هل تريد حذف المرفق «${this.nameOf(this.current)}»؟`)) {
      this.remove.emit(this.index);
    }
  }

  fail(): void {
    this.state = 'error';
  }

  private load(): void {
    this.clear();
    const path = this.current;
    this.loadedPath = path;
    if (!path) {
      return;
    }
    const generation = this.generation;
    this.state = 'loading';
    switch (this.kind) {
      case 'image':
        this.imageUrl = this.attachments.url(path);
        this.state = 'ready';
        break;
      case 'pdf':
        this.request = this.attachments.blob(path).subscribe({
          next: blob => {
            this.objectUrl = URL.createObjectURL(new Blob([blob], {type: 'application/pdf'}));
            this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.objectUrl);
            this.state = 'ready';
          },
          error: () => this.fail()
        });
        break;
      case 'word':
        if (this.isDocx) {
          this.renderDocx(path, generation).catch(() => this.failIfCurrent(generation));
        } else {
          this.request = this.attachments.docText(path).subscribe({
            next: paragraphs => {
              this.docParagraphs = paragraphs;
              this.state = 'ready';
            },
            error: () => this.fail()
          });
        }
        break;
      case 'excel':
        this.renderSheets(path, generation).catch(() => this.failIfCurrent(generation));
        break;
    }
  }

  private async renderDocx(path: string, generation: number): Promise<void> {
    const [blob, docx] = await Promise.all([firstValueFrom(this.attachments.blob(path)), import('docx-preview')]);
    const host = this.docxHost?.nativeElement;
    if (generation !== this.generation || !host) {
      return;
    }
    await docx.renderAsync(blob, host, undefined, {
      className: 'docx',
      inWrapper: true,
      ignoreWidth: true,
      ignoreHeight: true,
      breakPages: true
    });
    if (generation === this.generation) {
      this.state = 'ready';
    }
  }

  private async renderSheets(path: string, generation: number): Promise<void> {
    const [buffer, XLSX] = await Promise.all([
      firstValueFrom(this.attachments.blob(path)).then(blob => blob.arrayBuffer()),
      import('xlsx')
    ]);
    if (generation !== this.generation) {
      return;
    }
    const workbook = XLSX.read(buffer, {type: 'array', sheetRows: MAX_SHEET_ROWS + 1});
    this.sheets = workbook.SheetNames.map(name => {
      const rows = XLSX.utils.sheet_to_json<unknown[]>(workbook.Sheets[name], {header: 1, raw: false, defval: '', blankrows: false});
      const shown = rows.slice(0, MAX_SHEET_ROWS);
      const width = shown.reduce((max, row) => Math.max(max, row.length), 0);
      return {
        name,
        columns: Array.from({length: width}, (_, i) => XLSX.utils.encode_col(i)),
        rows: shown,
        truncated: rows.length > MAX_SHEET_ROWS
      };
    });
    this.activeSheet = 0;
    this.state = 'ready';
  }

  private failIfCurrent(generation: number): void {
    if (generation === this.generation) {
      this.fail();
    }
  }

  private clear(): void {
    this.generation++;
    this.request?.unsubscribe();
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
    this.imageUrl = '';
    this.pdfUrl = null;
    this.docParagraphs = [];
    this.sheets = [];
    if (this.docxHost) {
      this.docxHost.nativeElement.innerHTML = '';
    }
  }
}
