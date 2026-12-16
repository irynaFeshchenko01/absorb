import { ConceptNodeComponent } from './concept-node.component';
import { render, checkPresets } from '../component-harness';
describe('ConceptNodeComponent', () => {
  checkPresets(ConceptNodeComponent);
  it('AC-3 emits once and ignores disabled activation', () => {
    const { component, update, click, listen } = render(ConceptNodeComponent);
    const event = listen(component.action);
    update({ disabled: true });
    click();
    expect(event).not.toHaveBeenCalled();
    update({ disabled: false });
    click();
    expect(event).toHaveBeenCalledTimes(1);
  });
  it('AC-3 reports the supplied identifier', () => {
    const { component, update, click, listen } = render(ConceptNodeComponent);
    const event = listen(component.action);
    update({ itemId: 'a' });
    click();
    expect(event).toHaveBeenCalledWith('a');
  });
});
