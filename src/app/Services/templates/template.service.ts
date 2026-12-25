import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import baseUrl from '../../url';
import {TemplateFile} from '../../Models/templates/template-file';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private readonly url = `${baseUrl}/templates`;

  constructor(private http: HttpClient) {
  }

  list(): Observable<TemplateFile[]> {
    return this.http.get<TemplateFile[]>(this.url);
  }

  create(name: string, description: string, file: File): Observable<TemplateFile> {
    return this.http.post<TemplateFile>(this.url, this.body(name, description, file));
  }

  /** Without a file, the current one is kept. */
  update(id: number, name: string, description: string, file: File | null): Observable<TemplateFile> {
    return this.http.put<TemplateFile>(`${this.url}/${id}`, this.body(name, description, file));
  }

  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  download(id: number): Observable<Blob> {
    return this.http.get(`${this.url}/${id}/download`, {responseType: 'blob'});
  }

  private body(name: string, description: string, file: File | null): FormData {
    const data = new FormData();
    data.append('name', name);
    data.append('description', description);
    if (file) {
      data.append('file', file);
    }
    return data;
  }
}
