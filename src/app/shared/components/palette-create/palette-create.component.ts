import { Component } from '@angular/core';
import { PaletteEditor } from '../palette-editor';
import { TextFieldComponent } from '../text-field/text-field.component';
import { ColorRemovalDialogComponent } from '../color-removal-dialog/color-removal-dialog.component';

@Component({
  selector: 'app-palette-create',
  imports: [TextFieldComponent, ColorRemovalDialogComponent],
  templateUrl: './palette-create.component.html',
  styleUrl: './palette-create.component.scss',
})
export class PaletteCreateComponent extends PaletteEditor {}
