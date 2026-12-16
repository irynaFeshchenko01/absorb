import { Component, input, output } from '@angular/core';
import { SharedControl, Palette } from '../shared-control';

@Component({
  selector: 'app-palette-list',
  imports: [],
  templateUrl: './palette-list.component.html',
  styleUrl: './palette-list.component.scss',
})
export class PaletteListComponent extends SharedControl {
  readonly items = input<readonly Palette[]>([]);
  readonly activeId = input('');
  readonly action = output<
    { kind: 'create' } | { kind: 'edit' | 'delete' | 'apply'; id: string }
  >();
}
