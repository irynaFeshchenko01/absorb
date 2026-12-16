import { PaletteCreateComponent } from './palette-create.component';
import { render, checkPresets } from '../component-harness';
describe('PaletteCreateComponent', () => {
  checkPresets(PaletteCreateComponent);
  it('AC-4 retains draft across save errors and restores original on cancel', () => {
    const { component, get, update, click, listen } = render(PaletteCreateComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    const initial = { id: 'a', label: 'Bloom', colors: [blue] };
    update({ initial });
    const save = listen(component.save);
    const cancel = listen(component.cancel);
    const input = get('input') as HTMLInputElement;
    input.value = 'Sea';
    input.dispatchEvent(new Event('input'));
    update();
    component.addColor(pink);
    component.addColor(pink);
    update();
    click('.save');
    expect(save).toHaveBeenCalledExactlyOnceWith({
      ...initial,
      label: 'Sea',
      colors: [blue, pink],
    });
    update({ error: 'Try again', size: 'large' });
    expect(get('[role=alert]').textContent).toContain('Try again');
    expect(input.value).toBe('Sea');
    update({ error: '' });
    click('.save');
    expect(save).toHaveBeenCalledTimes(2);
    click('.cancel');
    expect(cancel).toHaveBeenCalledOnce();
    expect(input.value).toBe('Bloom');
    expect(initial.colors).toEqual([blue]);
    expect(component.draft()).toEqual(initial);
  });
  it('AC-4 requests additions and confirms removal separately from save', () => {
    const { component, update, click, listen } = render(PaletteCreateComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    update({ initial: { id: 'a', label: 'Bloom', colors: [blue, pink] } });
    const save = listen(component.save);
    const add = listen(component.requestColor);
    click('.add');
    expect(add).toHaveBeenCalledOnce();
    click('.remove');
    click('dialog .cancel');
    expect(component.draft().colors).toHaveLength(2);
    click('.remove');
    click('dialog .confirm');
    expect(component.draft().colors).toEqual([pink]);
    expect(save).not.toHaveBeenCalled();
    click('.save');
    expect(save.mock.calls[0][0].colors).toEqual([pink]);
  });
});

it('AC-2, AC-4 propagates presets and discards stale edits when switching palettes', () => {
  const { component, get, update } = render(PaletteCreateComponent);
  update({ size: 'small', language: 'uk', initial: { id: 'a', label: 'A', colors: [] } });
  expect(get('app-text-field').dataset['size']).toBe('small');
  expect(get('.save').textContent).toContain('Зберегти');
  component.rename('temporary');
  update({ initial: { id: 'b', label: 'B', colors: [] }, disabled: true });
  expect(component.draft().label).toBe('B');
  expect((get('.save') as HTMLButtonElement).disabled).toBe(true);
});
