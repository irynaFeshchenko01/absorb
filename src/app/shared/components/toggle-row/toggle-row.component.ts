import { Component, input, model } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-toggle-row',
  imports: [],
  templateUrl: './toggle-row.component.html',
  styleUrl: './toggle-row.component.scss',
})
export class ToggleRowComponent extends SharedControl {
  readonly checked = model(false);
  readonly description = input('');
}
