import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  selectedFile: File | null = null;
  processedFileUrl: string | null = null;

  // Base URL for backend API - adjust if needed
  private readonly apiBase = '/api';

  constructor(private http: HttpClient) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  /**
   * Upload the currently selected file to the backend.
   * Expects the backend POST /api/upload to return JSON like: { url: string }
   */
  uploadFile() {
    console.log('Uploading:', this.selectedFile);
    if (!this.selectedFile) {
      console.warn('No file selected for upload');
      return;
    }

    const form = new FormData();
    form.append('file', this.selectedFile);

    this.http.post<{ url?: string }>(`${this.apiBase}/upload`, form).subscribe({
      next: (res) => {
        if (res && res.url) {
          this.revokeProcessedUrlIfBlob();
          this.processedFileUrl = res.url;
          console.log('Upload successful, file url:', this.processedFileUrl);
        } else {
          console.warn('Upload response did not include a URL, response:', res);
        }
      },
      error: (err) => {
        console.error('Upload failed:', err);
        alert('File upload failed. See console for details.');
      }
    });
  }

  /**
   * Send the selected PDF to the backend to compress.
   * Expects backend POST /api/pdf/compress to return application/pdf blob.
   */
  compressPDF() {
    console.log('Compress PDF');
    if (!this.selectedFile || !this.isPDF()) {
      console.warn('compressPDF requires a selected PDF file');
      return;
    }

    const form = new FormData();
    form.append('file', this.selectedFile);

    this.http.post(`${this.apiBase}/pdf/compress`, form, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        this.revokeProcessedUrlIfBlob();
        this.processedFileUrl = URL.createObjectURL(blob);
        console.log('Received compressed PDF blob, object URL set.');
      },
      error: (err) => {
        console.error('Compress PDF failed:', err);
        alert('PDF compression failed. See console for details.');
      }
    });
  }

  /**
   * Send the selected PDF to the backend to resize.
   * Expects backend POST /api/pdf/resize to return application/pdf blob.
   * Optionally you can extend to pass width/height parameters.
   */
  resizePDF() {
    console.log('Resize PDF');
    if (!this.selectedFile || !this.isPDF()) {
      console.warn('resizePDF requires a selected PDF file');
      return;
    }

    const form = new FormData();
    form.append('file', this.selectedFile);
    // Example: form.append('width', '800'); // add parameters if backend supports them

    this.http.post(`${this.apiBase}/pdf/resize`, form, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        this.revokeProcessedUrlIfBlob();
        this.processedFileUrl = URL.createObjectURL(blob);
        console.log('Received resized PDF blob, object URL set.');
      },
      error: (err) => {
        console.error('Resize PDF failed:', err);
        alert('PDF resize failed. See console for details.');
      }
    });
  }

  /**
   * Send the selected image to the backend to resize.
   * Expects backend POST /api/image/resize to return an image blob (image/png/jpg).
   */
  resizeImage() {
    console.log('Resize Image');
    if (!this.selectedFile || !this.isImage()) {
      console.warn('resizeImage requires a selected image file');
      return;
    }

    const form = new FormData();
    form.append('file', this.selectedFile);
    // Example: form.append('width', '800'); form.append('height', '600');

    this.http.post(`${this.apiBase}/image/resize`, form, { responseType: 'blob' }).subscribe({
      next: (blob) => {
        this.revokeProcessedUrlIfBlob();
        this.processedFileUrl = URL.createObjectURL(blob);
        console.log('Received resized image blob, object URL set.');
      },
      error: (err) => {
        console.error('Resize image failed:', err);
        alert('Image resize failed. See console for details.');
      }
    });
  }

  isPDF(): boolean {
    return this.selectedFile?.type === 'application/pdf';
  }

  isImage(): boolean {
    return this.selectedFile?.type.startsWith('image/') ?? false;
  }

  /**
   * Revoke the previous processedFileUrl if it is a blob created by URL.createObjectURL.
   */
  private revokeProcessedUrlIfBlob() {
    if (this.processedFileUrl && this.processedFileUrl.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(this.processedFileUrl);
      } catch (e) {
        // ignore
      }
    }
  }
}
