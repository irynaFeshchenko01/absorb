import { CheckboxComponent } from './checkbox.component';
import { render, checkPresets } from '../component-harness';
describe('CheckboxComponent', () => {
  checkPresets(CheckboxComponent);
  it('AC-3 toggles and ignores disabled clicks', () => {
    const { component, get, update, click, listen } = render(CheckboxComponent);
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
