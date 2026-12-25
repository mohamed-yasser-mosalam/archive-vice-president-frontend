import {Component, OnInit} from '@angular/core';
import {TemplateFile} from '../../../Models/templates/template-file';
import {TemplateService} from '../../../Services/templates/template.service';
import {AlertService} from '../../../Services/alert/alert.service';
import {
  attachmentKind, extensionOf, formatSize, KIND_BADGES, MAX_ATTACHMENT_SIZE_MB, validateAttachment
} from '../../../Services/attachments/attachment-types';

const EXTENSIONS = ['doc', 'docx', 'pdf', 'xls', 'xlsx'];

@Component({
  selector: 'app-templates',
  templateUrl: './templates.component.html',
  styleUrls: ['./templates.component.css']
})
export class TemplatesComponent implements OnInit {
  templates: TemplateFile[] = [];
  query = '';
  busy = false;
  loaded = false;

  formOpen = false;
  /** The template being edited, or null when adding a new one. */
  editing: TemplateFile | null = null;
  name = '';
  description = '';
  file: File | null = null;
  fileError = '';

  readonly accept = EXTENSIONS.map(e => '.' + e).join(',');
  readonly maxSizeMb = MAX_ATTACHMENT_SIZE_MB;
  readonly badges = KIND_BADGES;
  readonly kind = attachmentKind;
  readonly size = formatSize;

  constructor(private service: TemplateService, private alert: AlertService) {
  }

  ngOnInit(): void {
    this.load();
  }

  get filtered(): TemplateFile[] {
    const q = this.query.trim().toLowerCase();
    return q ? this.templates.filter(t => t.name.toLowerCase().includes(q)) : this.templates;
  }

  get canSave(): boolean {
    return !this.busy && !!this.name.trim() && !this.fileError && (!!this.file || !!this.editing);
  }

  load(): void {
    this.busy = true;
    this.service.list().subscribe({
      next: list => {
        this.templates = list;
        this.busy = false;
        this.loaded = true;
      },
      error: err => this.fail(err)
    });
  }

  openForm(template: TemplateFile | null): void {
    this.editing = template;
    this.name = template?.name ?? '';
    this.description = template?.description ?? '';
    this.file = null;
    this.fileError = '';
    this.formOpen = true;
  }

  closeForm(): void {
    this.formOpen = false;
    this.editing = null;
  }

  onFile(input: HTMLInputElement): void {
    this.file = input.files?.[0] ?? null;
    this.fileError = this.file ? this.check(this.file) : '';
  }

  save(): void {
    if (!this.canSave) {
      return;
    }
    const name = this.name.trim();
    const description = this.description.trim();
    const request = this.editing
      ? this.service.update(this.editing.id, name, description, this.file)
      : this.service.create(name, description, this.file!);
    this.busy = true;
    request.subscribe({
      next: () => {
        this.closeForm();
        this.alert.success('تم حفظ النموذج');
        this.load();
      },
      error: err => this.fail(err)
    });
  }

  async remove(t: TemplateFile): Promise<void> {
    if (!await this.alert.confirm(`هل تريد حذف النموذج «${t.name}» نهائياً؟`)) {
      return;
    }
    this.busy = true;
    this.service.remove(t.id).subscribe({
      next: () => {
        if (this.editing?.id === t.id) {
          this.closeForm();
        }
        this.alert.success('تم حذف النموذج');
        this.load();
      },
      error: err => this.fail(err)
    });
  }

  download(t: TemplateFile): void {
    this.busy = true;
    this.service.download(t.id).subscribe({
      next: blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = t.fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.busy = false;
      },
      error: async err => this.fail(await this.readBlobError(err))
    });
  }

  formatDate(iso: string): string {
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {day: 'numeric', month: 'long', year: 'numeric'})
      .format(new Date(iso));
  }

  private check(file: File): string {
    if (!EXTENSIONS.includes(extensionOf(file.name))) {
      return `«${file.name}»: نوع الملف غير مدعوم. الأنواع المسموح بها: Word (DOC, DOCX) و PDF و Excel (XLS, XLSX)`;
    }
    return validateAttachment(file) ?? '';
  }

  /** Download errors arrive as a Blob because the request asked for one. */
  private async readBlobError(err: any): Promise<any> {
    if (!(err?.error instanceof Blob)) {
      return err;
    }
    try {
      return {error: JSON.parse(await err.error.text())};
    } catch {
      return {};
    }
  }

  private fail(err: any): void {
    this.busy = false;
    this.alert.error(err);
  }
}
