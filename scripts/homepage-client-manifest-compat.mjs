// Next 14.2.35 merges the root and root catch-all client manifests. A later
// catch-all entry can overwrite shared references with its entire chunk list,
// even when the referenced module already exists in the homepage's own chunks.
// Repair only those proven duplicates in the homepage manifest. Do not change
// routing, module IDs, SSR/edge maps, CSS, or any other route's manifest.
// Remove this compatibility hook after upgrading Next and verifying that an
// unmodified homepage no longer downloads the unrelated service page bundle.
const HOMEPAGE_ASSET = 'server/app/page_client-reference-manifest.js';
const HOMEPAGE_ASSIGNMENT = 'globalThis.__RSC_MANIFEST["/page"]=';
const SERVICE_ENTRY = /^static\/chunks\/app\/\(service\)\/(?:%5B|\[)\.\.\.id(?:%5D|\])\/page(?:-[^/?]+)?\.js(?:\?.*)?$/;
const SYSTEM_ENTRIES = new Set(['main', 'react-refresh', 'amp', 'main-app']);
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function homepageDependencies(compilation) {
  const entry = compilation.entrypoints?.get('app/page');
  const main = compilation.entrypoints?.get('main-app');
  if (!entry?.chunks || !main?.getFiles || !compilation.chunkGraph?.getChunkModulesIterable ||
      !compilation.chunkGraph?.getModuleId) return null;

  const mainFiles = new Set(main.getFiles().map((file) => file.replace(/\\/g, '/')));
  const expected = [];
  const moduleIds = new Set();
  for (const chunk of entry.chunks) {
    // Include modules only from the actual initial chunk group. Merely being
    // present somewhere in the compilation (or in an async child) is not proof.
    for (const module of compilation.chunkGraph.getChunkModulesIterable(chunk)) {
      const id = compilation.chunkGraph.getModuleId(module);
      if (id !== null && id !== undefined) moduleIds.add(String(id));
    }
    if (SYSTEM_ENTRIES.has(chunk.name) || chunk.id === null || chunk.id === undefined) continue;
    for (const file of chunk.files) {
      if (!file.endsWith('.js') || file.endsWith('.hot-update.js') || mainFiles.has(file)) continue;
      expected.push(String(chunk.id), encodeURI(file));
    }
  }
  if (!expected.length || !moduleIds.size) return null;
  return { expected, moduleIds };
}

export function repairHomepageClientManifest(manifest, compilation) {
  if (!isRecord(manifest?.clientModules)) return manifest;
  const dependencies = homepageDependencies(compilation);
  if (!dependencies) return manifest;
  const { expected, moduleIds } = dependencies;

  // Reuse a genuine homepage reference emitted by Next, including any
  // deployment-ID query strings. Verify its complete initial dependency list
  // against the chunk graph; never manufacture a partial list of JS files.
  const homeReference = Object.values(manifest.clientModules).find((reference) =>
    isRecord(reference) && Array.isArray(reference.chunks) &&
    reference.chunks.length === expected.length &&
    reference.chunks.every((part, index) => typeof part === 'string' &&
      (index % 2 === 0 ? part === expected[index] : part.split('?')[0] === expected[index])));
  if (!homeReference) return manifest;

  let clientModules;
  for (const [resource, reference] of Object.entries(manifest.clientModules)) {
    if (!isRecord(reference) || !moduleIds.has(String(reference.id)) ||
        !Array.isArray(reference.chunks) || reference.chunks.length % 2 !== 0 ||
        !reference.chunks.every((part) => typeof part === 'string') ||
        !reference.chunks.some((part, index) => index % 2 === 1 && SERVICE_ENTRY.test(part))) continue;
    clientModules ||= { ...manifest.clientModules };
    clientModules[resource] = { ...reference, chunks: [...homeReference.chunks] };
  }
  return clientModules ? { ...manifest, clientModules } : manifest;
}

class HomepageClientManifestRepairPlugin {
  apply(compiler) {
    const name = 'HomepageClientManifestRepairPlugin';
    compiler.hooks.thisCompilation.tap(name, (compilation) => {
      compilation.hooks.processAssets.tap({
        name,
        // Next emits client manifests at OPTIMIZE_HASH. Keep chunk generation
        // and hashing untouched; only repair the generated server manifest.
        stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_HASH + 1,
      }, () => {
        const asset = compilation.getAsset(HOMEPAGE_ASSET);
        if (!asset) return;
        const source = asset.source.source().toString();
        const offset = source.indexOf(HOMEPAGE_ASSIGNMENT);
        if (offset < 0) return;
        const prefix = source.slice(0, offset + HOMEPAGE_ASSIGNMENT.length);
        const raw = source.slice(prefix.length).trim();
        try {
          const manifest = JSON.parse(raw.endsWith(';') ? raw.slice(0, -1) : raw);
          const repaired = repairHomepageClientManifest(manifest, compilation);
          if (repaired === manifest) return;
          compilation.updateAsset(HOMEPAGE_ASSET, new compiler.webpack.sources.RawSource(
            prefix + JSON.stringify(repaired) + (raw.endsWith(';') ? ';' : ''),
          ));
        } catch (error) {
          // Unknown future output must keep Next's original manifest intact.
          compilation.warnings.push(new Error(`${name}: repair skipped (${error.message}).`));
        }
      });
    });
  }
}

export function withHomepageClientManifestRepair(config, { dev, isServer, nextVersion }) {
  if (dev || isServer || nextVersion !== '14.2.35') return config;
  if (!config.plugins?.some((plugin) => plugin?.constructor?.name === 'ClientReferenceManifestPlugin')) return config;
  config.plugins.push(new HomepageClientManifestRepairPlugin());
  return config;
}
