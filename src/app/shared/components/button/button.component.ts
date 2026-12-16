import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent extends SharedControl {
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly icon = input('');
  readonly action = output<void>();
}
