import test from 'node:test';
import assert from 'node:assert/strict';
import { extractSeo, compareSeo } from '../scripts/audit-support.mjs';

const snapshot = meta => extractSeo(`<html><head><title>Example</title>${meta}</head><body><h1>Example</h1></body></html>`, 'http://localhost/');
test('Next 16 empty keywords serialization has no SEO comparison effect', () => {
  assert.equal(compareSeo(snapshot(''), snapshot('<meta name="keywords" content="">')).passed, true);
});
test('populated keywords remain part of the preservation check', () => {
  assert.equal(compareSeo(snapshot('<meta name="keywords" content="search marketing">'), snapshot('')).passed, false);
});
test('other empty metadata is still compared', () => {
  assert.equal(compareSeo(snapshot(''), snapshot('<meta name="description" content="">')).passed, false);
});
