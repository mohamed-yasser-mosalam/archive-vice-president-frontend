import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import baseUrl from '../../url';
import {displayName} from './attachment-types';

/** The record types the backend stores attachments for (`pathType` on /image endpoints). */
export type AttachmentArea = 'imports' | 'exports' | 'specials' | 'decisions' | 'investigations';

@Injectable({
  providedIn: 'root'
})
export class AttachmentService {
  private readonly base = baseUrl;

  constructor(private http: HttpClient) {
  }

  /** @param path a stored path such as `images\imports\12-scan.png` */
  url(path: string): string {
    return `${this.base}/${path.split(/[\\/]/).map(encodeURIComponent).join('/')}`;
  }

  upload(recordId: number, area: AttachmentArea, files: File[]): Observable<string[]> {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return this.http.post<string[]>(`${this.base}/image/multipleFiles`, formData,
      {params: {id: recordId, pathType: area}});
  }

  blob(path: string): Observable<Blob> {
    return this.http.get(this.url(path), {responseType: 'blob'});
  }

  /** Paragraphs of a legacy .doc file, extracted on the server because browsers cannot read the format. */
  docText(path: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.base}/image/doc-text`, {params: {imagePath: path}});
  }

  download(path: string): Observable<Blob> {
    return this.blob(path).pipe(tap(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = displayName(path);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url));
    }));
  }
}
