import { QuizOptionComponent } from './quiz-option.component';
import { render, checkPresets } from '../component-harness';
describe('QuizOptionComponent', () => {
  checkPresets(QuizOptionComponent);
  it('AC-1, AC-3 displays four states and reports choice', () => {
    const { component, get, update, click, listen } = render(QuizOptionComponent);
    const choice = listen(component.action);
    update({ itemId: 'q' });
    click();
    expect(choice).toHaveBeenCalledExactlyOnceWith('q');
    for (const state of ['default', 'selected', 'correct', 'retry']) {
      update({ state });
      expect(get('button').dataset['state']).toBe(state);
      if (state === 'correct' || state === 'retry')
        expect(get('button').textContent).toContain(state === 'correct' ? 'Correct' : 'Try again');
    }
    update({ disabled: true });
    click();
    expect(choice).toHaveBeenCalledTimes(1);
  });
});
