import { Component, input, model, computed } from '@angular/core';
import { SharedControl, Choice } from '../shared-control';

@Component({
  selector: 'app-review-difficulty',
  imports: [],
  templateUrl: './review-difficulty.component.html',
  styleUrl: './review-difficulty.component.scss',
})
export class ReviewDifficultyComponent extends SharedControl {
  readonly items = input<readonly Choice[]>();
  readonly ratings = computed(
    () =>
      this.items() ??
      (['again', 'hard', 'good', 'easy'] as const).map((id) => ({ id, label: this.copy()[id] })),
  );
  readonly value = model('');
}
