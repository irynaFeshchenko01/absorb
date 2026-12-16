import { Component, input, output, computed } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-material-card',
  imports: [],
  templateUrl: './material-card.component.html',
  styleUrl: './material-card.component.scss',
})
export class MaterialCardComponent extends SharedControl {
  readonly itemId = input('');
  readonly action = output<string>();
  readonly description = input('');
  readonly progress = input(0);
  readonly percent = computed(() => Math.min(100, Math.max(0, this.progress())));
}
