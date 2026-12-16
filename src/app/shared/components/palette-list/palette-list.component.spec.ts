import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Palette, ColorGroup } from '../shared-control';
import { PaletteCreateComponent } from '../palette-create/palette-create.component';
import { PaletteEditComponent } from '../palette-edit/palette-edit.component';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { PaletteDeletionDialogComponent } from '../palette-deletion-dialog/palette-deletion-dialog.component';

import { PaletteListComponent } from './palette-list.component';
import { render, checkPresets } from '../component-harness';
describe('PaletteListComponent', () => {
  checkPresets(PaletteListComponent);
  it('AC-4 reports active and inactive palette actions', () => {
    const { component, host, get, update, click, listen } = render(PaletteListComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    update({
      items: [
        { id: 'a', label: 'Bloom', colors: [pink] },
        { id: 'b', label: 'Sea', colors: [blue] },
      ],
      activeId: 'a',
    });
    const actions = listen(component.action);
    expect(get('[aria-current=true]').textContent).toContain('Bloom');
    click('.apply');
    click('.edit');
    click('.delete');
    click('.create');
    expect(actions.mock.calls.flat()).toEqual([
      { kind: 'apply', id: 'b' },
      { kind: 'edit', id: 'a' },
      { kind: 'delete', id: 'a' },
      { kind: 'create' },
    ]);
    update({ items: [] });
    expect(host.querySelectorAll('button').length).toBe(1);
  });
});

@Component({
  imports: [
    PaletteListComponent,
    PaletteCreateComponent,
    PaletteEditComponent,
    ColorPickerComponent,
    PaletteDeletionDialogComponent,
  ],
  template: `
    <app-palette-list
      label="Palettes"
      [items]="items()"
      [activeId]="active()"
      (action)="act($event)"
    />
    @if (creating()) {
      <app-palette-create
        label="Create"
        #editor
        (requestColor)="choosing.set(true)"
        (save)="items.set([...items(), { ...$event, id: 'new' }]); creating.set(false)"
      />
      @if (choosing()) {
        <app-color-picker
          label="Add"
          [groups]="groups"
          (confirm)="editor.addColor($event); choosing.set(false)"
        />
      }
    }
    @if (editing(); as palette) {
      <app-palette-edit
        label="Edit"
        [initial]="palette"
        (save)="items.set([$event]); editing.set(undefined)"
      />
    }
    @if (deleting()) {
      <app-palette-deletion-dialog
        label="Delete?"
        (cancel)="deleting.set(false)"
        (confirm)="items.set([]); deleting.set(false)"
      />
    }
  `,
})
class PaletteHost {
  readonly groups: ColorGroup[] = [
    {
      id: 'base',
      label: 'Blue',
      hex: '#304877',
      shades: [{ id: '1', label: 'Sky', hex: '#89cdff' }],
    },
  ];
  readonly items = signal<Palette[]>([]);
  readonly active = signal('');
  readonly creating = signal(false);
  readonly choosing = signal(false);
  readonly editing = signal<Palette | undefined>(undefined);
  readonly deleting = signal(false);
  act(event: { kind: string; id?: string }) {
    switch (event.kind) {
      case 'create':
        this.creating.set(true);
        break;
      case 'apply':
        this.active.set(event.id ?? '');
        break;
      case 'delete':
        this.deleting.set(true);
        break;
      case 'edit':
        this.editing.set(this.items().find((p) => p.id === event.id));
        break;
    }
  }
}

it('AC-4 integrates all six panels and commits edits only on save', () => {
  const fixture = TestBed.createComponent(PaletteHost);
  fixture.detectChanges();
  const host = fixture.nativeElement as HTMLElement;
  const state = fixture.componentInstance;
  function click(selector: string) {
    host.querySelector<HTMLButtonElement>(selector)!.click();
    fixture.detectChanges();
  }
  click('.create');
  const input = host.querySelector('input')!;
  input.value = 'Sky';
  input.dispatchEvent(new Event('input'));
  click('.add');
  click('.base');
  click('.shade');
  click('.confirm');
  expect(state.items()).toHaveLength(0);
  click('.save');
  click('.apply');
  expect(state.active()).toBe('new');
  expect(state.items()[0].label).toBe('Sky');
  click('.edit');
  click('.remove');
  click('.confirm');
  expect(state.items()[0].colors).toHaveLength(1);
  click('.save');
  expect(state.items()[0].colors).toHaveLength(0);
  click('.delete');
  click('.cancel');
  expect(state.items()).toHaveLength(1);
  click('.delete');
  click('.confirm');
  expect(state.items()).toHaveLength(0);
});
