import { ReviewDifficultyComponent } from './review-difficulty.component';
import { render, checkPresets } from '../component-harness';
describe('ReviewDifficultyComponent', () => {
  checkPresets(ReviewDifficultyComponent);
  it('AC-3, AC-6 selects exactly one enabled item', () => {
    const { component, host, update, click, listen } = render(ReviewDifficultyComponent);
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
  it('AC-1 offers all ratings', () => {
    const { host } = render(ReviewDifficultyComponent);
    expect([...host.querySelectorAll('button')].map((b) => b.textContent?.trim())).toEqual([
      'Again',
      'Hard',
      'Good',
      'Easy',
    ]);
  });
});
