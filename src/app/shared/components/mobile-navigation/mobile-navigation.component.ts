import { Component, input, model } from '@angular/core';
import { SharedControl, Choice } from '../shared-control';

@Component({
  selector: 'app-mobile-navigation',
  imports: [],
  templateUrl: './mobile-navigation.component.html',
  styleUrl: './mobile-navigation.component.scss',
})
export class MobileNavigationComponent extends SharedControl {
  readonly items = input<readonly Choice[]>([]);
  readonly value = model('');
}
