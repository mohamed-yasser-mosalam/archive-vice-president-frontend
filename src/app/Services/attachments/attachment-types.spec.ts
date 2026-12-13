import {attachmentKind, displayName, extensionOf, MAX_ATTACHMENT_SIZE_MB, validateAttachment} from './attachment-types';

function file(name: string, size: number): File {
  const f = new File([], name);
  Object.defineProperty(f, 'size', {value: size});
  return f;
}

describe('attachment-types', () => {
  it('detects the kind from stored paths', () => {
    expect(attachmentKind('images\\imports\\12-scan.PNG')).toBe('image');
    expect(attachmentKind('images\\exports\\3-letter.pdf')).toBe('pdf');
    expect(attachmentKind('images\\specials\\4-report.docx')).toBe('word');
    expect(attachmentKind('images\\specials\\4-old.doc')).toBe('word');
    expect(attachmentKind('images\\decisions\\5-grades.xls')).toBe('excel');
    expect(attachmentKind('images\\decisions\\5-grades.xlsx')).toBe('excel');
  });

  it('treats unknown or missing extensions as images, like older records', () => {
    expect(attachmentKind('images\\imports\\12-scan')).toBe('image');
    expect(attachmentKind('images\\imports\\12-scan.tiff')).toBe('image');
  });

  it('shows the original file name without the record id prefix', () => {
    expect(displayName('images\\imports\\12-خطاب وارد.pdf')).toBe('خطاب وارد.pdf');
    expect(displayName('images/imports/12-2024-report.xlsx')).toBe('2024-report.xlsx');
    expect(extensionOf('images\\imports\\12-a.b.DOCX')).toBe('docx');
  });

  it('accepts supported files within the size limit', () => {
    expect(validateAttachment(file('a.jpg', 1000))).toBeNull();
    expect(validateAttachment(file('a.pdf', MAX_ATTACHMENT_SIZE_MB * 1024 * 1024))).toBeNull();
  });

  it('rejects unsupported, empty and oversized files with a message naming the file', () => {
    expect(validateAttachment(file('virus.exe', 10))).toContain('virus.exe');
    expect(validateAttachment(file('page.html', 10))).toContain('غير مدعوم');
    expect(validateAttachment(file('empty.pdf', 0))).toContain('فارغ');
    expect(validateAttachment(file('big.pdf', MAX_ATTACHMENT_SIZE_MB * 1024 * 1024 + 1))).toContain('أكبر من الحد');
  });
});
