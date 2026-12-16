import { AppComponent } from './app.component';
import { TestBed } from '@angular/core/testing';

describe('App', () => {
  it('should create the app', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });

  it('AC-1 renders an empty routing outlet', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('router-outlet')).toBeTruthy();
    expect(root.textContent?.trim()).toBe('');
  });
});
