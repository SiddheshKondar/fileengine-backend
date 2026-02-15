// app.routes.ts
import { Routes } from '@angular/router';
import { UploadComponent } from './modules/file/upload/upload.component';
import { CompressComponent } from './modules/file/compress/compress.component';
import { ResizeComponent } from './modules/file/resize/resize.component';
import { SplitComponent } from './modules/file/split/split.component';
import { MergeComponent } from './modules/file/merge/merge.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'upload', pathMatch: 'full' },
  { path: 'upload', component: UploadComponent },
  { path: 'compress', component: CompressComponent },
  { path: 'resize', component: ResizeComponent },
  { path: 'split', component: SplitComponent },
  { path: 'merge', component: MergeComponent },
];
