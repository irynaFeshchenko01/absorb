import { Component, input, computed } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-step-progress',
  imports: [],
  templateUrl: './step-progress.component.html',
  styleUrl: './step-progress.component.scss',
})
export class StepProgressComponent extends SharedControl {
  readonly current = input(0);
  readonly total = input(0);
  readonly segments = computed(() =>
    this.total() <= 100 ? this.completed() : Math.round((this.completed() * 100) / this.total()),
  );
  readonly steps = computed(() =>
    Array.from(
      { length: Number.isSafeInteger(this.total()) ? Math.min(100, this.total()) : 0 },
      (_, i) => i,
    ),
  );
  readonly completed = computed(() =>
    Math.max(0, Math.min(this.total(), Math.floor(this.current()))),
  );
}
