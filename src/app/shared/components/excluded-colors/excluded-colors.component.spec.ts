import { ExcludedColorsComponent } from './excluded-colors.component';
import { render, checkPresets } from '../component-harness';
describe('ExcludedColorsComponent', () => {
  checkPresets(ExcludedColorsComponent);
  it('AC-3 selects multiple colors without mutating inputs', () => {
    const { component, update, click } = render(ExcludedColorsComponent);
    const blue = { id: 'b', label: 'Blue', hex: '#1366dd' },
      pink = { id: 'p', label: 'Pink', hex: '#ee1188' };
    const ids = ['b'];
    update({ colors: [blue, pink], value: ids });
    click('button:last-child');
    expect(component.value()).toEqual(['b', 'p']);
    click();
    expect(component.value()).toEqual(['p']);
    expect(ids).toEqual(['b']);
    update({ disabled: true });
    click();
    expect(component.value()).toEqual(['p']);
  });
});
