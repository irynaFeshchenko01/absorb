import {
  Directive,
  afterNextRender,
  inject,
  Injector,
  ElementRef,
  viewChild,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { SharedControl, Color, Palette } from './shared-control';
@Directive()
export abstract class PaletteEditor extends SharedControl {
  readonly initial = input<Palette>({ id: '', label: '', colors: [] });
  readonly draft = linkedSignal(this.initial);
  readonly pending = linkedSignal({
    source: this.initial,
    computation: (): Color | undefined => undefined,
  });
  readonly error = input('');
  readonly save = output<Palette>();
  readonly cancel = output<void>();
  readonly requestColor = output<void>();
  rename(label: string) {
    this.draft.update((p) => ({ ...p, label }));
  }
  addColor(color: Color) {
    if (this.disabled() || this.draft().colors.some((c) => c.id === color.id)) return;
    this.draft.update((p) => ({ ...p, colors: [...p.colors, color] }));
  }
  private readonly injector = inject(Injector);
  private readonly addButton = viewChild.required<ElementRef<HTMLButtonElement>>('addButton');
  remove() {
    const color = this.pending();
    if (!color) return;
    this.draft.update((p) => ({ ...p, colors: p.colors.filter((c) => c.id !== color.id) }));
    this.pending.set(undefined);
    afterNextRender(() => this.addButton().nativeElement.focus(), { injector: this.injector });
  }
  reset() {
    this.draft.set(this.initial());
    this.pending.set(undefined);
    this.cancel.emit();
  }
}
