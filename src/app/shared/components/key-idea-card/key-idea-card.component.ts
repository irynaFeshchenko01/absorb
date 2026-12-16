import { Component, input } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-key-idea-card',
  imports: [],
  templateUrl: './key-idea-card.component.html',
  styleUrl: './key-idea-card.component.scss',
})
export class KeyIdeaCardComponent extends SharedControl {
  readonly description = input('');
}
