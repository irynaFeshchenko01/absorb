import { Component } from '@angular/core';
import { PaletteEditor } from '../palette-editor';
import { TextFieldComponent } from '../text-field/text-field.component';
import { ColorRemovalDialogComponent } from '../color-removal-dialog/color-removal-dialog.component';

@Component({
  selector: 'app-palette-edit',
  imports: [TextFieldComponent, ColorRemovalDialogComponent],
  templateUrl: './palette-edit.component.html',
  styleUrl: './palette-edit.component.scss',
})
export class PaletteEditComponent extends PaletteEditor {}
