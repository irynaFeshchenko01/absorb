import { Component, input, model } from '@angular/core';
import { SharedControl, Palette } from '../shared-control';

@Component({
  selector: 'app-palette-picker',
  imports: [],
  templateUrl: './palette-picker.component.html',
  styleUrl: './palette-picker.component.scss',
})
export class PalettePickerComponent extends SharedControl {
  readonly items = input<readonly Palette[]>([]);
  readonly value = model('');
}
