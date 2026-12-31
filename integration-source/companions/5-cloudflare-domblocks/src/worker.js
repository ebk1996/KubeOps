export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/healthz') return Response.json({ ok: true, edge: 'domblocks-v5' });
    return Response.json({ schemaVersion: 'voxel-contract/v1', path: url.pathname });
  }
};
