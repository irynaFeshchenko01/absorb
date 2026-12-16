import { StepProgressComponent } from './step-progress.component';
import { render, checkPresets } from '../component-harness';
describe('StepProgressComponent', () => {
  checkPresets(StepProgressComponent);
  it('AC-1, AC-6 bounds progress and handles zero steps', () => {
    const { component, host, get, update } = render(StepProgressComponent);
    update({ current: 2, total: 5 });
    expect(get('[role=progressbar]').getAttribute('aria-valuenow')).toBe('2');
    expect(host.querySelectorAll('.filled').length).toBe(2);
    update({ current: 8 });
    expect(component.completed()).toBe(5);
    update({ total: 0 });
    expect(host.querySelector('[role=progressbar]')).toBeNull();
  });
});

it('AC-1 handles long sessions and negative values', () => {
  const { get, update, host } = render(StepProgressComponent);
  update({ total: 500, current: 250 });
  expect(host.querySelectorAll('.filled')).toHaveLength(50);
  expect(get('[role=progressbar]').getAttribute('aria-valuemax')).toBe('500');
  update({ current: -1 });
  expect(get('[role=progressbar]').getAttribute('aria-valuenow')).toBe('0');
});
