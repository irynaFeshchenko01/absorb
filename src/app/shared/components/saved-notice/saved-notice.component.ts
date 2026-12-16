import { Component, output } from '@angular/core';
import { SharedControl } from '../shared-control';

@Component({
  selector: 'app-saved-notice',
  imports: [],
  templateUrl: './saved-notice.component.html',
  styleUrl: './saved-notice.component.scss',
})
export class SavedNoticeComponent extends SharedControl {
  readonly action = output<void>();
}
