# KubeOps — NOVA Visual DevOps & Builder Suite

KubeOps is the source repository for NOVA's visual DevOps and web-builder prototypes. The repository currently contains standalone HTML prototypes and two ZIP bundles. These assets are useful starting points, but they are not a Kubernetes control plane, cluster provisioner, or production deployment engine.

## What is included

| Asset | Description | Source |
|---|---|---|
| BlockGrid 3D | Voxel/block-grid website builder prototype | [Open HTML source](./blockgrid_3d_voxel_website_builder.html) |
| GridCraft | Blueprint-style layout system prototype | [Open HTML source](./gridcraft_blueprint_layout_systems_edition.html) |
| Voxel Master Suite v5 | Builder suite source bundle for review | [Download ZIP](./voxel-master-suite-v5.zip) |
| Voxel Web Builders Suite | Web-builder bundle for review | [Download ZIP](./voxel-web-builders-suite.zip) |

## Fleet integration

The KubeOps visual tools are discoverable from the NOVA Fleet DevOps & Frontend section. The integrated builder routes are:

- [BlockGrid](https://fleet.novacode.win/blockgrid/)
- [CubeCrafted](https://fleet.novacode.win/cubecrafted/)
- [StackWeb](https://fleet.novacode.win/stackweb/)
- [GridCraft](https://fleet.novacode.win/gridcraft/)
- [DOMBlocks](https://fleet.novacode.win/domblocks/)
- [KubeOps visual tools hub](https://fleet.novacode.win/devops-frontend/)

The Fleet pages provide product discovery and launch paths. Their presence does not imply that every prototype is a hosted production service or that the tools make changes to a live Kubernetes cluster.

## Open and review the prototypes

The standalone HTML files can be opened directly from GitHub or downloaded for local review. The ZIP bundles should be inspected before extraction. Do not execute scripts or generated code from an archive until its contents and license notices have been reviewed.

For browser-based editing, StackBlitz supports compatible public GitHub web projects, but static HTML bundles and ZIP archives are not guaranteed to import as runnable projects:
- [NOVA resource library](https://github.com/ebk1996/stackBlitz)
- [StackBlitz GitHub importer documentation](https://developer.stackblitz.com/guides/user-guide/importing-projects)

## Recommended development workflow

1. Select one prototype as the canonical source for each builder.
2. Move maintained code into a clean project directory with a package manifest and lockfile.
3. Separate UI presentation from API clients and infrastructure actions.
4. Add accessibility, responsive-layout, and browser compatibility tests.
5. Add mock-data mode so users can explore the UI without cluster credentials.
6. If a builder later manages real clusters, require explicit read/write scopes, dry-run previews, audit logs, and confirmation before mutations.
7. Publish a live hosted URL or release package only after deployment and smoke tests succeed.

## Security boundaries

A visual Kubernetes tool must not imply cluster access merely because it renders cluster-like screens. Read-only inventory, deployment planning, and actual cluster mutations are separate capabilities. Never embed kubeconfigs or service-account tokens in the browser, repository, static site, or example files.

## Contribution standards

Keep prototypes clearly labeled, preserve source attribution and license notices, document every external dependency, and add automated checks before promoting any tool to production.
