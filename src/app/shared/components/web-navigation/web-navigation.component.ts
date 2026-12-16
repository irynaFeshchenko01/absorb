import { Component, input, model } from '@angular/core';
import { SharedControl, Choice } from '../shared-control';

@Component({
  selector: 'app-web-navigation',
  imports: [],
  templateUrl: './web-navigation.component.html',
  styleUrl: './web-navigation.component.scss',
})
export class WebNavigationComponent extends SharedControl {
  readonly items = input<readonly Choice[]>([]);
  readonly value = model('');
}
