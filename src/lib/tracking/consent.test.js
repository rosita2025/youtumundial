import { test, expect, beforeEach } from 'bun:test';
import { canTrack, saveChoices } from '../consent';

const storage = new Map();
const target = new EventTarget();
globalThis.window = { dispatchEvent: (event) => target.dispatchEvent(event) };
globalThis.localStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
};
Object.defineProperty(globalThis, 'navigator', { value: { globalPrivacyControl: false }, configurable: true });
globalThis.location = { hostname: 'youtumundial.com' };
globalThis.fetch = async () => new Response('h=youtumundial.com\nloc=CA\n');

beforeEach(() => { storage.clear(); navigator.globalPrivacyControl = false; });

test('regional prompt blocks advertising in Canada until accepted', async () => {
  expect(await canTrack('advertising')).toBe(false);
  saveChoices({ advertising: 'granted' });
  expect(await canTrack('advertising')).toBe(true);
});
test('analytics acceptance does not authorize Whop advertising', async () => {
  saveChoices({ analytics: 'granted' });
  expect(await canTrack('advertising')).toBe(false);
});
test('advertising withdrawal overrides previous acceptance immediately', async () => {
  saveChoices({ advertising: 'granted' });
  expect(await canTrack('advertising')).toBe(true);
  saveChoices({ advertising: 'denied' });
  expect(await canTrack('advertising')).toBe(false);
});
test('Global Privacy Control overrides saved advertising acceptance', async () => {
  saveChoices({ advertising: 'granted' });
  navigator.globalPrivacyControl = true;
  expect(await canTrack('advertising')).toBe(false);
});
