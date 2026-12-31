#!/bin/sh
# Puts the page's code into js/: page.js is small and comes first, the big table and the desk in 3D come after it. Needs bun, and three and lenis in node_modules.
cd "$(dirname "$0")/.." && rm -rf js && bun build src/page.js src/desk.js src/steps.js --minify --splitting --target browser --outdir js --entry-naming "[name].js" --chunk-naming "part-[hash].js" >/dev/null && for f in js/*.js; do printf "%7d  %s\n" "$(gzip -9 -c "$f" | wc -c)" "$f"; done
