import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { it, expect, vi } from 'vitest';
import { SharedControl } from './shared-control';

export function render<T extends SharedControl>(type: Type<T>) {
  const fixture = TestBed.createComponent(type);
  const host = fixture.nativeElement as HTMLElement;
  const component = fixture.componentInstance;
  function update(values: Record<string, unknown> = {}) {
    for (const [key, value] of Object.entries(values)) fixture.componentRef.setInput(key, value);
    fixture.detectChanges();
  }
  function get(selector: string) {
    const element = host.querySelector<HTMLElement>(selector);
    if (!element) throw Error('Missing ' + selector);
    return element;
  }
  function click(selector = 'button') {
    get(selector).click();
    update();
  }
  function listen<V>(event: { subscribe: (fn: (value: V) => void) => unknown }) {
    const spy = vi.fn();
    event.subscribe(spy);
    return spy;
  }
  update({ label: 'Study' });
  return { component, host, get, click, listen, update };
}

export function checkPresets<T extends SharedControl>(type: Type<T>) {
  it('AC-6 reflects host language and identifies native interactive elements', () => {
    const { host, update } = render(type);
    expect(host.lang).toBe('en');
    update({ language: 'uk' });
    expect(host.lang).toBe('uk');
    for (const control of host.querySelectorAll('button,input:not([hidden]),select')) {
      const label =
        control.getAttribute('aria-label') ||
        control.closest('label')?.textContent ||
        control.textContent;
      expect(label?.trim()).toBeTruthy();
    }
  });
  it('AC-2, AC-5 renders the default and every preset with updated localized content', () => {
    const { host, update } = render(type);
    expect(host.dataset['size']).toBe('medium');
    for (const size of ['small', 'medium', 'large']) {
      update({ size, label: 'Навчальний матеріал', language: 'uk' });
      expect(host.dataset['size']).toBe(size);
      expect(
        host.textContent +
          Array.from(host.querySelectorAll('[aria-label]'), (e) =>
            e.getAttribute('aria-label'),
          ).join(''),
      ).toContain('Навчальний матеріал');
    }
  });
}
