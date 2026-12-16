import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-quiz-option',
  imports: [],
  templateUrl: './quiz-option.component.html',
  styleUrl: './quiz-option.component.scss',
})
export class QuizOptionComponent extends SharedControl {
  readonly itemId = input('');
  readonly action = output<string>();
  readonly state = input<'default' | 'selected' | 'correct' | 'retry'>('default');
}
