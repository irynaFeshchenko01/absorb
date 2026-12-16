import { Component, input, output, signal } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-source-upload',
  imports: [],
  templateUrl: './source-upload.component.html',
  styleUrl: './source-upload.component.scss',
})
export class SourceUploadComponent extends SharedControl {
  readonly selected = output<File>();
  readonly invalid = signal(false);
  choose(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    input.value = '';
    this.invalid.set(!['image/jpeg', 'image/png', 'application/pdf'].includes(file.type));
    if (!this.invalid()) this.selected.emit(file);
  }
}
