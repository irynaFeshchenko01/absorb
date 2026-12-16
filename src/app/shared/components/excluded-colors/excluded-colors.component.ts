import { Component, input, model } from '@angular/core';
import { SharedControl, Color } from '../shared-control';

@Component({
  selector: 'app-excluded-colors',
  imports: [],
  templateUrl: './excluded-colors.component.html',
  styleUrl: './excluded-colors.component.scss',
})
export class ExcludedColorsComponent extends SharedControl {
  readonly colors = input<readonly Color[]>([]);
  readonly value = model<readonly string[]>([]);
  toggle(id: string) {
    this.value.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }
}
