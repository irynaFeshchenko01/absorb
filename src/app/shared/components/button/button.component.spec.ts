import { ButtonComponent } from './button.component';
import { render, checkPresets } from '../component-harness';
describe('ButtonComponent', () => {
  checkPresets(ButtonComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(ButtonComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-1 displays both emphasis levels and optional icon', () => {
    const { get, update } = render(ButtonComponent);
    expect(get('button').classList.contains('primary')).toBe(true);
    update({ variant: 'secondary', icon: '+' });
    expect(get('button').classList.contains('primary')).toBe(false);
    expect(get('button').textContent).toContain('+');
  });
});
