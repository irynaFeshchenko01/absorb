import { PalettePickerComponent } from './palette-picker.component';
import { render, checkPresets } from '../component-harness';
describe('PalettePickerComponent', () => {
  checkPresets(PalettePickerComponent);
  it('AC-3, AC-6 selects exactly one enabled item', () => {
    const { component, host, update, click, listen } = render(PalettePickerComponent);
    const items = [
      { id: 'one', label: 'One', colors: [] },
      { id: 'two', label: 'Two', colors: [] },
    ];
    update({ items, value: 'one' });
    const change = listen(component.value);
    click('button:last-child');
    expect(change).toHaveBeenCalledExactlyOnceWith('two');
    expect(host.querySelectorAll('[aria-pressed=true],[aria-current=page]').length).toBe(1);
    update({ disabled: true });
    click();
    expect(change).toHaveBeenCalledTimes(1);
    update({ items: [] });
    expect(host.querySelector('button')).toBeNull();
  });
});

it('AC-1 renders the colors for each palette', () => {
  const { get, update } = render(PalettePickerComponent);
  update({
    items: [{ id: 'a', label: 'Bloom', colors: [{ id: 'c', label: 'Blue', hex: '#0000ff' }] }],
  });
  expect(get('.swatch').style.backgroundColor).toBe('rgb(0, 0, 255)');
});
