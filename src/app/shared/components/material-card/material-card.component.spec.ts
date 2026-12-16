import { MaterialCardComponent } from './material-card.component';
import { render, checkPresets } from '../component-harness';
describe('MaterialCardComponent', () => {
  checkPresets(MaterialCardComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(MaterialCardComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-3 reports the supplied identifier', () => {
    const { component, update, click, listen } = render(MaterialCardComponent);
    const event = listen(component.action);
    update({ itemId: 'a' });
    click();
    expect(event).toHaveBeenCalledWith('a');
  });
  it('AC-1 shows bounded reading progress', () => {
    const { host, get, update } = render(MaterialCardComponent);
    update({ progress: 120, description: 'Notes' });
    expect(get('progress').getAttribute('value')).toBe('100');
    expect(host.textContent).toContain('Notes');
  });
});
