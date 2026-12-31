# Voxel Master Suite v5 (Upgraded Builders + 5 Stack Companions + Shared Adapter)

## Distinct Implementation Methods (Builders)
- `builders/blockgrid.html`: Three.js WebGL + OrbitControls 3D voxel canvas.
- `builders/cubecrafted.html`: CSS Grid tactile board + dark/light theme token switcher.
- `builders/stackweb.html`: Elevation Z-index AST rail (`y * 10 + 1`).
- `builders/gridcraft.html`: Gap-driven matrix board with live range control.
- `builders/domblocks.html`: Semantic AST inspector with route/model diagnostics.

## NOVA Fleet Safety Upgrade
- `shared/contract_adapter.js` normalizes routes, validates shapes/methods, caps K8s replicas, and flags duplicate `METHOD + route` pairs before integration.
- Keep in a separate sandbox/namespace (`nova-sandbox`) before merging into NOVA Fleet routes.
