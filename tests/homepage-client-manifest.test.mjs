import assert from 'node:assert/strict';
import test from 'node:test';
import {
  repairHomepageClientManifest,
  withHomepageClientManifestRepair,
} from '../scripts/homepage-client-manifest-compat.mjs';

const homeChunks = ['10', 'static/chunks/shared.js?dpl=release1', '20', 'static/chunks/app/page-home.js?dpl=release1'];
const serviceChunks = ['30', 'static/chunks/service-shared.js', '40', 'static/chunks/app/(service)/%5B...id%5D/page-service.js'];
const rootAsset = 'server/app/page_client-reference-manifest.js';
const serviceAsset = 'server/app/(service)/[...id]/page_client-reference-manifest.js';
const assignment = 'globalThis.__RSC_MANIFEST["/page"]=';

function fixture() {
  const runtime = { name: 'webpack', id: 1, files: new Set(['static/chunks/webpack.js']), modules: [{ id: 1 }] };
  const shared = { id: 10, files: new Set(['static/chunks/shared.js', 'static/css/shared.css']), modules: [{ id: 0 }, { id: 2 }] };
  const page = { name: 'app/page', id: 20, files: new Set(['static/chunks/app/page-home.js']), modules: [{ id: 3 }] };
  const service = { name: 'app/(service)/[...id]/page', id: 40, files: new Set([serviceChunks[3]]), modules: [{ id: 99 }] };
  const compilation = {
    entrypoints: new Map([
      ['main-app', { getFiles: () => ['static/chunks/webpack.js', 'static/chunks/main-app.js'] }],
      ['app/page', { chunks: [runtime, shared, page] }],
      ['app/(service)/[...id]/page', { chunks: [runtime, service] }],
    ]),
    // Async children and other routes deliberately contain module 99, which
    // must not count as part of the homepage's initial dependency closure.
    chunkGroups: [{ chunks: [service] }],
    chunkGraph: {
      getChunkModulesIterable: (chunk) => chunk.modules,
      getModuleId: (module) => module.id,
    },
  };
  const manifest = {
    moduleLoading: { prefix: '/asset-prefix/_next/', crossOrigin: 'anonymous' },
    clientModules: {
      banner: { id: 3, name: '*', chunks: homeChunks, async: false },
      header: { id: 2, name: 'default', chunks: serviceChunks, async: true, custom: 'preserved' },
      nextImage: { id: 0, name: '*', chunks: serviceChunks, async: false },
      nextEsmImage: { id: 0, name: '*', chunks: serviceChunks, async: false },
      serviceOnly: { id: 99, name: '*', chunks: serviceChunks, async: false },
    },
    ssrModuleMapping: { 2: { '*': { id: 'server-header', name: '*', chunks: [], async: true } } },
    edgeSSRModuleMapping: { 2: { '*': { id: 'edge-header', name: '*', chunks: [], async: true } } },
    entryCSSFiles: { homepage: ['static/css/home.css'], service: ['static/css/service.css'] },
  };
  return { manifest, compilation };
}

test('repairs only service collisions whose IDs physically exist in homepage chunks', () => {
  const { manifest, compilation } = fixture();
  const before = structuredClone(manifest);
  const result = repairHomepageClientManifest(manifest, compilation);
  for (const key of ['header', 'nextImage', 'nextEsmImage']) {
    assert.deepEqual(result.clientModules[key], { ...manifest.clientModules[key], chunks: homeChunks });
  }
  assert.strictEqual(result.clientModules.serviceOnly, manifest.clientModules.serviceOnly);
  assert.strictEqual(result.clientModules.banner, manifest.clientModules.banner);
  assert.deepEqual(manifest, before, 'input manifest must remain immutable');
});

test('preserves streaming IDs, async exports, module loading, server maps and CSS', () => {
  const { manifest, compilation } = fixture();
  const result = repairHomepageClientManifest(manifest, compilation);
  for (const key of ['moduleLoading', 'ssrModuleMapping', 'edgeSSRModuleMapping', 'entryCSSFiles']) {
    assert.strictEqual(result[key], manifest[key]);
  }
  for (const [key, reference] of Object.entries(manifest.clientModules)) {
    const { chunks: ignoredBefore, ...before } = reference;
    const { chunks: ignoredAfter, ...after } = result.clientModules[key];
    assert.deepEqual(after, before);
  }
  assert.equal(result.clientModules.header.async, true);
  assert.equal(result.clientModules.nextImage.id, 0);
  assert.deepEqual(result.clientModules.header.chunks, homeChunks, 'deployment IDs remain intact');
});

test('does not accept module presence only in another route or asynchronous child', () => {
  const { manifest, compilation } = fixture();
  compilation.entrypoints.get('app/page').chunks[1].modules = [];
  assert.strictEqual(repairHomepageClientManifest(manifest, compilation), manifest);
});

test('requires the complete homepage JS dependency list, not just its page entry', () => {
  const { manifest, compilation } = fixture();
  manifest.clientModules.banner.chunks = homeChunks.slice(2);
  assert.strictEqual(repairHomepageClientManifest(manifest, compilation), manifest);
});

