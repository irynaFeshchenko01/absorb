import { Component, input, output } from '@angular/core';
import { SharedControl, Color } from '../shared-control';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-color-removal-dialog',
  imports: [ConfirmationDialogComponent],
  templateUrl: './color-removal-dialog.component.html',
  styleUrl: './color-removal-dialog.component.scss',
})
export class ColorRemovalDialogComponent extends SharedControl {
  readonly confirm = output<void>();
  readonly cancel = output<void>();
  readonly color = input<Color>();
}
