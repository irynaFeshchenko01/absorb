import { SourceUploadComponent } from './source-upload.component';
import { render, checkPresets } from '../component-harness';
describe('SourceUploadComponent', () => {
  checkPresets(SourceUploadComponent);
  it('AC-3 handles cancellation, unsupported files and retry', () => {
    const { component, host, get, update, listen } = render(SourceUploadComponent);
    const accepted = listen(component.selected);
    const input = get('input') as HTMLInputElement;
    function choose(...files: File[]) {
      Object.defineProperty(input, 'files', { value: files, configurable: true });
      input.dispatchEvent(new Event('change'));
      update();
    }
    choose();
    choose(new File([], 'a.txt', { type: 'text/plain' }));
    expect(accepted).not.toHaveBeenCalled();
    expect(get('[role=alert]').textContent).toBeTruthy();
    for (const type of ['application/pdf', 'image/png', 'image/jpeg']) {
      const file = new File([], 'a', { type });
      choose(file);
      expect(accepted).toHaveBeenLastCalledWith(file);
    }
    expect(accepted).toHaveBeenCalledTimes(3);
    expect(host.querySelector('[role=alert]')).toBeNull();
    update({ disabled: true });
    expect(input.disabled).toBe(true);
  });
});