test('requires files to match the dependency graph even when chunk IDs match', () => {
  const { manifest, compilation } = fixture();
  manifest.clientModules.banner.chunks = ['10', 'static/chunks/wrong.js', ...homeChunks.slice(2)];
  assert.strictEqual(repairHomepageClientManifest(manifest, compilation), manifest);
});

test('preserves unrelated route references and safely ignores unexpected reference shapes', () => {
  const { manifest, compilation } = fixture();
  manifest.clientModules.header.chunks = ['55', 'static/chunks/app/blog/page-blog.js'];
  manifest.clientModules.nextImage.chunks = ['incomplete'];
  manifest.clientModules.nextEsmImage.chunks = null;
  assert.strictEqual(repairHomepageClientManifest(manifest, compilation), manifest);
});

test('is idempotent and is a no-op when the expected homepage or manifest is absent', () => {
  const { manifest, compilation } = fixture();
  const result = repairHomepageClientManifest(manifest, compilation);
  assert.strictEqual(repairHomepageClientManifest(result, compilation), result);
  compilation.entrypoints.delete('app/page');
  assert.strictEqual(repairHomepageClientManifest(manifest, compilation), manifest);
  assert.strictEqual(repairHomepageClientManifest(null, compilation), null);
  const unknown = { clientModules: [] };
  assert.strictEqual(repairHomepageClientManifest(unknown, compilation), unknown);
});

test('registers only for the verified Next version, production client and known manifest plugin', () => {
  class ClientReferenceManifestPlugin {}
  for (const options of [
    { dev: true, isServer: false, nextVersion: '14.2.35' },
    { dev: false, isServer: true, nextVersion: '14.2.35' },
    { dev: false, isServer: false, nextVersion: '14.2.36' },
    { dev: false, isServer: false, nextVersion: '15.0.0' },
  ]) {
    const config = { plugins: [new ClientReferenceManifestPlugin()] };
    assert.strictEqual(withHomepageClientManifestRepair(config, options), config);
    assert.equal(config.plugins.length, 1);
  }
  const absent = { plugins: [] };
  withHomepageClientManifestRepair(absent, { dev: false, isServer: false, nextVersion: '14.2.35' });
  assert.equal(absent.plugins.length, 0);
});

function runPlugin(source) {
  class ClientReferenceManifestPlugin {}
  class RawSource {
    constructor(value) { this.value = value; }
    source() { return this.value; }
  }
  const { manifest, compilation } = fixture();
  const original = source ?? `globalThis.__RSC_MANIFEST={};${assignment}${JSON.stringify(manifest)}`;
  const assets = new Map([
    [rootAsset, { source: new RawSource(original) }],
    [serviceAsset, { source: new RawSource('unchanged service route manifest') }],
    ['server/app/blog/page_client-reference-manifest.js', { source: new RawSource('unchanged blog manifest') }],
  ]);
  const updated = [];
  let registeredStage;
  compilation.warnings = [];
  compilation.getAsset = (key) => assets.get(key);
  compilation.updateAsset = (key, value) => { updated.push(key); assets.set(key, { source: value }); };
  compilation.hooks = { processAssets: { tap(options, handler) { registeredStage = options.stage; handler(); } } };
  const compiler = {
    webpack: { Compilation: { PROCESS_ASSETS_STAGE_OPTIMIZE_HASH: 2500 }, sources: { RawSource } },
    hooks: { thisCompilation: { tap(name, handler) { handler(compilation); } } },
  };
  const config = { plugins: [new ClientReferenceManifestPlugin()] };
  withHomepageClientManifestRepair(config, { dev: false, isServer: false, nextVersion: '14.2.35' });
  assert.equal(config.plugins.length, 2);
  config.plugins[1].apply(compiler);
  return { assets, updated, registeredStage, compilation, original, manifest };
}

test('generated-asset repair changes only homepage references after Next writes its manifest', () => {
  const { assets, updated, registeredStage, compilation, manifest } = runPlugin();
  assert.deepEqual(updated, [rootAsset]);
  assert.equal(registeredStage, 2501);
  assert.equal(compilation.warnings.length, 0);
  const source = assets.get(rootAsset).source.source();
  assert.ok(source.startsWith('globalThis.__RSC_MANIFEST={};' + assignment));
  const repaired = JSON.parse(source.slice(source.indexOf(assignment) + assignment.length));
  assert.deepEqual(repaired.clientModules.header.chunks, homeChunks);
  assert.deepEqual(repaired.clientModules.serviceOnly, manifest.clientModules.serviceOnly);
  assert.equal(assets.get(serviceAsset).source.source(), 'unchanged service route manifest');
  assert.equal(assets.get('server/app/blog/page_client-reference-manifest.js').source.source(), 'unchanged blog manifest');
});

test('unknown or malformed generated output remains untouched instead of being executed', () => {
  for (const original of ['new unknown format', assignment + '{invalid}', assignment + '({executeMe:true})']) {
    const { updated, assets } = runPlugin(original);
    assert.deepEqual(updated, []);
    assert.equal(assets.get(rootAsset).source.source(), original);
  }
});
