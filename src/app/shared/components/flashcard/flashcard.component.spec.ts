import { FlashcardComponent } from './flashcard.component';
import { render, checkPresets } from '../component-harness';
describe('FlashcardComponent', () => {
  checkPresets(FlashcardComponent);
  it('AC-3, AC-6 reveals only one side and resets for another card', () => {
    const { host, update, click } = render(FlashcardComponent);
    update({ label: 'Question', answer: 'Answer' });
    expect(host.textContent).not.toContain('Answer');
    click();
    expect(host.textContent).toContain('Answer');
    expect(host.textContent).not.toContain('Question');
    update({ size: 'large' });
    expect(host.textContent).toContain('Answer');
    update({ cardId: 'new' });
    expect(host.textContent).toContain('Question');
    update({ disabled: true });
    click();
    expect(host.textContent).not.toContain('Answer');
  });
});
