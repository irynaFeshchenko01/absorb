import { PaletteDeletionDialogComponent } from './palette-deletion-dialog.component';
import { render, checkPresets } from '../component-harness';
describe('PaletteDeletionDialogComponent', () => {
  checkPresets(PaletteDeletionDialogComponent);
  it('AC-4, AC-6 cancels safely and distinguishes confirmation', () => {
    const { component, get, click, listen } = render(PaletteDeletionDialogComponent);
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
  it('AC-4 explains fallback only for the active palette', () => {
    const { host, update } = render(PaletteDeletionDialogComponent);
    update({ fallback: 'Lagoon' });
    expect(host.textContent).toContain('Lagoon');
    expect(host.textContent).toContain('excluded');
    update({ fallback: '' });
    expect(host.textContent).not.toContain('Lagoon');
  });
});
