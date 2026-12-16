import { ColorRemovalDialogComponent } from './color-removal-dialog.component';
import { render, checkPresets } from '../component-harness';
describe('ColorRemovalDialogComponent', () => {
  checkPresets(ColorRemovalDialogComponent);
  it('AC-4, AC-6 cancels safely and distinguishes confirmation', () => {
    const { component, get, click, listen } = render(ColorRemovalDialogComponent);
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
  it('AC-4 identifies the named swatch', () => {
    const { host, update } = render(ColorRemovalDialogComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    update({ color: blue });
    expect(host.textContent).toContain('Blue');
  });
});
