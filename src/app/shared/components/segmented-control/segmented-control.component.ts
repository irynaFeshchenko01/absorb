import { Component, input, model } from '@angular/core';
import { SharedControl, Choice } from '../shared-control';

@Component({
  selector: 'app-segmented-control',
  imports: [],
  templateUrl: './segmented-control.component.html',
  styleUrl: './segmented-control.component.scss',
})
export class SegmentedControlComponent extends SharedControl {
  readonly items = input<readonly Choice[]>([]);
  readonly value = model('');
}
