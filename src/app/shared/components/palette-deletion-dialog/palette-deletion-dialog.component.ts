import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-palette-deletion-dialog',
  imports: [ConfirmationDialogComponent],
  templateUrl: './palette-deletion-dialog.component.html',
  styleUrl: './palette-deletion-dialog.component.scss',
})
export class PaletteDeletionDialogComponent extends SharedControl {
  readonly confirm = output<void>();
  readonly cancel = output<void>();
  readonly fallback = input('');
}
