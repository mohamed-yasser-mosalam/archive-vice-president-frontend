import {Component, EventEmitter, Input, Output} from '@angular/core';
import {AlertService} from '../../../Services/alert/alert.service';
import {AttachmentArea, AttachmentService} from '../../../Services/attachments/attachment.service';
import {
  ATTACHMENT_ACCEPT,
  AttachmentKind,
  attachmentKind,
  formatSize,
  KIND_BADGES,
  MAX_ATTACHMENT_SIZE_MB,
  validateAttachment
} from '../../../Services/attachments/attachment-types';

/** File picker + "save attachments" button used on every record page that accepts attachments. */
@Component({
  selector: 'app-attachment-upload',
  templateUrl: './attachment-upload.component.html'
})
export class AttachmentUploadComponent {
  @Input({required: true}) recordId: number;
  @Input({required: true}) area: AttachmentArea;
  @Output() uploaded = new EventEmitter<string[]>();

  readonly accept = ATTACHMENT_ACCEPT;
  readonly maxSizeMb = MAX_ATTACHMENT_SIZE_MB;
  readonly formatSize = formatSize;
  readonly badges = KIND_BADGES;

  files: File[] = [];
  errors: string[] = [];
  uploading = false;

  constructor(private attachments: AttachmentService, private alert: AlertService) {
  }

  kind(file: File): AttachmentKind {
    return attachmentKind(file.name);
  }

  onSelect(input: HTMLInputElement): void {
    this.errors = [];
    for (const file of Array.from(input.files ?? [])) {
      const error = validateAttachment(file);
      if (error) {
        this.errors.push(error);
      } else if (!this.files.some(f => f.name === file.name && f.size === file.size)) {
        this.files.push(file);
      }
    }
    input.value = '';
  }

  remove(index: number): void {
    this.files.splice(index, 1);
  }

  upload(): void {
    if (!this.files.length || this.uploading || this.recordId == null) {
      return;
    }
    this.uploading = true;
    this.attachments.upload(this.recordId, this.area, this.files).subscribe({
      next: names => {
        this.uploading = false;
        this.files = [];
        this.errors = [];
        this.uploaded.emit(names);
      },
      error: err => {
        this.uploading = false;
        this.alert.error(err);
      }
    });
  }
}
