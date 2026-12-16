import { UploadErrorComponent } from './upload-error.component';
import { render, checkPresets } from '../component-harness';
describe('UploadErrorComponent', () => {
  checkPresets(UploadErrorComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(UploadErrorComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-1 updates explanation and heading', () => {
    const { host, update } = render(UploadErrorComponent);
    update({ description: 'Details', label: 'Read' });
    expect(host.textContent).toContain('Details');
    expect(host.textContent).toContain('Read');
    update({ description: '' });
    expect(host.textContent).not.toContain('Details');
  });
  it('AC-6 announces errors', () => {
    const { get } = render(UploadErrorComponent);
    expect(get('[role=alert]').textContent).toBeTruthy();
  });
});
