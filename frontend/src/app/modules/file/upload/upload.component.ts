import { Component } from '@angular/core';
import { FileService } from '../../../services/file.service';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent {
  selectedFile!: File;

  constructor(private fileService: FileService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadFile() {
    if (!this.selectedFile) return;
    this.fileService.uploadFile(this.selectedFile).subscribe((res: any) => {
      console.log('File uploaded:', res);
      if (res.fileUrl) saveAs(res.fileUrl, this.selectedFile.name);
    });
  }
}
