import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-upload-error',
  imports: [],
  templateUrl: './upload-error.component.html',
  styleUrl: './upload-error.component.scss',
})
export class UploadErrorComponent extends SharedControl {
  readonly description = input('');
  readonly action = output<void>();
  readonly actionLabel = input('');
}
