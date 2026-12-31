// shared/contract_adapter.js — Normalizes 3D builder blocks into a safe NOVA Fleet contract
const VALID_SHAPES = new Set(['box', 'sphere', 'cylinder', 'cone', 'torus', 'octahedron']);
const VALID_METHODS = new Set(['GET', 'POST', 'PUT', 'DELETE']);

function normalizeRoute(route) {
  if (typeof route !== 'string' || !route.trim()) return '/api/voxel/items';
  const clean = route.trim().replace(/[^a-zA-Z0-9/_-]/g, '');
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function compileContract(edition, blocks, opts = {}) {
  const list = Array.isArray(blocks) ? blocks : [];
  const seen = new Set();
  const warnings = [];
  const routes = [];
  const models = [];

  for (const raw of list) {
    const type = String(raw?.type || 'ui');
    const shape = VALID_SHAPES.has(raw?.shape) ? raw.shape : 'box';
    const method = VALID_METHODS.has(raw?.method) ? raw.method : 'GET';
    const route = normalizeRoute(raw?.route);
    const label = String(raw?.label || type).slice(0, 120);
    const x = Number.isFinite(Number(raw?.x)) ? Number(raw.x) : 0;
    const y = Number.isFinite(Number(raw?.y)) ? Number(raw.y) : 0;
    const z = Number.isFinite(Number(raw?.z)) ? Number(raw.z) : 0;

    if (['api', 'flask', 'edge'].includes(type)) {
      const sig = `${method} ${route}`;
      if (seen.has(sig)) warnings.push(`Duplicate route signature: ${sig}`);
      seen.add(sig);
      routes.push({ engine: type, method, route, label, shape, x, y, z });
    }
    if (type === 'mongo') {
      const collection = String(raw?.route || 'voxel_items').replace(/[^a-zA-Z0-9_-]/g, '') || 'voxel_items';
      models.push({ collection, label, shape, x, y, z });
    }
  }

  const k8sBlocks = list.filter((b) => b?.type === 'k8s').length;
  const pods = Math.min(Math.max(k8sBlocks || 1, 1), 16);

  return {
    schemaVersion: 'voxel-contract/v1',
    namespace: String(opts.namespace || 'voxel-sandbox'),
    edition: String(edition || 'blockgrid'),
    theme: opts.theme === 'light' ? 'light' : 'dark',
    gapPx: Math.min(Math.max(Number(opts.gapPx ?? 20), 0), 96),
    pods,
    routes,
    models,
    warnings,
    blockCount: list.length,
  };
}

module.exports = { compileContract, normalizeRoute, VALID_SHAPES, VALID_METHODS };
