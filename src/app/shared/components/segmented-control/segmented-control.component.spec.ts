import { SegmentedControlComponent } from './segmented-control.component';
import { render, checkPresets } from '../component-harness';
describe('SegmentedControlComponent', () => {
  checkPresets(SegmentedControlComponent);
  it('AC-3, AC-6 selects exactly one enabled item', () => {
    const { component, host, update, click, listen } = render(SegmentedControlComponent);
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
