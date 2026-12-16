import { Component, input, model } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-checkbox',
  imports: [],
  templateUrl: './checkbox.component.html',
  styleUrl: './checkbox.component.scss',
})
export class CheckboxComponent extends SharedControl {
  readonly checked = model(false);
  readonly description = input('');
}
