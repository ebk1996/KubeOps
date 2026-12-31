# KubeOps — NOVA Visual Builder Source

KubeOps is the source and prototype repository for NOVA's visual developer-builder collection. The maintained customer-facing tools are integrated into the NOVA Developer Workbench; this repository keeps the source snapshots, standalone HTML prototypes and versioned builder archives together.

## What is included

| File | What it contains | Best way to start |
|---|---|---|
| [BlockGrid prototype](./blockgrid_3d_voxel_website_builder.html) | A 3D spatial/block-grid website builder prototype | Open the HTML file in a modern browser |
| [GridCraft prototype](./gridcraft_blueprint_layout_systems_edition.html) | A visual CSS Grid layout and blueprint prototype | Open the HTML file in a modern browser |
| [Download the five-builder suite](./voxel-web-builders-suite.zip) | A packaged snapshot of the five visual builder editions | Inspect the archive, then extract to a working copy |
| [Download the master suite v5](./voxel-master-suite-v5.zip) | A larger master snapshot with the v5 contract and companion material | Inspect the archive and its included README/license files before using it |
| `LICENSE` | Repository license | Review before redistributing or incorporating source |

The five integrated builders are:

1. **BlockGrid** — spatial 3D layout and website composition.
2. **CubeCrafted** — tactile, theme-aware visual composition.
3. **StackWeb** — elevation, stacking and z-index oriented web layout.
4. **GridCraft** — CSS Grid layout construction.
5. **DOMBlocks** — semantic HTML structure and DOM inspection.

The standalone HTML files are prototypes, not native desktop installers. The ZIPs are source snapshots, not proof of a signed or production-ready package.

## Downloads

- [Download all KubeOps repository files](https://github.com/ebk1996/KubeOps/archive/refs/heads/main.zip)
- [Download the five-builder suite](https://github.com/ebk1996/KubeOps/raw/refs/heads/main/voxel-web-builders-suite.zip)
- [Download the master suite v5](https://github.com/ebk1996/KubeOps/raw/refs/heads/main/voxel-master-suite-v5.zip)
- [Open BlockGrid prototype](https://github.com/ebk1996/KubeOps/blob/main/blockgrid_3d_voxel_website_builder.html)
- [Open GridCraft prototype](https://github.com/ebk1996/KubeOps/blob/main/gridcraft_blueprint_layout_systems_edition.html)

## Get started

### Preview an individual prototype

1. Clone or download this repository.
2. Open `blockgrid_3d_voxel_website_builder.html` or `gridcraft_blueprint_layout_systems_edition.html` in a current desktop browser.
3. Allow the page to finish loading its browser-delivered assets.
4. Try the visible controls and preview/export workflow.
5. Save exported work separately; editing the source prototype does not automatically publish a website.

No package install is required for these standalone HTML previews.

### Inspect and extract the builder bundles

List archive contents before extraction:

```bash
unzip -l voxel-web-builders-suite.zip
unzip -l voxel-master-suite-v5.zip
```

Extract into separate working directories:

```bash
mkdir -p work/voxel-web-builders work/voxel-master-suite
unzip -q voxel-web-builders-suite.zip -d work/voxel-web-builders
unzip -q voxel-master-suite-v5.zip -d work/voxel-master-suite
```

Review each extracted README, license and package manifest before installing dependencies or running scripts. Keep the original ZIPs unchanged so a source snapshot can be compared later.

Generate local checksums when you download or publish a bundle:

```bash
sha256sum voxel-web-builders-suite.zip voxel-master-suite-v5.zip
```

### Use the integrated NOVA workbench

The five builders are available from the NOVA Developer Workbench:

- [Open KubeOps Workbench](https://fleet.novacode.win/devops-frontend/)
- [BlockGrid](https://fleet.novacode.win/blockgrid/)
- [CubeCrafted](https://fleet.novacode.win/cubecrafted/)
- [StackWeb](https://fleet.novacode.win/stackweb/)
- [GridCraft](https://fleet.novacode.win/gridcraft/)
- [DOMBlocks](https://fleet.novacode.win/domblocks/)

The NOVA workbench provides the shared product navigation and integration path. For the integration contract, builder bridge, origin checks and export workflow, see the [NOVA Fleet KubeOps integration guide](https://github.com/ebk1996/nova-fleet/blob/main/docs/KUBEOPS_INTEGRATION.md).

## Fleet integration

KubeOps is a developer-tool collection inside the wider NOVA ecosystem, not a replacement Kubernetes distribution and not a Kubernetes cluster control plane. The visual builders create and export interface assets; they do not independently provision clusters, deploy workloads, manage cloud credentials or grant access to production infrastructure.

Use the NOVA workbench when you want the shared navigation and the validated integration bridge. Use this repository when you need to inspect the original prototypes and source bundles. Keep the product-specific source in this repository and the integrated customer experience in NOVA Fleet.

## Security boundaries

- Treat ZIP archives and HTML prototypes as untrusted source until inspected.
- List archive contents before extracting; reject path traversal entries and unexpected executables.
- Never commit kubeconfigs, Kubernetes tokens, pull secrets, cloud credentials, customer data or private keys.
- The visual builders do not need production cluster credentials to render or export a design.
- Do not interpret a generated deployment command or UI preview as a completed deployment.
- Validate exported HTML, scripts, links and external dependencies before publishing a customer-facing site.
- Keep the NOVA parent-origin allowlist narrow; never replace origin checks with wildcard message acceptance.

## Contribution standards

- Keep one authoritative source for each maintained builder.
- Add a README and license notice to every archive before treating it as a distributable package.
- Record the source repository, version, date and checksum when refreshing a bundle.
- Add reproducible validation and browser tests for meaningful changes.
- Do not execute code from uploaded archives as part of documentation validation.
- Update the NOVA Fleet integration guide and product page whenever a builder's public workflow changes.
