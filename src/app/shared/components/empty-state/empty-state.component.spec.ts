import { EmptyStateComponent } from './empty-state.component';
import { render, checkPresets } from '../component-harness';
describe('EmptyStateComponent', () => {
  checkPresets(EmptyStateComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(EmptyStateComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-1 updates explanation and heading', () => {
    const { host, update } = render(EmptyStateComponent);
    update({ description: 'Details', label: 'Read' });
    expect(host.textContent).toContain('Details');
    expect(host.textContent).toContain('Read');
    update({ description: '' });
    expect(host.textContent).not.toContain('Details');
  });
});
