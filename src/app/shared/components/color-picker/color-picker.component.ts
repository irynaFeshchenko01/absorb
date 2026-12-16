import { Component, input, output, linkedSignal } from '@angular/core';
import { SharedControl, Color, ColorGroup } from '../shared-control';

@Component({
  selector: 'app-color-picker',
  imports: [],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.scss',
})
export class ColorPickerComponent extends SharedControl {
  readonly groups = input<readonly ColorGroup[]>([]);
  readonly base = linkedSignal({
    source: this.groups,
    computation: (): ColorGroup | undefined => undefined,
  });
  readonly shade = linkedSignal({
    source: this.base,
    computation: (): Color | undefined => undefined,
  });
  readonly confirm = output<Color>();
  readonly cancel = output<void>();
  reset() {
    this.base.set(undefined);
    this.shade.set(undefined);
    this.cancel.emit();
  }
  submit() {
    const shade = this.shade();
    if (shade) this.confirm.emit(shade);
  }
}
