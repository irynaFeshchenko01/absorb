import { KeyIdeaCardComponent } from './key-idea-card.component';
import { render, checkPresets } from '../component-harness';
describe('KeyIdeaCardComponent', () => {
  checkPresets(KeyIdeaCardComponent);
  it('AC-1 updates explanation and heading', () => {
    const { host, update } = render(KeyIdeaCardComponent);
    update({ description: 'Details', label: 'Read' });
    expect(host.textContent).toContain('Details');
    expect(host.textContent).toContain('Read');
    update({ description: '' });
    expect(host.textContent).not.toContain('Details');
  });
});
