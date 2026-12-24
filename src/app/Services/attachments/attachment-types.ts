export type AttachmentKind = 'image' | 'pdf' | 'word' | 'excel';

/** Must match spring.servlet.multipart.max-file-size on the backend. */
export const MAX_ATTACHMENT_SIZE_MB = 10;

const KIND_BY_EXTENSION: Record<string, AttachmentKind> = {
  png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', bmp: 'image', webp: 'image',
  pdf: 'pdf',
  doc: 'word', docx: 'word',
  xls: 'excel', xlsx: 'excel'
};

export const ATTACHMENT_ACCEPT = Object.keys(KIND_BY_EXTENSION).map(ext => '.' + ext).join(',');

export const KIND_BADGES: Record<AttachmentKind, string> = {
  image: 'IMG',
  pdf: 'PDF',
  word: 'DOC',
  excel: 'XLS'
};

export function extensionOf(name: string): string {
  const base = baseName(name);
  const dot = base.lastIndexOf('.');
  return dot > 0 ? base.slice(dot + 1).toLowerCase() : '';
}

/**
 * Records created before other formats were allowed only hold images, some without a
 * recognisable extension, so anything unknown is shown as an image.
 */
export function attachmentKind(name: string): AttachmentKind {
  return KIND_BY_EXTENSION[extensionOf(name)] ?? 'image';
}

/** Stored paths look like `images\imports\12-scan.pdf`; the `12-` prefix is the record id added on upload. */
export function displayName(path: string): string {
  return baseName(path).replace(/^\d+-/, '');
}

export function formatSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** @return an error message, or null when the file can be uploaded */
export function validateAttachment(file: File): string | null {
  if (!(extensionOf(file.name) in KIND_BY_EXTENSION)) {
    return `«${file.name}»: نوع الملف غير مدعوم. الأنواع المسموح بها: الصور (PNG, JPG, JPEG, GIF, BMP, WEBP) و PDF و Word (DOC, DOCX) و Excel (XLS, XLSX)`;
  }
  if (file.size === 0) {
    return `«${file.name}»: الملف فارغ`;
  }
  if (file.size > MAX_ATTACHMENT_SIZE_MB * 1024 * 1024) {
    return `«${file.name}»: حجم الملف (${formatSize(file.size)}) أكبر من الحد المسموح به (${MAX_ATTACHMENT_SIZE_MB} ميجابايت)`;
  }
  return null;
}

function baseName(path: string): string {
  return path.split(/[\\/]/).pop() ?? path;
}
