import { Component, input, model } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-text-field',
  imports: [],
  templateUrl: './text-field.component.html',
  styleUrl: './text-field.component.scss',
})
export class TextFieldComponent extends SharedControl {
  readonly kind = input<'text' | 'search'>('text');
  readonly value = model('');
  readonly placeholder = input('');
  readonly error = input('');
}
