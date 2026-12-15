# LUMÉ | The night ritual
A dark editorial skincare concept store by Anandu R Nair. This branch is an independent static project. Do not merge it into the personal portfolio branch.

## Start
Clone with git clone --single-branch --branch lume-skincare https://github.com/anandurnair/Portfolio.git lume-skincare
Run npx serve . from that folder. For a standalone Vercel project use Other, root directory and no build command. Routes use URL hashes.

## Try it
- /#/product/2 — open Rotate in 3D, drag the bottle or use left/right arrow keys. The optional viewer imports Three.js 0.170.0 from jsDelivr. Each bottle is a model made with lathed geometry, procedural studio lighting and canvas label maps. The campaign photo is an original generated still. SVG packshots remain available without WebGL.
- /#/ritual — choose preferences and build a shelf. Swap full and travel sizes, share selected IDs or export an SVG card.
- /#/shop — search, filter, save, select a size and add items to the bag.
- /#/checkout — use a sample address and place a demo order.
- /#/admin — check stock, edit descriptions, update order stages, cancel before dispatch or reset data.

## Constraints
Static JS, CSS and HTML. LocalStorage key lume-demo-v1. Everything is browser-local. No authentication, server, card processing, real order data or personal details. Use a single active demo tab. No medical advice or real formulations. Do not use this sandbox as a production backend. Google Fonts and jsDelivr are optional network dependencies.

Run node test.cjs to exercise page builders, shipping, variants, inventory and checkout with minimal DOM stubs. This does not validate browser layout or WebGL.
