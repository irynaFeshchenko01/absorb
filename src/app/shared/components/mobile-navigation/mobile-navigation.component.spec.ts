import { MobileNavigationComponent } from './mobile-navigation.component';
import { render, checkPresets } from '../component-harness';
describe('MobileNavigationComponent', () => {
  checkPresets(MobileNavigationComponent);
  it('AC-3, AC-6 selects exactly one enabled item', () => {
    const { component, host, update, click, listen } = render(MobileNavigationComponent);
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
  it('AC-1 supports every active destination', () => {
    const { get, update } = render(MobileNavigationComponent);
    const items = [
      'Home',
      'Library',
      'Add material',
      'Study',
      'Mind map',
      'Review',
      'Quiz',
      'Appearance',
    ].map((label) => ({ id: label, label }));
    for (const { id } of items) {
      update({ items, value: id });
      expect(get('[aria-current=page]').textContent).toContain(id);
    }
  });
});
