import { Component, input, linkedSignal } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-flashcard',
  imports: [],
  templateUrl: './flashcard.component.html',
  styleUrl: './flashcard.component.scss',
})
export class FlashcardComponent extends SharedControl {
  readonly cardId = input('');
  readonly answer = input('');
  readonly revealed = linkedSignal({
    source: () => [this.cardId(), this.label(), this.answer()],
    computation: () => false,
  });
}
