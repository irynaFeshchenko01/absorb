import { ToggleRowComponent } from './toggle-row.component';
import { render, checkPresets } from '../component-harness';
describe('ToggleRowComponent', () => {
  checkPresets(ToggleRowComponent);
  it('AC-3 toggles and ignores disabled clicks', () => {
    const { component, get, update, click, listen } = render(ToggleRowComponent);
    const change = listen(component.checked);
    const box = get('input') as HTMLInputElement;
    expect(box.checked).toBe(false);
    click('input');
    expect(change).toHaveBeenCalledWith(true);
    update({ size: 'large', disabled: true });
    click('input');
    expect(box.checked).toBe(true);
    expect(change).toHaveBeenCalledTimes(1);
    update({ checked: false });
    expect(box.checked).toBe(false);
  });
});
