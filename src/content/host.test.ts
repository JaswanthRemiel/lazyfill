import { beforeAll, describe, expect, it, vi } from 'vitest';
import { handleToggle, initHost } from './host';

const panel = () => document.getElementById('lazyfill-panel');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

beforeAll(() => {
  vi.stubGlobal('chrome', { runtime: { getURL: (p: string) => `chrome-extension://x/${p}`, sendMessage: () => Promise.resolve() } });
  initHost();
});

describe('panel host', () => {
  it('puts the panel back when the page re-renders and deletes it (React apps hydrating the whole document)', async () => {
    handleToggle();
    expect(panel()).not.toBeNull();
    panel()!.remove(); // what a whole-document hydration does to nodes it did not render
    await sleep(500); // the DOM change triggers the debounced check
    expect(panel()).not.toBeNull();
    expect(panel()!.style.display).not.toBe('none');
  });

  it('the toolbar button still hides and shows the live panel afterwards', () => {
    handleToggle();
    expect(panel()!.style.display).toBe('none');
    handleToggle();
    expect(panel()!.style.display).toBe('block');
  });

  it('a panel the user closed stays closed when the page re-renders', async () => {
    handleToggle(); // close
    panel()!.remove();
    await sleep(500);
    expect(panel()).toBeNull();
    handleToggle(); // and the toolbar button can still open a fresh one
    expect(panel()).not.toBeNull();
  });
});
