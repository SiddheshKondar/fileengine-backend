import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileService {
  private baseUrl = '/api/files';

  constructor(private http: HttpClient) { }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

  compressFile(fileId: string, level: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/compress/${fileId}?level=${level}`, {});
  }

  resizeFile(fileId: string, width: number, height: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/resize/${fileId}?width=${width}&height=${height}`, {});
  }

  splitFile(fileId: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/split/${fileId}`, {});
  }

  mergeFiles(fileIds: string[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/merge`, { fileIds });
  }
}
