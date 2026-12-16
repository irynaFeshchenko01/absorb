import { Component, computed, input, model } from '@angular/core';
import { SharedControl, Choice } from '../shared-control';

@Component({
  selector: 'app-dropdown',
  imports: [],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent extends SharedControl {
  readonly items = input<readonly Choice[]>([]);
  readonly value = model('');
  readonly hasSelection = computed(() => this.items().some((item) => item.id === this.value()));
}
