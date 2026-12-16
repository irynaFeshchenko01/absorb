import { Component, input, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-concept-node',
  imports: [],
  templateUrl: './concept-node.component.html',
  styleUrl: './concept-node.component.scss',
})
export class ConceptNodeComponent extends SharedControl {
  readonly itemId = input('');
  readonly action = output<string>();
}
