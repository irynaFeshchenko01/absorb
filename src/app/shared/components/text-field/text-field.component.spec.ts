import { TextFieldComponent } from './text-field.component';
import { render, checkPresets } from '../component-harness';
describe('TextFieldComponent', () => {
  checkPresets(TextFieldComponent);
  it('AC-3 updates values and accepts external changes', () => {
    const { component, get, update, listen } = render(TextFieldComponent);
    update({ label: 'Test', value: 'Old' });
    const field = get('input') as HTMLInputElement;
    const change = listen(component.value);
    field.value = 'New';
    field.dispatchEvent(new Event('input'));
    update({ size: 'small' });
    expect(change).toHaveBeenCalledExactlyOnceWith('New');
    update({ disabled: true });
    expect(field.disabled).toBe(true);
  });
  it('AC-6 links errors and supports search', () => {
    const { host, get, update } = render(TextFieldComponent);
    update({ kind: 'search', error: 'Required', placeholder: 'Find' });
    expect(get('input').getAttribute('type')).toBe('search');
    expect(get('input').getAttribute('aria-invalid')).toBe('true');
    expect(get('[role=alert]').textContent).toContain('Required');
    update({ error: '' });
    expect(host.querySelector('[role=alert]')).toBeNull();
  });
});
