import { DropdownComponent } from './dropdown.component';
import { render, checkPresets } from '../component-harness';
describe('DropdownComponent', () => {
  checkPresets(DropdownComponent);
  it('AC-3 updates values and accepts external changes', () => {
    const { component, get, update, listen } = render(DropdownComponent);
    update({
      label: 'Test',
      items: [
        { id: 'a', label: 'A' },
        { id: 'b', label: 'B' },
      ],
      value: 'a',
    });
    const field = get('select') as HTMLInputElement;
    const change = listen(component.value);
    field.value = 'b';
    field.dispatchEvent(new Event('change'));
    update({ size: 'small' });
    expect(change).toHaveBeenCalledExactlyOnceWith('b');
    update({ disabled: true });
    expect(field.disabled).toBe(true);
  });
  it('AC-3 closing without change retains selection', () => {
    const { component, get, update, listen } = render(DropdownComponent);
    update({ items: [{ id: 'a', label: 'A' }], value: 'a' });
    const spy = listen(component.value);
    get('select').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(component.value()).toBe('a');
    expect(spy).not.toHaveBeenCalled();
  });
});

it('AC-3 avoids displaying a selection when a selected option disappears', () => {
  const { get, update } = render(DropdownComponent);
  const field = get('select') as HTMLSelectElement;
  update({
    items: [
      { id: 'a', label: 'First' },
      { id: 'b', label: 'Second' },
    ],
    value: 'a',
  });
  expect(field.value).toBe('a');
  update({ items: [{ id: 'b', label: 'Second' }] });
  expect(field.value).toBe('');
});
