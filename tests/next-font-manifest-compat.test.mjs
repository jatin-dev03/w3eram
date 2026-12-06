import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { repairAppFontManifest, withWindowsFontManifestRepair } from '../scripts/next-font-manifest-compat.mjs';

const appDir = 'C:\\site\\src\\app';
const layoutKey = 'C:\\site\\src\\app\\layout';
const emptyManifest = () => ({ pages: {}, app: {}, appUsingSizeAdjust: false, pagesUsingSizeAdjust: false });
const fontModule = (files, request = 'C:\\site\\node_modules\\next\\dist\\build\\webpack\\loaders\\next-font-loader\\index.js?font') => ({
  request, buildInfo: { assets: Object.fromEntries(files.map((file) => [file, {}])) },
});
const graph = (entries) => ({
  chunkGroups: entries.map(([name, modules]) => ({ name, chunks: [{ modules }] })),
  chunkGraph: { getChunkModulesIterable: (chunk) => chunk.modules },
});

test('repairs native Windows app keys from emitted fonts, including concatenated modules, without duplicates', () => {
  const emitted = ['static/media/body-s.p.woff2', 'static/media/non-preloaded.woff2', 'static/media/not-a-font.css'];
  const font = fontModule(emitted);
  const original = emptyManifest();
  const repaired = repairAppFontManifest(original, graph([
    ['app/layout', [font, { modules: [font] }]],
    ['pages/contact', [font]],
    ['app/unused', [{ request: 'other-loader', buildInfo: font.buildInfo }]],
  ]), appDir);
  assert.deepEqual(repaired.app, { [layoutKey]: ['static/media/body-s.p.woff2'] });
  assert.equal(repaired.appUsingSizeAdjust, true);
  assert.deepEqual(original, emptyManifest());
});

test('preload:false creates an empty usage entry and supports the same font extensions as Next', () => {
  const files = ['woff', 'woff2', 'eot', 'ttf', 'otf'].map((extension) => `static/media/font.p.${extension}`);
  const repaired = repairAppFontManifest(emptyManifest(), graph([
    ['app/layout', [fontModule(files)]],
    ['app/page', [fontModule(['static/media/optional.woff2', 'static/media/ignored.p.svg'])]],
  ]), appDir);
  assert.deepEqual(repaired.app[layoutKey], files);
  assert.deepEqual(repaired.app['C:\\site\\src\\app\\page'], []);
});

test('preserves existing app/pages data, preload:false, and unknown manifest fields', () => {
  const original = { ...emptyManifest(), pages: { '/': ['pages.p.woff2'] }, app: { [layoutKey]: [] }, pagesUsingSizeAdjust: true, futureField: 'keep' };
  const repaired = repairAppFontManifest(original, graph([
    ['app/layout', [fontModule(['static/media/do-not-replace.p.woff2'])]],
    ['app/page', [fontModule(['static/media/page.p.woff2'])]],
  ]), appDir);
  assert.deepEqual(repaired, { ...original, app: { ...original.app, 'C:\\site\\src\\app\\page': ['static/media/page.p.woff2'] } });
  assert.deepEqual(original.app, { [layoutKey]: [] });
});

test('does not repair requests already matched by Next or unsupported manifest shapes', () => {
  const original = emptyManifest();
  assert.equal(repairAppFontManifest(original, graph([
    ['app/layout', [fontModule(['font.p.woff2'], 'C:/site/next-font-loader/index.js?font')]],
  ]), appDir), original);
  assert.throws(() => repairAppFontManifest({ app: [] }, graph([]), appDir), /Unexpected Next font manifest shape/);
});

class NextFontManifestPlugin { constructor() { this.appDir = appDir; } }
const options = { dev: false, isServer: false, platform: 'win32', nextVersion: '16.4.0' };

test('registers only for Windows production client builds using verified Next versions with their font plugin', () => {
  for (const overrides of [{ platform: 'linux' }, { platform: 'darwin' }, { nextVersion: '14.2.34' }, { nextVersion: '14.2.36' }, { nextVersion: '15.0.0' }, { nextVersion: '16.3.8' }, { dev: true }, { isServer: true }]) {
    const config = { plugins: [new NextFontManifestPlugin()] };
    assert.equal(withWindowsFontManifestRepair(config, { ...options, ...overrides }), config);
    assert.equal(config.plugins.length, 1);
  }
  const missing = { plugins: [] };
  withWindowsFontManifestRepair(missing, options);
  assert.deepEqual(missing.plugins, []);
  const enabled = { plugins: [new NextFontManifestPlugin()] };
  withWindowsFontManifestRepair(enabled, options);
  assert.equal(enabled.plugins.length, 2);
  const legacy = { plugins: [new NextFontManifestPlugin()] };
  withWindowsFontManifestRepair(legacy, { ...options, nextVersion: '14.2.35' });
  assert.equal(legacy.plugins.length, 2);
});

test('runs after Next and emits synchronized server JSON and edge JSON-string manifests', () => {
  class RawSource {
    constructor(value) { this.value = value; }
    source() { return this.value; }
  }
  const original = emptyManifest();
  const assets = new Map([
    ['server/next-font-manifest.json', new RawSource(JSON.stringify(original))],
    ['server/next-font-manifest.js', new RawSource(`self.__NEXT_FONT_MANIFEST=${JSON.stringify(JSON.stringify(original))}`)],
  ]);
  let processAssets;
  const compilation = {
    ...graph([['app/layout', [fontModule(['static/media/body.p.woff2'])]]]),
    warnings: [],
    getAsset: (name) => assets.has(name) ? { source: assets.get(name) } : undefined,
    updateAsset: (name, source) => assets.set(name, source),
    hooks: { processAssets: { tap: ({ stage }, callback) => { assert.equal(stage, 101); processAssets = callback; } } },
  };
  const config = { plugins: [new NextFontManifestPlugin()] };
  withWindowsFontManifestRepair(config, options);
  config.plugins[1].apply({
    webpack: { Compilation: { PROCESS_ASSETS_STAGE_ADDITIONS: 100 }, sources: { RawSource } },
    hooks: { thisCompilation: { tap: (_name, callback) => callback(compilation) } },
  });
  processAssets();
  const json = assets.get('server/next-font-manifest.json').source();
  const context = { self: {} };
  runInNewContext(assets.get('server/next-font-manifest.js').source(), context);
  assert.equal(typeof context.self.__NEXT_FONT_MANIFEST, 'string');
  assert.equal(context.self.__NEXT_FONT_MANIFEST, json);
  assert.deepEqual(JSON.parse(json).app, { [layoutKey]: ['static/media/body.p.woff2'] });
  assert.deepEqual(compilation.warnings, []);
});
