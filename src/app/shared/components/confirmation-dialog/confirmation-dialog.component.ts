import {
  Component,
  input,
  output,
  viewChild,
  ElementRef,
  afterNextRender,
  inject,
  DestroyRef,
  DOCUMENT,
} from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent extends SharedControl {
  readonly description = input('');
  readonly cancelLabel = input('');
  readonly confirmLabel = input('');
  readonly cancel = output<void>();
  readonly confirm = output<void>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('modal');
  constructor() {
    super();
    const document = inject(DOCUMENT);
    const trigger = document.activeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const modal = this.dialog().nativeElement;
      modal.showModal?.();
      destroyRef.onDestroy(() => {
        modal.close?.();
        if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
      });
    });
  }
  dismiss(event: Event) {
    event.preventDefault();
    this.cancel.emit();
  }
}
