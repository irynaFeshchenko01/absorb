import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-review-card',
  imports: [],
  templateUrl: './review-card.component.html',
  styleUrl: './review-card.component.scss',
})
export class ReviewCardComponent extends SharedControl {
  readonly description = input('');
  readonly action = output<void>();
  readonly actionLabel = input('');
}
