import { SliderComponent } from './slider.component';
import { render, checkPresets } from '../component-harness';
describe('SliderComponent', () => {
  checkPresets(SliderComponent);
  it('AC-3 updates values and accepts external changes', () => {
    const { component, get, update, listen } = render(SliderComponent);
    update({ label: 'Test', value: 2 });
    const field = get('input') as HTMLInputElement;
    const change = listen(component.value);
    field.value = '5';
    field.dispatchEvent(new Event('input'));
    update({ size: 'small' });
    expect(change).toHaveBeenCalledExactlyOnceWith(5);
    update({ disabled: true });
    expect(field.disabled).toBe(true);
  });
  it('AC-3 constrains the native range', () => {
    const { get, update } = render(SliderComponent);
    update({ min: 2, max: 10, step: 2, value: 99 });
    const input = get('input') as HTMLInputElement;
    expect(input.value).toBe('10');
    expect(input.step).toBe('2');
    expect(input.min).toBe('2');
  });
});
