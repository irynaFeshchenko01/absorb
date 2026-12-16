import { SavedNoticeComponent } from './saved-notice.component';
import { render, checkPresets } from '../component-harness';
describe('SavedNoticeComponent', () => {
  checkPresets(SavedNoticeComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(SavedNoticeComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-6 announces status and names dismissal', () => {
    const { get } = render(SavedNoticeComponent);
    expect(get('[role=status]').textContent).toBeTruthy();
    expect(get('button').getAttribute('aria-label')).toBeTruthy();
  });
});
