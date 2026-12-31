#!/bin/sh
# Puts the page's code and three.js into one small file, page.js. Needs bun, and three and lenis in node_modules.
cd "$(dirname "$0")/.." && bun build src/page.js --minify --target browser --outfile page.js && gzip -9 -c page.js | wc -c
