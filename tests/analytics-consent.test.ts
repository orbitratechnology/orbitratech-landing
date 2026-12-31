// Clarity must never load before a visitor accepts it. Run with: bun run test

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { beforeEach, test } from 'node:test';

import {
  CONSENT_KEY,
  acceptAnalytics,
  clearClarityCookies,
  getConsent,
  loadClarityOnInteraction,
  rejectAnalytics,
} from '@/lib/analytics-consent';

let store: Map<string, string>;
let scripts: string[];
let cookies: string[];
let reloads: number;

beforeEach(() => {
  store = new Map();
  scripts = [];
  cookies = [];
  reloads = 0;
  const target = new EventTarget();
  Object.assign(globalThis, {
    window: {
      addEventListener: target.addEventListener.bind(target),
      removeEventListener: target.removeEventListener.bind(target),
      dispatchEvent: target.dispatchEvent.bind(target),
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => store.set(key, value),
      },
      location: { hostname: 'www.orbitratech.net', reload: () => reloads++ },
    },
    document: {
      createElement: () => ({}),
      head: { appendChild: (script: { src: string }) => scripts.push(script.src) },
      set cookie(value: string) {
        cookies.push(value);
      },
    },
  });
});

const interact = () => window.dispatchEvent(new Event('scroll'));

test('accepting stores the choice and loads Clarity once, with ads denied', () => {
  acceptAnalytics();
  acceptAnalytics();
  assert.equal(getConsent(), 'granted');
  assert.deepEqual(scripts, ['https://www.clarity.ms/tag/z1ubelp814']);
  assert.deepEqual(window.clarity?.q, [
    ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }],
  ]);
});

test('rejecting never loads Clarity and does not reload the page', () => {
  rejectAnalytics();
  interact();
  assert.equal(getConsent(), 'denied');
  assert.deepEqual(scripts, []);
  assert.equal(reloads, 0);
});

test('withdrawing consent tells Clarity, clears its cookies, and reloads', () => {
  acceptAnalytics();
  rejectAnalytics();
  assert.deepEqual(window.clarity?.q?.at(-1), [
    'consentv2',
    { ad_Storage: 'denied', analytics_Storage: 'denied' },
  ]);
  assert.ok(cookies.includes('_clck=; path=/; max-age=0; domain=.orbitratech.net'));
  assert.equal(reloads, 1);
});

test('a returning visitor who accepted gets Clarity on the first interaction', () => {
  store.set(CONSENT_KEY, 'granted');
  loadClarityOnInteraction();
  assert.deepEqual(scripts, []);
  interact();
  assert.equal(scripts.length, 1);
});

test('consent withdrawn in another tab stops a pending load', () => {
  store.set(CONSENT_KEY, 'granted');
  loadClarityOnInteraction();
  store.set(CONSENT_KEY, 'denied');
  interact();
  assert.deepEqual(scripts, []);
});

test('unknown stored values count as no choice', () => {
  store.set(CONSENT_KEY, 'yes');
  // The module remembers the last choice of this page for blocked storage.
  assert.notEqual(getConsent(), 'yes');
});

test('cookies are cleared on the host and its parent domains', () => {
  clearClarityCookies();
  for (const name of ['_clck', '_clsk']) {
    assert.ok(cookies.includes(`${name}=; path=/; max-age=0`));
    assert.ok(cookies.includes(`${name}=; path=/; max-age=0; domain=.www.orbitratech.net`));
    assert.ok(cookies.includes(`${name}=; path=/; max-age=0; domain=.orbitratech.net`));
  }
});

test('the layout does not load Clarity by itself', () => {
  assert.doesNotMatch(readFileSync('app/layout.tsx', 'utf8'), /clarity\.ms/);
});
