import { Component } from '@angular/core';
import { FileService } from '../../../services/file.service';
import { saveAs } from 'file-saver';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-compress',
  templateUrl: './compress.component.html',
  imports: [
    FormsModule
  ],
  styleUrls: ['./compress.component.scss']
})
export class CompressComponent {
  fileId!: string;
  level: number = 50;

  constructor(private fileService: FileService) {}

  compress() {
    if (!this.fileId) return;
    this.fileService.compressFile(this.fileId, this.level).subscribe((res: any) => {
      console.log('Compressed:', res);
      if (res.fileUrl) saveAs(res.fileUrl, `compressed-${this.fileId}.pdf`);
    });
  }
}
