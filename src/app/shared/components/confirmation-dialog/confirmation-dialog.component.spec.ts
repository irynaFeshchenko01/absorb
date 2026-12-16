import { ConfirmationDialogComponent } from './confirmation-dialog.component';
import { render, checkPresets } from '../component-harness';
describe('ConfirmationDialogComponent', () => {
  checkPresets(ConfirmationDialogComponent);
  it('AC-4, AC-6 cancels safely and distinguishes confirmation', () => {
    const { component, get, click, listen } = render(ConfirmationDialogComponent);
    const cancel = listen(component.cancel);
    const confirm = listen(component.confirm);
    get('dialog').dispatchEvent(new Event('cancel', { cancelable: true }));
    expect(cancel).toHaveBeenCalledOnce();
    expect(confirm).not.toHaveBeenCalled();
    click('.cancel');
    expect(cancel).toHaveBeenCalledTimes(2);
    click('.confirm');
    expect(confirm).toHaveBeenCalledOnce();
    expect(get('dialog').getAttribute('aria-label')).toBe(component.label());
  });
});
