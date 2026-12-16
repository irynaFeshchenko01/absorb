import { ColorPickerComponent } from './color-picker.component';
import { render, checkPresets } from '../component-harness';
describe('ColorPickerComponent', () => {
  checkPresets(ColorPickerComponent);
  it('AC-4 resets shade on base change and emits only on confirmation', () => {
    const { component, get, update, click, listen } = render(ColorPickerComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    update({
      groups: [
        { ...blue, shades: [blue] },
        { ...pink, shades: [pink] },
      ],
    });
    const event = listen(component.confirm);
    expect((get('.confirm') as HTMLButtonElement).disabled).toBe(true);
    click('.base');
    click('.shade');
    expect(event).not.toHaveBeenCalled();
    click('.base:last-child');
    expect((get('.confirm') as HTMLButtonElement).disabled).toBe(true);
    click('.shade');
    click('.confirm');
    expect(event).toHaveBeenCalledExactlyOnceWith(pink);
    const cancel = listen(component.cancel);
    click('.cancel');
    expect(cancel).toHaveBeenCalledOnce();
    expect(component.shade()).toBeUndefined();
  });
});
